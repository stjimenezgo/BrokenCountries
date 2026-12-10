# M2 · Nación: crecimiento, fisco, deuda, sector externo y distribución

> 5-dic-2026 · Rama `contrafactuales-pnd` · Especificación del motor M2 para la pregunta de Edwin: qué ecuaciones o artificios lo hacen funcionar y cómo reacciona a los choques externos. Sigue `docs/ARQUITECTURA-MOTOR.md` (reglas de 2.1, escalera de 2.2 y M2 en 2.3), `docs/CHOQUES-MOTOR.md` con `datos/matriz_choques.json`, `docs/FUENTES-MOTOR.md` con el catálogo, las fichas temáticas (T02, T03, T07, T08, T09, T11 y T12, sobre todo) y las secciones 11 y 12 de las fichas de plan. No cambia código. La versión para máquinas está en `datos/motores/M2.json`, generada desde el mismo origen que este archivo.
>
> **Tres hallazgos de esta especificación** (cálculos propios indicativos, hechos solo con la ventana de calibración 1970-2005): (1) la reacción fiscal de Bohn no se distingue de cero en Colombia (ρ_b = 0,002, e.e. 0,025, con la brecha del producto de un filtro unilateral; 0,009, e.e. 0,030, con el de dos lados), así que con un costo real de la deuda positivo la rama estimada no estabiliza la deuda y solo sirve para la historia anterior a la regla fiscal; (2) la identidad de la deuda deja un ajuste de flujos de +1,5 puntos del PIB al año, más que el aumento de la deuda, así que la valoración cambiaria tiene que ir aparte; (3) los canales con efecto medido no explican la caída de la PTF de los noventa, y su cuña se queda con toda la varianza: hoy M2 no pasaría su prueba de estructura en crecimiento.
>
> **Corregido el 5-dic-2026** con los hallazgos de tres verificadores independientes (matemática, evidencia, y choques y acople); la sección «Verificación», al final, dice qué se hizo con cada uno.

## Qué resuelve

M2 lleva la contabilidad y la dinámica de la nación, año por año desde 1970. Responde Q1 y Q1-1970 (cuánto de la brecha de cada plan fue recaudo, rigidez, deuda y crecimiento, y, con M3, cuánto del gasto se volvió capital útil), Q2a (cuánto pesaron los precios externos, las tasas de EE. UU., el clima, la pandemia, la migración y la tecnología, separando solo los choques exógenos), Q3 (traduce la capacidad estatal y la confianza a PIB por habitante y pobreza) y Q7 (riqueza y distribución de cada medida, y el estado fiscal que el zoom M9 somete a estrés). Trabaja como historia + Δ: reproduce lo observado con cuñas y calcula solo la diferencia que hace cada cambio. No mide el riesgo de default: ese lo da M9, y solo en diferencias.

**Escala:** Nacional. Dentro de la nación: 4 sectores (agro, manufactura, servicios, y minería e hidrocarburos como enclave) y 20 grupos de hogares (decil × urbano o rural). Fisco del Gobierno Nacional Central (GNC).

**Paso:** Anual: 1970-2026 en modo histórico y hasta 2040 en escenarios. Es el noveno en el orden del paso anual (después de M1, M7, M5, M8, M3, M6, M4 y M11; era el octavo antes de M11) y deja su estado para el año siguiente y para el zoom M9.

## Estado

Lo que M2 arrastra de un año al siguiente. Las series que llegan de otros motores están en «Entradas y salidas».

| Símbolo | Qué es | Unidad | Rango | Valor inicial y su fuente |
|---|---|---|---|---|
| $K_t$ | Acervo de capital total, a costo (privado más público). En la función de producción se usan los servicios de capital de la PWT del capital que queda en pie en el año (K − D), con la razón servicios/acervo observada; en la acumulación, el acervo, con la inversión medida en sus mismas unidades (M2.7) | millones de US$ de 2021 | mayor que 0 | 409.863 en 1970 (PWT 11.0, `rnna`; `pwt-11-0`, datos/pwt_maddison.json). K/Y = 3,19 en 1970 y 3,35 en 2023. Con δ = 0,0492, la inversión que implica ese acervo es 0,345 del PIB en 1970, frente a 0,180 de FBKF corriente (cálculo propio) |
| $\bar A_t$ | Productividad total de los factores (PTF) estructural, sin el ciclo | índice, 2021 = 1 | 0,8 a 1,3 en lo observado | 1,064 en 1970 (PWT 11.0, `rtfpna`), con ciclo nulo ese año |
| $c_t$ | Componente cíclico de la PTF medida: utilización y choques de corto plazo (términos de intercambio, El Niño, desastres, aislamiento, paros, socio que se cierra, impulso fiscal) | log | −0,15 a +0,10 | 0 en 1970 (normalización); su parte de El Niño lleva memoria propia, c^N |
| $\psi^S_t,\ \psi^C_t$ | Efectos de nivel en marcha de las instituciones y de la confianza (rampas de M2.5) | log | −0,5 a 0,5 (alerta fuera de ese rango) | 0 en 1970: no hay cambios previos que propagar |
| $G^C_t$ | Capital público al costo: lo gastado en inversión pública, depreciado (ya está dentro de K) | millones de US$ de 2021 | 0 a K | ≈ 0,36 del PIB de 1970 (≈ 46.000): método de Harberger con FBKF del gobierno general de 3,17 % del PIB (DANE base 1975), crecimiento de 1960-1970 de 5,2 % (PWT) y δ_G = 0,035; con δ_G entre 0,02 y 0,049 va de 0,31 a 0,44 del PIB (cálculo propio) |
| $G^E_t$ | Capital público efectivo: lo construido y útil | millones de US$ de 2021 | 0 a G^C | Igual a G^C en 1970 (normalización ℰ = 1): solo importa su cambio, porque la fuga no se mide |
| $\iota_t$ | Tasa de inversión privada, en las unidades del acervo de la PWT (inversión privada sobre PIB) | fracción del PIB | 0,05 a 0,40 | 0,245 en 1970 = (1 − s^G)·ι^K, con ι^K = 0,345 (PWT, δ = 0,0492) y s^G = 0,291, la parte pública de la FBKF nominal (5,24 de 18,02 % del PIB; DANE base 1975 y WDI `NE.GDI.FTOT.ZS`). En pesos corrientes, la FBKF privada es 0,128 del PIB (mezcla dos bases, por empalmar) |
| $b_t$ | Deuda bruta del GNC | % del PIB | 0 a 120 | 12,53 en 1970 (serie compuesta `gnc_deuda_bruta_pib_compuesta`, estimación propia: Junguito y Rincón 2004 reescalado a la base 2015, con el factor de 1975 (0,75) para 1970-1974, y CEPAL desde 1990, que clasifica por residencia; `f02-junguito-rincon-2004-series-fiscales-1899-2003`). Sin contrastar con el MFMP; tal como se publicó, 16,7 |
| $b^M_t$ | Deuda del GNC con la banca multilateral y el FMI (parte de b) | % del PIB | 0 a b | Sin serie en el catálogo: por bajar de SUAMECA desde 2001 (`h7-suameca-deuda-externa-saldo-2001-2025`) y, antes, del anexo de Junguito y Rincón (2004). Los desembolsos los trae M1 (`wb-projects-api-colombia`, `idb-projects-dataset`, `fmi-acuerdos-colombia`) |
| $\sigma^{fx}_t$ | Parte de la deuda del GNC en moneda extranjera | fracción | 0 a 1 | Sin dato local para 1970: por bajar de Junguito y Rincón (2004, anexo) y, desde 2001, de SUAMECA (`h7-suameca-deuda-externa-saldo-2001-2025`). En escenarios, la última observada (supuesto; la puede cambiar M10) |
| $i_t$ | Tasa de interés efectiva de la deuda del GNC: intereses del año sobre la deuda del año anterior, llevados al PIB del año, i_t = int_t(1 + γ_t)/b_{t−1} | % anual | 0 a 25 | ≈ 3,5 % en 1970 (estimación: intereses de 0,38 % del PIB sobre una deuda de 12,5 % con un crecimiento nominal de ≈ 14 %; no hay PIB nominal antes de 1975); 8,6 % en 1980, 13,9 % en 1999, 5,5 % en 2020 y 8,3 % en 2024 (cálculo propio con las series compuestas) |
| $F_t$ | Fondo de ahorro de bonanzas (activo del gobierno): el observado más el que agrega la palanca s^B (F^B) | % del PIB | 0 o más | 0 en 1970 (no existía). En modo histórico, F^obs = saldos del FAEP desde 1995 y del FAE del SGR desde 2012, por bajar; F^B = 0 |
| $\pi_{t-1}$ | Inflación del año anterior (memoria de la ecuación de precios) | % anual | −2 a 40 | 6,8 % en 1970 (IPC diciembre a diciembre, `inflacion_ipc_dic_dic`, datos/colombia_historico.json) |
| $P_t$ | Deflactor implícito del PIB (PIB nominal sobre real) | índice, 2015 = 1 | mayor que 0 | DANE: PIB corriente (`pib_corriente_dane_base2015`, desde 1975) sobre el real empalmado; 1970-1974 por empalmar con el IPC |
| $\ln q_t$ | Tipo de cambio real (log; sube cuando el peso se deprecia en términos reales) | log del índice | ±1 alrededor de su media | 0 en 1970 (normalización). La serie ITCR del Banco de la República está por bajar (`f15-banrep-suameca-api-rest`) |
| $u_t$ | Tasa de desempleo | % de la fuerza laboral | 2 a 25 (prueba de rango) | Sin dato nacional en 1970-1974: en esos años el empleo es el de la PWT y u se fija en 10,5 %, el de 1975 (supuesto de arranque); 10,5 % en 1975 (OIT vía WDI, `desempleo_nacional_estimado_ilo_banco_mundial`) |
| $\text{part}_t,\ \text{part}^V_t$ | Tasa de participación laboral de los nativos y de los migrantes venezolanos (M7 no tiene ecuación para ellas) | fracción de la población en edad de trabajar | 0,4 a 0,8 | Observadas: ENH (`dane-enh-anexos-1991-2000`), ECH (`dane-ech-2001-2006`) y GEIH; antes de 1991, la que implica el empleo de la PWT; la de los migrantes, por bajar de la GEIH. En escenarios, la última observada (palanca de M10) |
| $\{y_{g,t}\}_{g=1}^{20}$ | Ingreso por persona de los 20 grupos (decil × urbano o rural) | pesos constantes por persona | mayor que 0 | Sin dato antes de 1980. Arranca en 1980 (solo urbano) y 1992 (nacional) con los deciles del PIP (`f13-pip-colombia-pobreza-ingreso`); desde 2001, con microdatos (ECH y GEIH) |
| $A^{IA}_t$ | Desempleo atribuible a la IA: lo que ella agrega al desempleo, que se reabsorbe a la velocidad ν_u (M2.27) | puntos de la fuerza laboral | 0 a 6,5 | 0 hasta 2024 (la IA generativa llega en 2024 en M1); sin dato observado |

## Ecuaciones

Notación: t es el año; las razones van en % del PIB salvo que se diga otra cosa; «obs» es lo observado y «cf» el contrafactual; w es una cuña. El tipo dice si la ecuación es una identidad contable, una dinámica (con parámetros), una observación (cómo se compara con los datos), una decisión o una regla. El peldaño es el de la escalera de la arquitectura (1 dato o contabilidad, 2 efecto medido en Colombia, 3 en otro país, 4 dinámica calibrada, 5 sin efecto medido). Una ecuación vale lo que su insumo más débil: el peldaño que lleva cada una es el de su insumo más débil con cifra, y entre paréntesis se nombran los términos de otro peldaño; los de peldaño 5 quedan fuera de las cifras, del Shapley y de las medidas robustas (`docs/CHOQUES-MOTOR.md` §5.1). La marca «rec» en una entrada (por ejemplo V^rec) dice que llega por un enlace de conducta con el peso aleatorio de M2.28: v^rec = v⁰ + ω(v − v⁰), y en los términos en diferencias Δv^rec = ω Δv. Con σ = 0 y π = 0 (neutro) es la entrada sin marca; los enlaces contables nunca la llevan.

**Unidades.** Las tasas (i, π, π*, r*, r̄, r^dom y u) van en %, y el spread sp en puntos básicos, como en sus tablas; donde entran a un factor de crecimiento o a un logaritmo se dividen por 100, y el spread se divide por 100 para pasar a puntos cuando se suma a una tasa; así está escrito en cada ecuación. γ, el crecimiento del PIB nominal, es fracción. Los parámetros medidos en puntos porcentuales (β_N, m_C, m_F, β_D y β_AG) se dividen por 100 donde entran a una variable en log o en fracción. Los montos en pesos (subasta, acuerdos, gasto de emergencia, Ingreso Solidario, FEPC, renta petrolera) se pasan a % del PIB con el PIB nominal del año, P_tY_t. M2 calcula la producción y el capital en unidades de la PWT (US$ de 2021) y reporta el PIB en pesos constantes de 2015 con un factor de puente fijo de M0; la inversión pública de M3 entra en proporción a su valor observado, sin convertir unidades.

**Orden dentro del año.** M2 corre noveno, con lo que M1, M7, M5, M8, M3, M6, M4 y M11 ya decidieron ese año: (1) lee entradas; (2) PTF estructural y ciclo (M2.4-M2.6); (3) producción y desempleo (M2.1-M2.3: una ecuación en u, monótona); (4) acumulación y sectores (M2.7-M2.11); (5) inflación y deflactor (M2.22), que el sector externo y el fisco necesitan para pasar a nominal; (6) sector externo (M2.12-M2.14); (7) fisco: recaudo, renta petrolera, gasto, regla, fondo, deuda e intereses (M2.15-M2.21), con 2 o 3 vueltas al paso (2) si el impulso fiscal (m_F) está prendido; (8) distribución (M2.23-M2.25); (9) observación y cuñas (M2.26, M2.0); (10) salidas para M9 en el mismo año y para M1, M3, M4, M5, M6, M7 y M8 el año siguiente.

### Regla general

**M2.0 · Regla de cuñas: historia + Δ** · regla · peldaño 1

$$
x_t = f_x\!\left(\mathbf{s}_{t-1},\mathbf{z}_t;\theta\right) + w^x_t,\qquad w^x_t \equiv x^{\text{obs}}_t - f_x\!\left(\mathbf{s}^{\text{obs}}_{t-1},\mathbf{z}^{\text{obs}}_t;\theta\right),\qquad \Delta x_t = f_x\!\left(\mathbf{s}^{\text{cf}}_{t-1},\mathbf{z}^{\text{cf}}_t;\theta\right) - f_x\!\left(\mathbf{s}^{\text{obs}}_{t-1},\mathbf{z}^{\text{obs}}_t;\theta\right)
$$

Cada serie que M2 explica (PTF, capital, empleo, inversión privada, desempleo, inflación, tipo de cambio real, recaudo, renta petrolera, balance primario, deuda, participaciones sectoriales e ingreso de los grupos) se parte en lo que da su ecuación y una cuña w, la parte que el modelo no explica. Con las cuñas año a año la corrida base es la historia; un contrafactual cambia una palanca, conserva las mismas cuñas, y su efecto es la diferencia Δ. Con cuñas año a año la historia sale igual con cualquier valor de los parámetros, así que la calibración y la prueba de estructura se hacen con la cuña congelada en su promedio de 1970-2005; cada Δ se publica también con cuña proporcional y congelada. Desde el 8-dic, las entradas que llegan de otros motores por un enlace de conducta (no contable) entran con un peso aleatorio alrededor de 1 (M2.28, operador A1); con la dispersión en cero es el acople de hoy, y base y contrafactual comparten los sorteos.

### Bloque A · Producción, empleo y productividad

**M2.1 · Producción** · identidad · peldaño 1

$$
Y_t = Y_{2021}\,A_t\left(\frac{K^s_t}{K^s_{2021}}\right)^{\alpha_t}\left(\frac{L_t}{L_{2021}}\right)^{1-\alpha_t},\qquad L_t = h_t\,E_t\,H_t,\qquad \alpha_t = 1-\tfrac12\left(\Lambda_t+\Lambda_{t-1}\right),\qquad \ln A_t = \ln\bar A_t + c_t
$$

El PIB real sale del capital, de las horas trabajadas corregidas por educación y de la productividad, normalizados al año base de la PWT (2021) para que las unidades cierren: A es el índice de PTF de la PWT (`rtfpna`, encadenado de Törnqvist, 2021 = 1), K^s son los servicios del capital que queda en pie en el año (K − D, M2.7) y L son las horas efectivas. Con esa normalización el residuo difiere de `rtfpna` en menos de 2,2 % en log (máximo en 1977); sin ella, A saldría entre 1,20 y 1,44 (cálculo del verificador). La participación del capital α es 1 menos la del trabajo Λ de la PWT 11.0 (en Colombia α ≈ 0,53; antes de 1992 es extrapolación, bandera 2). La productividad medida tiene una parte estructural Ā y una cíclica c. En modo observado define A como residuo, igual que la PWT. Variantes de estructura: CES y α = 0,30 (Cárdenas 2001).

**M2.2 · Empleo, fuerza laboral y horas** · identidad · peldaño 1

$$
E_t = \left(1-\frac{u_t}{100}\right)N^L_t\,e^{w^E_t},\qquad N^L_t = \text{part}_t\,PET_t + \text{part}^V_t\,M^{V,PET}_t,\qquad H_t = H^{\text{obs}}_t
$$

Los ocupados son la fuerza laboral menos los desempleados. La fuerza laboral es la participación por la población en edad de trabajar: la de los nativos (PET, que da M7 por área) y la de los migrantes venezolanos en edad de trabajar (del stock nacional de M1). Las dos tasas de participación son estado de M2, porque M7 no tiene ecuación para ellas: en la historia, las observadas (ENH, ECH y GEIH; antes de 1991, la que implica el empleo de la PWT); en escenarios, la última observada o la palanca de M10. Así los migrantes se cuentan una sola vez. La cuña w^E hace que el empleo coincida con el de la PWT, con que se mide la PTF. De 1970 a 1974 no hay desempleo nacional: el empleo es el de la PWT y u se fija en el de 1975 (supuesto de arranque). Las horas por ocupado son las observadas de la PWT; los choques de corto plazo no las mueven, actúan en el ciclo c.

**M2.3 · Desempleo (ley de Okun con ancla fija)** · dinámica · peldaño 4 (5: el paso de la IA al desempleo, que es supuesto)

$$
u_t = u_{t-1} + \nu_u\left(u^{*}-u_{t-1}\right) - \kappa_u\left(100\,\Delta\ln Y_t - \bar g_t\right) + 100\,\sigma_{IA}\,\Delta F^{IA,\text{rec}}_t\left(1-\frac{u_{t-1}}{100}\right) - \beta^{mig}_e\,\Delta s^{mig,\text{rec}}_t\,\nu^{\text{baja}}_t + w^u_t,\qquad \bar g_t = 100\left(\tau^{(t-1)}_{t-1}-\tau^{(t-1)}_{t-2}\right)
$$

El desempleo sube cuando el PIB crece menos que su tendencia ḡ y vuelve a su ancla u* a la velocidad ν_u. La tendencia τ^(t−1) es la del filtro HP (λ = 100) aplicado a ln Y desde 1950 (PWT) hasta el año anterior, y ḡ es su pendiente final: solo usa el pasado, sigue al propio PIB del modelo y es el mismo filtro que da la brecha ŷ de M2.18. Con u* fijo hay un solo punto de reposo (u = u* cuando el PIB crece a su tendencia); el promedio móvil de diez años de la versión anterior dejaba cualquier u como punto fijo. u* es la media de 1976-2005 (11,3 %) en la calibración y la bóveda, y la de 2016-2025 (10,5 %) en los escenarios (OIT vía WDI). Dos choques entran aquí: el empleo que sustituye la IA, 100·σ_IA·ΔF^IA·(1 − u/100), y el desempleo de los nativos de baja calificación por la llegada de migrantes, −β^mig_e·Δs^mig·ν^baja, con ν^baja la parte de la fuerza laboral de baja calificación (GEIH, por bajar). Los desplazados pasan al desempleo y la economía los reabsorbe a la velocidad ν_u (supuesto: el ritmo no está medido). Como el PIB depende del empleo y el empleo del desempleo, el año se resuelve con una ecuación en u monótona y de raíz única (artificios). Con esta especificación y datos de 1976-2005, κ_u = 0,54 (e.e. 0,11) y ν_u = 0,19 (0,08), con u* implícito de 10,5 % (cálculo propio indicativo); κ_u y ν_u son libres y se calibran con el patrón 9. La prueba de rango exige 2 ≤ u ≤ 25.

**M2.4 · PTF estructural con canales** · dinámica · peldaño 3 (β_V y β_τ: 2; 5: θ_IA)

$$
\ln\bar A_t = \ln\bar A_{t-1} - \beta_V\,\Delta\ln V^{\text{rec}}_t + \beta_\tau\,s^M_t\,\Delta\chi_t + \theta_G\,\Delta\ln G^{E,\text{rec}}_t - \alpha_t\,\frac{G^C_t}{K_t}\,\Delta\ln G^C_t + (1-\alpha_t)\,\Delta\!\left(\psi^S_t+\psi^C_t\right) + \sum_i s_{i,t}\,\Delta\ln A^{\text{choq}}_{i,t} + \theta_{IA}\,\Delta F^{IA,\text{rec}}_t + w^A_t
$$

La productividad estructural cambia por los canales con efecto en el banco: la violencia (tasa de homicidios V, de M4); la selección de empresas por la apertura (χ es la fracción de la rebaja de aranceles de 1984 a 1992-1998 que está en vigor, pesada por la participación de la manufactura del año: con χ constante el término es cero aunque cambie s^M); el capital público efectivo, con la elasticidad total θ_G de Bom y Ligthart menos lo que el capital público ya aporta dentro de K (α·G^C/K ≈ 0,06 en 1970): si todo lo invertido se vuelve útil el efecto total es θ_G, y si todo se fuga es cero; las instituciones y la confianza (M2.5); los choques sectoriales de M2.11 (saltos tecnológicos y roya), pesados por la participación de cada sector; y la IA, con θ_IA por unidad de adopción (sin evidencia). Lo que no explican lo absorbe la cuña w^A, que se calcula después de los canales; su promedio de 1970-2005 es la deriva de la prueba de estructura. Antes de 2000 no hay ejecución ni fuga observadas: G^E = G^C en la base y la fuga se recorre en su rango de sensibilidad (M3). La regresión de Cárdenas trae también un término del Gini (−0,75); no entra en la base, porque cerraría un círculo entre distribución y productividad sin identificación: queda como variante.

**M2.5 · Efectos de nivel con rampa: instituciones y confianza** · dinámica · peldaño 3 (5: el canal de la confianza, porque H_C es supuesto)

$$
\psi^S_t = \beta_S\sum_{s\le t}\min\!\left(\frac{t-s+1}{H_S},1\right)\Delta S^{\text{rec}}_s,\qquad \psi^C_t = \beta_C\sum_{s\le t-1}\min\!\left(\frac{t-s}{H_C},1\right)\Delta\Theta^{\text{rec}}_s,\qquad \left|\sum_{s\le t}\Delta S_s\right|\le \Delta S^{\max}
$$

Un cambio en la capacidad estatal S (en desviaciones estándar del WGI entre países, desde M4 con el puente de M0) o en la confianza interpersonal Θ (en puntos, desde M6) sube el ingreso de largo plazo según estudios entre países, pero ese nivel llega despacio: el efecto crece en línea recta hasta completarse en H años. La confianza llega de M6 con un año de rezago, así que su rampa empieza el año siguiente al cambio. En la PTF entra multiplicado por (1 − α), porque los estudios miden el ingreso total y el capital responde solo. El cambio acumulado de capacidad se acota a lo que recorrió Colombia en el índice de Hanson y Sigman de 1970 a 2015 (de −0,156 a 0,618, `hanson-sigman-state-capacity`), pasado a DE con el puente de M0, y se avisa si ψ sale de ±0,5: con β_S = 0,55, +1 DE ya da 0,55. Los dos canales no se suman en la misma corrida: el efecto directo de la confianza desaparece al controlar por calidad jurídica (Björnskov y Méon, vía T09).

**M2.6 · Ciclo: suma de los términos de choque de corto plazo** · dinámica · peldaño 4 (β_N: 2; β_T: 3; β_D y c_P: 1; m_C: 4; 5, fuera de las cifras: m_F, ζ_X, ρ_N y las referencias de exposición)

$$
\begin{aligned} c_t &= \beta_T\,\frac{(X/Y)_t}{(X/Y)_{\text{ref}}}\,\ln\frac{TOT^{\text{rec}}_t}{TOT^{\text{tend}}_t} + c^N_t + c^D_t + \frac{m_C}{100}\,\bar R^{\text{rec}}_t - c_P\,I^{\text{paro,rec}}_t + \zeta_X\,\frac{X^{(p),\text{rec}}_t-\bar X^{(p)}_t}{P_tY_t/e_t} - \frac{m_F}{100}\,\Delta pb_t + \nu_c\left(\Delta\ell^{h}_t-\Delta\ell^{h,\text{ref}}_t\right)^{\text{rec}} + \nu_H\left(\ln p^H_t-\ln p^{H,\text{ref}}_t\right)^{\text{rec}}\\ c^N_t &= \rho_N\,c^N_{t-1} + \frac{\beta_N(k^{\text{rec}}_t)}{100}\,\frac{s^{\text{agro}}_t}{s^{\text{agro}}_{\text{ref}}},\qquad c^D_t = -\frac{\beta_D}{100}\,\text{daño}^{\text{rec}}_t + \alpha_t\ln\frac{K_t}{K_t-D^s_t}\\ \ln TOT^{\text{tend}}_t &= \tfrac{1}{10}\sum_{j=1}^{10}\ln TOT_{t-j},\qquad \bar X^{(p)}_t = \tfrac13\sum_{j=1}^{3}X^{(p)}_{t-j} \end{aligned}
$$

El ciclo de la productividad medida suma los choques de corto plazo. Los términos de intercambio cuentan sobre su tendencia (la media de los diez años anteriores, que solo usa el pasado), con el efecto escalado por la apertura del año frente a la media de la muestra del estudio (1994-2011, por calcular). El Niño cuenta según la categoría del pico del ONI que da M1 (moderado, fuerte o extremo), escalado por el peso del agro frente al del periodo del estudio (por fijar: el original no se leyó), con su memoria ρ_N; La Niña no tiene término propio: entra por el daño de sus inundaciones. En un desastre el capital destruido ya falta en la producción del año (M2.7), y el término α ln(K/(K − D^s)) devuelve la parte del desastre súbito para que el primer año dé la pérdida medida, −β_D·daño (las pérdidas de fondo de los eventos menores actúan como más depreciación, sin compensación); desde el segundo año pesan el capital que falta y la reconstrucción. Siguen el rigor del aislamiento, los paros nacionales, la caída de las exportaciones a un socio que se cierra frente a su promedio de los tres años anteriores, en dólares sobre el PIB nominal en dólares (el efecto se apaga cuando el promedio alcanza el nuevo nivel) y el impulso del balance primario Δpb con el multiplicador m_F (sin estudio en el catálogo). Los parámetros medidos en puntos se dividen por 100 para pasar a log. El impulso del mismo año cierra un lazo con el fisco (pb depende de ŷ y del recaudo): el punto fijo es una contracción si m_F·max(ρ_y, ηR/100) < 1, es decir, m_F < 2,8 con los extremos de este documento, y esa cota se exige en el muestreo. En historia + Δ solo importan las diferencias de cada término.

### Bloque B · Acumulación y sectores

**M2.7 · Capital total** · identidad · peldaño 1

$$
K_{t+1} = (1-\delta_t)\left(K_t-D_t\right) + \iota^K_t\,Y_t + w^K_t,\qquad \iota^K_t = \iota_t+\iota^G_t,\qquad D_t = D^s_t + \frac{\Delta^{\text{men}}_t}{100}\,Y_t,\quad D^s_t = \frac{\text{daño}_t}{100}\,Y_t,\qquad \iota^G_t = \iota^{G,\text{obs}}_t\,\frac{I^{G}_t}{I^{G,\text{obs}}_t}
$$

El capital del año siguiente es el que quedó en pie este año, depreciado, más la inversión, más una cuña. La inversión está en las unidades del acervo de la PWT: en la historia, ι^K ≡ [K_{t+1} − (1 − δ)K_t]/Y_t, que en 1970 es 0,345 del PIB con δ = 0,0492, frente a una FBKF corriente de 0,180 (el precio relativo de los bienes de capital explica la diferencia; cálculo propio), repartida entre privada (ι, M2.9) y pública (ι^G) con la parte pública de la FBKF nominal del DANE. Con la FBKF corriente y δ = 0,0492, el acervo simulado caía a 62 % del de la PWT en 1990 y K/Y bajaba de 3,5 a 2,8 hacia 2066 (cálculo del verificador): por eso la inversión va en las unidades del acervo. Un contrafactual de inversión pública mueve ι^G en proporción a la inversión ejecutada que da M3 (I^G), sin convertir pesos a dólares de la PWT. Los desastres súbitos (D^s, con el daño de M1 en % del PIB) y los eventos menores (Δ^men, de M1) destruyen capital dentro del año, y la producción ya usa K − D (M2.1). La cuña w^K reproduce el acervo de la PWT, que no descuenta los desastres; en escenarios es cero. Prueba: en la corrida neutra de 2026-2040, K/Y termina dentro de ±5 % de su valor inicial. δ es la de Cárdenas hasta bajar la depreciación año por año de la PWT (`delta`, que no está en datos/pwt_maddison.json).

**M2.8 · Capital público al costo y efectivo** · identidad · peldaño 1 (la fuga φ es una cota de M3, en rango de sensibilidad)

$$
G^C_{t+1}=(1-\delta_G)\,G^C_t + I^G_t,\qquad G^E_{t+1}=(1-\delta_G)\,G^E_t+I^{\text{ef}}_t,\qquad I^G_t = \iota^G_t\,Y_t,\qquad I^{\text{ef}}_t = \frac{I^{\text{ef,M3}}_t}{I^{G\text{,M3}}_t}\,I^G_t,\qquad \mathcal{E}_t = \frac{G^E_t}{G^C_t}
$$

Lo gastado no es lo construido. M3 es dueño de la inversión pública ejecutada y de la efectiva, con su cota por la fuga φ; M2 no recalcula ejecución ni fuga: acumula dos acervos, el de lo gastado (G^C, que ya está dentro de K) y el de lo útil (G^E), y pasa la razón efectiva/ejecutada de M3 a las unidades de la PWT. Antes de 2000 no hay ejecución observada: se toma lo apropiado como ejecutado y la fuga en su rango de sensibilidad (0 en la base). ℰ = G^E/G^C es un indicador de salida; la PTF usa los dos acervos (M2.4).

**M2.9 · Inversión privada** · dinámica · peldaño 2 (5: ν_r, ν_U y el previo de κ_I)

$$
\ln \iota_t = \ln \iota_{t-1} + \kappa_I\left(\ln \iota^*_t-\ln \iota_{t-1}\right) + w^\iota_t,\qquad \ln \iota^*_t = \ln\bar\iota - \nu_V\ln\frac{V^{\text{rec}}_t}{\bar V} - \nu_r\left(r^*_t + \frac{\mathit{sp}_t}{100} - \pi^*_t - \bar r\right)^{\text{rec}} - \nu_U\,IER^{\text{rec}}_t + \frac{\nu_L}{\bar\iota}\left(\Delta\ell^{f}_t-\Delta\ell^{f,\text{ref}}_t\right)^{\text{rec}} + \frac{\nu_N}{\bar\iota}\left(\frac{N_t-N^{\text{ref}}_t}{\hat Y_t}\right)^{\text{rec}}
$$

La tasa de inversión privada ι (en las unidades del acervo de la PWT) se acerca cada año a un objetivo que baja con la violencia, con el costo real del financiamiento externo (tasa de EE. UU. más el spread, que llega en puntos básicos, menos la inflación de EE. UU., todo en puntos porcentuales) y con la inestabilidad de las reglas (índice IER de M1). ῑ, V̄ y r̄ son las medias de 1970-2005: normalizaciones que no cambian Δ, porque la ecuación es lineal en logaritmos. La respuesta a la violencia ν_V se deriva para que la parte del daño de la violencia que pasa por menos capital sea de 10 % a 28 % (Vargas 2003; Rubio 1995); las respuestas al costo del capital y a la inestabilidad de las reglas no tienen estudio colombiano y no dan cifra. La velocidad κ_I lleva un previo marcado sin evidencia hasta estimarla. Los términos de intercambio no entran aquí: su efecto total en el PIB (M2.6) ya incluye la inversión, y contarlos dos veces sería doble conteo.

**M2.10 · Cambio estructural: demanda no homotética (Comin, Lashkari y Mestieri 2021)** · dinámica · peldaño 4

$$
\omega_{i,t} = \Omega_i\left(\frac{C_t^{\epsilon_i}\,p_{i,t}}{E_t}\right)^{1-\sigma},\qquad \sum_{i\in\{A,M,S\}}\omega_{i,t}=1,\qquad \ln\frac{\omega_{i,t}}{\omega_{M,t}} = (1-\sigma)\ln\frac{p_{i,t}}{p_{M,t}} + (\epsilon_i-1)\left[(1-\sigma)\ln\frac{E_t}{p_{M,t}}+\ln\omega_{M,t}\right] + \vartheta_i + w^{\omega}_{i,t}
$$

La parte del gasto no minero que va al agro (A), la manufactura (M) y los servicios (S) depende de los precios relativos (σ < 1: se complementan) y del ingreso real C: con más ingreso cae la parte del agro (ε_A < 1) y sube la de servicios (ε_S > 1), aunque los precios no cambien. E es el gasto nominal no minero por habitante (valor agregado no minero a precios corrientes sobre la población); C es el índice de consumo real que hace que las tres partes sumen 1, y se despeja cada año de esa condición; Ω_i y ϑ_i = ln(Ω_i/Ω_M) son constantes que fijan las partes del año base. La segunda forma es la que se estima, con ε_M = 1. Identificación: σ se calibra con la variación de los precios relativos (deflactores sectoriales del DANE); ε_A, con la pendiente del agro frente a la manufactura; ε_S, con la de servicios y minería frente a la manufactura (WDI, 1970-1999). La caída del agro de 25 % a 13 % la reproducen muchas combinaciones (una cresta), así que se publica la cresta y no un punto. Se aplica al valor agregado no minero, una simplificación: el sistema es de gasto de consumo y la diferencia (exportaciones e inversión por sector) queda en la cuña. Minería e hidrocarburos van aparte, como enclave que fijan los precios mundiales y la producción observada.

**M2.11 · Agregación de choques sectoriales** · identidad · peldaño 3 (ℓ de la roya: 2; Δ_k es análogo histórico: 3)

$$
\Delta\ln\bar A_t\Big|_{\text{choques}} = \sum_i s_{i,t}\,\Delta\ln A^{\text{choq}}_{i,t},\qquad \Delta\ln A^{\text{choq}}_{i,t} = \sum_{k\in i}\Delta\Xi_{k,t} + \Delta\ln A^{\text{roya}}_{i,t},\qquad \Delta\Xi_{k,t} = \Delta_k\,\Delta\varpi^{\text{rec}}_k(t),\qquad s_{i,t} = \frac{VA_{i,t}}{Y_t}
$$

Un choque que mueve la productividad de un sector (una semilla, la roya, la apertura en la manufactura) mueve la del país según el peso del sector en el valor agregado (teorema de Hulten). Ξ_k es el nivel de productividad que deja el salto tecnológico k, con el avance ϖ_k que da M1; A^roya es la pérdida del café dentro del agro, en nivel (cruce de tecnología): cuando la roya pasa, el nivel vuelve. Ignora los encadenamientos entre sectores; la variante con pesos de Domar usa la matriz insumo-producto del DANE.

### Bloque C · Sector externo

**M2.12 · Términos de intercambio: índice de M1 y su descomposición por producto** · identidad · peldaño 1

$$
\Delta\ln TOT^{(M2)}_t = \sum_{j\in\{\text{café},\,\text{petróleo},\,\text{carbón},\,\text{oro}\}} \tfrac12\left(\sigma^X_{j,t}+\sigma^X_{j,t-1}\right)\Delta\ln\frac{P_{j,t}}{P^M_t}
$$

Los términos de intercambio son el precio de lo que Colombia vende frente al de lo que compra. El dueño del índice es M1 (lo llama TI); M2 lo lee para el ciclo y el ingreso nacional. Esta descomposición, con el peso de cada producto en las exportaciones (σ^X; el café pesaba 64 % en 1970 y los combustibles 57 % en 2010) y el resto de las exportaciones valorado al precio de las importaciones, sirve para repartir el efecto por producto (renta petrolera, impuesto al café) y como contraste con el índice de M1 y el del WDI. Va encadenada (Törnqvist): un índice en niveles con pesos que cambian se movería por composición aunque los precios no cambien. Los pesos salen de las exportaciones por producto que trae M1.

**M2.13 · Ingreso nacional disponible** · identidad · peldaño 1

$$
Y^N_t = Y_t + TT_t + REM_t - RF_t,\qquad TT_t = X^{b}_t\left(\frac{TOT_t}{TOT_b}-1\right),\qquad REM_t = \frac{rem_t}{100}\,Y_t,\qquad RF_t = \frac{rf_t}{100}\,Y_t
$$

Lo que pueden gastar los colombianos no es el PIB: suma la ganancia o pérdida por los términos de intercambio, las remesas y resta la renta neta que se va al exterior. TT está en nivel, como el ajuste del WDI: las exportaciones a precios del año base b valoradas con los términos de intercambio frente a los de ese año, sin acumular cambios. Las remesas y la renta neta al exterior llegan en % del PIB corriente (rem y rf; WDI vía M1) y se pasan al PIB real con esa razón. Y^N es bruto (incluye la depreciación y los impuestos indirectos), como en el WDI. Es la masa que reparte el bloque de distribución, donde las remesas entran una sola vez (M2.23).

**M2.14 · Tipo de cambio real y nominal (corrección de error)** · dinámica · peldaño 5 (la relación nominal-real, Δ ln e, es contabilidad de peldaño 1; todos los coeficientes del tipo de cambio real están por estimar)

$$
\Delta\ln q_t = -a_T\,\Delta\ln TOT^{\text{rec}}_t - a_F\,\Delta\mathcal{F}^{\text{exo,rec}}_t - a_E\left(\ln q_{t-1}-\ln\bar q_{t-1}\right) + w^q_t,\qquad \ln\bar q_t = q_0 - b_T\ln TOT^{\text{rec}}_t - b_F\,\mathcal{F}^{\text{exo,rec}}_t,\qquad \Delta\ln e_t = \Delta\ln q_t + \ln\!\left(1+\frac{\pi_t}{100}\right) - \ln\!\left(1+\frac{\pi^*_t}{100}\right)
$$

El peso se aprecia en términos reales (q baja) cuando suben los términos de intercambio o entran más divisas, y vuelve a un equilibrio q̄ que también se mueve con ellos: una bonanza permanente cambia el equilibrio y no solo el impacto. Todos los coeficientes son mayores o iguales que 0, y el signo menos de a_F hace que más divisas aprecien el peso. ℱ^exo son los flujos que el país no decide (inversión extranjera, remesas y renta petrolera, en % del PIB); la renta ilegal que estima M4 (ℱ^ilegal) es una estimación del propio proyecto, no un dato: queda fuera de la estimación y se prueba aparte, como exploración. Los coeficientes se estiman por corrección de error con el ITCR de 1970-2005 (por bajar); hasta entonces son «sin evidencia». Como contraste de orden de magnitud, los términos de intercambio explican ≈ 1 % de la varianza del tipo de cambio real en 2001-2016 (Oviedo y Sierra 2019, FAVAR, vía T07). La tasa nominal e sale del real y de la diferencia de inflaciones, y mueve la deuda externa en M2.20. Prueba de signo: una bonanza sintética (términos de intercambio +20 %) debe apreciar el peso.

### Bloque D · Fisco del GNC y deuda

**M2.15 · Recaudo por impuesto** · identidad · peldaño 2 (5: ε^B)

$$
R_{j,t} = \tau_{j,t}\,B_{j,t}\left(1-ev_{j,t}\right),\qquad \ln B_{j,t} = \ln B_{j,t-1} + \Delta\ln\!\left(P_{t-\ell_j}Y_{t-\ell_j}\right) + \frac{\eta-1}{100}\,\Delta\hat y_{t-\ell_j} - \varepsilon^B\,\frac{\Delta\tau_{j,t}}{\bar\tau_j} + w^B_{j,t},\qquad R_t = \frac{100}{P_tY_t}\left(\sum_j R_{j,t} + R^{\text{pet}}_t + R^{\text{único}}_t\right)
$$

El recaudo de cada impuesto j (renta, IVA, comercio exterior y otros) es tarifa por base potencial por la parte que no se evade. La base crece con el PIB nominal (la de renta, con el del año anterior, ℓ = 1, porque se declara sobre el año anterior; las demás, con el del mismo año, ℓ = 0) y, en el ciclo, con elasticidad η: η solo actúa sobre los cambios de la brecha ŷ, así que en el largo plazo la base guarda su razón con el PIB y el recaudo sobre el PIB tiene punto fijo (con η = 1,77 aplicado siempre pasaría de 14,7 % a 28,8 % del PIB en 15 años con un crecimiento nominal de 6 %: cálculo del verificador). Una tarifa más alta encoge la base con ε^B, en forma lineal (Δτ/τ̄, que existe aunque el impuesto sea nuevo), con ε^B ≤ 1 para no entrar sin evidencia a la zona en que subir la tarifa baja el recaudo. La evasión llega de M6, que es también el dueño del efecto de la factura electrónica (la evasión del IVA baja con ella, M6.8): M2 no lo suma otra vez en la base. Antes de 2005 la evasión no tiene serie (M6): ev_j queda constante y el cambio queda en la cuña de la base, así que los Δ de las reformas anteriores a 2005 salen con calidad baja. Las tarifas llegan de las reformas (M5) y de las reglas vigentes (M1). Los ingresos de una vez (subastas de espectro) van aparte, en R^único. Los recaudos van en pesos corrientes y R, el total, en % del PIB nominal. En modo observado la base sale por despeje del recaudo de la DIAN.

**M2.16 · Renta petrolera del GNC** · dinámica · peldaño 2

$$
R^{\text{pet}}_t = \kappa^{\text{pet}}_t\,Q^{\text{oil}}_t\,e_t\left(\frac{P^{\text{oil,rec}}_{t-1}}{P^{\text{oil}}_{\text{ref}}}\right)^{\theta_p},\qquad \ln\kappa^{\text{pet}}_t = \ln\kappa^{\text{pet}}_{t-1} + w^{\text{pet}}_t
$$

R^pet es el componente exportador de los dividendos que Ecopetrol transfiere al GNC (en pesos corrientes; en las identidades, sobre el PIB nominal). Sigue al precio implícito de exportación del año anterior (en dólares por barril) con elasticidad θ_p, y a la cantidad y la tasa de cambio con elasticidad 1 (parte mecánica). El estudio no separó el efecto de la cantidad, así que puede haber doble conteo: la variante sin Q·e va en la sensibilidad. Va en niveles, así que si la producción se acaba la renta va a cero sin el −∞ del logaritmo; κ^pet es el nivel que cierra con lo observado. El componente de ventas internas de los dividendos y el impuesto de renta de las petroleras quedan en «otros» y en «renta» de M2.15, sin canal propio del precio del crudo (sin evidencia); las regalías no son del GNC: van al SGR (M3). Es el canal fiscal de las bonanzas y de las caídas del petróleo.

**M2.17 · Gasto primario: rígido por componente, flexible y de choque** · identidad · peldaño 1 (5: c_mig, por g^mig)

$$
g^{\text{prim}}_t = \underbrace{\sum_{c\in\mathcal C} g^{c}_t}_{g^{\text{rig}}_t} + g^{\text{flex}}_t + g^{\text{choq}}_t,\qquad \mathcal C=\{\text{SGP},\text{pensiones},\text{salud},\text{personal},\text{FEPC},\text{vigencias futuras},\text{acuerdos},\text{migración},\text{otros}\},\qquad g^{\text{choq}}_t = g^{\text{emer}}_t + TR^{\text{IS}}_t,\qquad \varrho_t = \frac{g^{\text{rig}}_t + int_t}{g^{\text{prim}}_t + int_t},\qquad int_t = \frac{i_t}{100}\,\frac{b_{t-1}}{1+\gamma_t}
$$

El gasto primario es la suma de componentes que fijan la Constitución, las leyes, los contratos y los acuerdos, más un gasto flexible y un gasto de choque. Cada componente rígido sigue su regla del registro ADICO de M1: el SGP como fracción de los ingresos corrientes de la Nación (con sus topes de 2001 y 2007 y la meta de 39,5 % del Acto Legislativo 03 de 2024), pensiones, salud y personal con su indexación, el FEPC con la brecha de precios (g^FEPC = ψ_FEPC·max(0, P^Brent − P^local), en billones, y 0 antes de que existiera el fondo, año por verificar), las vigencias futuras comprometidas, los acuerdos con movimientos (g^acu, cruce de ideas) y la atención de migrantes (g^mig). El gasto y las transferencias de emergencia (g^emer, TR^IS) van aparte, en g^choq, porque la regla los trata distinto (M2.18). Los montos en pesos se pasan a % del PIB con el PIB nominal del año, P_tY_t. La rigidez ϱ es la parte inflexible del gasto total con intereses, la misma definición del CARF (87,3 % a 90,6 % observado en 2019-2025; 86,6 % y 90,7 % proyectados para 2026 y 2027; T03). Los intereses salen de la tasa efectiva.

**M2.18 · Balance primario: reacción fiscal estimada y regla fiscal** · decisión · peldaño 2 (la regla legal es peldaño 1; 5: Δρ^estr y s_R; pb^ancla y κ_R, por leer en la ley)

$$
\begin{aligned} pb^*_t &= \begin{cases}\rho_0 + \left(\rho_b + \Delta\rho^{\text{estr}}\,\mathbf 1[\text{estrés}_t]\right) b_{t-1} + \rho_y\,\hat y_t + \rho_T\,tt_t - (1-s_R)\,g^{\text{choq}}_t + w^{pb}_t, & t\le 2011\\[4pt] \mathcal R_t\!\left(b^{n}_{t-1}\right) + \dfrac{\eta\,R_t\,\hat y_t}{100} + \left(R^{\text{pet}}_t-R^{\text{pet,LP}}_t\right) - d_t - \mathbf 1[\text{escape}_t]\,(1-s_R)\,g^{\text{choq}}_t, & t\ge 2012\end{cases}\\[6pt] \mathcal R_t(b) &= \begin{cases} int_t - \bar d^{\,1473}_t, & 2012\le t\le 2021\\ \underline{pb}^{\,\text{trans}}_t, & 2022\le t\le 2025\\ \left[1-\Lambda(b)\right]\left[pb^{\text{ancla}}+\kappa_R\,(b-\bar b)\right] + \Lambda(b)\,\underline{pb}, & t\ge 2026\end{cases}\qquad \Lambda(b) = \frac{1}{1+e^{-(b-b^{\max})/0{,}5}}\\[6pt] g^{\text{flex}}_t &= \max\!\left\{\underline g^{\,\text{flex}}_t,\ R_t - g^{\text{rig}}_t - g^{\text{choq}}_t - pb^*_t\right\},\qquad \hat y_t = 100\left(\ln Y_t - \tau^{(t)}_t\right) \end{aligned}
$$

Antes de la regla (hasta 2011), el balance primario responde a la deuda del año anterior, a la brecha del producto ŷ y a la ganancia de intercambio tt, con coeficientes estimados en 1971-2005 (Bohn 1998), y el gasto de emergencia sube el déficit en la parte que no se reasigna. La brecha ŷ es la del filtro HP unilateral (λ = 100) sobre ln Y desde 1950, el mismo de M2.3: así el motor la puede calcular cada año (con el filtro de dos lados cambian los coeficientes: ver ρ_y). Esa rama es inestable cuando el costo real de la deuda, r_eff = (i − γ)/(1 + γ), supera a ρ_b: la deuda tiene un solo punto fijo, b* = −ρ_0/(ρ_b − r_eff), que repele si ρ_b < r_eff, y con ρ_b ≈ 0 no hay deuda estable en cuanto r_eff > 0. Por eso solo se usa para la historia anterior a la regla, nunca para extrapolar. Desde 2012 el objetivo es el de la regla legal, con tres tramos: (1) 2012-2021, Ley 1473 original: déficit estructural total máximo d̄^1473 de 2,3 % del PIB en 2014, 1,9 % en 2018 y 1,0 % desde 2022 (senda lineal entre esos puntos y el de 2014 para 2012-2013, supuesto), que en balance primario es int − d̄; (2) 2022-2025, Ley 2155: pisos transitorios del balance primario neto estructural; (3) desde 2026, un balance mínimo que sube con la deuda neta del año anterior hasta el límite de 71 % y un piso de 1,8 % del PIB por encima del límite. El nivel en el ancla y la pendiente del tramo (3), pb^ancla y κ_R, están en el art. 5 reformado, cuya fórmula salió ilegible en la copia que se leyó (T10): hay que tomarlos del texto oficial antes de E1. El paso al piso se suaviza con una logística de medio punto de ancho, para que Δ sea continuo cerca de 71 % (convención de cómputo, no de la ley). A ℛ se suman el ciclo económico (ηRŷ/100) y el petrolero (R^pet − R^pet,LP, con el precio de largo plazo del comité de la regla en la historia y la media de los diez años anteriores en escenarios), menos el desvío persistente d. Con el piso hay un umbral: por encima de b† = (pb_piso − d)/r_eff la deuda crece sin freno aunque se cumpla el piso; con d = 0, b† es 90 % si r_eff = 2 % y 180 % si es 1 %; con el desvío de 2024 (d = 1,5), 30 % con r_eff = 1 %, debajo del límite. Se publica b† y la fracción del ensamble que lo cruza. Con cláusula de escape (observada en 2020-2021 y 2025-2027; en escenarios la activa M2 con las causales de la ley, por tres años como máximo, supuesto, y se la pasa a M1 para el registro), la meta se relaja en el gasto de choque que no se reasigna; no se vuelve a la rama estimada, que daría una meta más austera que la legal. El gasto flexible se ajusta para cumplir el objetivo sin bajar de su piso, g̲^flex = (1 − ϱ^max)(g^prim + int), la parte flexible más baja que se ha visto (supuesto); si no alcanza, el desvío queda en el balance.

**M2.19 · Fondo de ahorro de bonanzas** · regla · peldaño 1

$$
F_t = F^{\text{obs}}_t + F^B_t,\qquad F^B_t = \max\!\left\{0,\ \Gamma_t F^B_{t-1} + s^B\max\!\left(0,\ R^{\text{com}}_t-\bar R^{\text{com}}_t\right) - \min\!\left(\Gamma_t F^B_{t-1},\ \max\!\left(0,\ \bar R^{\text{com}}_t-R^{\text{com}}_t\right)\right)\right\},\qquad \Gamma_t = \frac{1+i_t/100}{1+\gamma_t},\qquad R^{\text{com}}_t = \frac{100}{P_tY_t}\left(R^{\text{pet}}_t + \frac{\tau^{\text{café}}_t}{100}\,e_t\,X^{\text{café}}_t\right)
$$

En la historia el fondo es el observado (FAEP desde 1995 y FAE del SGR desde 2012, por bajar). La palanca s^B agrega encima un fondo F^B: guarda la fracción s^B de la renta de materias primas del GNC (la renta petrolera de M2.16 y el impuesto ad valorem a las exportaciones de café, con la tarifa de la regla de M1, las dos en pesos corrientes y llevadas a % del PIB) que pase de su referencia R̄^com (promedio de los ocho años anteriores, convención que fija quien define el contrafactual) y la devuelve cuando la renta cae. El retiro no pasa del saldo ya capitalizado, así que el fondo nunca queda negativo (con inflación alta Γ < 1, como en 18 de los 20 años de 1980-1999, el retiro sobre el saldo sin capitalizar lo dejaba negativo: cálculo del verificador). Lo ahorrado no se gasta, así que sube el balance primario. Es la palanca de diez de los contrafactuales de las fichas de plan (ahorroBonanza). Supuesto: el fondo rinde lo mismo que cuesta la deuda. s^B es una palanca de diseño: sus cifras vienen de la regla de ahorro de las regalías, que es otra base; aplicada al GNC es una analogía.

**M2.20 · Deuda** · identidad · peldaño 1

$$
b^{n}_t = \frac{1+i_t/100}{1+\gamma_t}\,b^{n}_{t-1} + \frac{\sigma^{fx}_{t-1}\,b_{t-1}}{1+\gamma_t}\left(\frac{e_t}{e_{t-1}}-1\right) - pb_t + a^{\text{resc}}_t + a_t,\qquad b_t = b^{n}_t + F_t = b^{M}_t + b^{\text{mer}}_t,\qquad b^{M}_t = \frac{b^{M}_{t-1}}{1+\gamma_t}\,\frac{e_t}{e_{t-1}} + \frac{100\,e_t\left(\text{des}^M_t-\text{am}^M_t\right)}{P_tY_t},\qquad 1+\gamma_t=\frac{P_tY_t}{P_{t-1}Y_{t-1}}
$$

La deuda neta del fondo es la del año anterior más sus intereses, menos lo que crece el PIB nominal (con el deflactor P de M2.22), más lo que encarece la deuda externa una devaluación (o abarata una apreciación: −2,9 puntos en 2025), menos el superávit primario, más otros ajustes a (la cuña de la deuda). Con las series compuestas de 1976-2005 esos otros ajustes suman 44 puntos del PIB (+1,5 al año, frente a 31,6 de aumento de la deuda; cálculo propio); sin 1997-2002 suman 25,5 (+1,1 al año) y sin 1989-1991, 38,8: buena parte viene de la crisis de 1999 y del empalme de definiciones. Por eso la valoración cambiaria va aparte y no en la cuña. El puente multilateral cambia la composición, no el nivel: los desembolsos que trae M1 (FMI, Banco Mundial y BID, en dólares, pasados a % del PIB con e y P_tY_t), netos de amortizaciones (de la serie de SUAMECA en la historia y, en escenarios, el saldo sobre su plazo medio, supuesto) suben la deuda multilateral b^M y bajan en lo mismo la de mercado; una línea precautoria solo cuenta si se giró.

**M2.21 · Tasa de interés efectiva** · dinámica · peldaño 5 (la contabilidad de la refinanciación es de peldaño 1; μ es supuesto y Δi^M, sin evidencia)

$$
i_t = (1-\mu)\,i_{t-1} + \mu\left[\omega^M_t\,i^M_t + \left(\sigma^{fx}_t-\omega^M_t\right)\left(r^*_t + \frac{\mathit{sp}_t}{100}\right) + \left(1-\sigma^{fx}_t\right) i^{\text{dom}}_t\right],\qquad \omega^M_t = \frac{b^M_t}{b_t},\qquad i^M_t = r^*_t + \frac{\mathit{sp}_t}{100} - \Delta i^M,\qquad 1+\frac{i^{\text{dom}}_t}{100} = \left(1+\frac{\bar\pi_t}{100}\right)\left(1+\frac{r^{\text{dom}}}{100}\right)
$$

Cada año se refinancia una fracción μ de la deuda (el inverso de su plazo medio) a las tasas del momento: la multilateral para la deuda con el FMI, el Banco Mundial y el BID; la de EE. UU. más el spread (que llega en puntos básicos) para el resto de la deuda externa; y la de los TES para la interna. La tasa multilateral es la de mercado menos una brecha Δi^M sin evidencia, entre 0 y el spread del año. La tasa de los TES es la observada en la historia (dato que transmite M1; serie por bajar) y, en escenarios, la de la regla de Fisher con el ancla de inflación y una tasa real fija r^dom (por bajar); su dueño es M2. Con μ = 1/6, un cambio de la tasa de EE. UU. pasa 17 % el primer año, la mitad en 3,8 años y con un rezago medio de 5 años. En modo observado la tasa efectiva es i_t = int_t(1 + γ_t)/b_{t−1}. En un contrafactual el spread no cambia: su reacción a la deuda y a la calificación es de M9, por contrato.

### Bloque E · Precios

**M2.22 · Inflación y deflactor** · dinámica · peldaño 4 (β^π_N: 2; 5: μ_m, μ_e y μ_*)

$$
\pi_t = \bar\pi_t + \rho_\pi\left(\pi_{t-1}-\bar\pi_{t-1}\right) + \mu_m\,m_t + 100\,\mu_e\,\Delta\ln e_{t-1} + \mu_*\left(\pi^{*,\text{rec}}_t-\bar\pi^*\right) + \beta^{\pi}_N(k^{\text{rec}}_{t-1}) + w^\pi_t,\qquad \bar\pi_t = \tfrac13\left(\tilde m_t+\tilde m_{t-1}+\tilde m_{t-2}\right),\quad \tilde m_s = \begin{cases}\pi^{\text{meta}}_s, & s\ge 1991\\ \pi_{s-1}, & s<1991\end{cases},\qquad \ln P_t = \ln P_{t-1} + \ln\!\left(1+\frac{\pi_t}{100}\right) + w^P_t
$$

La inflación vuelve a su ancla π̄ con persistencia ρ_π. El ancla es explícita y solo usa el pasado: desde 1991, la meta anunciada del Banco de la República (serie por bajar; la trae M1 como regla vigente); antes, la inflación del año anterior; las dos suavizadas con una media de tres años para que el cambio de régimen no haga saltar la inflación de golpe. ρ_π se calibra con las desviaciones frente a esa ancla y no con el nivel del patrón 7, que el cambio de ancla cumple por construcción. Choques: la monetización del déficit (μ_m), el traspaso de la devaluación del año anterior (μ_e), la inflación de EE. UU. frente a su media de 1970-2005 (μ_*), los tres sin estudio en el catálogo, y El Niño con un año de rezago (la fase es la de octubre a diciembre que da M1 y los alimentos suben de 5 a 9 meses después). El deflactor del PIB P sigue al IPC con una cuña w^P; sirve para pasar del PIB real al nominal (deuda y recaudo) y del salario nominal al real (distribución).

### Bloque F · Distribución en 20 grupos

**M2.23 · Ingreso de los 20 grupos** · identidad · peldaño 1 (β^mig_w: 2)

$$
y_{g,t} = \frac{1}{N_t}\sum_{X\in\mathcal X_t}\frac{\mu_{g,X}\,X}{\sum_h n_{h,t}\,\mu_{h,X}},\qquad \mathcal X_t = \left\{W_{sf,t},\ (1-\Lambda_t)\left(Y^N_t-REM_t\right),\ TR_{p,t},\ REM_t,\ -R^{\text{dir}}_{j,t}\right\},\qquad W_{sf,t} = \Lambda_t\left(Y^N_t-REM_t\right)s_{s,t}\,\varsigma_{sf,t},\qquad \mu_{g,\text{inf},t} = \mu_{g,\text{inf}}\,e^{\beta^{mig}_w s^{mig,\text{rec}}_{g,t}}
$$

El ingreso por persona de cada grupo (decil urbano o rural) suma su parte de cada masa: la salarial W de cada sector s y formalidad f, las rentas del capital, cada transferencia monetaria p según su incidencia (subsidios pensionales regresivos, Familias en Acción, Ingreso Solidario), las remesas, menos los impuestos directos. La parte de cada grupo se arma con exposiciones por persona μ_{g,X}, medidas una vez con microdatos del año base, y con el tamaño de cada grupo n_g de cada año: las partes suman 1 cada año y un grupo que se achica por la urbanización no gana ingreso por persona solo por composición (con partes fijas, la razón rural/urbano pasaba de 0,92 a 2,43 sin cambio real: cálculo del verificador). Las celdas con n_g < 0,1 % se funden con la vecina. La masa salarial y las rentas del capital se reparten sobre el ingreso nacional sin remesas (Y^N − REM), y las remesas entran una sola vez, por su canal. La migración baja el ingreso laboral informal de los grupos expuestos (β^mig_w por s^mig_g, dentro de la masa informal, que sigue cerrando); su efecto en el empleo entra por el desempleo (M2.3). El SGP es gasto en especie: no entra al ingreso monetario con que se mide la pobreza oficial, solo al ingreso extendido de la variante CEQ. Prueba de cierre: Σ_g n_g·N·y_g = Y^N + ΣTR − R^dir cada año (tolerancia 10⁻⁹); un factor de nivel por año base ajusta la masa de la encuesta a la de las cuentas nacionales. Las masas van en pesos constantes de 2015 (con el factor de puente de M0). Lo que cambia cada año son las masas: participación del trabajo, peso de cada sector, informalidad (de M6, en ς), transferencias, remesas e impuestos.

**M2.24 · Gini y pobreza** · identidad · peldaño 4

$$
\mathrm{Pob}_t = \sum_{g=1}^{20} n_{g,t}\,\Phi\!\left(\frac{\ln z_t-\ln y_{g,t}}{\sigma_w}+\frac{\sigma_w}{2}\right),\qquad \mathrm{Gini}_t = \operatorname{Gini}\!\left(\{n_{g,t},\ y_{g,t},\ \sigma_w\}_{g=1}^{20}\right)
$$

Dentro de cada grupo el ingreso monetario se reparte con una lognormal de dispersión σ_w; la pobreza Pob (fracción de la población, con la línea z de cada serie oficial) y el Gini salen de la mezcla de los 20 grupos. No hay elasticidad de la pobreza al crecimiento puesta a mano: sale de la distribución.

**M2.25 · Pobreza por la red de capacidad municipal** · dinámica · peldaño 2

$$
\Delta \mathrm{Pob}^{AG}_t = -\frac{\beta_{AG}}{100}\,f^{AG}_t
$$

Si la red de capacidad municipal de M4 lleva a la mediana a los municipios de abajo (f = 1 es el experimento completo de Acemoglu, García-Jimeno y Robinson 2015), la población fuera de pobreza sube según ese estudio (β_AG en puntos, que se dividen por 100 porque Pob es fracción). Mide una pobreza municipal, no la monetaria del DANE: sirve para la dirección y el orden de magnitud, y no se suma con el canal institucional de M2.5 en la misma corrida.

**M2.26 · Observación: series oficiales con sus cortes** · observación · peldaño 1

$$
x^{(s)}_t = x_t + \mu_s + w^{(s)}_t,\qquad t\in\mathcal T_s
$$

Cada serie oficial s se compara con el modelo solo dentro de su tramo de años y con su propio nivel μ_s: pobreza del PIP (desde 1980), MESEP (2002-2020) y DANE vigente (2012-2025); agro del WDI antes y después del cambio de base de 1999-2000; PIB de las bases del DANE; deuda con sus cuatro definiciones. Así el modelo reproduce los cambios dentro de cada serie y no se le piden los saltos entre series (cortes de 2002 y 2018).

**M2.27 · Incidencia de la IA en los 20 grupos** · dinámica · peldaño 3 (5: γ_dec)

$$
A^{IA}_t = (1-\nu_u)\,A^{IA}_{t-1} + 100\,\sigma_{IA}\,\Delta F^{IA,\text{rec}}_t\left(1-\frac{u_{t-1}}{100}\right),\qquad \lambda^{IA}_{g,t} = \xi_g\,\frac{A^{IA}_t}{100-u_t},\qquad \mu_{g,W,t} = \mu_{g,W}\left(1-\lambda^{IA}_{g,t}\right)
$$

$$
\xi_g = \frac{\tilde\xi_g}{\sum_h s^{E}_h\,\tilde\varphi_h},\qquad \tilde\xi_g = e_{a(g)}\left(1+\gamma_{\text{dec}}\,\frac{r_g-5{,}5}{4{,}5}\right),\qquad N^{IA}_t = \varepsilon^{\text{exp}}\,F^{IA}_t
$$

La IA no pega igual a todos los grupos. M2.3 deja el desempleo que ella causa a nivel nacional, σ_IA·ΔF^IA, que se reabsorbe a la velocidad ν_u; aquí se lleva su parte, A^IA (puntos de la fuerza laboral), y se reparte entre los 20 grupos según su exposición: la masa salarial que le toca a cada grupo, μ_{g,W} de M2.23, baja en λ^IA_g, la parte de sus ocupados desplazada. Las partes se renormalizan cada año (la suma ponderada de μ_{g,W} es 1, M2.23), así que aquí la IA no crea ni destruye masa salarial: la mueve entre grupos; el nivel total ya lo traen el empleo y la productividad de M2.1 a M2.4. La exposición ξ_g normaliza a 1 el promedio ponderado por el empleo (s^E_h es la parte del grupo h en el empleo, GEIH) y sale de dos cifras de Colombia (OIT y Banco Mundial 2024, Figura 12: 3,9 % del empleo urbano y 0,8 % del rural con alto potencial de automatización, e_urb y e_rur) y de la dirección que da la misma fuente (más alta con más educación e ingreso): r_g es el decil del grupo (1 a 10) y γ_dec, que no tiene cifra, va de 0 (sin gradiente) a 1 (el decil más pobre no está expuesto y el más rico lo está al doble). Con los extremos (A^IA de 6,5 puntos, e_urb duplicado, γ_dec = 1 y un desempleo de hasta 25 %) λ^IA_g queda por debajo de 0,25, así que la masa salarial de ningún grupo se anula (cálculo de este trabajo). N^IA = ε^exp·F^IA es el empleo, como fracción del total, que ya usa IA (F^IA es fracción de los empleos expuestos, de 26 % a 38 % del empleo en América Latina; con rango duplicado, de 20 % a 44 %): una salida informativa. La complementariedad (de 8 % a 14 % de los empleos con potencial de aumento de productividad) no tiene canal propio: llega solo por θ_IA (PTF, M2.4) y se reparte con la masa salarial. Neutro: con F^IA = 0 o σ_IA = 0, A^IA = 0 y μ_{g,W,t} no cambia (γ_dec solo reparte lo que hay). Mide una distribución nacional entre grupos con una exposición urbano-rural medida y un gradiente por decil sin medir: sirve para la dirección y el orden de magnitud.

### Bloque G · Enlaces entre motores

**M2.28 · Peso aleatorio de los enlaces de conducta (A1)** · regla · peldaño 5

$$
v^{\text{rec}}_{e,t} = v^{0}_{e,t} + \omega_{e,t}\,\big(v_{e,t} - v^{0}_{e,t}\big),\qquad \omega_{e,t} = \kappa_{e,t}\,e^{\sigma_e z_{e,t} - \sigma_e^2/2},\qquad \kappa_{e,t} \sim \text{Bernoulli}(1-\pi_e)
$$

$$
z_{e,t} = \phi_e\,z_{e,t-1} + \sqrt{1-\phi_e^2}\,\Big(\sqrt{\rho_c}\,\eta_{i(e),t} + \sqrt{1-\rho_c}\,\epsilon_{e,t}\Big),\qquad \eta_{i,t},\ \epsilon_{e,t} \sim \mathcal{N}(0,1)\ \text{independientes}
$$

$$
\sigma_e = 0,\ \pi_e = 0 \ \Rightarrow\ v^{\text{rec}}_{e,t} = v_{e,t}\ \text{(el acople de hoy)};\qquad \text{enlaces contables: } \sigma_e = 0,\ \pi_e = 0\ \text{siempre}
$$

Hasta hoy, lo que un motor le manda a otro llega tal cual: un acople «hidráulico». Ahora, cada enlace e (variable v de un motor i que M2 recibe) que sea de conducta —es decir, que pase por un coeficiente de comportamiento (β, θ, ν, μ, ζ, a, b…)— llega con un peso ω_{e,t} que cambia al azar cada año alrededor de 1, con memoria φ_e y con cortes ocasionales de probabilidad π_e (el enlace se corta ese año y llega v⁰). v⁰ es el valor de referencia de esa entrada: el del año anterior en los términos en diferencias (así Δv^rec = ω Δv) y el valor neutro o de referencia en los de nivel (columna «v⁰» de la tabla de enlaces). Los enlaces contables (identidades de plata, presupuesto, población, reglas legales) quedan con σ = 0 y π = 0 siempre: la plata debe cuadrar. El factor común η_{i(e)} es el mismo para todos los enlaces que salen del mismo motor i (M1, M3, M4, M5, M6 y M11), con correlación ρ_c; ε_{e,t} es propio del enlace (no es la elasticidad de ingreso ε_A de M2.10); η no es la elasticidad del recaudo de M2.15. El factor lognormal tiene media 1 (con los cortes, la media de ω es 1 − π_e). La base y el contrafactual comparten los sorteos (semillas pareadas); en la historia las cuñas se calculan por semilla y en los escenarios el resultado sale como bandas. σ_e se calibra con la dispersión del efecto entre episodios observados; para ningún enlace de M2 existe (cada efecto sale de un estudio o de un evento), así que se aplica la regla «sin dato» de M0 y los parámetros quedan sin cifra, con neutro 0 (σ_e = π_e = 0). M0 y M10 escriben el operador en su forma canónica (también la cota de la cola lognormal de ω, que importa solo con σ_e > 0); esta ecuación es su aplicación a M2. Prueba de rechazo: si la cobertura de las bandas fuera de muestra (bóveda 2006-2026) no mejora frente a σ = 0, σ vuelve a 0.


## Reacción a los choques

Todos los choques entran por M1 y se suman a las ecuaciones de M2 como términos aditivos, con su estado Z (precio, fase de ENSO, adopción, flujo migratorio…), su canal g, su rezago ℓ, su exposición ξ y su parámetro β del banco (forma general de `docs/CHOQUES-MOTOR.md` §1.1):

$$
x_t = f_x\!\left(\mathbf{s}_{t-1},\mathbf{z}_t\right) + \sum_k \beta_k\,g_k\!\left(Z_{k,t-\ell_k},\,\xi_k\right) + w^x_t
$$

Un efecto sin estudio no es cero: entra como intervalo ancho y marcado «sin evidencia», o como exploración sin cifra si ningún estudio mide algo de su clase (regla 5). Hay tres clases: **exógenos** (precios, tasa de la Fed, clima, sismos, pandemia, migración venezolana), **semiendógenos** (calificación y spread, ayuda y preferencias de EE. UU., comercio con Venezuela, FMI, ideas cuya adopción depende del país) y **propios** (decisiones de política). La separación de factores de Q2a usa solo los exógenos. Las siete familias le llegan a M2; abajo, una subsección por familia con sus cruces de la matriz. Cada término de un cruce vive en la ecuación que se cita a su lado y no se suma aparte (un efecto, un canal). En cada cruce, «Se valida con» lista los eventos que pueden probarlo; «Anclan» los que fijaron uno de sus parámetros o están en la muestra de su estudio, y por eso no lo validan; «Contexto» los que M2 no puede usar para probarlo, porque no tienen término en ese cruce o su reacción es de otro motor.

### Tecnología

Llega de afuera (una semilla, la factura electrónica, la IA) y se adopta a un ritmo que depende del país. En M2 mueve la productividad de un sector, el desempleo por el empleo que se sustituye y los ingresos de una vez; el efecto de la factura electrónica en el recaudo llega por la evasión de M6. Desde el 8-dic, la IA también mueve la distribución entre los 20 grupos (M2.27), y su adopción llega de M1 en red y con memoria (M1.19).

**Cruce `tecnologia.economia`** · solidez media

$$
\Delta\Xi_{k,t} = \Delta_k\,\Delta\varpi^{\text{rec}}_k(t)\ \text{(M2.11)};\qquad \ln A^{\text{roya}}_{\text{agro},t} = s^{\text{café}}_t\,\ln\!\left[1-\ell\,(1-r^{\text{rec}}_t)\right]\mathbf 1[\text{roya}_t]\ \text{(nivel, M2.11)};\qquad u_t \mathrel{+}= 100\,\sigma_{IA}\,\Delta F^{IA,\text{rec}}_t\left(1-\tfrac{u_{t-1}}{100}\right)\ \text{(M2.3)};\qquad \ln\bar A_t \mathrel{+}= \theta_{IA}\,\Delta F^{IA,\text{rec}}_t\ \text{(M2.4)};\qquad \mu_{g,W,t} = \mu_{g,W}\left(1-\lambda^{IA}_{g,t}\right)\ \text{(M2.27)}
$$

- **Canal:** Salto de la PTF de un sector con meseta (semillas, mecanización): el avance ϖ lo da M1 y el salto entra a la PTF del país con el peso del sector (M2.11). La roya baja la productividad del agro en el peso del café dentro del agro (s^café, DANE, por bajar), en nivel: cuando la roya pasa, el nivel vuelve; las variedades resistentes r la mitigan. La IA sustituye empleo según su curva de adopción F^IA (Bass de M1): los desplazados de cada año pasan al desempleo (M2.3) y la economía los reabsorbe a la velocidad ν_u; su efecto en la productividad, θ_IA, no tiene estudio. Todos son términos de las ecuaciones citadas, no se suman aparte. El efecto de los celulares en la dispersión de precios agrícolas (−13 %, Níger) no tiene traducción al ingreso rural: queda fuera de las ecuaciones (exploración sin término). No queda evento propio para validar: la roya de 2008-2011 fijó ℓ, la medición de 2024 fijó σ_IA y los saltos agrícolas se calibran con los episodios de 1966-2005 de la matriz. Desde el 8-dic, F^IA llega de M1 en red entre departamentos y con memoria larga (M1.19), y la IA también mueve la distribución entre los 20 grupos (M2.27): el desempleo que causa se reparte según la exposición de cada grupo (3,9 % del empleo urbano y 0,8 % del rural con alto potencial de automatización; más alta con más ingreso), y la masa salarial de cada grupo baja en esa parte. La exposición de 26 % a 38 % del empleo y la sustitución de 2 % a 5 % son de otra región (rango duplicado: 20 % a 44 % y 0,5 % a 6,5 %).
- **Clase:** exógeno (la llegada); la adopción depende del país.
- **Rezago:** Salto agrícola: adopción lineal en la ventana T_k y luego meseta. Roya: caída inmediata y recuperación en 6-7 años con la renovación. IA: exposición medida en 2024; el ritmo de sustitución no está medido.
- **Parámetros:**
  - Δ_k · Salto de PTF agrícola (análogo 1966-1974): 0,074 (de 0,037 a 0,148) log en la ventana. Fuente: USDA ERS (`usda-ers-productividad-agricola`): ln(65,5/60,8) = 0,0745; análogo, ×0,5 y ×2.
  - T_k · Ventana de adopción: 8 (de 4 a 16) años. Fuente: Arroz 1966-1974 (F17); punto, ×0,5 y ×2.
  - ℓ · Pérdida potencial sin variedades resistentes: 0,48 (de 0,45 a 0,49) fracción. Fuente: Derivado en F17 (`avelino-2015-roya`; `wcr-colombia-cafe`).
  - r · Área con variedades resistentes (de M1): de 0,35 a 0,87 fracción (bajo = 2010; alto = hoy). Fuente: World Coffee Research (`wcr-colombia-cafe`).
  - σ_IA · Empleo con automatización total por IA: 0,035 (de 0,005 a 0,065) fracción. Fuente: OIT y Banco Mundial 2024 (`ilo-wb-wp121-genai-latam`), rango duplicado.
  - θ_IA · Productividad por la adopción completa de IA: de 0 a 0,074 log de PTF; **sin evidencia** (intervalo de 0 al salto medido de su clase, Δ_k).
  - ε^exp · Fracción del empleo expuesta a la IA generativa: 0,32 (de 0,2 a 0,44) fracción del empleo. Fuente: OIT y Banco Mundial (2024), WP 121 (`ilo-wb-wp121-genai-latam`): de 26 % a 38 % de los empleos de América Latina; rango duplicado (regla de M0) alrededor de 32 %. Solo traduce F^IA (fracción de los empleos expuestos) a empleo total; no mueve las ecuaciones
  - e_urb · Empleo urbano con alto potencial de automatización por IA: 0,039 (de 0,0195 a 0,078) fracción del empleo urbano. Fuente: WP 121, Colombia, Figura 12, p. 30 (`ilo-wb-wp121-genai-latam`): 3,9 %; punto sin rango, ×0,5 y ×2. La exposición se calculó con una correspondencia ocupacional de otro país. La fuente dice que es más alta con más educación e ingreso
  - e_rur · Empleo rural con alto potencial de automatización por IA: 0,008 (de 0,004 a 0,016) fracción del empleo rural. Fuente: WP 121, Colombia, Figura 12, p. 30: 0,8 %; punto sin rango, ×0,5 y ×2
  - γ_dec · Gradiente de la exposición a la IA por decil dentro de cada área (0 = sin gradiente; 1 = el decil más pobre no está expuesto y el más rico lo está al doble): de 0 a 1 fracción. Fuente: Sin evidencia (con techo): la fuente da la dirección (más exposición con más educación e ingreso) pero no la magnitud por decil; de 0 a 1 por cota de definición (φ no baja de 0) **sin evidencia**.
- **Se valida con:** ningún evento propio (ver el canal).
- **Anclan (no validan):** `nat-roya-cafe-2008-2011`, `tec-automatizacion-ia-2024`.
- **Contexto (no lo prueban):** `tec-subasta-renovables-2019`, `tec-recobro-mejorado-2023-2024`, `tec-fracking-pilotos-2022`.

**Cruce `tecnologia.fiscal`** · solidez media

$$
R^{\text{único}}_t = \text{subasta}_t\ \text{(pesos; en M2.15 se lleva a \% del PIB)};\qquad ev^{IVA}_t\ \text{baja con } F^{FE}_t\ \text{(en M6, M6.8; M2 no lo suma en la base)}
$$

- **Canal:** La factura electrónica sube las ventas declaradas: ese efecto es de M6, que lo aplica a la evasión del IVA con b_FE (Bellon y otros 2022), y M2 lo recibe por ev_j en M2.15; sumarlo también en la base sería doble conteo (un efecto, un canal). Las subastas de espectro dan un ingreso de una vez, que va aparte del recaudo tributario. Los pagos digitales (Ingreso Solidario) abaratan las transferencias: eso es de M3.
- **Clase:** propio (la obligación); exógena la técnica.
- **Rezago:** Primer año tras la obligación (Perú), por la evasión de M6. En Colombia la DIAN no vio el efecto en el recaudo de enero de 2024.
- **Parámetros:**
  - b_FE · Aumento de las ventas gravables declaradas (parámetro de M6; M2 no lo usa): 0,074 (de 0,036 a 0,166) fracción. Fuente: Bellon y otros 2022, Perú (`bellon-2022-einvoicing-peru`), rango duplicado.
  - subasta 4G · Recaudo de la subasta de espectro de 2013: 770.535 millones de COP (se pasa a % del PIB con P_tY_t). Fuente: MinTIC (`mintic-subasta-4g-2013`).
- **Se valida con:** `tec-factura-electronica-2020`, `tec-subasta-4g-2013`.
- **Contexto (no lo prueban):** `tec-bre-b-2025`.

### Terceros

Lo que hacen otros países, el FMI, la banca multilateral y las calificadoras. En M2 mueve las exportaciones (un socio que se cierra o se abre), la composición y el costo de la deuda y, por contrato, nada del spread: esa reacción es de M9.

**Cruce `terceros.economia`** · solidez alta

$$
X^{(p)}_t = X^{(p)}_{t-1}\exp\!\left[-\lambda_X K_t + g_{ap}\,\text{ap}_t\left(1-\frac{X^{(p)}_{t-1}}{X^{\max}}\right)\right]\ \text{(en M1; } g_{ap}\text{ propuesto)};\qquad c_t \mathrel{+}= \zeta_X\,\frac{X^{(p),\text{rec}}_t-\bar X^{(p)}_t}{P_tY_t/e_t}\ \text{(M2.6)}
$$

- **Canal:** Un socio que se cierra (Venezuela en 2009-2010 y desde 2015) o se abre (preferencias andinas ATPA y ATPDEA, TLC con EE. UU., China) cambia la demanda externa de manufacturas y agro. M1 es dueño de las exportaciones al socio, de su cierre (decaimiento λ_X, medido; M1.18) y de la reapertura, que hoy es una fecha de escenario: se le propone un crecimiento logístico hasta el nivel previo X^max con g_ap, sin evidencia. M2 convierte la caída frente al promedio de los tres años anteriores en producto con ζ_X, sin estudio con identificación; el efecto se apaga cuando el promedio alcanza el nuevo nivel. Las rebajas arancelarias de Colombia en un TLC entran por la tarifa de comercio exterior de M2.15 (regla de M1); la preferencia que recibe Colombia es exposición del socio en M1 (el ATPDEA cubría 13.918 millones de USD, 54,7 % de lo vendido a EE. UU. en ago-2002 a abr-2006; `ficha-plan-2002:4`). Con g_ap y ζ_X sin evidencia, los eventos validan la dirección, no la magnitud.
- **Clase:** semiendógeno.
- **Rezago:** Mismo año del cierre; el efecto en el ciclo dura unos tres años, lo que tarda el promedio en alcanzar el nuevo nivel.
- **Parámetros:**
  - λ_X · Decaimiento de las exportaciones al socio que se cierra (parámetro de M1): 0,59 (de 0,38 a 0,73) por año. Fuente: M1 (M1.18), cálculo de F18 sobre WITS (`wits-comercio-bilateral-colombia`); lo fijan los tres episodios de Venezuela.
  - g_ap · Crecimiento de la reapertura (propuesto a M1): de 0 a 0,73 por año; **sin evidencia** (intervalo de 0 al mayor efecto medido de la clase, λ_X).
  - ζ_X · PIB perdido por peso de exportación perdida: de 0 a 1 puntos del PIB por punto del PIB; **sin evidencia** (cota contable de 0 a 1).
  - pérdida 2008-2010 · Exportaciones perdidas con Venezuela: 1,9 % del PIB. Fuente: Ficha del plan 2006 con DANE (`ficha-plan-2006:14`).
- **Se valida con:** `ter-tlc-ee-uu-2011-2012`, `ter-franja-y-ruta-2025`, `ter-arancel-deportados-2025`.
- **Anclan (no validan):** `ter-venezuela-comercio-2008-2010`, `ter-venezuela-ruptura-2019`, `ter-venezuela-frontera-2015-2022`.

**Cruce `terceros.fiscal`** · solidez media

$$
b_t = b^{M}_t + b^{\text{mer}}_t,\qquad \Delta b^{M}_t \mathrel{+}= \frac{100\,e_t\left(\text{des}^M_t-\text{am}^M_t\right)}{P_tY_t},\quad \Delta b^{\text{mer}}_t \mathrel{-}= \frac{100\,e_t\left(\text{des}^M_t-\text{am}^M_t\right)}{P_tY_t}\ \text{(M2.20)};\qquad i^M_t = r^*_t + \frac{\mathit{sp}_t}{100} - \Delta i^M\ \text{(M2.21)}
$$

- **Canal:** El FMI y la banca multilateral dan puente en las crisis: cambian la composición y el costo de la deuda, no su nivel, que sigue a la identidad (M2.20). Solo cuentan los desembolsos que trae M1 (FMI, Banco Mundial y BID): una línea precautoria como la LCF no es deuda mientras no se gire (Colombia la canceló el 1-oct-2025: `ter-lcf-fmi-2009-2025`). En escenarios los desembolsos los genera M1 con su regla (activación cuando el spread pasa un umbral, con el spread de M1 o del zoom M9). La tasa multilateral es la de mercado menos una brecha Δi^M sin evidencia. La condicionalidad entra como regla (registro ADICO de M1). La calificación fija el precipicio del grado de inversión y el spread: por contrato es de M9, y en M2 el spread de un contrafactual queda igual al observado, así que los eventos de calificación no pueden probar a M2.
- **Clase:** semiendógeno.
- **Rezago:** Mismo año de la crisis (1999, 2008-2009, 2020-2021).
- **Parámetros:**
  - SAF 1999 · Servicio Ampliado del FMI: 1.957 millones de DEG. Fuente: FMI, comunicado 99/63 (`fmi-acuerdos-colombia`).
  - LCF · Acceso a la Línea de Crédito Flexible tras sep-2020 (acceso, no desembolso): 17.200 millones de USD. Fuente: FMI (`fmi-acuerdos-colombia`).
  - DPL BM · Préstamos de política del Banco Mundial: de 1.150 a 2.050 millones de USD (bajo = 2008; alto = 2021). Fuente: `wb-projects-api-colombia`.
  - DPL BID · Préstamos de política del BID: de 500 a 1.118 millones de USD (bajo = 2009; alto = 2021). Fuente: `idb-projects-dataset`.
  - Δi^M · Brecha entre la tasa de mercado y la multilateral: desde 0 puntos porcentuales (hasta el spread del año); **sin evidencia** (de 0 al spread del año).
- **Se valida con:** `ter-lcf-fmi-2009-2025`.
- **Contexto (no lo prueban):** `ter-calificacion-recuperacion-2011`, `ter-calificacion-perdida-2021`, `ter-calificacion-rebajas-2025-2026`, `ter-ocde-adhesion-2013-2020`.

### Ideas y movimientos

En M2 las ideas no entran como creencias: eso es de M7 (difusión de Bass con techo móvil y relevo de cohortes) y de M6 (confianza y normas). Entran por efectos medibles: el costo de los paros, el veto a reformas fiscales, los acuerdos de gasto y los vetos locales a la extracción; y, por M6, en la evasión y la informalidad (ev_j y ς, que llegan de M6) y en la confianza que mueve la PTF (M2.5). Los cruces de tierra no entran a M2: el mapeo pone la tierra en M4 y M2, pero M2 no tiene canal con cifra para ella; los lleva M4 y aquí quedan como exploración sin término.

**Cruce `ideas_movimientos.economia`** · solidez media

$$
c_t \mathrel{-}= c_P\,I^{\text{paro,rec}}_t\ \text{(M2.6)},\qquad I^{\text{paro}}_t = \text{Paro}_t\,\frac{I_t}{I_{2021}};\qquad \ln Q^{\text{oil}}_t,\ \ln Q^{\text{carbón}}_t \mathrel{+}= \Delta Q^{\text{consulta}}\,N^{\text{cons}}_t\ \ \text{(en M1, hasta la SU-095 de 2018)}
$$

- **Canal:** Los paros y bloqueos nacionales destruyen producción en proporción a su intensidad. M5 da la intensidad de la protesta I_t (luchas por año) y si hubo paro nacional (0 o 1); M2 los pasa a episodios equivalentes al paro de 2021 (I^paro = 1 en 2021), y c_P es el costo de un episodio así, de 1 a 2 meses. Las consultas populares frenaron la inversión minera mientras el canal estuvo abierto (hasta la sentencia SU-095 de 2018): la producción es de M1, que restaría ΔQ^consulta por consulta aprobada (N^cons); sin magnitud, exploración sin cifra, y los eventos de consultas solo prueban la dirección. La protesta también puede mover la evasión y la informalidad por las normas de M6, que llegan a M2 por ev_j y ς.
- **Clase:** semiendógeno.
- **Rezago:** Mismo año.
- **Parámetros:**
  - c_P · Costo de un episodio de paro equivalente al de 2021: 0,004 (de 0,0025 a 0,0051) fracción del PIB. Fuente: Fedesarrollo (2021) y Anif (2013) sobre el PIB nominal de cada año (`lafm-fedesarrollo-costo-paro-2021`).
  - ΔQ^consulta · Producción minera perdida por consulta aprobada (parámetro propuesto a M1): **sin evidencia** (no se halló estudio econométrico; sin cifra).
- **Se valida con:** `ide-consultas-mineras-2017-2018`, `ide-consultas-populares-2013`, `ide-santurban-2011`, `ide-su-095-2018`, `ide-paro-camionero-2024`.
- **Anclan (no validan):** `ide-paros-2013`, `ide-paro-nacional-2021`.

**Cruce `ideas_movimientos.fiscal`** · solidez baja

$$
\tau_{j,t} = \tau^{\text{reforma}}_{j,t}\left(1-\mathbf 1[\text{retirada}_t]\right) + \tau_{j,t-1}\,\mathbf 1[\text{retirada}_t]\ \text{(M2.15)};\qquad g^{\text{acu}}_t = g^{\text{acuerdos}}_t,\ \ \text{acuerdos}\in\mathcal C\ \text{(componente rígido, M2.17)}
$$

- **Canal:** La calle veta reformas de impuestos o de gasto: la probabilidad de retiro y los días hasta el retiro son de M5 (logit con κ, λ y ν sin estimar, dos casos); M2 recibe el resultado y su recaudo no llega. Los acuerdos con movimientos suben el gasto rígido (acuerdo estudiantil de 2018: de 4,5 a 6,2 billones en cuatro años, que se pasan a % del PIB con P_tY_t). El paro de 2021 fijó el costo de los paros en el cruce económico y aquí prueba otro canal, el retiro de la reforma. El corte de 2014 que la matriz pone a este cruce es el de M5; en M2 rige 2005.
- **Clase:** semiendógeno.
- **Rezago:** Días a semanas para el retiro (M5); el escalón de gasto, desde el año siguiente.
- **Parámetros:**
  - g^acu 2018 · Recursos acordados con los estudiantes, 2019-2022: de 4,5 a 6,2 billones de COP en cuatro años. Fuente: Noticias Caracol y Semana (nota hueco-choque-4).
- **Se valida con:** `ide-paro-nacional-2021`, `ide-paro-camionero-2024`.
- **Anclan (no validan):** `ide-paro-universitario-2018`.
- **Contexto (no lo prueban):** `ter-calificacion-perdida-2021`.

### Natural

El Niño y La Niña (cadena de Markov de M1, con la categoría del pico del ONI) y los desastres súbitos y los eventos menores (Poisson con función de daño, en M1). En M2 mueven el ciclo, el capital, la inflación y el gasto de reconstrucción.

**Cruce `natural.economia`** · solidez alta

$$
c^N_t = \rho_N\,c^N_{t-1} + \frac{\beta_N(k^{\text{rec}}_t)}{100}\,\frac{s^{\text{agro}}_t}{s^{\text{agro}}_{\text{ref}}}\ \text{(M2.6)};\qquad \pi_t \mathrel{+}= \beta^\pi_N(k^{\text{rec}}_{t-1})\ \text{(M2.22)};\qquad D_t = D^s_t + \frac{\Delta^{\text{men}}_t}{100}\,Y_t,\ \ D^s_t = \frac{\text{daño}_t}{100}\,Y_t\ \text{(M2.7)},\quad c^D_t = -\frac{\beta_D}{100}\,\text{daño}^{\text{rec}}_t + \alpha_t\ln\frac{K_t}{K_t-D^s_t}\ \text{(M2.6)}
$$

- **Canal:** El Niño seca el agro y la hidroelectricidad: baja el crecimiento del año del pico según su categoría (moderado, fuerte o extremo por el pico del ONI, con los umbrales de M1), escalado por el peso del agro, y sube la inflación del año siguiente (alimentos de 5 a 9 meses después de la fase de octubre a diciembre). La Niña no tiene término propio: entra por el daño de sus inundaciones. Un desastre súbito destruye capital dentro del año (la producción ya usa K − D) y el término de compensación hace que el primer año dé la pérdida medida, −β_D·daño; desde el segundo año pesan el capital que falta y la reconstrucción (inversión pública de M3 y, si se explora, el impulso fiscal con m_F). Las pérdidas de los eventos menores de M1 (Δ^men, de 0,06 a 0,15 % del PIB por año) son un fondo de destrucción de capital, sin compensación: actúan como más depreciación. Prueba unitaria: con un daño de 2,2 % del PIB, el primer año da −0,19 % y el segundo no repite esa pérdida. Todos son términos de las ecuaciones citadas. Desde el 8-dic (decisión 11), los daños, las emergencias y la categoría de El Niño que llegan de M1 crecen con el tiempo (senda climática de M1.37): M2 no cambia de ecuaciones, pero β_N, β^π_N, β_D y ρ_R se estimaron con el clima de 1970-2026 y con la senda se suponen constantes (sin adaptación ni cambio de vulnerabilidad); más El Niño extremo mueve el crecimiento por la categoría (−0,9 puntos).
- **Clase:** exógeno.
- **Rezago:** El Niño: crecimiento en el año del pico (fase de octubre a diciembre de M1; el fechado del original no se pudo confirmar); inflación el año siguiente (supuesto del motor; el estudio da el mismo año calendario); persistencia en el nivel según ρ_N. Desastre súbito: pérdida medida el mismo año; capital y reconstrucción desde el siguiente (el gasto se reparte en tres años, cruce fiscal).
- **Parámetros:**
  - β_N · Crecimiento con El Niño fuerte (moderado −0,5; extremo −0,9, escenario de +2,5 °C): −0,6 (de −1,2 a −0,3) puntos porcentuales. Fuente: Andrian y otros 2024 vía CEPAL 2026, Cuadro 2: proyección verificada en el original (9-dic); ×0,5 y ×2 por categoría.
  - β^π_N · Inflación con El Niño fuerte (moderado 1,7; extremo 3,3): 2,3 (de 1,15 a 4,6) puntos porcentuales. Fuente: Ídem; cubre el 1,2 de Martin (2016). El año siguiente es un supuesto del motor; el estudio da el mismo año calendario que el crecimiento.
  - ρ_N · Memoria del efecto en el nivel: de 0 a 0,9 fracción por año; **sin evidencia**. Fuente: Rango de sensibilidad (0 y 0,5 como escenarios; el 1 de Callahan y Mankin 2023, como estrés aparte).
  - β_D · Pérdida bruta de producción por punto de daño: 0,086 (de 0,043 a 0,172) puntos del PIB. Fuente: CEPAL 1999, p. 76 (`cepal-1999-eje-cafetero`); un evento, ×0,5 y ×2.
  - Δ^men · Pérdidas de fondo de los eventos menores (de M1): 1,47 (de 0,6 a 1,52) % del PIB por década. Fuente: ERN Colombia 2004, Tabla 2.12 (`ern-colombia-2004-desastres`).
- **Se valida con:** `nat-nino-2014-2016`, `nat-nino-2023-2024`, `nat-nino-2026`, `nat-nina-2010-2011`, `nat-sismo-choco-2026`, `nat-nino-2009-2010`.
- **Anclan (no validan):** `nat-sismo-eje-cafetero-1999`.

**Cruce `natural.fiscal`** · solidez alta

$$
g^{\text{emer}}_t = \rho_R\sum_{j=0}^{2}\tfrac13\,\text{daño}_{t-j}\ \ \text{(en } g^{\text{choq}}_t\text{, M2.17)};\qquad pb^*_t \mathrel{-}= (1-s_R)\,g^{\text{emer}}_t\ \text{(M2.18)};\qquad \Delta b^{M}_t \mathrel{+}= \phi^{\text{ext}}\,g^{\text{emer}}_t,\quad \Delta b^{\text{mer}}_t \mathrel{-}= \phi^{\text{ext}}\,g^{\text{emer}}_t\ \text{(M2.20)}
$$

- **Canal:** El desastre abre gasto de emergencia y reconstrucción, que se reparte en tres años (supuesto; el FOREC tardó 2,5 años). Una parte s_R se financia reasignando otros gastos y el resto sube el déficit: la meta de la regla se relaja en esa parte con la cláusula de escape o la causal de desastre (M2.18). El crédito externo financia la fracción φ^ext del gasto (FOREC: 38,2 % del presupuesto total, CONPES 3131) y solo cambia la composición de la deuda. La ejecución de la reconstrucción la da M3 (Fondo Adaptación a cuatro años: 9,8 % de lo asignado al Canal del Dique, 10 % de La Mojana y 11,7 % de las viviendas; `contraloria-fondo-adaptacion-avance-obras`). El terremoto de 2026 deja daños y pérdidas de 2,4 % del PIB de 2025 (PNUD; 44,65 billones) y una reconstrucción estimada en 2,9 % (54 billones), con el PIB nominal de 2025 como denominador común (cálculo propio; ficha del plan 2026, pp. 449 y 471, y prensa).
- **Clase:** exógeno.
- **Rezago:** Gasto el mismo año y reconstrucción en los dos siguientes (FOREC: 2,5 años).
- **Parámetros:**
  - ρ_R · Inversión de reconstrucción sobre daño: 0,54 (de 0,32 a 1,46) razón. Fuente: ERN Colombia 2004, Tabla 1.67 (`ern-colombia-2004-desastres`).
  - s_R · Fracción reasignada: 0,33 (de 0 a 1) fracción; **sin evidencia**. Fuente: Aritmética de un evento con CEPAL 1999, p. 77.
  - φ^ext · Parte del gasto de emergencia financiada con crédito externo: 0,382 fracción. Fuente: CONPES 3131, Cuadro 2 (`conpes-3131-forec`).
  - sismo 2026 · Daños y pérdidas, y reconstrucción, del terremoto de 2026: de 2,4 a 2,9 % del PIB de 2025. Fuente: PNUD y prensa (`terremoto-2026-balance-prensa`); cálculo propio con el PIB nominal de 2025.
- **Se valida con:** `nat-nina-2010-2011`, `nat-sismo-choco-2026`, `nat-avalancha-mocoa-2017`, `nat-huracan-iota-2020`, `nat-nino-2026`.
- **Anclan (no validan):** `nat-sismo-popayan-1983`, `nat-armero-1985`, `nat-sismo-atrato-medio-1992`, `nat-paez-tierradentro-1994`, `nat-sismo-eje-cafetero-1999`.

### Sanitario

La pandemia (SEIR de M1 con el rigor de las medidas). En M2 mueve el ciclo y el fisco, y suspende la regla fiscal.

**Cruce `sanitario.economia`** · solidez alta

$$
c_t \mathrel{+}= \frac{m_C}{100}\,\bar R^{\text{rec}}_t\ \text{(M2.6)},\qquad \beta^{\text{SEIR}}(t)=\beta_0\left(1-\kappa\,\frac{R(t)}{100}\right)\ \text{(en M1)}
$$

- **Canal:** La epidemia y el aislamiento hunden la producción del año en proporción al rigor medio de las medidas R̄ (índice OxCGRT); el desempleo y la pobreza salen de M2.3 y M2.24. Parte del choque de 2020 es la recesión mundial simultánea, que entra por los términos de intercambio y las exportaciones: la separación de factores de Q2a debe repartir los dos. m_C es una cota que sale de 2020, así que el PIB de 2020 no prueba este canal (circularidad): se prueba con 2021 y la reapertura.
- **Clase:** exógeno (la pandemia); propio (el rigor).
- **Rezago:** Mismo trimestre; rebote en 2021 (+10,8 %) y 2022 (+7,3 %).
- **Parámetros:**
  - m_C · Costo en el PIB por punto de rigor: de −0,11 a 0 puntos del PIB por punto. Fuente: Cota de F20 (`oxcgrt-covid-politicas`).
  - κ · Eficacia del rigor en la transmisión (parámetro de M1): 0,47 adimensional. Fuente: Cálculo de F20 (orden de magnitud; supuesto de M1).
- **Se valida con:** `san-covid-19-2020-2022`.
- **Contexto (no lo prueban):** `tec-ingreso-solidario-2020`.

**Cruce `sanitario.fiscal`** · solidez alta

$$
g^{\text{choq}}_t = g^{\text{emer}}_t + TR^{\text{IS}}_t\ \text{(M2.17)};\qquad \text{cláusula de escape}_t = 1 \Rightarrow pb^*_t = \mathcal R_t - (1-s_R)\,g^{\text{choq}}_t + \dots\ \text{(M2.18)}
$$

- **Canal:** El gasto de emergencia y las transferencias (Ingreso Solidario, con su incidencia en los deciles bajos en M2.23) entran como gasto de choque, fuera del gasto flexible; el recaudo cae con la brecha (η en M2.15); la regla se suspende con la cláusula de escape y la meta se relaja en el gasto de choque que no se reasigna (no se vuelve a la rama estimada); puente multilateral (terceros).
- **Clase:** exógeno.
- **Rezago:** Mismo año; la regla vuelve en 2022.
- **Parámetros:**
  - Ingreso Solidario · Transferencias a abril de 2021: 5,6 billones de COP (se pasan a % del PIB con P_tY_t). Fuente: IPA y BID 2022 (`ipa-ingreso-solidario-2022`).
- **Se valida con:** `san-covid-19-2020-2022`, `tec-ingreso-solidario-2020`, `ter-lcf-fmi-2009-2025`.

### Migratorio

La llegada de venezolanos desde 2015 (stock y flujo nacionales de M1) y la emigración colombiana (remesas). En M2 mueve la fuerza laboral, el desempleo y el ingreso informal de los grupos expuestos, la distribución y el gasto.

**Cruce `migratorio.economia`** · solidez alta

$$
N^L_t = \text{part}_t\,PET_t + \text{part}^V_t\,M^{V,PET}_t\ \text{(M2.2)};\qquad u_t \mathrel{+}= -\beta^{mig}_e\,\Delta s^{mig,\text{rec}}_t\,\nu^{\text{baja}}_t\ \text{(M2.3)};\qquad \mu_{g,\text{inf},t} = \mu_{g,\text{inf}}\,e^{\beta^{mig}_w s^{mig,\text{rec}}_{g,t}}\ \text{(M2.23)};\qquad REM_t\ \text{(M2.13 y M2.23, una sola vez)}
$$

- **Canal:** La llegada de migrantes sube la fuerza laboral (con su propia participación) y la oferta de trabajo informal y de baja calificación: baja el ingreso laboral informal de los grupos expuestos, por la exposición de cada grupo y dentro de la masa informal, que sigue cerrando, y sube el desempleo de los nativos de baja calificación; por el bloque de 20 grupos suben la pobreza y el Gini. El salario por hora y la tasa de empleo son márgenes distintos del ingreso laboral, así que usar los dos no cuenta dos veces. La emigración trae remesas, que entran una sola vez. Los estudios usan 2013-2019, dentro de la bóveda de M2, y el éxodo fijó los parámetros: este canal no se valida con la misma migración; su prueba es el patrón reservado de Lombardo y otros (2021). La regularización (RAMV y PEP en 2018, ETPV en 2021-2023) no tiene término en M2: va por la informalidad de M6.
- **Clase:** exógeno.
- **Rezago:** Mismo año; efecto local (departamento), que en el modelo nacional actúa sobre la cola baja y el sector informal.
- **Parámetros:**
  - β_w^mig · Salario por hora por punto de oferta migrante: −0,004 (de −0,008 a −0,002) log por punto. Fuente: Peñaloza-Pacheco 2022 (`penaloza-pacheco-2022-mercado-laboral`); ×0,5 y ×2; Caruso y otros, variante no comparable.
  - β_e^mig · Tasa de empleo de baja calificación por punto: −0,1 (de −0,2 a −0,05) puntos por punto. Fuente: Ídem; ×0,5 y ×2.
  - remesas · Remesas recibidas (dato de M1; en escenarios, palanca de M10): de 2,87 a 3,25 % del PIB (bajo = 2025; alto = 2003). Fuente: WDI (`wdi-migracion-remesas-colombia`).
- **Se valida con:** ningún evento propio (ver el canal).
- **Anclan (no validan):** `mig-exodo-venezolano-2015-2024`, `ter-venezuela-frontera-2015-2022`.
- **Contexto (no lo prueban):** `mig-ramv-pep-2018`, `mig-etpv-2021-2023`.

**Cruce `migratorio.fiscal`** · solidez baja

$$
g^{mig}_t = c_{mig}\,\frac{M^{V}_t}{\bar M}\ \ \text{(componente rígido, M2.17)}
$$

- **Canal:** Gasto en atención de migrantes (salud, educación, regularización). No hay costo medido; solo el techo de déficit que recomendó el Comité de la Regla Fiscal para el stock de 2019 (M̄, supuesto). El éxodo fijó los parámetros del canal laboral y aquí prueba otro canal, solo en dirección.
- **Clase:** exógeno.
- **Rezago:** Mismo año.
- **Parámetros:**
  - c_mig · Gasto fiscal por migración: de 0 a 0,5 % del PIB por año; **sin evidencia**. Fuente: Techo recomendado (`ficha-plan-2014:6`); el costo, sin evidencia.
- **Se valida con:** `mig-exodo-venezolano-2015-2024`.

**Cruce `migratorio.territorio`** · solidez media

$$
s^{mig}_{g,t} = \xi_g\,s^{mig}_t,\qquad s^{mig}_t = 100\,\frac{\text{part}^V_t\,M^{V,PET}_t}{N^L_t},\qquad \sum_g n_g\,\xi_g = 1
$$

- **Canal:** M2 usa la llegada solo como exposición de cada grupo a la oferta migrante, a escala nacional: s^mig es la parte de los migrantes en la fuerza laboral (con el stock nacional de M1) y ξ_g la exposición relativa de cada grupo, medida una vez con microdatos (GEIH del año base, por bajar), como las exposiciones de M2.23. El reparto por enclave (M1) y por departamento (M7) lo usan M4 y M7 para la violencia y las creencias; la violencia entra una sola vez, por M4.
- **Clase:** exógeno.
- **Rezago:** Mismo año.
- **Parámetros:**
  - λ · Decaimiento del flujo tras el pico (parámetro de M1): 0,21 (desde 0,12) por año. Fuente: Cálculo de F18 y F20 sobre el WDI (`wdi-migracion-remesas-colombia`).
  - Bogotá y Norte de Santander · Parte de los migrantes en 2024 (contexto de M4 y M7): de 0,117 a 0,21 fracción. Fuente: `migracion-colombia-informe-venezolanos-2024`.
- **Se valida con:** `ter-captura-gobernante-venezuela-2026`.
- **Anclan (no validan):** `mig-exodo-venezolano-2015-2024`, `mig-desplazamiento-interno-1985-2026`, `ter-venezuela-frontera-2015-2022`.

### Económico externo

Precios del café, el petróleo, el carbón y el oro, la tasa de la Reserva Federal, la inflación de EE. UU. y las crisis financieras mundiales. Es el canal más sólido de M2: mueve el ciclo, el ingreso nacional, el tipo de cambio real, la inversión, la inflación, la renta petrolera, el subsidio a los combustibles y los intereses.

**Cruce `economico_externo.economia`** · solidez alta

$$
c_t \mathrel{+}= \beta_T\tfrac{(X/Y)_t}{(X/Y)_{\text{ref}}}\ln\frac{TOT^{\text{rec}}_t}{TOT^{\text{tend}}_t}\ \text{(M2.6)};\quad TT_t\ \text{(M2.13)};\quad \Delta\ln q_t \mathrel{-}= a_T\,\Delta\ln TOT_t\ \text{(M2.14)};\quad \ln\iota^*_t \mathrel{-}= \nu_r\left(r^*_t+\tfrac{\mathit{sp}_t}{100}-\pi^*_t-\bar r\right)\ \text{(M2.9)};\quad \pi_t \mathrel{+}= 100\,\mu_e\,\Delta\ln e_{t-1} + \mu_*\left(\pi^{*,\text{rec}}_t-\bar\pi^*\right)\ \text{(M2.22)}
$$

- **Canal:** Los precios de exportación, ponderados por su peso (M2.12), mueven el producto del año (ciclo), el ingreso nacional (ganancia de intercambio), el tipo de cambio real (enfermedad holandesa parcial) y, por el costo del capital, la inversión; la devaluación y la inflación de EE. UU. pasan a la inflación (sin evidencia). Todos son términos de las ecuaciones citadas, no se suman aparte. La tasa de la Reserva Federal encarece la deuda que se refinancia (M2.21). Las crisis financieras mundiales (régimen raro de M1) llegan a la vez por precios, exportaciones, remesas e inversión extranjera. El tipo de cambio sale de M2.14, no es un choque de entrada. El 0,18 de Dube y Vargas (salario agrícola y café) no se usa aquí: es del patrón 18 de M4.
- **Clase:** exógeno (precios, tasa de la Fed e inflación de EE. UU.); semiendógeno (EMBI).
- **Rezago:** Términos de intercambio: mismo año en el ciclo; en el tipo de cambio, impacto el mismo año y el resto por la corrección hacia q̄ (velocidad a_E). Tasa de EE. UU.: en la inversión, el mismo año; en los intereses, con la deuda que se refinancia (17 % el primer año y la mitad en 3,8 años con μ = 1/6). Inflación: el traspaso de la devaluación con un año de rezago.
- **Parámetros:**
  - β_T · Elasticidad del ciclo a los TOT: 0,0267 (de 0,0108 a 0,0636) log por log. Fuente: Hernández 2013, Revista CEPAL 110, Cuadro 2, p. 123 (0,0215 y 0,0318 con la persistencia; peldaño 3).
  - a_T · Apreciación real por TOT: **sin evidencia** (hasta estimarlo con 1970-2005; contraste: ≈ 1 % de la varianza del TCR, según Oviedo y Sierra 2019).
  - ν_r · Inversión y costo del capital: **sin evidencia** (sin cifra).
  - μ_e · Traspaso de la devaluación a la inflación: de 0 a 1 puntos por punto; **sin evidencia** (cota de traspaso completo).
  - μ_* · Paso de la inflación de EE. UU.: de 0 a 1 puntos por punto; **sin evidencia** (cota de paso completo).
  - +20 % del crudo · Efecto en el PIB (contraste): 0,25 (de 0,2 a 0,3) % del PIB. Fuente: Autoridades vía FMI 2006, ficha del plan 2002 (`ficha-plan-2002:6`); en M2, contraste de orden de magnitud.
- **Se valida con:** `eco-caida-petroleo-2014-2016`, `eco-petroleo-ormuz-2026`.
- **Anclan (no validan):** `eco-crisis-financiera-global-2008-2009`, `eco-desaceleracion-global-2011-2012`.

**Cruce `economico_externo.fiscal`** · solidez alta

$$
R^{\text{pet}}_t = \kappa^{\text{pet}}_t\,Q^{\text{oil}}_t\,e_t\left(\frac{P^{\text{oil,rec}}_{t-1}}{P^{\text{oil}}_{\text{ref}}}\right)^{\theta_p}\ \text{(M2.16)};\qquad g^{FEPC}_t = \psi_{FEPC,t}\,\max\!\left(0,\ P^{\text{Brent}}_t-P^{\text{local}}_t\right)\ \text{(M2.17)};\qquad i_t\ \text{(M2.21)}
$$

- **Canal:** La renta petrolera (componente exportador de los dividendos de Ecopetrol) sigue al precio con un año de rezago; el impuesto ad valorem al café sigue al valor exportado del mismo año y entra a la renta de materias primas del fondo (M2.19) con la tarifa de la regla de M1; el subsidio a los combustibles (FEPC) se mueve al revés, con una sensibilidad que se escala con el volumen y la tasa de cambio; las tasas externas encarecen la deuda nueva; la tasa de cambio revalúa la deuda externa (M2.20). Todos son términos de las ecuaciones citadas.
- **Clase:** exógeno.
- **Rezago:** Dividendos: un año (2014 → 2015-2016). Impuesto al café: el mismo año. Intereses: según el plazo de la deuda.
- **Parámetros:**
  - θ_p · Elasticidad de los dividendos de Ecopetrol al precio rezagado: 1,44 (de 0,72 a 2,88) elasticidad. Fuente: Rincón, Berthel y Gómez 2003, p. 18 y salida 3.8 (1991-2002, T = 12, p < 0,10, sin separar la cantidad; F y R² no cuadran, la cifra se mantiene); ×0,5 y ×2.
  - ψ_FEPC · Déficit del FEPC por dólar de brecha (escenario de 2026): 0,42 (de 0,21 a 0,84) billones de COP por USD/barril. Fuente: CARF 2026 vía la ficha del plan 2022, sección 8, referencia [4] (`ficha-plan-2022:4`); ×0,5 y ×2.
  - τ^café · Impuesto ad valorem a las exportaciones de café (regla de M1): de 9 a 12 % (dos regímenes: 12 % antes y 9 % después de 1980-1982; no es un rango). Fuente: Ficha del plan 1982 (`ficha-plan-1982:10`).
- **Se valida con:** `eco-caida-petroleo-2014-2016`, `eco-combustibles-fepc-2021-2022`, `eco-petroleo-ormuz-2026`, `eco-bonanza-petrolera-2010-2014`, `eco-inflacion-tasas-globales-2022-2023`, `eco-apreciacion-peso-2025`.

## Parámetros

Neutro es el valor que apaga el mecanismo (solo para la huella y la prueba de neutralidad). «—» es sin cifra. Los efectos de otros países llevan el rango duplicado alrededor del central (regla de M0), cortado en cero cuando todas las estimaciones tienen el mismo signo; los colombianos correlacionales, ×0,5 y ×2; un punto sin rango, de cualquier origen, ×0,5 y ×2. Los «sin evidencia» llevan intervalo de cero al techo cuando hay una cota contable o de definición o un efecto medido de su misma clase (como propone la Pregunta 1), y quedan sin cifra cuando no hay ninguno (regla 5.1 de `docs/CHOQUES-MOTOR.md`); en los dos casos van con calidad baja y fuera del Shapley. **Libres: 7** (κ_u, ν_u, σ, ε_A, ε_S, ρ_π, σ_w), por debajo del tope de 8 de la arquitectura; se calibran con los patrones que dice su rol, y los que no tienen estudio van sin central. Los «estimados» salen de regresiones propias en 1970-2005 (categoría de la sección 4.5 de la arquitectura) y se juzgan fuera de muestra; los supuestos sin estudio van en el peldaño 5, y los derivados en el de su insumo más débil. Los parámetros que son de otro motor (M1, M4, M6 o M7) se nombran en su cruce y no van en esta tabla.

| Símbolo | Qué es | Neutro | Bajo | Central | Alto | Unidad | Fuente | Peldaño | Rol |
|---|---|---|---|---|---|---|---|---|---|
| $\alpha$ | Participación del capital en el producto (1 menos la del trabajo) | — | 0,48 | 0,53 | 0,56 | fracción | PWT 11.0, `labsh` (`pwt-11-0`; serie CONTAB_alfa de datos/pwt_maddison.json: 0,48 a 0,56 en Colombia). Antes de 1992 la PWT la extrapola (bandera 2 de `labsh`; 0,472 fijo en 1950-1970): en 1970-1991 se recorre en la sensibilidad el rango observado en 1992-2023 (0,48 a 0,55). Variante de estructura: 0,30 (Cárdenas 2001, texto p. 11; `cardenas-2001-crecimiento-colombia`) | 1 | dato |
| $\delta_t$ | Depreciación del capital total | — | — | 0,0492 | — | fracción por año | Cárdenas (2001), nota 9, p. 11: media ponderada (8 % maquinaria, 20 % transporte, 2 % construcción); es la composición de Cárdenas y no coincide con la de `rnna`. La depreciación año por año de la PWT 11.0 (`delta`) no está en datos/pwt_maddison.json: hay que bajarla antes de E1 y reemplazar este valor | 1 | dato |
| $\delta_G$ | Depreciación del capital público | — | 0,02 | 0,035 | 0,0492 | fracción por año | Cárdenas (2001), nota 9, p. 11: 2 % para construcción (bajo) y 4,92 % de media (alto); central = punto medio (convención de este documento) | 1 | rango de sensibilidad |
| $\beta_V$ | Elasticidad de la PTF a la tasa de homicidios (entra con signo negativo) | 0 | 0,02 | 0,04 | 0,08 | log de PTF por log de la tasa de homicidios | Cárdenas (2001, CID WP 83, p. 14; publicado en 2007 en Ensayos sobre Política Económica 25(53): 220-259): ln PTF = 5,13 − 0,04 ln(homicidios) − 0,75 Gini, t = −3,81. Rango ×0,5 y ×2 por ser correlacional (T08 P8). `cardenas-2001-crecimiento-colombia` | 2 | ancla |
| $\kappa_K$ | Fracción del daño de la violencia que pasa por menos capital (el resto, por la PTF) | 0 | 0,1 | 0,19 | 0,28 | fracción | Vargas (2003): 10 %; Rubio (1995): 0,7 de unos 2,5 puntos = 28 % (26 % si el total es 2,7: la fuente dice «más de 2,5»); los dos de segunda mano, vía Riascos y Vargas (2011), pp. 16-17 (`f13-riascos-vargas-2011-violencia-crecimiento`). Central = promedio (T08 P8) | 2 | ancla |
| $\nu_V$ | Elasticidad de la tasa de inversión privada a la tasa de homicidios (signo negativo) | 0 | 0,0042 | 0,0177 | 0,0587 | log de la tasa de inversión por log de homicidios | Derivado: ν_V = κ_K β_V / (α (1 − κ_K)), aproximación de largo plazo; vale lo que su insumo más débil (peldaño 2). La variante de Parra (1998: 50 % más inversión con 75 % menos homicidios, 0,29 en logs; Riascos y Vargas 2011, p. 17) es 16 veces el central y queda como exploración | 2 | derivado |
| $\beta_\tau$ | Ganancia de PTF de la manufactura por la selección de empresas tras bajar los aranceles (de los de 1984 a los de 1992-1998) | 0 | 0,00183 | 0,0207 | 0,0396 | log de PTF manufacturera (entra pesada por s^M) | Eslava, Haltiwanger, Kugler y Kugler (2013), Review of Economic Dynamics 16(1): 135-158, versión publicada, Tabla 6 (p. 151; p. 17 del PDF), fila 1992-1998, columna (3) «Difference» (todas las plantas): 0,0207 con t = 2,15 (e.e. implícito ≈ 0,0096; el texto dice «2,1 puntos log, significativo al 5 %»); los incumbentes de 1985 dan 0,0256 (t = 2,05). Rango ±1,96 e.e. (cálculo propio con el t publicado). El 0,0326 (t = 3,27) y el 0,0462 de los incumbentes son del documento de trabajo NBER w14935, Tabla 7 (p. 47 del PDF), y quedan como nota del documento de trabajo, no como cifra del motor. Banco de efectos: `eslava-2013-apertura-ptf`. `eslava-et-al-2013-market-selection` | 2 | ancla |
| $\theta_G$ | Elasticidad total del producto al capital público efectivo (en M2.4 se le resta lo que el capital público ya aporta dentro de K) | 0 | 0,06 | 0,106 | 0,138 | elasticidad | Bom y Ligthart (2014), Journal of Economic Surveys 28(5): 889-916, resumen en IDEAS: 0,083 (corto plazo), 0,106 (promedio), 0,122 (largo plazo); 578 estimaciones de 68 estudios, sobre todo de la OCDE. Rango duplicado alrededor del central (regla de M0). `f13-bom-ligthart-2014-capital-publico` | 3 | ancla |
| $\beta_S$ | Efecto de largo plazo de +1 desviación estándar de capacidad estatal o calidad institucional en el log del ingreso por habitante | 0 | 0 | 0,55 | 1,65 | log del ingreso por DE del WGI entre países | T02 P8.2: 0,15 (pendiente en cambios en América Latina, cálculo de T02), 0,55 (pendiente en niveles con el WGI, cálculo de T02) y 1,10 (Kaufmann, Kraay y Zoido-Lobatón 1999, Tabla 2). El central no es un estudio externo: es una pendiente de MCO de T02 con 17 países de América Latina, sin controles e incluida Colombia (T02 lo llama juicio del redactor), y las pendientes entre países sobrepredicen la serie de tiempo. La DE es la del WGI entre países; el puente con el índice de Hanson y Sigman lo fija M0. Rango duplicado por M0 y cortado en 0. Series: WGI en `wdi-colombia-api`; capacidad 1970-2015 en `hanson-sigman-state-capacity` | 3 | ancla |
| $H_S$ | Años para completar el efecto institucional | — | 25 | 25 | 30 | años | Acemoglu, Naidu, Restrepo y Robinson (2019), «Democracy Does Cause Growth», Journal of Political Economy 127(1): 47-100 (NBER 20004), p. 59 impresa (p. 13 del PDF): la mayor parte de las ganancias de largo plazo se realiza «25–30 años» después de una transición (el artículo no dice «unos 30 años»); el titular usa 25 años (efecto a 25 años: 16,9 %, e.e. 5,3; de largo plazo: 21,2 %, e.e. 7,2). Central = 25; rango [25; 30] (variación entre casos; el horizonte no trae e.e.). Banco de efectos: `acemoglu-2019-democracia-crecimiento`; catálogo: `acemoglu-naidu-restrepo-robinson-2019-democracy-growth` | 3 | ancla |
| $c_C$ | Crecimiento anual adicional por punto de confianza interpersonal | 0 | 0,0416 | 0,0833 | 0,167 | puntos porcentuales por año por punto (0-100) | Knack (2002), MPRA 24893, p. 16 (p. 17 del PDF), que resume Knack y Keefer (1997): 12 puntos de confianza ≈ 1 punto de crecimiento anual, es decir 1/12 = 0,0833 (valor derivado; de segunda mano: el original no se leyó). El 0,067 de Zak y Knack (2001; «15 puntos ≈ 1») no está en el capítulo, que solo dice que añaden 12 países y que el efecto es menos sensible a la especificación: queda anotado como no verificado y fuera del cálculo. Central = 0,0833; rango [c/2, 2c] (M0.2; en peldaño 3 ese rango ya es el duplicado). Banco de efectos: `knack-2002-confianza-crecimiento`; catálogo: `knack-2002-social-capital-growth-poverty`. `f13-knack-keefer-1997-capital-social`. Algan y Cahuc (2010, Tabla VI col. 5), mejor identificado, queda como variante hasta que M0 pase su unidad (dólares de 1990 frente a Suecia) a Colombia | 3 | ancla |
| $H_C$ | Años durante los que actúa la confianza (para pasar de crecimiento a nivel) | — | 10 | 20 | 30 | años | Supuesto de T08 P7 (A9): el efecto medido en 1980-1992 se sostiene 20 años y no más; T08 advierte que el efecto de Knack es más débil en periodos largos. El rango es sin evidencia | 5 | supuesto (sin evidencia) |
| $\beta_C$ | Efecto de largo plazo de un punto de confianza en el log del ingreso | 0 | 0,0038 | 0,015 | 0,045 | log por punto de confianza | Derivado: β_C = c_C · H_C / 100, con el rango de los dos insumos; vale lo que su insumo más débil (H_C, supuesto). Variante: T09 da 0,00 a 0,35 por punto, con robustez limitada | 5 | derivado |
| $\kappa_u$ | Coeficiente de Okun: puntos de desempleo por punto de crecimiento bajo la tendencia | 0 | 0,48 | 0,54 | 0,82 | puntos por punto | Previo por mezcla de especificaciones (MCO de este trabajo con 1976-2005, desempleo de la OIT vía WDI y crecimiento empalmado del DANE): con la especificación de M2.3 (ancla fija y tendencia unilateral), 0,54 (e.e. Newey-West 0,11); con ancla constante, 0,68 (0,10); con la tendencia del mismo año, 0,82 (0,19); sin regreso al ancla, 0,551 (0,100), y 0,48 sin 1980-1981, cuyo 3,8 % de desempleo es atípico | 4 | libre (patrón 9) |
| $\nu_u$ | Velocidad con que el desempleo vuelve a su ancla u* | 0 | 0,05 | 0,19 | 0,5 | fracción por año | Previo ancho centrado en el MCO con la especificación de M2.3: 0,19 (e.e. 0,08); con ancla constante, 0,33 (0,07); con la tendencia del mismo año, 0,08 (0,08) (cálculo propio, 1976-2005) | 4 | libre (patrón 9) |
| $u^{*}$ | Ancla del desempleo | — | — | 11,3 | — | % de la fuerza laboral | Media de 1976-2005 de la OIT vía WDI (`desempleo_nacional_estimado_ilo_banco_mundial`; cálculo propio): rige en la calibración y en la bóveda; en escenarios desde 2027, la media de 2016-2025 (10,5 %). Las regresiones dan 10,5 a 11,4 (especificación de M2.3) y 11,4 (ancla constante) | 1 | dato (normalización) |
| $\kappa_I$ | Velocidad de ajuste de la tasa de inversión privada a su objetivo | — | 0,1 | — | 0,3 | fracción por año | Por estimar con MCO en 1970-2005 (inversión privada en unidades de la PWT). Con persistencia cercana a 0,9, el sesgo de muestra pequeña (≈ −0,1) y el error de medición de dos bases del DANE la dejarían cerca de 0; mientras tanto, previo informativo de 0,1 a 0,3 marcado sin evidencia | 5 | estimado (pendiente) |
| $\nu_r$ | Respuesta de la tasa de inversión privada al costo real del financiamiento externo | 0 | — | — | — | log por punto porcentual | Sin evidencia: no hay estudio colombiano en el catálogo ni efecto medido de su clase, así que no da cifra (regla 5.1 de CHOQUES-MOTOR). Contraste de orden de magnitud, de otros países y en varianza: la tasa de EE. UU. explica ≈ 20 % de la dinámica de siete emergentes (Uribe y Yue 2006, vía T07) | 5 | sin evidencia |
| $\nu_U$ | Respuesta de la tasa de inversión privada a la inestabilidad de las reglas (índice IER de M1) | 0 | — | — | — | log de la tasa de inversión por unidad del índice | Sin evidencia: no hay estudio colombiano en el catálogo; sin cifra (regla 5.1). El motor de Steven usa una prima por volatilidad de la política como supuesto (`P.cap.policyVol`, src/config.js) | 5 | sin evidencia |
| $\sigma$ | Elasticidad de sustitución entre agro, manufactura y servicios | 1 | 0,05 | — | 0,95 | adimensional | Forma de Comin, Lashkari y Mestieri (2021), Econometrica 89(1): 311-374, que no está en el catálogo y cuyas estimaciones no se leyeron: solo se usa la complementariedad (σ < 1) como previo de forma, sin central. Se calibra con la variación de los precios relativos (deflactores sectoriales del DANE): con los dos momentos del agro hay una cresta (42 de 1.254 combinaciones reproducen el agro de 25 % a 13 %, todas con σ ≤ 0,35: cálculo del verificador) | 4 | libre (patrón 4) |
| $\epsilon_A$ | Elasticidad de ingreso del agro, relativa a la manufactura (ε_M = 1) | 1 | 0 | — | 1 | adimensional | Ley de Engel (ε_A < 1). Momento a reproducir: pendiente de ln(agro/manufactura) sobre ln PIB por habitante de −0,38 (e.e. Newey-West 0,15; R² 0,27) en 1970-1999, antes del corte de 1999-2000 (WDI `NV.AGR.TOTL.ZS`, `NV.IND.MANF.ZS` y `NY.GDP.PCAP.KD`; cálculo propio). La pendiente de −1,96 (0,24) de la versión anterior es la del agro frente a servicios y minería (100 − agro − manufactura), y la de −1,60 (0,16), la del agro frente a todo lo demás: ninguna es relativa a la manufactura. El WDI da el agro sobre el PIB con minería y M2.10 se aplica al valor agregado no minero: la diferencia se corrige con GGDC o la retropolación del DANE | 4 | libre (patrón 4) |
| $\epsilon_S$ | Elasticidad de ingreso de los servicios, relativa a la manufactura | 1 | 1 | — | 3 | adimensional | Ley de Engel (ε_S > 1); previo ancho, sin central. Segundo momento: pendiente de ln[(100 − agro − manufactura)/manufactura] sobre ln PIB por habitante de +1,58 (e.e. Newey-West 0,36) en 1970-1999 (WDI; cálculo propio); el WDI no separa la minería, así que mezcla servicios y minería | 4 | libre (patrón 4) |
| $a_T$ | Apreciación real de impacto por un alza de los términos de intercambio (≥ 0) | 0 | — | — | — | log del TCR por log de TOT | Por estimar por corrección de error con el ITCR de 1970-2005 (Banco de la República vía `f15-banrep-suameca-api-rest`, por bajar) y los TOT de M1. Hasta entonces, sin evidencia y sin cifra (regla 5.1). Contraste de orden de magnitud: los términos de intercambio explican ≈ 1 % de la varianza del tipo de cambio real en 2001-2016 (Oviedo y Sierra 2019, Revista CEPAL 128, FAVAR, vía T07; no está en el catálogo) | 5 | estimado (pendiente) |
| $a_F$ | Apreciación real de impacto por la entrada de divisas exógenas ℱ^exo (≥ 0; entra con signo menos) | 0 | — | — | — | log del TCR por punto del PIB | Ídem: por estimar; sin evidencia y sin cifra. La renta ilegal de M4 queda fuera de ℱ^exo y se prueba aparte, como exploración | 5 | estimado (pendiente) |
| $a_E$ | Velocidad de regreso del TCR a su equilibrio | 0 | 0 | — | 1 | fracción por año | Por estimar; sin evidencia. Intervalo de definición: fracción de la brecha que se cierra en un año, entre 0 y 1. El zoom de Steven usa 0,05 por trimestre (≈ 0,19 al año) como supuesto (docs/MODELO.md §11) | 5 | estimado (pendiente) |
| $b_T$ | Elasticidad de largo plazo del TCR de equilibrio a los términos de intercambio (≥ 0) | 0 | — | — | — | log del TCR por log de TOT | Por estimar en la misma corrección de error (relación de largo plazo de q̄); sin evidencia y sin cifra hasta entonces | 5 | estimado (pendiente) |
| $b_F$ | Efecto de largo plazo de las divisas exógenas en el TCR de equilibrio (≥ 0) | 0 | — | — | — | log del TCR por punto del PIB | Ídem | 5 | estimado (pendiente) |
| $\beta_T$ | Elasticidad del producto (ciclo) a los términos de intercambio | 0 | 0,0108 | 0,0267 | 0,0636 | log del PIB por log de TOT (a la apertura de la muestra del estudio) | Hernández, G. (2013), «Colombia: términos de intercambio y fluctuaciones de la producción», Revista CEPAL 110: 113-131, Cuadro 2, columna (3) (p. 123): +1 % en el crecimiento de los TOT sube 0,0215 puntos el crecimiento trimestral del PIB (t = 4,08), y el efecto total con la persistencia, impreso en la misma columna, es 0,0318; en desviaciones típicas pasa de 0,23 a 0,34 (0,2315 y 0,3418; T07 P11). Central = punto medio de 0,0215 y 0,0318 (0,0267); rango ×0,5 y ×2 de cada lectura (bajo = 0,0215/2, alto = 2 × 0,0318). Es una regresión de series de tiempo, un diseño solo correlacional: peldaño 3 (M0.3; el banco de efectos le da κ = 2 al intervalo del estudio: [0,0008; 0,042]). Su muestra (1994-2011) incluye las crisis de 2008-2009 y 2011-2012, que por eso no validan este canal. Contraste: Oviedo y Sierra (2019) atribuyen ≈ 5 % de la variación de la actividad a los TOT (2001-2016), frente a ≈ 12 % que se deriva de Hernández (0,34²). Banco de efectos: `hernandez-2013-tot-pib`; catálogo: `hernandez-2013-terminos-de-intercambio-produccion` | 3 | ancla |
| $\zeta_X$ | PIB perdido por cada peso de exportación perdida con un socio que se cierra (sobre el promedio de los tres años anteriores) | 0 | 0 | — | 1 | puntos del PIB por punto del PIB | Sin evidencia: no hay estudio con identificación (matriz, cruce terceros.economia). Intervalo de 0 a 1 por cota contable (opción (b) de la Pregunta 1) | 5 | sin evidencia |
| $\eta$ | Elasticidad del recaudo tributario al PIB real en el ciclo (en el largo plazo la base guarda su razón con el PIB) | 1 | 0,8 | 0,96 | 1,77 | elasticidad | Rincón, Berthel y Gómez (2003), Borradores de Economía 246, Anexo 3, salida 3.6 (p. 32 del PDF): modelo doble logarítmico estimado por MCO con T = 33 (1970-2002) sobre el PIB real (pesos de 1994): elasticidad constante ε̂ = 0,96, que los autores adoptan (la elasticidad unitaria no se rechaza); en el artículo el símbolo es ε, y η es otra elasticidad (la de las ventas de Ecopetrol, 1,91). La Gráfica 4 (p. 17) da ≈ 0,8 a mediados de los ochenta y más de 1 a finales de los noventa, en estimación recursiva; el 1,77 es la elasticidad del Box-Cox no restringido evaluada en las medias (Anexo 3, p. 30), un modelo que los autores no adoptan: extremo alto del rango. Rango = envolvente [0,8; 1,77] (M0.4). Banco de efectos: `rincon-2003-elasticidad-recaudo`. `f02-rincon-berthel-gomez-2003-balance-fiscal-estructural`. Variante: CARF (2026), cuadro 1, p. 4: 1,157 a 1,185 (`h1-carf-documento-tecnico-elasticidades-recaudo-2026`), que usa datos hasta 2025: con ella el recaudo de la bóveda deja de ser prueba | 2 | ancla |
| $\varepsilon^B$ | Elasticidad de la base gravable a la tarifa (forma lineal, Δτ/τ̄) | 0 | 0 | — | 1 | elasticidad | Sin evidencia: no hay estudio colombiano en el catálogo. Intervalo de 0 a 1 por cota de forma: con más de 1, subir la tarifa bajaría el recaudo sin evidencia de ello. La prueba de Δ con las reformas de 2012 y 2016 la pone a prueba | 5 | sin evidencia |
| $\theta_p$ | Elasticidad del componente de exportaciones de los excedentes financieros de Ecopetrol que pasan al GNC (no toda la renta petrolera) al precio de exportación del año anterior | 0 | 0,72 | 1,44 | 2,88 | elasticidad | Rincón, Berthel y Gómez (2003), pp. 17-18 y Anexo 3, salida 3.8: ln(CE_t) = α + θ ln(PX_{t−1}), con CE el componente exportador de los excedentes que Ecopetrol transfiere al GNC (dividendos) y PX el precio implícito de exportación del crudo (dólares por barril); MCO, T = 12 (1991-2002), R² ajustado 0,75, F = 4,5, significativo solo al 10 %; la nota 5 dice que no se separó el efecto cantidad. El R² ajustado de 0,75 con F = 4,5 y T = 12 no cuadran para un regresor (se esperaría F ≈ 33): error de impresión del anexo o regresores no mostrados (la sección 5.1 añade una dummy); la cifra 1,44 se mantiene. Sin e.e. ni t. Punto colombiano correlacional: ×0,5 y ×2. Banco de efectos: `rincon-2003-renta-petrolera`. `f02-rincon-berthel-gomez-2003-balance-fiscal-estructural` | 2 | ancla |
| $\psi_{FEPC}$ | Sensibilidad del déficit del FEPC a la brecha entre el precio internacional y el local | 0 | 0,21 | 0,42 | 0,84 | billones de COP por USD/barril (escenario de 2026; en otros años se escala con el volumen de combustibles y la tasa de cambio) | CARF (informe de abril de 2026) vía la ficha del plan 2022, sección 8, referencia [4] (`ficha-plan-2022:4`): con Brent de USD 100 y TRM de 3.700, cada dólar del barril suma 420.000 millones de pesos al déficit del fondo. Es un escenario, no una elasticidad general: punto sin rango, ×0,5 y ×2 | 1 | ancla |
| $\rho_0$ | Intercepto de la reacción fiscal estimada | 0 | −1,2 | −0,496 | 0,21 | puntos del PIB | Cálculo propio indicativo, la misma regresión de ρ_b (e.e. Newey-West 0,354; rango ±2 e.e.). Con la brecha del HP de dos lados sobre 1970-2025 sale −0,644 | 2 | estimado |
| $\rho_b$ | Reacción del balance primario a la deuda del año anterior (Bohn) | 0 | −0,048 | 0,0024 | 0,052 | puntos de balance primario por punto de deuda | Cálculo propio indicativo de este trabajo: MCO de 1971-2005 del balance primario sobre la deuda del año anterior, la brecha del producto del filtro HP unilateral (λ = 100, sobre ln Y desde 1950 con la PWT y el crecimiento empalmado del DANE) y el ajuste por TOT; e.e. Newey-West 0,025; R² 0,27; rango ±2 e.e. Series compuestas de datos/colombia_historico.json y TOT_AJUSTE_PIB de datos/wdi_wgi.json. Con la brecha del HP de dos lados sobre 1970-2025, 0,009 (0,030; R² 0,07); sobre 1970-2005, 0,012 (0,027). En ningún caso se distingue de cero. Correlacional, sin identificación. La rama es estable solo si ρ_b supera el costo real de la deuda (M2.18) | 2 | estimado |
| $\rho_y$ | Reacción del balance primario a la brecha del producto | 0 | 0,069 | 0,211 | 0,353 | puntos por punto de brecha | Ídem (e.e. 0,071). Depende del filtro: con el HP de dos lados sale −0,028 (0,101) sobre 1970-2025 y −0,014 (0,089) sobre 1970-2005; el motor recursivo solo puede calcular la brecha unilateral | 2 | estimado |
| $\rho_T$ | Reacción del balance primario a la ganancia de intercambio | 0 | −0,268 | 0,142 | 0,552 | puntos por punto del PIB | Ídem (e.e. 0,205); 0,20 (0,20) con el HP de dos lados | 2 | estimado |
| $\Delta\rho^{\text{estr}}$ | Cambio de la reacción a la deuda en un año de estrés, en la rama estimada | 0 | — | — | — | puntos por punto de deuda | Sin evidencia: en 1971-2005 hay un solo episodio (1999), y el de 2020-2021 está en la bóveda; sin cifra (regla 5.1) | 5 | sin evidencia |
| $\bar b$ | Ancla de deuda neta del GNC de la regla fiscal | — | — | 55 | — | % del PIB | Ley 1473 de 2011, art. 5, modificada por la Ley 2155 de 2021, art. 60 (`f02-marco-regla-fiscal-y-comite-autonomo`; T10 P9; T01 P5 y P13) | 1 | dato (regla de M1) |
| $b^{\max}$ | Límite de deuda neta del GNC de la regla fiscal | — | — | 71 | — | % del PIB | Ídem | 1 | dato (regla de M1) |
| $\underline{pb}$ | Piso del balance primario cuando la deuda neta pasa del límite | — | — | 1,8 | — | % del PIB | Ley 1473 de 2011, art. 5, parágrafo 3, vía T01 P5 y P13 | 1 | dato (regla de M1) |
| $\underline{pb}^{\,\text{trans}}_t$ | Pisos transitorios del balance primario neto estructural (Ley 2155) | — | −4,7 | — | 0,5 | % del PIB: −4,7 (2022), −1,4 (2023), −0,2 (2024) y +0,5 (2025); es una senda, no un rango | Ley 2155 de 2021, art. 60, vía T01 P5 (verificada contra el texto vigente) | 1 | dato (regla de M1) |
| $\bar d^{\,1473}_t$ | Déficit estructural total máximo del GNC de la Ley 1473 original | — | 1 | — | 2,3 | % del PIB: 2,3 (2014), 1,9 (2018) y 1,0 (desde 2022); senda lineal entre esos puntos (supuesto); es una senda, no un rango | Ley 1473 de 2011, texto original, vía T01 P5 (verificada) | 1 | dato (regla de M1) |
| $pb^{\text{ancla}},\ \kappa_R$ | Nivel en el ancla y pendiente del balance mínimo frente a la deuda neta, desde 2026 | — | — | — | — | % del PIB; puntos por punto de deuda | Ley 1473 de 2011, art. 5 reformado por la Ley 2155 de 2021: la fórmula salió ilegible en la copia leída (T10); dato por leer en el texto oficial antes de E1. Sin ellos M2 no corre la regla en los escenarios | 1 | dato (pendiente) |
| $d_t$ | Desvío persistente del balance primario frente a la meta de la regla | 0 | 0,75 | 1,5 | 3 | puntos del PIB | T01 P5 y P13 (CARF 2026): en 2024 el balance primario fue −2,4 % del PIB frente a una meta de −0,9 %, el único año bajo la regla (n = 1): punto, ×0,5 y ×2. Variante: el 1,1 de 2025 (−3,5 frente a −2,4) es el desvío frente a la meta del Confis con la cláusula de escape activa, otro concepto. Solo para escenarios desde 2026 | 1 | dato |
| $\varrho^{\max}$ | Rigidez más alta observada, que fija el piso del gasto flexible | — | — | 0,906 | — | fracción del gasto total con intereses | T03 P2 (CARF): 90,6 % en 2024, el máximo de 2019-2025. El piso g̲^flex = (1 − ϱ^max)(g^prim + int) es un supuesto: el gasto flexible no baja de lo ya visto | 5 | supuesto (con dato) |
| $\mu$ | Fracción de la deuda que se refinancia cada año (1 / plazo medio) | — | — | 0,167 | — | por año | Supuesto: 1/6, por el plazo de 24 trimestres de Steven (`P.maturityQ`, src/config.js). Con él, un cambio de tasas pasa 17 % el primer año y la mitad en 3,8 años. Por reemplazar con la vida media de la deuda del GNC (MinHacienda), que no está en el catálogo | 5 | supuesto |
| $\Delta i^M$ | Brecha entre la tasa de mercado y la multilateral | 0 | 0 | — | — | puntos porcentuales (hasta el spread del año) | Sin evidencia: no hay cifra en el catálogo; intervalo de 0 al spread del año (el crédito multilateral no es más caro que el de mercado; opción (b) de la Pregunta 1) | 5 | sin evidencia |
| $r^{\text{dom}}$ | Tasa real de los TES en escenarios (regla de Fisher) | — | — | — | — | % anual | Dato por bajar (tasa de los TES del Banco de la República, deflactada; no está en el catálogo) | 1 | dato (pendiente) |
| $m_F$ | Multiplicador del impulso fiscal (Δpb) sobre el producto | 0 | — | — | — | puntos del PIB por punto de impulso | Sin evidencia: el catálogo no trae multiplicadores (faltante declarado de M2 en FUENTES-MOTOR); sin cifra (regla 5.1). Si se explora, el punto fijo del año exige m_F·max(ρ_y, ηR/100) < 1 (m_F < 2,8 con los extremos de este documento) | 5 | sin evidencia |
| $s^B$ | Fracción de la renta extraordinaria de materias primas del GNC que se ahorra (palanca de diseño) | 0 | 0,0825 | 0,165 | 0,4 | fracción | Analogía con la regla de ahorro de las regalías, que es otra base (los ingresos del SGR, no los del GNC): Ley 2056 de 2020, art. 22 (remanente del SGR de 16,5 %; el FAE recibe al menos la mitad, 8,25 %; podría ser 11,5 % si el 5 % adicional a los productores sale de fuera de los numerales 1 a 8, sin verificar: variante) y Acto Legislativo 05 de 2011 (hasta 30 % al FAE más 10 % pensional), vía T01 P6 y P13 y T14-M27. El 0 es el neutro. Peldaño 1 solo para la regla legal del SGR | 1 | palanca |
| $\phi^{\text{ext}}$ | Parte del gasto de emergencia financiada con crédito externo | 0 | — | 0,382 | — | fracción del gasto de emergencia | CONPES 3131, Cuadro 2: 38,2 % del presupuesto total del FOREC (`conpes-3131-forec`); un evento | 1 | ancla |
| $\rho_\pi$ | Persistencia de la inflación frente a su ancla | 0 | 0,2 | 0,39 | 0,8 | adimensional | Previo ancho centrado en un MCO indicativo de este trabajo: 0,39 (e.e. Newey-West 0,13) con el ancla unilateral de tres años en todo 1974-2005; con la meta desde 1991 hay que reestimarlo. Con un ancla por régimen sale 0,42 y con una sola media 0,82 (cálculo del verificador). El zoom de Steven usa 0,4 por trimestre como supuesto. Se calibra con las desviaciones frente al ancla, no con el nivel del patrón 7 | 4 | libre (patrón 7) |
| $\mu_m$ | Paso de la monetización del déficit a la inflación | 0 | — | — | — | puntos de inflación por punto del PIB monetizado | Sin evidencia; sin cifra (regla 5.1). El motor de Steven usa 1,0 por trimestre como supuesto (docs/MODELO.md §11) | 5 | sin evidencia |
| $\mu_e$ | Traspaso de la devaluación del año anterior a la inflación | 0 | 0 | — | 1 | puntos de inflación por punto de devaluación | Sin evidencia: no hay estudio colombiano en el catálogo. Intervalo de 0 a 1 por cota de forma (traspaso completo). El zoom de Steven usa 0,25 por trimestre como supuesto (docs/MODELO.md §11) | 5 | sin evidencia |
| $\mu_*$ | Paso de la inflación de EE. UU. (sobre su media de 1970-2005) a la de Colombia | 0 | 0 | — | 1 | puntos por punto | Sin evidencia; intervalo de 0 a 1 por cota de forma (paso completo) | 5 | sin evidencia |
| $\sigma_w$ | Dispersión lognormal del ingreso dentro de cada grupo | — | 0,3 | — | 0,8 | desviación del log del ingreso | Sin estudio: previo ancho, sin central; se calibra con el Gini (patrón 10) | 4 | libre (patrón 10) |
| $\lambda^{TR}_{g,\text{SGP}}$ | Incidencia del SGP (gasto en especie) sobre el ingreso posfiscal, por decil | — | 0,005 | 0,048 | 0,714 | fracción del ingreso posfiscal de cada decil (dato por decil, no rango: decil 10, total y decil 1) | DNP, Sinergia (2015), «Balance de resultados del PND 2014», §8.6, p. 180 (cuadro CEQ con la ECV de 2010), vía T14-M30. Es un cociente sobre el ingreso de cada decil, no la parte del total: la exposición μ_{g,SGP} se arma con él y el ingreso de cada decil, y solo entra al ingreso extendido de la variante CEQ, no a la pobreza monetaria | 1 | dato (variante CEQ) |
| $\lambda^{TR}_{g,\text{pen}}$ | Parte de los subsidios pensionales que reciben los quintiles 4 y 5 | — | — | 0,742 | — | fracción | DNP (datos de 2015) vía Farné (2018), T03 P6.b: sirve para fijar las exposiciones μ_{g,pen} por grupo. El 0,86 al quintil 5 de la Comisión del Gasto (2017) es de prensa, mide otra cosa y es incompatible con el anterior: queda como variante, no como extremo | 1 | dato |
| $\beta_{AG}$ | Baja de la pobreza al llevar a la mediana la capacidad de los municipios de abajo | 0 | 2,9 | 11,2 | 14,2 | puntos porcentuales de población fuera de pobreza (mediana municipal; en M2.25 se dividen por 100) | Acemoglu, García-Jimeno y Robinson (2015), American Economic Review 105(8): 2364-2409, Tabla 5 (p. 2389 impresa; p. 26 del PDF), Panel I (modelo lineal): 57,1 → 60,0 (parcial) y 68,3 (general); el modelo no lineal, estimado por SMM, da 71,3 (general) y 61,8 (parcial). Bajo = 60,0 − 57,1 = 2,9; central = 68,3 − 57,1 = 11,2; alto = 71,3 − 57,1 = 14,2 (envolvente de cifras sin e.e., M0.4); vía T02 P6.1. El 70,0 y el 12,9 eran del documento de trabajo NBER w19813 (estimación no lineal por MLE). Banco de efectos: `agjr-2015-capacidad-estatal-red`. `f13-agjr-2015-capacidad-estatal-red` | 2 | ancla |
| $\Delta_k$ | Salto de la PTF agrícola de una tecnología nueva (análogo histórico; es el total de la ventana y se reparte entre las tecnologías que entran en ella) | 0 | 0,037 | 0,074 | 0,148 | log en la ventana de adopción | USDA ERS, International Agricultural Productivity: PTF agrícola de 60,8 a 65,5 en 1966-1974, ln(65,5/60,8) = 0,0745 (`usda-ers-productividad-agricola`). Análogo extrapolado a tecnologías futuras: punto, ×0,5 y ×2. El +0,79 log del arroz no se aplica al agro entero | 3 | ancla (análogo) |
| $T_k$ | Ventana de adopción de un salto tecnológico agrícola | — | 4 | 8 | 16 | años | Arroz 1966-1974 (F17: +0,79 en 8 años; matriz, cruce tecnologia.economia): punto, ×0,5 y ×2. El 5 de la versión anterior no tenía fuente | 1 | entrada |
| $\ell$ | Pérdida potencial de café en una epidemia de roya sin variedades resistentes | 0 | 0,45 | 0,48 | 0,49 | fracción de la producción | Derivado en F17: pérdida/(1 − r), con la caída de 0,29 a 0,32 de 2008-2011 (`avelino-2015-roya`) y r = 0,35 en 2010 (`wcr-colombia-cafe`); vale lo que su insumo más débil. La roya de 2008-2011 lo fijó: no lo valida | 2 | derivado |
| $\sigma_{IA}$ | Fracción del empleo con potencial de automatización total por IA generativa | 0 | 0,005 | 0,035 | 0,065 | fracción del empleo | OIT y Banco Mundial (2024), WP 121: 2 % a 5 % en América Latina (Colombia, Figura 12: 5,5 % de las mujeres y 1,6 % de los hombres). Rango duplicado. `ilo-wb-wp121-genai-latam`. La medición de 2024 (`tec-automatizacion-ia-2024`) lo fijó: no lo valida | 3 | ancla |
| $\theta_{IA}$ | Ganancia de productividad por la adopción completa de IA generativa | 0 | −0,074 | — | 0,074 | log de PTF por unidad de adopción | Sin evidencia: el estudio mide exposición (8 % a 14 % de los empleos con potencial de aumento de productividad), no efecto. Intervalo simétrico, tan ancho como el salto de productividad medido de su clase (Δ_k), por la regla M0.6: ninguna identidad fija el signo (revisión del 9-dic; antes iba de 0 al techo) | 5 | sin evidencia |
| $\beta_N$ | Efecto de El Niño fuerte en el crecimiento del año del pico (moderado −0,5 y extremo −0,9, cada uno con ×0,5 y ×2) | 0 | −1,2 | −0,6 | −0,3 | puntos de crecimiento (en M2.6 se dividen por 100) | Andrian y otros (2024, BID; p. 18 del PDF y Gráfico 6, pp. 16-17) y CEPAL (2026), Cuadro 2 (`andrian-2024-bid-el-nino-andes`; `cepal-2026-informe-especial-3-nino`): proyección condicional, cifras verificadas en el original por el banco de efectos (`andrian-2024-nino-crecimiento`, 9-dic); sin error estándar ni intervalo: los valores por intensidad no son incertidumbre. El escenario extraordinario del estudio es de +2,5 °C en el Niño 3.4 (moderado 1,25; fuerte 1,7; nota 20, p. 16), no los 2,25 °C, que son la definición de la CEPAL. Rango ×0,5 y ×2 de cada categoría; las categorías van por el pico del ONI con los umbrales de M1. Se combina en M0 por metaanálisis con Martin (2016): −0,76 | 2 | ancla provisional |
| $\rho_N$ | Memoria del efecto de El Niño en el nivel del producto | 0 | 0 | — | 0,9 | fracción por año | Rango de sensibilidad sin estudio colombiano: se corre en dos escenarios declarados, 0 (el nivel se recupera al año siguiente) y 0,5. El 1 (pérdida permanente, como sugiere el panel mundial de Callahan y Mankin 2023: −2,92 puntos a cinco años, vía CEPAL 2026) no es estacionario y queda como prueba de estrés aparte | 5 | rango de sensibilidad |
| $\beta^\pi_N$ | Efecto de El Niño fuerte en la inflación del año siguiente (supuesto del motor; el estudio da el mismo año calendario) (moderado 1,7 y extremo 3,3, cada uno con ×0,5 y ×2) | 0 | 1,15 | 2,3 | 4,6 | puntos de inflación | Andrian y otros (2024; p. 6 del PDF y Gráfico 7) y CEPAL (2026), Cuadro 2: proyección, cifras verificadas en el original por el banco de efectos (`andrian-2024-nino-inflacion`, 9-dic), sin e.e. ni intervalo. El estudio da el crecimiento y la inflación del mismo año calendario: poner la inflación en el año siguiente es un supuesto del motor. Escenario extraordinario de +2,5 °C. Rango ×0,5 y ×2, que cubre el 1,2 de Martin (2016). Alimentos: +7,3 puntos entre los meses 5 y 9 con El Niño fuerte (Abril-Salcedo y otros 2020; `abril-salcedo-2020-nino-alimentos`) | 2 | ancla provisional |
| $\beta_D$ | Pérdida bruta de producción del año por cada punto del PIB de daño de un desastre | 0 | 0,043 | 0,086 | 0,172 | puntos del PIB por punto del PIB de daño (en M2.6 se dividen por 100) | CEPAL (1999), p. 76: daño de 2,2 % del PIB y pérdida de producción de 0,19 % en el terremoto del Eje Cafetero (`cepal-1999-eje-cafetero`); según CEPAL, la reconstrucción compensa el efecto en el PIB nacional: 0,19 es la pérdida bruta, no la neta. Cociente propio, 0,19/2,2; un evento: ×0,5 y ×2 | 1 | ancla |
| $\rho_R$ | Inversión de reconstrucción sobre daño | 0 | 0,32 | 0,54 | 1,46 | razón | ERN Colombia (2004), Tabla 1.67: Atrato Medio 0,32; Popayán 0,47; Eje Cafetero 0,54; Tierradentro 0,86; Armero 1,46 (`ern-colombia-2004-desastres`) | 1 | ancla |
| $s_R$ | Parte del gasto de emergencia que se financia reasignando otros gastos | 0 | 0 | 0,33 | 1 | fracción | Sin evidencia: aritmética propia de un solo evento, 1 − 0,4/0,6 con CEPAL (1999), p. 77 (efecto neto de 0,4 % del PIB sobre 0,6 % aprobado); el texto solo dice que hubo reasignación. Intervalo de 0 a 1, calidad baja | 5 | sin evidencia |
| $m_C$ | Costo en el PIB por punto del índice de rigor del aislamiento | 0 | −0,11 | — | 0 | puntos del PIB por punto del índice OxCGRT (en M2.6 se dividen por 100) | Cota de F20 con OxCGRT y DANE (`oxcgrt-covid-politicas`): PIB −6,8 % sobre un rigor medio de 63,2 en 2020; mezcla el choque mundial, así que es cota, no estimación. Como sale de 2020, el PIB de 2020 no prueba este canal (circularidad): se prueba con 2021 y la reapertura | 4 | cota (cálculo propio) |
| $c_P$ | Costo de un episodio de paro nacional equivalente al de 2021 (de 1 a 2 meses) | 0 | 0,0025 | 0,004 | 0,0051 | fracción del PIB anual por episodio | Fedesarrollo (mayo de 2021, vía La FM): 4,8 a 6,1 billones, que con el PIB nominal de 2021 son 0,40 % a 0,51 %; Anif (paros de 2013, vía CINEP): 1,8 billones, 0,25 % del PIB de 2013 (cálculo propio con `pib_corriente_dane_base2015`; la nota no da el porcentaje). `lafm-fedesarrollo-costo-paro-2021`. Contabilidad gruesa, no efecto identificado | 1 | ancla |
| $\beta^{mig}_w$ | Salario por hora de los expuestos por punto de oferta laboral migrante | 0 | −0,008 | −0,004 | −0,002 | log por punto porcentual | Peñaloza-Pacheco (2022) (`penaloza-pacheco-2022-mercado-laboral`): punto, ×0,5 y ×2. Caruso y otros (resumen: −10 % del salario informal urbano) no es comparable en unidades y queda como variante extrema | 2 | ancla |
| $\beta^{mig}_e$ | Tasa de empleo de baja calificación por punto de oferta laboral migrante | 0 | −0,2 | −0,1 | −0,05 | puntos de la tasa de empleo de baja calificación por punto (−0,18 % del empleo medio) | Peñaloza-Pacheco (2022): −0,1 puntos porcentuales por punto de oferta laboral (fuerza laboral, no población); punto, ×0,5 y ×2 | 2 | ancla |
| $c_{mig}$ | Gasto fiscal por la atención de migrantes | 0 | 0 | — | 0,5 | % del PIB por año | Sin medir. Techo recomendado por el Comité de la Regla Fiscal vía el MFMP 2019 (`ficha-plan-2014:6`): intervalo de 0 al techo (opción (b) de la Pregunta 1) | 5 | sin evidencia (con techo) |
| $\varepsilon^{\text{exp}}$ | Fracción del empleo expuesta a la IA generativa | 0 | 0,2 | 0,32 | 0,44 | fracción del empleo | OIT y Banco Mundial (2024), WP 121 (`ilo-wb-wp121-genai-latam`): de 26 % a 38 % de los empleos de América Latina; rango duplicado (regla de M0) alrededor de 32 %. Solo traduce F^IA (fracción de los empleos expuestos) a empleo total; no mueve las ecuaciones | 3 | ancla |
| $e_{\text{urb}}$ | Empleo urbano con alto potencial de automatización por IA | 0 | 0,0195 | 0,039 | 0,078 | fracción del empleo urbano | WP 121, Colombia, Figura 12, p. 30 (`ilo-wb-wp121-genai-latam`): 3,9 %; punto sin rango, ×0,5 y ×2. La exposición se calculó con una correspondencia ocupacional de otro país. La fuente dice que es más alta con más educación e ingreso | 3 | ancla |
| $e_{\text{rur}}$ | Empleo rural con alto potencial de automatización por IA | 0 | 0,004 | 0,008 | 0,016 | fracción del empleo rural | WP 121, Colombia, Figura 12, p. 30: 0,8 %; punto sin rango, ×0,5 y ×2 | 3 | ancla |
| $\gamma_{\text{dec}}$ | Gradiente de la exposición a la IA por decil dentro de cada área (0 = sin gradiente; 1 = el decil más pobre no está expuesto y el más rico lo está al doble) | 0 | 0 | — | 1 | fracción | Sin evidencia (con techo): la fuente da la dirección (más exposición con más educación e ingreso) pero no la magnitud por decil; de 0 a 1 por cota de definición (φ no baja de 0) | 5 | sin evidencia (con techo) |
| $\nu_L$ | Del flujo de crédito a las empresas (frente a la corrida de referencia) al objetivo de la inversión privada (M2.9; puente M11.17) | 0 | — | — | — | fracción de la inversión por punto del PIB de crédito | la cifra, el rango y la fuente viven en M11 (dueño del puente); aquí solo se nombra el término. Neutro 0: con M11 apagado M2 queda sin canal financiero, como hoy | 5 | sin evidencia |
| $\nu_N$ | Del crédito hipotecario nuevo (frente a la referencia) a la inversión residencial en el objetivo de M2.9 (puente M11.18; en M11 se llamaba ν_V) | 0 | — | — | — | fracción de la inversión por punto del PIB de crédito | la cifra, el rango y la fuente viven en M11 (dueño del puente); aquí solo se nombra el término. Neutro 0: con M11 apagado M2 queda sin canal financiero, como hoy | 5 | sin evidencia |
| $\nu_c$ | Del flujo de crédito de consumo a los hogares (frente a la referencia) al ciclo M2.6 (puente M11.17) | 0 | — | — | — | puntos del ciclo por punto del PIB de crédito | la cifra, el rango y la fuente viven en M11 (dueño del puente); aquí solo se nombra el término. Neutro 0: con M11 apagado M2 queda sin canal financiero, como hoy | 5 | sin evidencia |
| $\nu_H$ | Del precio real de la vivienda (frente a la referencia) a la construcción en el ciclo M2.6 (puente M11.18) | 0 | — | — | — | puntos del ciclo por log del precio | la cifra, el rango y la fuente viven en M11 (dueño del puente); aquí solo se nombra el término. Neutro 0: con M11 apagado M2 queda sin canal financiero, como hoy | 5 | sin evidencia |
| $\sigma_e$ | Dispersión (log) del peso aleatorio de un enlace de conducta (A1, M2.28) | 0 | 0 | — | — | log | Sin cifra: la dispersión del efecto entre episodios observados no está medida para ningún enlace de M2; se aplica la regla «sin dato» de M0. Prueba de rechazo: si la cobertura de las bandas fuera de muestra no mejora frente a σ = 0, vuelve a 0 | 5 | sin evidencia |
| $\pi_e$ | Probabilidad de que un enlace de conducta se corte en un año (A1) | 0 | 0 | — | — | probabilidad | Sin cifra: sin dato de cortes de los enlaces (regla «sin dato» de M0) | 5 | sin evidencia |
| $\phi_e$ | Persistencia anual del peso aleatorio de un enlace (A1) | — | — | — | — | sin unidad | Sin cifra: irrelevante con σ = 0; regla «sin dato» de M0 Neutro: inerte con σ_e = 0. | 5 | sin evidencia |
| $\rho_c$ | Correlación entre los pesos de los enlaces que salen del mismo motor (A1) | — | — | — | — | sin unidad | Sin cifra: irrelevante con σ = 0; regla «sin dato» de M0 Neutro: inerte con σ_e = 0. | 5 | sin evidencia |

## Entradas y salidas

Contrato con los demás motores: un dueño por variable. Donde una arista no está en el diagrama de motores, se dice.

**Entradas**

| Variable | Unidad | De | Cuándo | Enlace (A1) |
|---|---|---|---|---|
| Magnitudes, rangos, peldaño y procedencia de cada efecto; factores de puente (PIB de la PWT a pesos de 2015, capacidad estatal a DE del WGI) | — | M0 | fuera del paso | no aplica: parámetros de M0: fuera del paso |
| Precios del café, el petróleo, el carbón y el oro; precio de las importaciones; términos de intercambio (dueño M1, que los llama TI) | US$; índice | M1 (la arista M1 → M2 del diagrama dice precios, tasas, clima, migración y reglas: le faltan tecnología, terceros y pandemia) | mismo año (la renta petrolera usa el precio del año anterior) | mixto: contable: M2.12 y M2.13 (identidades); conducta: e01, e02 y e03 |
| Exportaciones por producto (café, petróleo, carbón, oro), para los pesos σ^X y el impuesto al café | millones de US$ | M1 (series observadas; en escenarios, su regla) | mismo año | contable: pesos y recaudo del impuesto al café (identidades) |
| Producción de petróleo y de café (en escenarios, con la regla de M1, que restaría ΔQ^consulta) | barriles; sacos | M1 (serie observada; en escenarios, regla) | mismo año | contable: cantidad de la renta petrolera (elasticidad 1, mecánica) |
| Tasa de la Reserva Federal r* e inflación de EE. UU. π* | % anual | M1 | mismo año | mixto: contable: costo de la deuda y Δln e (M2.20, M2.21, M2.14); conducta: e04 y e05 |
| Spread soberano sp (EMBI), semiendógeno | puntos básicos | M1 (serie observada; en un contrafactual queda igual: su reacción es de M9) | mismo año | mixto: contable: tasa efectiva (M2.21); conducta: e04 |
| Fase, pico y categoría de ENSO (moderado, fuerte o extremo con los umbrales de M1); daño de los desastres súbitos; pérdidas de fondo de los eventos menores Δ^men | categoría y °C; % del PIB | M1 | mismo año | mixto: contable: capital destruido D_t (M2.7); conducta: e06 y e07 |
| Rigor medio del aislamiento R̄ | índice 0-100 (OxCGRT) | M1 | mismo año | conducta: e08 |
| Reglas vigentes: tarifas legales (con el impuesto al café), regla del SGP, regla fiscal y cláusula de escape observada, aranceles (χ), meta de inflación del Banco de la República | varias | M1 (registro ADICO; la cláusula en escenarios es de M2) | mismo año | contable: reglas legales: tarifas, SGP, regla fiscal, cláusula de escape, aranceles y meta de inflación |
| Curvas de adopción: IA F^IA y variedades resistentes r (la factura electrónica F^FE la usa M6, no M2) | fracción | M1 (Bass y escalones) | mismo año | conducta: e10 y e12 |
| Exportaciones al socio que se cierra X^V, su cierre K y la reapertura (fecha de escenario) | millones de US$; 0-1 | M1 (dueño; M1.18) | mismo año | conducta: e09 |
| Desembolsos del FMI, el Banco Mundial y el BID (solo lo girado); financiamiento multilateral disponible B^max, informativo. Las amortizaciones son de M2 (integración del 5-dic; serie de SUAMECA en la historia; en escenarios, el saldo sobre el plazo medio) | millones de US$ | M1 (observados; en escenarios, su regla de activación) | mismo año | contable: desembolsos y financiamiento disponible (M2.20) |
| Avance de los saltos técnicos ϖ_k (M1 los llama w_k) e índice de estabilidad de reglas IER | fracción; conteo | M1 | mismo año | conducta: e11 y e13 |
| Régimen de crisis global (informativo: llega por precios, exportaciones, remesas e inversión extranjera) | 0-1 | M1 | mismo año | no aplica: informativo: no entra a ninguna ecuación |
| Remesas y renta neta al exterior | % del PIB | M1 (series observadas que transmite; en escenarios, palanca de M10) | mismo año | mixto: contable: ingreso nacional (M2.13); conducta: e14 |
| Tasa de interés de los TES (para i^dom en la historia; en escenarios la calcula M2) | % anual | M1 (serie observada que transmite; por bajar) | mismo año | contable: costo de la deuda interna (M2.21) |
| Stock nacional de migrantes venezolanos M^V y su parte en edad de trabajar; regularización | personas; fracción | M1 (dueño del stock y el flujo nacionales; M7 los reparte por departamento) | mismo año | mixto: contable: fuerza laboral (M2.2); conducta: e15 |
| Población en edad de trabajar por área (urbana y rural) y población total, urbana y rural. La participación laboral no llega: es estado de M2 | personas; fracción | M7 (la arista M7 → M2 del diagrama dice fuerza laboral: debe decir población en edad de trabajar y escolaridad) | mismo año | contable: población: identidad |
| Escolaridad por cohorte, que M2 convierte en capital humano h con los retornos de Núñez y Sánchez (2000) vía Cárdenas (13,4 %, 10,1 % y 6,8 %; `cardenas-2001-crecimiento-colombia`) | años | M7 (educación) | mismo año | contable: capital humano de la PWT |
| Reformas aprobadas o retiradas (tarifas, bases, pensiones, SGP) y acuerdos de gasto | varias | M5 | mismo año | contable: leyes aprobadas o retiradas (reglas) |
| Intensidad de la protesta I_t y paro nacional; M2 los pasa a I^paro (episodios equivalentes al paro de 2021) | luchas por año; 0-1 | M5 (falta en la arista M5 → M2 del diagrama, que solo dice reformas) | mismo año | conducta: e17 |
| Normas caídas en las cortes, con su efecto diferido en recaudo o gasto | lista | M5 | mismo año | contable: reglas caídas (efecto diferido, regla) |
| Inversión pública ejecutada I^G y efectiva I^ef (M3 es dueño de las dos y de la cota por la fuga φ); acervo de obras inconclusas. M2 usa la razón de cada una con su valor observado | billones de pesos de 2015; fracción | M3 | mismo año | mixto: contable: acervos de capital público (M2.7 y M2.8); conducta: e16 |
| Gasto ejecutado en caja y rezago presupuestal, para la identidad fiscal | billones de pesos de 2015 | M3 | mismo año | contable: identidad fiscal |
| Evasión del IVA y de la renta ev_j, con el efecto de la factura electrónica ya dentro (M6.8); desde 2005 | fracción del recaudo potencial | M6 | mismo año | contable: evasión: identidad del recaudo (M2.15) |
| Informalidad laboral y necesidad | fracción de los ocupados | M6 | mismo año | contable: partes de la masa salarial (M2.23) |
| Pago de cartera declarada (recaudo por gestión) | fracción | M6 | mismo año | contable: recaudo por gestión (M2.15) |
| Confianza interpersonal Θ | % que dice que se puede confiar | M6 (dueña de la confianza; la serie es de M7). La arista M6 → M2 del diagrama solo dice evasión e informalidad | año anterior | conducta: e18 |
| Tasa de homicidios V | por 100.000 habitantes | M4 | mismo año | conducta: e19 |
| Capacidad estatal S. M4 la da en agencias (red de AGJR) y el canal β_S la necesita en DE del WGI entre países: el puente lo fija M0 con Hanson y Sigman (1970-2015). Contrato (integración del 5-dic): la capacidad propia es de M3 y la red de AGJR, en agencias, de M4, que debe restaurarla (hoy no la calcula nadie) | índice de agencias; DE | M4 | mismo año | conducta: e20 |
| Renta de la coca y de la economía ilegal ℱ^ilegal: se prueba aparte, fuera de la estimación del tipo de cambio real | % del PIB | M4 (falta en la arista M4 → M2 del diagrama) | mismo año | conducta: exploración: fuera de la estimación del tipo de cambio real; sin término hoy (no es enlace con peso) |
| Desplazamiento y tierra abandonada: sin canal con cifra en M2 (los cruces de tierra los lleva M4) | personas; ha | M4 | año anterior | no aplica: sin canal con cifra en M2 |
| Fracción del experimento de la red de capacidad municipal f^AG | 0-1 | M10 (palanca del experimento de Q3; integración del 5-dic: M4 no la produce) | mismo año | no aplica: palanca de M10 |
| Crédito de M11 frente a la corrida de referencia: flujos a las empresas (ℓ^f) y de consumo (ℓ^h), crédito hipotecario nuevo N y precio real de la vivienda p^H | fracción del PIB; log | M11 | mismo año (M11 corre en el paso 8, antes que M2) | conducta: e21: puentes M11.17 y M11.18 (ν_L y ν_N en M2.9; ν_c y ν_H en M2.6); sin cifra, neutro 0 |
| Costo neto de los rescates financieros a^resc (desembolsos menos recuperaciones de FOGAFIN, M11.16) | % del PIB | M11 | mismo año | contable: suma a la identidad de la deuda (M2.20); neutro 0, y con M11 apagado sigue en la cuña a, como hoy |
| Modos, escenarios y palancas (s^B, remesas, participación laboral y σ^fx de escenario, variantes de cuña y de estructura) | — | M10 | fuera del paso | no aplica: palancas y modos de M10 |

**Enlaces de entrada: contables y de conducta (A1).** Un enlace es contable si el valor que llega entra a una identidad (plata, presupuesto, población, reglas legales): la plata debe cuadrar, así que su peso aleatorio es siempre 1 (σ = 0 y π = 0). Es de conducta si pasa por un coeficiente de comportamiento (β, θ, ν, μ, ζ, a, b): entra con el peso de M2.28. De las 35 filas de «Entradas» (las 34 de antes y la nueva de M11), 13 son contables, 7 mixtas (su parte contable y su parte de conducta se separan por ecuación), 10 de conducta y 5 no aplican (parámetros, informativas o palancas). Las relaciones de conducta son 21: en la tabla, «v⁰» es el valor de referencia que llega cuando el enlace se corta y el que resta en la desviación; en los términos en diferencias es el valor del año anterior. El factor común η de un motor de origen lo comparten sus enlaces.

| Enlace | Variable | Origen | Término que la recibe (ecuación) | v⁰ |
|---|---|---|---|---|
| e01 | Términos de intercambio TOT_t | M1 | β_T·ln(TOT/TOT^tend) (M2.6) | TOT^tend_t, la media de los diez años anteriores |
| e02 | Términos de intercambio en el tipo de cambio real | M1 | a_T·Δln TOT y b_T·ln TOT (M2.14) | ln TOT_{t−1} |
| e03 | Precio del petróleo del año anterior | M1 | θ_p (M2.16) | P^oil_ref |
| e04 | Costo real del financiamiento externo (r*, sp, π*) | M1 | ν_r (M2.9) | el paréntesis en 0 (el costo medio de 1970-2005) |
| e05 | Inflación de EE. UU. π* | M1 | μ_* (M2.22) | π̄*, su media de 1970-2005 |
| e06 | Categoría de El Niño k_t | M1 | β_N y ρ_N (M2.6); β^π_N (M2.22) | neutral (sin efecto) |
| e07 | Daño de los desastres súbitos | M1 | β_D (M2.6) | 0 |
| e08 | Rigor medio del aislamiento R̄ | M1 | m_C (M2.6) | 0 |
| e09 | Exportaciones al socio que se cierra X^(p) | M1 | ζ_X (M2.6) | el promedio de los tres años anteriores |
| e10 | Adopción de IA F^IA | M1 | σ_IA (M2.3 y M2.27); θ_IA (M2.4) | F^IA_{t−1} |
| e11 | Avance de los saltos técnicos ϖ_k | M1 | Δ_k (M2.11) | ϖ_k(t−1) |
| e12 | Variedades resistentes r_t | M1 | ℓ en la roya (M2.11) | r_{t−1} |
| e13 | Índice de estabilidad de reglas IER | M1 | ν_U (M2.9) | su media de 1970-2005 |
| e14 | Divisas exógenas ℱ^exo (remesas, inversión extranjera, renta petrolera) | M1 | a_F y b_F (M2.14) | ℱ^exo_{t−1} |
| e15 | Migrantes venezolanos s^mig | M1 | β^mig_e (M2.3) y β^mig_w (M2.23) | s^mig_{t−1} |
| e16 | Efectividad de la inversión pública (I^ef/I^G) | M3 | θ_G (M2.4) | Δln G^E = 0 (el valor del año anterior) |
| e17 | Protesta y paro nacional I^paro | M5 | c_P (M2.6) | 0 |
| e18 | Confianza interpersonal Θ | M6 | β_C (M2.5) | Θ_{t−1} |
| e19 | Tasa de homicidios V | M4 | β_V (M2.4) y ν_V (M2.9) | V_{t−1} en la diferencia; V̄, su media de 1970-2005, en el nivel |
| e20 | Capacidad estatal S | M4 (M3 da la capacidad propia) | β_S (M2.5) | S_{t−1} |
| e21 | Crédito de M11 (ℓ^f, ℓ^h, N y p^H) | M11 | ν_L y ν_N (M2.9); ν_c y ν_H (M2.6) | la corrida de referencia de M11 (sin cambio de palanca el efecto es 0) |

**Salidas**

| Variable | Unidad | A (y cuándo) |
|---|---|---|
| PIB real, PIB por habitante y crecimiento (en pesos constantes de 2015 con el factor de puente de M0) | billones de pesos constantes; % | M1 (año siguiente: techo de las curvas de Bass). Falta esta arista en el diagrama; M5 (año siguiente); M9 (mismo año: observador de PIB constante); M10. Falta la arista M2 → M10 en el diagrama |
| Crecimiento de tendencia del PIB y de la fuerza laboral, para las sendas g_M y g_LF del zoom | por trimestre | M9 (mismo año) |
| Valor agregado nacional y por sector | billones de pesos constantes | M4 (año siguiente: base de la extorsión). Falta esta arista en el diagrama; M8 (año siguiente: rentas de los gremios) |
| Ingreso por habitante (nacional; por departamento con participaciones fijas del PIB departamental del DANE) | pesos constantes | M6 (año siguiente); M7 (año siguiente). Falta esta arista en el diagrama |
| Desempleo u y participación laboral | % de la fuerza laboral; fracción | M5 (mismo año en el cierre y año siguiente); M6 (año siguiente); M7 (año siguiente). Falta esta arista en el diagrama; M9 (mismo año) |
| Inflación π, su meta y la inflación esperada; salario real | % anual; índice | M5 (mismo año en el cierre y año siguiente); M9 (mismo año); M6 (año siguiente) |
| Pobreza Pob, Gini e ingreso de los 20 grupos | %; índice 0-1; pesos constantes | M5 (año siguiente: aprobación y agravio); M6 (año siguiente: el Gini mueve la confianza); M9 (mismo año); M10 |
| Fracción de ocupados con ingreso menor que el salario mínimo; carga legal (tarifas efectivas) | fracción | M6 (año siguiente) |
| Recaudo por impuesto y total; impuestos pagados por grupo | % del PIB | M6 (año siguiente: intercambio fiscal frente al bien público de M3); M9 (mismo año) |
| Balance global y primario; intereses; ajuste entre flujo y saldo de la deuda; umbral b† de la rama del piso | % del PIB | M9 (mismo año); M10 (mismo año) |
| Deuda bruta y neta, su composición (de mercado y multilateral; externa) y la tasa efectiva; tasa interna i^dom (los TES a 5 años en la historia) | % del PIB; % | M9 (mismo año); M10 (mismo año) |
| Rigidez ϱ y gasto rígido por componente, con su piso legal (M2 es su dueño) | fracción; % del PIB | M9 (mismo año); M3 (año siguiente). Falta esta arista en el diagrama |
| Presupuesto aprobado para el año siguiente: envolvente del gasto primario y componentes rígidos (M3 lo reparte por ejecutor y fuente) y monto aprobado de reconstrucción A^rec; PIB nominal y deflactor | billones de pesos; índice | M3 (año siguiente). Falta esta arista en el diagrama; M9 (mismo año: PIB nominal) |
| Activación de la cláusula de escape en escenarios y gasto de emergencia con fecha (M2 es su dueño; en la historia es la observada que registra M1) | 0-1; % del PIB | M1 (año siguiente: registro de reglas). Falta esta arista en el diagrama; M9 (mismo año) |
| Registro de cada coeficiente estimado: serie, periodo y canal | registros | M0 (fuera del paso, antes de sellar la versión) |
| Informalidad: no sale de M2 (integración del 5-dic): M9 la lee directo de M6, su dueño | fracción | ninguno (M9 la lee de M6) |
| Tipo de cambio real (M1 lo llama e) y nominal | índice; COP por US$ | M1 (año siguiente: precio interno del café en escenarios). Falta esta arista en el diagrama; M9 (mismo año); M10; M3 (año siguiente: TRM) |
| Ingreso nacional disponible y ganancia de intercambio | billones de pesos constantes | M10 |
| Participaciones sectoriales del valor agregado | fracción | M10 |
| Estado del año | — | M8 (año siguiente) |

## Cómo se calibra y cómo se valida

**Calibración (1970-2005).** M2 corre forzado, con las entradas observadas y las cuñas congeladas en su promedio de 1970-2005: con cuñas año a año la corrida reproduce la historia con cualquier valor de los libres, y los patrones no los identificarían. Los 7 libres se ajustan por olas (se descarta la región con implausibilidad mayor que 3 en algún patrón) y luego con ABC, midiendo la distancia en esa corrida con cuñas congeladas; los estimados salen de regresiones en la misma ventana; los anclados no se tocan, se recorren en la sensibilidad. Solo entran criterios con la cifra verificada en la fuente primaria (el patrón 8 tiene cifras por verificar), y un criterio posterior a 2005 es de validación aunque su patrón sea de calibración.

| Patrón | Serie (id del catálogo) | Periodo |
|---|---|---|
| 1 · PIB por habitante por década (3,2 % en los setenta, 1,2 % en los ochenta, 0,8 % en los noventa) | WDI `NY.GDP.PCAP.KD` (`wdi-colombia-api`); cuentas del DANE empalmadas (`f16-dane-cuentas-nacionales-base-1975-1965-1995`, `dane-cn-retropolacion-base-2015`) | 1970-2005 |
| 2 · Caídas del PIB por habitante de 1982-1983 (−1,4 % y −0,8 %) y 1999 (−5,9 %) | Ídem | 1970-2005 |
| 3 · PTF: +0,80 % al año en los setenta y −1,25 % en los noventa (verificado por T08 con la PWT 11.0) | PWT 11.0 `rtfpna` (`pwt-11-0`) | 1970-2005 |
| 4 · Cambio estructural: agro de ~25 % a ~13 % del PIB dentro de la serie vieja; pendientes del agro (−0,38) y de servicios y minería (+1,58) frente a la manufactura (la urbanización, de 58 % a 78,5 %, es entrada de M7, no salida de M2) | WDI `NV.AGR.TOTL.ZS` y `NV.IND.MANF.ZS` hasta 1999; GGDC 10 sectores (`ggdc-10-sector-2014`); ETD (`ggdc-etd-2023`); deflactores sectoriales de la retropolación del DANE (`dane-cn-retropolacion-base-2015`) | 1970-2005 (agro y manufactura del WDI hasta 1999) |
| 5 · Deuda del GNC baja hasta mediados de los noventa y salta en 1996-2002 | `gnc_deuda_bruta_pib_compuesta` (`f02-junguito-rincon-2004-series-fiscales-1899-2003` y CEPAL); contraste con `f02-fmi-gdd-deuda-gobierno-central-colombia-1950-2023` | 1970-2005 |
| 7 · Inflación de 20 % a 30 % hasta mediados de los noventa y de un dígito desde 1999-2000 (contraste: el cambio de ancla la cumple por construcción; ρ_π se calibra con las desviaciones frente al ancla) | IPC del Banco de la República (`inflacion_ipc_dic_dic`, datos/colombia_historico.json) | 1970-2005 |
| 8 · Recaudo en escalones tras cada reforma tributaria (solo las cifras verificadas; el ~45 % de fines de los noventa resultó ser la parte de los ingresos corrientes que la Ley 60 transfería a las regiones, no la rigidez total: cotejado el 9-dic) | DIAN, recaudo por impuesto (`f02-dian-recaudo-anual-por-impuesto-1970-2026`); rigidez de 68 % (1990) y 80 % (2000) del gasto primario sin intereses (`h1-wb-herrera-olaberria-2020-budget-rigidity`), que no es comparable con ϱ, que sí incluye intereses | 1970-2005 |
| 9 · Desempleo cercano a 10 % con pico de ~20 % en 2000 | OIT vía WDI (`wdi-colombia-api`); ENH (`dane-enh-anexos-1991-2000`); ECH (`dane-ech-2001-2006`) | 1975-2005 |
| 10 · Gini de 55,1 (1980, urbano) y 58,5 (1999); pobreza de 2002-2005 | PIP (`f13-pip-colombia-pobreza-ingreso`); MESEP del DANE | 1980-2005 |
| Identificación de los libres (no es patrón): qué momento mueve a cada uno | κ_u y ν_u: patrón 9 (nivel y pico del desempleo); σ: variación de los precios relativos (deflactores sectoriales del DANE); ε_A: pendiente del agro frente a la manufactura; ε_S: pendiente de servicios y minería frente a la manufactura; ρ_π: desviaciones de la inflación frente a su ancla; σ_w: patrón 10 (Gini). Antes de gastar corridas se verifica que cada libre se identifique (Sobol de primer orden o rango del jacobiano); el que no se identifique vuelve a su previo | 1970-2005 |
| Parámetros estimados (no son patrones): reacción fiscal (con la brecha del filtro HP unilateral), tipo de cambio real (corrección de error), ajuste de la inversión, previos de Okun y de la inflación | Series compuestas fiscales, ITCR, FBKF, desempleo, IPC y TOT (datos/colombia_historico.json, datos/wdi_wgi.json, datos/pwt_maddison.json, SUAMECA) | 1970-2005 |

**Validación.** La bóveda de M2 es 2006-2026 (bonanza y caída del petróleo, pérdida del grado de inversión, COVID, migración); sus choques entran como datos y el comportamiento no se recalibra. La abre y la corre alguien distinto de quien construye (decisión D9).

| Patrón | Serie | Periodo | Criterio (y qué haría rechazar el motor) |
|---|---|---|---|
| Bóveda de M2: PIB por habitante, recaudo y deuda | WDI; DIAN; deuda compuesta | 2006-2026 | Le gana al pronóstico condicional con la misma información (VAR o proyecciones locales con los mismos choques y la cuña media) en al menos 2 de las 3 series, con Diebold-Mariano o bootstrap y umbral fijado en `patrones.json`. Recaudo y deuda cuentan solo si el balance es una salida del modelo. Si falla: «cuánto más rico» se responde solo con contabilidad y efectos medidos (compuerta 1). |
| Prueba de estructura | Todas las series con cuña | 1970-2005 (cuñas congeladas en su promedio) | Si la cuña de una serie explica más de la mitad de su variación o tiene tendencia, sus contrafactuales bajan de calidad. Diagnóstico previo de este trabajo: con los canales en su valor central, la cuña de la PTF se queda con toda su varianza anual de 1973-2005 y tiene tendencia (−0,5 puntos por década): hoy M2 no pasa esta prueba en crecimiento. |
| Pruebas de forma (rango, signo y cierre) | Todas | 1970-2040 | u entre 2 y 25; ψ entre −0,5 y 0,5 (si un experimento lo pasa, se avisa y se publica su efecto en el PIB al final del horizonte); F ≥ 0; cierre de la distribución (Σ_g n_g·N·y_g = Y^N + ΣTR − R^dir, tolerancia 10⁻⁹); en la corrida neutra de 2026-2040, K/Y termina dentro de ±5 % de su valor inicial; una bonanza sintética (términos de intercambio +20 %) aprecia el peso; con un daño de 2,2 % del PIB el primer año da −0,19 % y el segundo no repite esa pérdida; con χ constante el término de apertura es cero; m_F·max(ρ_y, ηR/100) < 1 en cada sorteo. Cualquier falla es de forma o de código y se corrige antes de calibrar. |
| Prueba de Δ | Recaudo por impuesto (DIAN) y balance del GNC | 2011-2018 | El Δ del modelo para la regla fiscal de 2011 y las reformas tributarias de 2012 y 2016 cae dentro del intervalo de 95 % de estimaciones cuasiexperimentales que no estén en el banco (hoy no hay ninguna: falta). Si el Δ cambia de signo entre cuña aditiva y proporcional, no se publica como cifra. |
| 6 (reservado) · Ningún default explícito en 1970-2026; pérdida del grado de inversión en 2021 | `f02-reinhart-rogoff-incumplimiento-externo-colombia`; `f02-irc-calificacion-credito-historica-1993-2026` | 1970-2026 | No es restricción: se mide y se reporta la fracción del ensamble con deuda explosiva (deuda que sube cinco años seguidos con un balance primario por debajo del que la estabiliza), la que cruza el umbral b† de la rama del piso y la que pasa de 120 % del PIB. M2 no da probabilidad de default. |
| Contrafactual «sin el alza de la violencia» | Echeverry, Salazar y Navas (2001): 8 % del PIB en 1999; Abadie y Gardeazabal (2003): ≈ 10 %; Pinotti (2015): 16 % (T08 O12) | 1976-2005 | El PIB con los homicidios topados en su nivel de 1975 queda entre 8 % y 16 % sobre lo observado hacia 1999-2002 (orden de magnitud). El prototipo de este trabajo da +8,0 % en 2002 con valores centrales (+3,8 % y +17,6 % en los extremos). |
| Eventos de choque de la bóveda | El Niño de 2015 (−0,59 % del PIB, Melo León y otros 2020); COVID (el PIB de 2020 fijó m_C y no lo prueba: se prueban el rebote de 2021-2022, el desempleo de 15,9 % y la pobreza de 42,5 %); caída del petróleo de 2014-2016 (pérdida fiscal de 2,2 % a 2,6 % del PIB); La Niña de 2010-2011 (−0,12 puntos y adición de 5,7 billones); apreciación de 2025 (−2,9 puntos de deuda neta). La crisis de 2008-2009 está en la muestra de β_T y no lo prueba | 2006-2026 | Signo correcto en todos y magnitud dentro de ±50 % del valor publicado. Un evento que fijó un parámetro, o que está en la muestra de su estudio, no valida su propio canal: va en «Anclan» de su cruce; los que M2 no puede usar para probarlo van en «Contexto». |
| Migración y distribución (patrón reservado propuesto) | Lombardo y otros (2021): +0,5 puntos de pobreza y +0,002 de Gini por punto de inmigrantes (`lombardo-2021-cedlas-290-exodo-distribucion`) | 2013-2019 | Con los efectos de Peñaloza-Pacheco como única entrada, el bloque de 20 grupos reproduce la pobreza y el Gini de Lombardo y otros dentro de su intervalo. Es la única prueba del canal migratorio: los eventos de la misma migración lo fijaron. |
| Dividendo de paz y brecha con los pares (reservados de T08) | Crecimiento de 2017-2019 (2,37 %); Colombia menos la mediana de 13 pares por década | 1980-2019 | Con los choques observados, el crecimiento de 2017-2019 queda cerca de 2,4 % y no de 5,9 %; el signo de la brecha con los pares por década es el observado. |
| Prospectiva | Crecimiento, déficit y deuda de 2027-2028 | 2027-2028 | Se registran con fecha y huella al cerrar E1 y se comparan con los datos oficiales: es la única prueba ciega. |

**Qué lo haría rechazar.** Si no le gana al pronóstico condicional en 2 de 3 series, M2 no da cifras de «cuánto más rico» y Q2a se queda con contabilidad y separación de factores. Si una cuña explica más de la mitad de su serie o tiene tendencia, los contrafactuales de esa serie bajan a calidad baja. Si la prueba de Δ falla, M2 no da cifras de medidas tributarias. Si más de un tercio de los libres no se identifica, vuelven al previo o su mecanismo queda en neutro.

## Modo neutro

Con todos los canales en su valor neutro (β_V = β_τ = θ_G = β_S = β_C = θ_IA = 0; ν_V = ν_r = ν_U = 0; a_T = a_F = b_T = b_F = 0; todos los términos de choque en 0; m_F = 0; s^B = 0) y las cuñas año a año, incluidas las del capital, el empleo, el tipo de cambio real y el deflactor, M2 reproduce la historia observada de 1970-2026 en todas sus series con dato: la PTF y el capital de la PWT, el empleo, la deuda compuesta, el recaudo de la DIAN, el desempleo (desde 1975), la inflación y la pobreza y el Gini de cada serie oficial. El fondo de ahorro es el observado (FAEP y FAE), y la palanca s^B solo agrega encima. No reproduce el modelo de Steven, porque M2 no existe en él. Hacia el zoom su neutro es no mandar nada: el enganche 1 de M9 queda sin anclas (el zoom arranca de los valores de `src/config.js`) y el enganche 7 (regla de reacción fiscal) queda apagado, así que `node tools/regresion.js` da la misma huella. Prueba de neutralidad: con M2 en neutro, Δ = 0 para cualquier contrafactual cuyo único canal sean los parámetros apagados, y M9 da idéntico. Los contrafactuales que mueven tarifas (M2.15), reglas del SGP (M2.17) o la regla fiscal (M2.18) siguen dando Δ ≠ 0 con los canales apagados: son contabilidad, no un canal. Con los mecanismos del 8-dic en su neutro (σ_e = 0 y π_e = 0 en todos los enlaces de conducta, A1; ν_L = ν_N = ν_c = ν_H = 0 y a^resc = 0, los puentes de M11; F^IA = 0 o σ_IA = 0 en M2.27) las ecuaciones de M2 son exactamente las de hoy, y esa es la versión que se publica al lado, como sensibilidad.

## Artificios de cómputo

- Inversión de cuñas: w = x observado − f(x) en una pasada por serie y por año; costo despreciable.
- Punto fijo de PIB y desempleo dentro del año (M2.1-M2.3): una ecuación en u, monótona y de raíz única (su derivada, 1 − κ_u(1 − α)·100/(100 − u), es positiva para u < 57 con κ_u ≤ 0,82 y α ≥ 0,48); se resuelve con bisección o Newton en 3 a 5 iteraciones. No es lineal: ln(1 − u/100) no lo es. El impulso fiscal del mismo año (m_F) cierra un lazo con el fisco que se resuelve con 2 o 3 iteraciones de punto fijo, que convergen si m_F·max(ρ_y, ηR/100) < 1.
- Filtro HP unilateral (λ = 100) para la tendencia ḡ y la brecha ŷ: cada año se filtra ln Y desde 1950 hasta el año (un sistema lineal pentadiagonal de unos 90 puntos); costo despreciable.
- Demanda no homotética (M2.10): para cada año se despeja el ingreso real C de la condición de que las tres partes sumen 1, una ecuación implícita monótona de una variable, con Newton o bisección (unas 10 iteraciones).
- Rampas de nivel (M2.5; la de la confianza empieza el año siguiente) y de adopción tecnológica: convolución con un núcleo triangular, recursiva en O(T) con T = 57 años.
- Distribución (M2.23-M2.24): partes por grupo renormalizadas cada año (Σ_g λ_g = 1) y mezcla de 20 lognormales; la pobreza en forma cerrada con la normal acumulada y el Gini por integración numérica en una malla de unos 200 puntos por año.
- Estimaciones en la ventana 1970-2005 (reacción fiscal con la brecha unilateral, tipo de cambio real con corrección de error, ajuste de la inversión, previos de Okun y de la inflación): MCO con errores de Newey-West; milisegundos en Node.
- Proyecciones locales (Jordà 2005) con los choques exógenos: rival y contraste de otra familia para Q2a. Si sus estimaciones fijaran parámetros de M2 dejarían de ser contraste.
- Metaanálisis de efectos aleatorios (DerSimonian-Laird) en M0 para los efectos con varios estudios (El Niño: Andrian y otros con Martin).
- Calibración de los 7 libres: ajuste histórico por olas con las cuñas congeladas (implausibilidad mayor que 3 en algún patrón descarta) y luego ABC, con cribado de Morris y Sobol sobre emuladores gaussianos (arquitectura 4.3).
- Separación de factores de Stein y Alpert solo con los 6 choques exógenos (precios, tasa de la Fed, ENSO, desastres, pandemia y migración): 2^6 = 64 corridas. La logística de la regla fiscal hace que Δ sea continuo cerca del límite de deuda, condición para que la separación no salte de régimen.
- Atribución con valores de Shapley (Shorrocks 2013) solo sobre causas con contrafactual con efecto en el banco; los términos sin evidencia quedan fuera.
- Verificación dimensional al generar el JSON (propuesta): cada término que entra a c, a ι* o a Δ ln e debe estar en log o fracción, con los /100 que dicen las ecuaciones.
- Costo medido en el prototipo de Python de este trabajo: 0,09 ms por corrida del bloque de producción de 1970-2023. El motor completo en JavaScript no está medido; por la cuenta de operaciones debería quedar en milisegundos por corrida, así que el ensamble grande de 200-300 × 20 corridas cabe en segundos.

## Debilidades y alternativas

- La reacción fiscal de Bohn no se identifica con datos colombianos de 1971-2005: ρ_b = 0,002 (e.e. 0,025) con la brecha unilateral y 0,009 (0,030) con la de dos lados (cálculos indicativos). Con ρ_b cerca de 0, la rama estimada es inestable en cuanto el costo real de la deuda es positivo: solo sirve para la historia anterior a 2012, y en los escenarios manda la regla legal. Alternativas: un previo de panel latinoamericano (peldaño 3, con ρ_b mayor que el costo real) o la serie larga del FMI desde 1905.
- La regla legal desde 2026 necesita el nivel en el ancla y la pendiente del balance mínimo (pb^ancla y κ_R) del art. 5 reformado, cuya fórmula salió ilegible en la copia leída (T10): sin ellos M2 no corre la regla en los escenarios. Es lo primero que hay que leer antes de E1. Aun con la regla, el piso de 1,8 % con un desvío persistente no estabiliza la deuda por encima de b† = (pb_piso − d)/r_eff.
- La identidad de la deuda no cierra con las series compuestas: el ajuste de flujos promedia +1,5 puntos del PIB al año en 1976-2005 (44 puntos acumulados frente a 31,6 de aumento de la deuda); sin 1997-2002, 25,5, y sin 1989-1991, 38,8. La serie es una estimación propia que empalma definiciones (Junguito y Rincón, CEPAL por residencia) y no se ha contrastado con el MFMP ni con el FMI (GDD). Hay que modelar la valoración cambiaria con la parte externa de la deuda del GNC (falta la serie antes de 2001) y los pasivos de la crisis de 1999 (decisión D8); si no, la deuda la explica la cuña.
- Los canales con efecto medido no explican la PTF: con valores centrales la cuña se queda con toda su varianza anual de 1973-2005 y tiene tendencia; en 1990-2002 la PTF cae 0,14 log y los canales suben 0,007. Por la regla 2.1 el crecimiento sale en calidad baja hasta agregar un canal: mala asignación con los microdatos de la EAM desde 1992 (al estilo de Hsieh y Klenow) o el sector financiero (D8).
- Los efectos de nivel de las instituciones y la confianza son de peldaño 3 y 5, de corte transversal entre países (el central de β_S es una pendiente de T02 que incluye a Colombia), y sobrepredicen la serie de tiempo colombiana (T02 P8.1). Mandan en «cuánto más rico» de Q3 y Q7 y se solapan: se prende uno a la vez y la cifra se publica con su peldaño.
- Muchos canales externos no tienen estudio: tipo de cambio real (por estimar), costo del capital en la inversión, PIB perdido por exportaciones a un socio que se cierra o que se abre, multiplicador fiscal, monetización, traspaso cambiario, base gravable frente a la tarifa, productividad de la IA. Q2a queda con contabilidad sólida en lo fiscal y dinámica débil en el crecimiento.
- La distribución antes de 1992 es solo urbana (PIP) y no hay microdatos públicos antes de 2001: los 20 grupos de 1980-2000 se arman con deciles del PIP y exposiciones por persona de 2001-2008 llevadas hacia atrás (supuesto). Para 1970-1979 no hay cifra.
- Comin, Lashkari y Mestieri (2021) no está en el catálogo: σ, ε_A y ε_S se calibran como libres; con los momentos del agro hay una cresta de soluciones, así que se publica la cresta; el sistema (de gasto de consumo) se aplica al valor agregado no minero.
- El agregado de choques sectoriales usa pesos de valor agregado e ignora los encadenamientos; alternativa: pesos de Domar con la matriz insumo-producto del DANE.
- Datos por bajar antes de E1: la depreciación año por año de la PWT (`delta`), el ITCR, la meta de inflación del Banco de la República, la tasa de los TES, la deuda multilateral, los saldos del FAEP y el FAE, la participación laboral de nativos y migrantes, las exportaciones por producto, el peso del café en el agro, la parte de baja calificación de la fuerza laboral, las exposiciones por grupo (μ y ξ) y el volumen de combustibles del FEPC.
- Contrato, para el coordinador. Dueños: M2 de la participación laboral, de la cláusula de escape en escenarios (M1 solo la registra), de la tasa de los TES y de la rigidez por componente (M3 la lee); M1 del stock y el flujo nacionales de migrantes (M7 reparte por departamento), de los términos de intercambio (M2.12 es contraste) y de las exportaciones al socio; M3 de la inversión ejecutada y efectiva (M2 solo acumula los acervos); M6 de la evasión, con el efecto de la factura electrónica, y de la confianza (M6 y M7 dicen ambos que la mandan). La capacidad estatal la piden M4 y M3. Aristas que faltan o se quedan cortas en el diagrama: M2 → M1 (PIB por habitante, tipo de cambio real y cláusula de escape), M2 → M3, M2 → M4 (valor agregado), M2 → M7 (ingreso y desempleo), M2 → M10; M1 → M2 no nombra tecnología, terceros ni pandemia; M4 → M2 no nombra la renta ilegal ni f^AG; M5 → M2 no nombra la protesta; M6 → M2 no nombra la confianza; M7 → M2 dice fuerza laboral y debe decir población en edad de trabajar y escolaridad. Unidades y nombres: M2 calcula en unidades de la PWT y reporta en pesos de 2015 con un factor de puente de M0; M1 llama TI a los términos de intercambio, e al tipo de cambio real y w_k al avance tecnológico. M9 espera recaudo del gobierno general (22,5 % en su año base) y M2 da el del GNC (14,7 % del PIB en 2025): el enganche 1 necesita un factor de cobertura medido en el año de anclaje. La matriz de choques necesita las mismas correcciones de eventos que aquí van en «Anclan» y «Contexto».
- Roles por revisar en `procedencia.json`: Hernández (2013) como ancla del ciclo por términos de intercambio deja a FMI (2006) como contraste; Lombardo y otros (2021) pasaría de ancla a patrón reservado del bloque de distribución; el 0,18 de Dube y Vargas es del patrón 18 de M4 y M2 no lo usa; Bellon y otros (2022) es ancla de M6, no de M2.
- En un contrafactual el spread queda igual al observado (su reacción es de M9): M2 subestima el ahorro de intereses de una deuda más baja, y la diferencia se reporta aparte con el zoom.
- Crítica de Lucas: las cuñas y las elasticidades (η, ε^B, β_T) pueden cambiar con la política; se declara como supuesto y se publica la sensibilidad a la forma de la cuña.
- La distribución de la IA entre los 20 grupos se arma con dos cifras de Colombia (3,9 % urbano y 0,8 % rural, de una correspondencia ocupacional de otro país) y un gradiente por decil sin cifra (γ_dec); no hay estimación colombiana de cuánto del desempleo por IA le toca a cada decil, ni de la complementariedad (8 % a 14 % de los empleos con potencial de aumento), que solo entra por θ_IA. Sirve para la dirección y el orden de magnitud.
- Los pesos aleatorios de los enlaces (A1) no tienen cifra: ninguna de las 21 relaciones de conducta de M2 tiene una dispersión del efecto entre episodios; entran con neutro 0 y la regla «sin dato» de M0, y solo se prenden si la cobertura fuera de muestra de las bandas mejora.
- El crédito de M11 entra por los puentes M11.17 y M11.18 del mismo año (ν_L, ν_N, ν_c y ν_H, sin estudio colombiano con identificación: de cero al techo contable) y el costo neto de los rescates por a^resc en la deuda. Con M11 apagado M2 no tiene canal financiero. La mala asignación del capital (debilidad 4) no tiene canal: sigue en la cuña de la PTF.

## Preguntas para Edwin

**1. Cuando un efecto no tiene estudio pero la contabilidad o la definición fijan su signo, ¿lo muestro como un intervalo de cero a su techo, en vez de uno simétrico alrededor de cero?**

- **Ejemplo.** El gasto fiscal por la migración venezolana no tiene medición; el Comité de la Regla Fiscal recomendó un espacio de hasta 0,5 % del PIB al año. La regla 5 de la arquitectura pide un intervalo simétrico alrededor de cero: con ese techo como ancho, entre −0,5 % y +0,5 % del PIB, y un gasto negativo no existe. La alternativa es de 0 a 0,5 %: conserva el techo y quita solo la mitad imposible. Lo mismo pasa con toda la clase: el PIB perdido por exportación perdida (0 a 1), la parte reasignada del gasto de emergencia (0 a 1), la elasticidad de la base a la tarifa (0 a 1), la velocidad de regreso del tipo de cambio real (0 a 1), el traspaso de la devaluación y de la inflación de EE. UU. (0 a 1), la productividad de la IA (0 al salto tecnológico medido), la reapertura de un socio (0 al decaimiento medido) y la brecha de la tasa multilateral (0 al spread). Este documento ya los muestra así, marcados «sin evidencia» (con la opción (a) bastaría con reflejarlos alrededor de cero); los que no tienen cota ni efecto de su clase quedan sin cifra.
- **Opciones:** (a) Dejar la regla simétrica en todos los casos. (b) De cero al techo cuando la contabilidad o la definición fijan el signo, con la misma marca «sin evidencia» y la misma calidad baja. (c) No mostrar cifra hasta que haya estudio.
- **Recomendación:** (b): no muestra signos imposibles y conserva el techo; lo único que quita es la parte del intervalo que la contabilidad descarta.
- **Respuesta de Edwin (8-dic, pregunta 7 del documento de ecuaciones):** Sí (opción (b)). **Cómo se aplica:** ya estaba aplicada en este documento: de cero al techo solo cuando la contabilidad o la definición fijan el signo.

## Verificación

El 5-dic-2026 tres verificadores independientes revisaron esta especificación, cada uno con una lente: matemática, 35 (8 de gravedad alta, 16 de gravedad media, 11 de gravedad baja); evidencia, 30 (2 de gravedad alta, 15 de gravedad media, 13 de gravedad baja); choques y acople, 30 (6 de gravedad alta, 18 de gravedad media, 6 de gravedad baja). Se aplicaron los de gravedad alta y media que resultaron correctos y los bajos que eran baratos; las cifras que cambian se recalcularon con los datos del repositorio (MCO con errores de Newey-West). Donde un hallazgo se aplicó solo en parte o no se aplicó, la última columna dice por qué. Los cambios de otros archivos que piden algunos hallazgos (diagrama, matriz de choques, catálogo, `contrato.js`) quedan anotados en «Debilidades y alternativas» y no se hicieron aquí.

| Hallazgo | Lente | Gravedad | Qué se hizo |
|---|---|---|---|
| La identidad de capital no cierra con la PWT: la FBKF corriente (0,18 del PIB) no reproduce el acervo, que implica 0,345 | matemática | alta | Aplicado. M2.7 lleva la inversión en las unidades del acervo (ι^K, 0,345 en 1970, recalculado), repartida en privada y pública; ι pasa a esas unidades (0,245 en 1970); K entra a la lista de cuñas (w^K) y se agrega la prueba de K/Y dentro de ±5 % en 2026-2040. |
| La rama estimada de la deuda es inestable cuando r_eff > ρ_b; falta ρ_0 | matemática | alta | Aplicado. ρ_0 en la tabla (−0,50, recalculado); M2.18 publica la frontera ρ_b = r_eff y b*; la rama MCO solo rige hasta 2011 y nunca para extrapolar; la validación reporta la fracción del ensamble que pasa de 120 %. |
| La regla legal ℛ no está escrita; el piso tiene un umbral de quiebre; con escape se vuelve a una meta más austera | matemática | alta | Aplicado con lo verificado: ℛ por tramos (Ley 1473 original; pisos transitorios de la Ley 2155; balance mínimo con ancla, límite y piso desde 2026, con transición logística de medio punto). El nivel y la pendiente del tramo desde 2026 quedan marcados por leer: la fórmula salió ilegible en la copia (T10). Se publica b† = (pb_piso − d)/r_eff; con escape la meta se relaja en el gasto de choque. |
| Signo de a_F invertido en M2.14 | matemática | alta | Aplicado: −a_F, todos los coeficientes ≥ 0 y prueba de bonanza sintética (TOT +20 % aprecia el peso). |
| Las exposiciones λ fijas con grupos de tamaño cambiante crean ingreso por composición | matemática | alta | Aplicado: M2.23 usa exposiciones por persona μ_{g,X} y renormaliza las partes cada año (suman 1); celdas con n_g < 0,1 % se funden. |
| Doble conteo de remesas entre M2.13 y M2.23 | matemática | alta | Aplicado: la masa salarial y las rentas se reparten sobre Y^N − REM y las remesas entran una vez; prueba de cierre con tolerancia 10⁻⁹; Y^N declarado bruto y REM y RF convertidos con su razón al PIB. |
| El término del desastre está mal fechado: el primer año da +0,17 % en vez de −0,19 % | matemática | alta | Aplicado: el capital se destruye dentro del año (la producción usa K − D y M2.7 resta D de K_t); la compensación es α ln(K/(K − D)), así que el primer año da −β_D·daño; el daño entra como fracción; prueba unitaria agregada. |
| El desempleo no tiene ancla ni cota; ḡ sin definir; raíz unitaria | matemática | alta | Aplicado: ḡ es la pendiente del filtro HP unilateral hasta el año anterior; ancla fija u* (11,3 %, media de 1976-2005; 10,5 % en escenarios); prueba de rango 2-25; 1970-1974 documentados; previos reestimados con esa especificación (κ_u 0,54, ν_u 0,19). |
| El fondo F puede quedar negativo | matemática | media | Aplicado: el retiro no pasa del saldo capitalizado y F^B = max(0, ·). |
| Con cuñas año a año la calibración no identifica los libres | matemática | media | Aplicado: la calibración y la prueba de estructura corren con cuñas congeladas; se agrega la fila de identificación parámetro-momento y la verificación con Sobol o el jacobiano. |
| M2.10: C y P^E sin definir; los libres no se identifican; la pendiente −1,96 no replica | matemática | media | Aplicado: E (gasto nominal no minero por habitante) y C (definido por Σω = 1) quedan definidos; σ se calibra con los precios relativos y ε_S con un segundo momento; se publica la cresta. El −1,96 sí replica, pero con otro denominador (agro sobre servicios y minería): ver el hallazgo de evidencia sobre ε_A. |
| ρ_π depende del ancla y el patrón 7 se cumple por construcción; salto en el cambio de régimen | matemática | media | Aplicado: ancla explícita y unilateral (meta desde 1991, antes la inflación pasada) suavizada a tres años; ρ_π se calibra con desviaciones; previo 0,39 (e.e. 0,13, recalculado). |
| m_F·pb y ζ_X·X/Y entran en niveles; lazo algebraico sin condición | matemática | media | Aplicado: −m_F·Δpb/100 y ζ_X·(X − X̄)/Y con el promedio de los tres años anteriores; condición de contracción m_F·max(ρ_y, ηR/100) < 1 declarada y exigida. |
| Mezcla de unidades en varias ecuaciones | matemática | media | Aplicado: convención de unidades en la notación; /100 explícitos (β_N, m_C, m_F, β_D, β_AG); sp/100; ln(1 + π/100); la inversión pública de M3 entra en proporción, sin convertir; montos en pesos sobre P_tY_t; ψ_FEPC escalado; R^pet en niveles. La verificación dimensional automática queda como propuesta en artificios. |
| Recaudo: η ≠ 1 sin punto fijo; Δln τ con τ = 0; ε^B > 1 sin cota | matemática | media | Aplicado: η solo actúa sobre los cambios de la brecha (largo plazo con elasticidad 1); forma lineal Δτ/τ̄; ε^B en [0, 1]. Se corrige además la descripción: el 1,77 es el Box-Cox no restringido en las medias, no una elasticidad de corto plazo. |
| β_τ·Δ(s^M χ) da un Δ espurio cuando cambia s^M | matemática | media | Aplicado: β_τ·s^M·Δχ. |
| θ_G sobre ℰ cuenta mal lo que el capital público ya aporta en K | matemática | media | Aplicado: θ_G·Δln G^E − α(G^C/K)·Δln G^C; ε = 1 y fuga en su rango antes de 2000; ℰ queda como indicador. |
| Símbolos y parámetros sin definición | matemática | media | Aplicado: definidos ρ_0, ḡ, u*, ῑ, V̄, r̄, q̄ (con b_T y b_F), g̲^flex, i^dom (regla de Fisher, dueño M2), σ^fx en escenarios, ℓ_j, P_t, TOT^tend, R^pet,LP, R^com, Ω_i, ϑ_i, ε y φ antes de 2000 y ŷ. |
| ρ_y se estimó con un HP de dos lados que el motor no puede calcular | matemática | media | Aplicado: brecha del HP unilateral; reestimado (ρ_y = 0,21, e.e. 0,07; ρ_b = 0,002) y publicada la sensibilidad al filtro (−0,028 y −0,014 con dos lados). |
| λ^TR_SGP es un cociente sobre el ingreso de cada decil, no una parte del total | matemática | media | Aplicado: redefinido como incidencia; la exposición se arma con el ingreso de cada decil, y el SGP en especie solo entra al ingreso extendido. |
| El modo neutro afirma de más (sin cuñas de K, F y E; Δ = 0 para todo) | matemática | media | Aplicado: cuñas de capital, empleo, tipo de cambio y deflactor; F observado con F^B encima; la prueba se acota a los contrafactuales cuyo único canal son los parámetros apagados. |
| El rango de ψ no está garantizado | matemática | media | Aplicado: el cambio acumulado de capacidad se acota al recorrido de Colombia en Hanson y Sigman (1970-2015); rango ±0,5 con alerta. |
| M2.14: identificación, q̄ sin definir y renta ilegal como regresor | matemática | media | Aplicado: q̄ de largo plazo con b_T y b_F (corrección de error con el ITCR, por bajar); ℱ^exo sin la renta ilegal, que se prueba aparte; coeficientes «sin evidencia» hasta estimarlos. |
| Cruces que repiten términos de las ecuaciones; rezago de la tasa de EE. UU. que no cuadra con μ | matemática | media | Aplicado: cada cruce dice en qué ecuación vive su término y que no se suma aparte; rezago corregido (17 % el primer año, vida media 3,8 años, rezago medio 5). |
| M2.1 no es dimensionalmente consistente | matemática | baja | Aplicado: normalizada al año base 2021 de la PWT. |
| La definición literal de i_t mezcla flujo y saldo | matemática | baja | Aplicado: i_t = int_t(1 + γ_t)/b_{t−1}; el 3 % de 1970 pasa a ≈ 3,5 % marcado como estimación. |
| El artificio de forma cerrada no es lineal | matemática | baja | Aplicado: ecuación monótona de raíz única, bisección o Newton. |
| ρ_N = 1 es raíz unitaria; sin central; falta La Niña | matemática | baja | Aplicado: ρ_N en [0; 0,9] con 0 y 0,5 como escenarios y el 1 como estrés aparte; neutro 0; La Niña entra por el daño de sus inundaciones. |
| ln TOT en niveles con pesos cambiantes; ΔTT acumulado | matemática | baja | Aplicado: descomposición encadenada (Törnqvist) y TT en nivel. |
| Los términos de choque no llevan exposición | matemática | baja | Aplicado para β_N (peso del agro) y β_T (apertura), con su referencia; la de Andrian queda por fijar al leer el original. |
| Intervalos simétricos para parámetros de signo conocido | matemática | baja | Aplicado: la Pregunta 1 se extiende a toda la clase y la tabla ya muestra esos intervalos de cero al techo, marcados. |
| ΔE^exp y ΔE^baja no llegan a ninguna ecuación | matemática | baja | Aplicado: entran por el desempleo (M2.3) con ΔF^IA y Δs^mig; el efecto salarial va por la masa informal de M2.23. |
| Dominios: ln Q → −∞, sin reapertura, roya acumulada | matemática | baja | Aplicado: R^pet en niveles; reapertura logística propuesta a M1; la roya en nivel, no acumulada. |
| Etiquetas de peldaño que no siguen al insumo más débil | matemática | baja | Aplicado: cada ecuación lleva el peldaño de su insumo más débil con cifra y nombra aparte los términos de otro peldaño. |
| κ_I y κ_u: identificación y sensibilidad a 1980 | matemática | baja | Aplicado: κ_I con previo de 0,1 a 0,3 marcado sin evidencia; κ_u con previo por mezcla (0,48 a 0,82) y sus errores. |
| θ_p está mal descrito y M2.16 puede contar dos veces la cantidad | evidencia | alta | Aplicado: fuente reescrita (componente exportador de los dividendos de Ecopetrol, 1991-2002, T = 12, p < 0,10, sin separar la cantidad); rango 0,72-2,88; variante sin Q·e; impuestos de las petroleras sin canal propio (sin evidencia); las regalías son del SGR. |
| λ_X: los episodios de Venezuela lo fijan y lo validan, y son posteriores a 2005 | evidencia | alta | Aplicado: λ_X es de M1 y sale de la tabla de M2; los tres episodios pasan a «Anclan»; validan el TLC, Franja y Ruta y el arancel de 2025, solo en dirección. |
| λ del flujo migratorio: estimado con la bóveda y validado con el mismo episodio | evidencia | media | Aplicado: marcado como parámetro de M1; `ter-venezuela-frontera-2015-2022` sale de la validación de los cruces migratorios y pasa a «Anclan» (es la misma migración). |
| ℓ: la roya de 2008-2011 lo fijó y se usaba para validar natural.economia | evidencia | media | Aplicado: la roya sale de esa validación y queda en «Anclan» de tecnologia.economia. |
| c_P: porcentajes del PIB mal calculados y unidad que no calza | evidencia | media | Aplicado: recalculado con el PIB nominal de cada año (0,25 %; 0,40 % a 0,51 %); c_P es el costo de un episodio equivalente al de 2021 e I^paro se define en esos episodios. |
| ε_A: el momento −1,96 es del agro frente a servicios y minería, no frente a la manufactura | evidencia | media | Aplicado: momento −0,38 (e.e. 0,15) de agro/manufactura, recalculado; se define el «resto»; segundo momento +1,58 para ε_S. |
| Doce parámetros sin evidencia sin intervalo; libres con central sin marca | evidencia | media | Aplicado: intervalo de cero al techo donde hay cota contable o de definición o un efecto de su clase; «sin cifra» explícito (regla 5.1) donde no hay ninguno; los libres sin fuente quedan sin central y los que la tienen la citan. |
| β_C de peldaño 3 depende de H_C, supuesto de peldaño 5 sin rango | evidencia | media | Aplicado: H_C de 10 a 30 sin evidencia; β_C en peldaño 5 con el rango propagado (0,0038 a 0,045); variante de T09. |
| ρ_b, ρ_y, ρ_T, κ_I y λ_X como estimados de peldaño 1 | evidencia | media | Aplicado en parte: ρ_0, ρ_b, ρ_y y ρ_T pasan a peldaño 2 con la brecha unilateral; κ_I y las a_* a 5; λ_X sale (es de M1). Se mantiene el rol «estimado», porque es una categoría de parámetro de la arquitectura (4.5); la regla 6 enumera roles de estudios, no de parámetros. |
| β_N y β^π_N: de segunda mano, proyecciones, y la intensidad usada como incertidumbre | evidencia | media | Aplicado: central = El Niño fuerte con ×0,5 y ×2 por categoría; categorías por el pico del ONI con los umbrales de M1; marca de segunda mano y rol «ancla provisional»; el rango cubre el 1,2 de Martin (2016). |
| λ^TR: no son llaves de reparto; el SGP es en especie; el 0,86 mide otra cosa | evidencia | media | Aplicado: redefinidos; el SGP solo entra al ingreso extendido; el 0,86 queda como variante. |
| s^B: otra base (SGR) y el bajo de la fuente cambiado por 0 | evidencia | media | Aplicado: palanca de diseño por analogía; bajo 0,0825; variante 0,115; el 0 es el neutro. |
| β_D es pérdida bruta, no neta; s_R es aritmética de un evento | evidencia | media | Aplicado: β_D renombrado y con ×0,5 y ×2; s_R sin evidencia de 0 a 1. La reconstrucción entra por la inversión pública y el impulso fiscal, no por un término nuevo con un parámetro que no existe. |
| β_S es un cálculo de T02 que incluye a Colombia; la DE es del WGI | evidencia | media | Aplicado: rotulado así, con la DE del WGI entre países y el puente de M0; H_S con su nota. |
| T07 trae contrastes (Oviedo y Sierra) para canales declarados vacíos | evidencia | media | Aplicado: Oviedo y Sierra como contraste en a_T y β_T; Uribe y Yue en ν_r; el supuesto del zoom de Steven en a_E. La elasticidad sigue sin evidencia. Echavarría y otros (2012) no se usó: no lo pude verificar. |
| β^mig: unidad de β_e equivocada, puntos sin rango y Caruso | evidencia | media | Aplicado: β_e en puntos de la tasa de empleo; ×0,5 y ×2 para los dos; Caruso como variante no comparable. |
| m_C sale de 2020 y 2020 lo valida | evidencia | media | Aplicado: advertencia de circularidad; el PIB de 2020 no prueba el canal (se prueban 2021 y la reapertura); m_C sin central. |
| Sismo de 2026 con denominadores distintos | evidencia | baja | Aplicado: 2,4 % (daños y pérdidas) y 2,9 % (reconstrucción) del PIB nominal de 2025, recalculados. |
| ψ_FEPC: cita de la sección equivocada y escenario tomado como elasticidad | evidencia | baja | Aplicado: sección 8, referencia [4]; escenario de 2026 con ×0,5 y ×2 y escala por volumen y tasa de cambio. |
| κ_u: especificación sin regreso y 1980 atípico | evidencia | baja | Aplicado: especificación declarada, variantes con sus errores, 1980 marcado (ver κ_u de matemática). |
| α: extrapolada antes de 1992 | evidencia | baja | Aplicado: bandera 2 anotada y rango de sensibilidad para 1970-1991. La contradicción del catálogo («0,472 constante antes de 1980» frente a 1950-1970) es del catálogo: los datos muestran 0,472 fijo solo hasta 1970. |
| c_C y la regla de rangos; δ_móvil y T_k | evidencia | baja | Aplicado: c_C central 0,075 (promedio) y de segunda mano (el 9-dic pasa a 0,0833 = 1/12, de Knack y Keefer, sin el 0,067 de Zak y Knack, no verificado); la cabecera agrega «punto sin rango: ×0,5 y ×2»; δ_móvil sale de los parámetros (no tiene ecuación); T_k sin el 5 sin fuente (8, con ×0,5 y ×2). |
| κ_K: el alto de 0,28 supone 2,5 puntos | evidencia | baja | Aplicado: nota de 0,26 a 0,28 y de segunda mano. |
| Peldaños de los supuestos dispersos (1, 4 y 5) | evidencia | baja | Aplicado: los supuestos sin estudio van a 5; los derivados, al peldaño de su insumo más débil (ℓ a 2, β_C a 5); δ_G pasa a rango de sensibilidad; m_C queda como cota. |
| b_t es estimación propia y el ajuste de flujos puede venir del empalme | evidencia | baja | Aplicado: marcado; ajuste de flujos sin 1989-1991 (38,8) y sin 1997-2002 (25,5), recalculado; contraste con el FMI pedido en Debilidades. |
| Impuesto al café y Fondo Adaptación como parámetros sin símbolo | evidencia | baja | Aplicado: τ^café con símbolo, en R^com del fondo y con el sentido correcto (bajó de 12 % a 9 %); el Fondo Adaptación con su id y cada cifra definida. |
| Rigidez: rango con años proyectados; patrón 8 con otra definición | evidencia | baja | Aplicado: 87,3-90,6 % observado y 2026-2027 marcados como proyección; el patrón 8 dice que el 68 % y 80 % es del gasto primario sin intereses. |
| δ de la PWT no está en el banco; retornos de la educación mal atribuidos | evidencia | baja | Aplicado: `delta` por bajar antes de E1; retornos a Núñez y Sánchez (2000) vía Cárdenas. |
| β_T: su muestra incluye eventos de validación; aritmética confusa | evidencia | baja | Aplicado: 2008-2009 y 2011-2012 pasan a «Anclan»; aritmética explicada (0,0212 × 0,34/0,23). Actualizado el 9-dic con el banco de efectos: 0,0215 (no 0,0212) y 0,0318 impreso (no 0,031); peldaño 3. |
| d_t: n = 2 mezcla un año con regla y otro con escape | evidencia | baja | Aplicado: central 1,5 (2024, único año bajo la regla) con ×0,5 y ×2; el 1,1 de 2025 como variante. |
| La compensación del desastre invierte el signo del primer año | choques y acople | alta | Aplicado (es el mismo hallazgo de matemática sobre el fechado del desastre). |
| La factura electrónica se cuenta en M2.15 y en M6.8 | choques y acople | alta | Aplicado: el término sale de M2.15; el dueño es M6 (b_FE), y τ_FE y κ_FE salen de la tabla de M2. |
| Signo de a_F; ℱ mezcla flujos exógenos y la renta ilegal; el tipo de cambio como choque | choques y acople | alta | Aplicado: −a_F; ℱ^exo y ℱ^ilegal por separado; el tipo de cambio sale de la clase del cruce. |
| El puente multilateral no está en la identidad de la deuda y suma una línea no girada | choques y acople | alta | Aplicado: b^M en el estado; composición en M2.20 con los desembolsos de M1; tasa multilateral en M2.21; solo cuenta lo girado (la LCF se canceló el 1-oct-2025, según el registro de eventos). |
| La fuerza laboral migrante entra con un parámetro que no existe y contra el contrato de M7 | choques y acople | alta | Aplicado: N^L = part·PET + part^V·M^{V,PET}; la participación es estado de M2; M1 es dueño del stock de migrantes. |
| IA, roya y θ_IA no llegan a ninguna variable | choques y acople | alta | Aplicado: la IA entra por el desempleo y θ_IA por la PTF (M2.4); la roya por la productividad del agro (M2.11); Ξ definido; δ_móvil fuera. |
| El gasto de choque no tiene dónde entrar en M2.17 y M2.18 | choques y acople | media | Aplicado: g^choq fuera del gasto flexible; acuerdos y migración como componentes rígidos; la regla se relaja con escape; R^único aparte. |
| Sin rama de apertura para un socio | choques y acople | media | Aplicado: g_ap propuesto a M1, sin evidencia; el TLC por la tarifa de M2.15; la preferencia como exposición; los eventos validan solo la dirección. |
| La inflación no tiene traspaso cambiario ni inflación importada | choques y acople | media | Aplicado: μ_e y μ_* en M2.22, sin evidencia (0 a 1). |
| Eventos de validación sin mecanismo en M2 | choques y acople | media | Aplicado: pasan a «Contexto» (subasta de renovables, recobro, fracking, Bre-B, OCDE y calificaciones). |
| Rezagos declarados que no están en las ecuaciones | choques y acople | media | Aplicado: tasa de EE. UU. con los números de μ; apreciación por la corrección hacia q̄; reconstrucción repartida en tres años; inflación por El Niño el año siguiente. |
| La migración se suma directo a y_g y cuenta dos veces el empleo; eventos de la misma migración | choques y acople | media | Aplicado en parte: va por la masa informal (M2.23) y por el desempleo (M2.3), y los eventos pasan a «Anclan» (la misma migración) o a «Contexto» (la regularización, que no tiene término en M2), con la advertencia de la matriz. No se aplica lo del doble conteo: salario por hora y tasa de empleo son márgenes distintos del ingreso laboral. |
| s^mig necesita insumos que no están en el contrato | choques y acople | media | Aplicado: escala nacional con la exposición ξ_g de microdatos; los parámetros regionales quedan marcados de M1, M4 y M7. |
| Q^min sin variable; I^paro sin conversión; días al retiro sin uso | choques y acople | media | Aplicado: producción de M1 con ΔQ^consulta sin cifra; I^paro = Paro·I/I_2021; los días al retiro son contexto de M5. |
| Parámetros sin evidencia sin intervalo ni ancho | choques y acople | media | Aplicado (es el mismo hallazgo de evidencia sobre los doce sin evidencia). |
| El peldaño de las ecuaciones oculta su insumo más débil | choques y acople | media | Aplicado (mismo arreglo que el hallazgo de matemática sobre las etiquetas de peldaño). |
| Aristas del diagrama que faltan o se quedan cortas | choques y acople | media | Aplicado: marcadas en entradas y salidas, con la lista para el coordinador en Debilidades. No se tocó datos_pagina.json. |
| Variables con dos dueños | choques y acople | media | Aplicado: migrantes de M1; cláusula de escape de M2; I^ef de M3; TOT de M1; rigidez de M2; la capacidad estatal queda por resolver entre M4 y M3. |
| Unidades y nombres que no calzan con M1 y M3 | choques y acople | media | Aplicado: factor de puente de M0 para el PIB; la inversión pública de M3 en proporción; el tipo de cambio real sale hacia M1; nota de los símbolos de M1. contrato.js no se tocó. |
| ψ^C desfasada un año | choques y acople | media | Aplicado: la rampa de la confianza usa los cambios hasta t − 1. |
| Símbolos sin definición ni entrada | choques y acople | media | Aplicado (mismo arreglo que el hallazgo de matemática sobre símbolos). |
| β_N: intensidad usada como incertidumbre; no definido por el ONI; fuente sin abrir | choques y acople | media | Aplicado (mismo arreglo que el hallazgo de evidencia sobre β_N). |
| Roles de eventos rotos entre cruces | choques y acople | media | Aplicado: roya, paro universitario de 2018, crisis de 2008 y 2011 y éxodo pasan a «Anclan»; el paro de 2021 y el éxodo validan otro canal, y se dice; se aclara que el corte de 2014 es de M5. |
| La evasión de M6 empieza en 2005 y M2 calibra con 1970-2005 | choques y acople | media | Aplicado: ev_j constante antes de 2005 y los Δ de reformas anteriores con calidad baja. |
| Unidades de β_N, m_C y m_F; m_F sobre el nivel | choques y acople | baja | Aplicado (mismos arreglos de unidades y de impulso de matemática). |
| Δ_k como entrada de peldaño 1 y mal redondeado | choques y acople | baja | Aplicado: 0,074 (ln 65,5/60,8 = 0,0745); análogo de peldaño 3 con ×0,5 y ×2; es el total de la ventana. |
| Detalles de base: 0,382, ψ_FEPC y θ_p | choques y acople | baja | Aplicado: φ^ext sobre el gasto de emergencia total y en la tabla; ψ_FEPC escalado; θ_p aclarado. |
| Parámetros de otros motores en las listas de M2; Δ^men y remesas sin regla | choques y acople | baja | Aplicado: marcados de M1, M4, M6 o M7; Δ^men en las entradas y en D_t; remesas como palanca de M10 en escenarios. |
| Ideas sin el canal de M6; cruces de tierra sin decir | choques y acople | baja | Aplicado: canal de M6 (ev_j y ς) en la sección de ideas; línea sobre la tierra (la lleva M4). |
| κ_FE se aplicaba a todos los impuestos | choques y acople | baja | Sin cambio aparte: el término salió de M2.15 con el hallazgo de la factura electrónica. |

## Integración (5-dic-2026)

Cambios de contrato que hizo la integración de los motores (detalle en `docs/ECUACIONES-MOTORES.md` y `datos/ecuaciones_motores.json`):

- M6 lee la inflación (año siguiente).
- La fila de deuda suma la tasa interna (los TES en la historia) y a M10 como lector.
- El presupuesto aprobado incluye el monto de reconstrucción que lee M3; M9 lee el PIB nominal.
- La cláusula de escape va con el gasto de emergencia y la lee M9.
- M2 ya no reenvía la informalidad: M9 la lee de M6, su dueño.
- M3 lee la TRM del año anterior.
- Las amortizaciones quedan en M2.
- La capacidad en red la entregará M4 cuando restaure su red; la capacidad propia es de M3.
- f^AG es una palanca de M10, no una salida de M4.

## Cambios del 8-dic

### Qué cambió, por qué y con qué decisión

- **Enlaces contables y de conducta (A1).** Cada fila de «Entradas» lleva ahora su tipo: de las 35 (34 y la nueva de M11), 13 son contables, 7 mixtas, 10 de conducta y 5 no aplican (parámetros, informativas o palancas); la tabla de enlaces lista las 21 relaciones de conducta (e01 a e21) con su ecuación y su valor de referencia v⁰. Por qué: pedido de acople con peso aleatorio; la plata debe cuadrar, así que los enlaces contables quedan con σ = 0 siempre.
- **M2.28 (nueva), peso aleatorio A1.** v^rec = v⁰ + ω(v − v⁰) con ω lognormal de media 1, memoria φ_e, factor común por motor de origen (ρ_c) y cortes π_e; neutro σ = π = 0 (acople de hoy). Se escribió en los términos de conducta de M2.3 a M2.6, M2.9, M2.11, M2.14, M2.16, M2.22 y M2.23 con la marca «rec». Los parámetros no tienen cifra (regla «sin dato» de M0).
- **Entrada de M11, «crédito y condiciones financieras» (Ψ).** Fila nueva en «Entradas» con neutro 0 (sin canal financiero, como hoy) y dos ganchos con neutro 0: ν_Ψ·Ψ en la inversión privada (M2.9) y ζ_Ψ·ΔΨ en la PTF (M2.4). Por qué: decisión D8, motor financiero M11; la integración los conecta.
- **El canal de la IA hacia la productividad y el empleo.** M2.3 y M2.4 conservan σ_IA (2 % a 5 %, sustitución) y θ_IA (productividad, sin evidencia), ahora con F^IA de M1 en red y con memoria; M2.27 (nueva) reparte el desempleo atribuible a la IA entre los 20 grupos con la exposición de Colombia (3,9 % urbano, 0,8 % rural) y un gradiente por decil; ε^exp (26 % a 38 %, duplicado 20 % a 44 %) traduce F^IA a empleo total. Decisión 10.
- **Clima (decisión 11).** Sin cambio de ecuaciones: los daños, las emergencias y la categoría de El Niño de M1 crecen con el tiempo y llegan por las mismas ecuaciones (M2.6, M2.7, M2.22). Se declara que β_N, β^π_N, β_D y ρ_R se estimaron con el clima de 1970-2026 y se suponen constantes.
- **Parámetros, estado, neutro, debilidades y pregunta.** 10 parámetros nuevos (ε^exp, e_urb, e_rur, γ_dec, ν_Ψ, ζ_Ψ, σ_e, π_e, φ_e, ρ_c); 1 fila de estado nueva (A^IA); neutro ampliado; 3 debilidades nuevas; la pregunta 1 del documento lleva la respuesta de Edwin (decisión 7).

### Para la integración

- **Variables nuevas.** De M11 a M2: Ψ_t (desviaciones estándar; año anterior; neutro 0; M11 tiene que declarar a M2 como destino). Internas de M2: A^IA_t y λ^IA_{g,t} (M2.27) y N^IA_t = ε^exp·F^IA_t (salida informativa a M10). Los pesos ω_{e,t}, κ_{e,t} y z_{e,t} de A1 (M2.28), con un factor común η por motor de origen: M1, M3, M4, M5, M6 y M11.
- **Para quien escriba A1 en su forma canónica (M0 y M10).** La tabla «Enlaces de conducta» lista los 21 enlaces de M2 (e01 a e21), su origen, el término que los recibe y su v⁰; las 13 entradas contables (y la parte contable de las 7 mixtas) van con σ = 0 y π = 0. Los términos en diferencias usan v⁰ = valor del año anterior (Δv^rec = ωΔv); los de nivel, el valor neutro o de referencia de la tabla. Con M0: el factor lognormal tiene media 1 y la media de ω con cortes es 1 − π_e; si la forma canónica pide que ω tenga media 1 con cortes, hay que reescalar κ.
- **Contrato.** Filas de «Entradas» con su tipo (`tipo_enlace` en `datos/motores/M2.json`) y la lista `enlaces_a1`. La entrada de M11 debe sumarse a `datos/ecuaciones_motores.json` (variable Ψ, dueño M11, lector M2, año anterior, neutro 0) y la arista M11 → M2 al diagrama. De M2 a M11, M11 declarará lo que necesite (PIB, inflación, tasas y deuda del GNC, del año anterior); M2 no cambió sus salidas.
- **M1.** M1 entrega F^IA por departamento y agregada (M1.38) y ya no una sola curva; M2 usa la agregada y la expone en M2.3, M2.4 y M2.27. Los cruces `tecnologia.economia` y `natural.economia` cambian de texto, no de módulos. Con la senda climática, M2 recibe más daño y más categorías extremas de El Niño sin cambiar sus ecuaciones.
- **Comprobación de neutralidad.** Con σ_e = π_e = 0, Ψ = 0 y F^IA = 0 (o σ_IA = 0) las ecuaciones son las de hoy; no se tocó `src/` y `node tools/regresion.js` da «Sin regresión». Los LaTeX con la marca «rec» pasan KaTeX.

### Preguntas para Edwin

**1. ¿Cómo entra M11 a M2: con un solo índice de crédito, o con ese índice y el costo fiscal de un rescate financiero?**

- **Ejemplo.** Hoy la identidad de la deuda (M2.20) deja un ajuste de flujos de +1,5 puntos del PIB al año en 1976-2005 (44 puntos acumulados, frente a 31,6 de aumento de la deuda), en buena parte por la crisis de 1999, y esa parte la absorbe la cuña. Un índice de crédito (Ψ) mueve la inversión y la productividad, pero no explica que una crisis de bancos le cueste plata al Estado: eso es contabilidad (σ = 0 en A1), no conducta.
- **Opciones:** (a) Solo Ψ, como quedó: el rescate sigue en la cuña de la deuda. (b) Ψ más un segundo enlace contable, «costo fiscal del rescate financiero», que suma a la identidad de la deuda (M2.20). (c) Solo el enlace contable, sin Ψ en M2.
- **Recomendación:** (b): el crédito es de conducta (peso aleatorio) y el rescate es contabilidad (plata que debe cuadrar); separarlos es lo que pide A1.

### Revisión del 9-dic

- **Un solo camino para el crédito.** El 8-dic quedaron dos puertas para lo mismo: el índice Ψ de M11 del año anterior (con ν_Ψ en M2.9 y ζ_Ψ en M2.4) y los puentes de M11.17 y M11.18 del mismo año. Se deja solo el de M11, que corre en el paso 8, antes que M2: M2.9 suma ν_L (crédito a empresas) y ν_N (hipotecario nuevo), y M2.6 suma ν_c (consumo) y ν_H (precio de la vivienda), todos frente a la corrida de referencia y con la marca «rec» de A1. Ψ, ν_Ψ y ζ_Ψ se retiran; la cifra de los puentes vive en M11.
- **El rescate aparte en la deuda.** M2.20 suma a^resc_t, el costo neto de los rescates de M11 (contable, σ = 0), separado de los otros ajustes a_t. Con M11 apagado, a^resc = 0 y el rescate sigue en la cuña, como hoy (pregunta 11 de la lista de la integración, opción b).
- **Nombre.** El puente hipotecario se llamaba ν_V en M11 y chocaba con ν_V de M2.9 (la respuesta a la violencia): en los dos motores pasa a ν_N.
- **Neutro.** Con ν_L = ν_N = ν_c = ν_H = 0 y a^resc = 0, M2.4, M2.6, M2.9 y M2.20 son las del 5-dic.
- **Clasificación de los enlaces.** Donde la tabla de «Entradas» de M2 difiere de `datos/acople_aleatorio.json`, manda el JSON: los enlaces de choque que vienen de M1 (e01 a e15) llevan A1 desde la respuesta 18 de Edwin (9-dic), salvo lo que M2 suma como plata (desembolsos, remesas, producción y financiamiento multilateral), que pasa con σ = 0, y la inversión efectiva de M3 (e16) es contable, porque M2 la suma al capital público en pesos.
- **Adopción digital de M7.** M2 lee `m7.digital` (adopción de celular, internet y banda ancha) del mismo año, como dice el contrato; la tabla de «Entradas» no la listaba.

### Integración del banco de efectos (9-dic)

- Eslava, Haltiwanger, Kugler y Kugler (2013), `eslava-2013-apertura-ptf` (β_τ, M2#6): versión publicada (Review of Economic Dynamics 16(1), Tabla 6): 0,0207 con t = 2,15 (antes 0,033 del documento de trabajo); rango [0,00183; 0,0396] (antes [0,013; 0,052]). El 0,0326 del documento de trabajo queda como nota.
- Acemoglu, García-Jimeno y Robinson (2015), `agjr-2015-capacidad-estatal-red` (β_AG, M2#59): cifras de la versión publicada (American Economic Review 105(8)); el alto pasa de 12,9 a 14,2 (rango [2,9; 14,2]); el central (11,2) y el bajo no cambian.
- Hernández (2013), `hernandez-2013-tot-pib` (β_T, M2#27): 0,0215 (t = 4,08) y 0,0318 con la persistencia (antes 0,0212 y 0,031); central = punto medio, 0,0267 (antes 0,026); rango [0,0108; 0,0636]; peldaño 3 (antes 2) por ser una serie de tiempo solo correlacional (M0.3).
- Knack (2002), `knack-2002-confianza-crecimiento` (c_C, M2#10): central 1/12 = 0,0833 (antes 0,075, promedio con el 0,067 de Zak y Knack); rango [0,0416; 0,167]. El 0,067 queda anotado como no verificado.
- Rincón, Berthel y Gómez (2003), `rincon-2003-elasticidad-recaudo` (η, M2#29): central 0,96 (antes 1,0), sobre el PIB real; rango [0,8; 1,77].
- Rincón, Berthel y Gómez (2003), `rincon-2003-renta-petrolera` (θ_p, M2#31): se rotula el componente que mide (exportaciones de los excedentes financieros de Ecopetrol que pasan al GNC, no toda la renta petrolera) y se anota que el F y el R² del anexo no cuadran; el 1,44 se mantiene.
- Acemoglu, Naidu, Restrepo y Robinson (2019), `acemoglu-2019-democracia-crecimiento` (H_S, M2#9): «25–30 años»; central 25 (antes 30), rango [25; 30].
- Andrian y otros (2024), `andrian-2024-nino-crecimiento` y `andrian-2024-nino-inflacion` (β_N, M2#65; β^π_N, M2#67): el escenario extraordinario es +2,5 °C en el Niño 3.4 (antes 2,25, que es la definición de la CEPAL); −0,9 y +3,3 no cambian. La inflación «del año siguiente» es un supuesto del motor: el estudio da crecimiento e inflación para el mismo año (2024). M1 (O^ext) ya usa 2,5.
