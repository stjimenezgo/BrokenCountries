# Choques externos: cómo reacciona cada motor

> 5-dic-2026 · Rama `contrafactuales-pnd`. Responde al pedido de Edwin de que las ecuaciones de cada motor reaccionen a choques externos: avances tecnológicos, influencia de terceros y movimientos que cambian lo que piensa la sociedad local, más los choques naturales, sanitarios, migratorios y económicos. Complementa la sección 2.7 de `docs/ARQUITECTURA-MOTOR.md` y respeta sus reglas 5 (sin estudio no es cero) y 6 (un estudio, un rol). No cambia código.
>
> **Datos:** `datos/matriz_choques.json` (66 cruces con evidencia, 190 parámetros) y `datos/choques_historicos.json` (189 eventos, 1970-2026). **Fuentes:** las notas y catálogos verificados F17 a F20, las fichas de plan (sección 8), los catálogos F02, F05, F10, F13 y F16, y los dos archivos de alianzas de la fase 1. No se agregó ninguna fuente nueva.
>
> **Actualizado el 8-dic-2026** (rama `contrafactuales-pnd`). La matriz suma la columna «financiero» de M11 (decisión D8 de Edwin), la IA como eje de las tecnologías (decisión 10), el clima que se acrecienta (decisión 11), la cobertura celular medida (pregunta 14) y el intervalo «de cero al techo» (pregunta 7). `datos/matriz_choques.json` pasa a **80 entradas y 326 parámetros** (eran 73 y 293) y `datos/choques_historicos.json` sigue en 222 eventos. Cada cambio lleva «(8-dic)» y nada de lo escrito antes se borró: las cuentas de las secciones anteriores son las del 5-dic. No cambia código: `src/` no se tocó.

## Lo esencial

- **84 cruces posibles** (7 tipos de choque × 12 motores). **66 tienen evidencia**: 15 con solidez alta, 24 media y 27 baja. **18 no tienen ninguna** (sección 5).
- **(8-dic) Con M11, 91 cruces posibles** (7 tipos de choque × 13 motores: la columna nueva es «financiero»). 80 tienen entrada en la matriz: 75 con evidencia (14 de solidez alta, 28 media y 33 baja) y 5 marcadas «sin evidencia»; 11 no tienen entrada. Es la cuenta del archivo tal como queda: los complementos del 5-dic ya habían subido los cruces con evidencia de 66 a 68 y agregado 5 con intervalo.
- **(8-dic) Los siete cruces de M11 (`<familia>.financiero`)** son de solidez media (terceros, sanitario y económico externo) o baja (tecnología, ideas y movimientos, natural y migratorio). Todos tienen eventos que los anclan o los validan, pero solo tecnología × financiero trae un efecto medido en Colombia (Ingreso Solidario: +14 puntos en la apertura de cuentas, peldaño 2). En los otros seis, los términos entran de cero al techo contable, sin evidencia (peldaño 5), o en exploración sin cifra donde su clase no tiene ningún efecto medido (la IA y la fintech en la mora, los desastres en la mora agropecuaria y la norma de pago).
- **(8-dic) El clima se acrecienta en los escenarios** (decisión 11): desde 2027 la pérdida esperada de los desastres, la frecuencia de las emergencias y la intensidad de El Niño y La Niña crecen con una senda (M1.37, M1.8, M1.9 y M1.10); la versión estacionaria de 1970-2026 queda como neutro y como sensibilidad. Los cruces `natural.*` cambian de estado, no de módulos (sección 4.1).
- **(8-dic) La IA generativa es el eje de las tecnologías de 2027-2040** (decisión 10), con cuatro más: pagos inmediatos (Bre-B), internet satelital, gobierno e identidad digital, y biotecnología y variedades adaptadas al clima. La IA entra por M2 (empleo, productividad y los 20 grupos), M3, M4, M5, M6, M7 y M11; solo su efecto en el empleo tiene un estudio (de otra región, peldaño 3, con el rango duplicado): en M5, M6, M7 y M11 va sin cifra.
- **(8-dic) De cero al techo** (decisión 7; M0.6). Si la contabilidad o la definición fijan el signo de un efecto sin estudio, su intervalo va de cero al techo y no es simétrico; la marca «sin evidencia» y el peldaño 5 no cambian. En la matriz lo lleva `migratorio.fiscal` (0 a 0,5 % del PIB por año) y los términos de cota contable de M11.
- **Lo sólido** es lo económico y lo natural: precios y términos de intercambio, renta petrolera, El Niño y los desastres, la COVID, la migración venezolana en salarios y pobreza, y la ayuda de EE. UU. en el territorio y en la coca. Ahí hay efectos medidos en Colombia o contabilidad oficial.
- **Lo débil** es lo social: casi todo lo que la tecnología y las ideas le hacen a la política, la protesta y la confianza viene de otros países (peldaño 3, rango duplicado). Religión, opinión y medios casi no tienen efectos medidos de ningún choque.
- **Cada motor recibe el choque como un término aditivo** en su ecuación, con su canal, su rezago y su rango (sección 1). Sin evidencia, el término entra como un intervalo simétrico alrededor de cero, marcado y con calidad baja, nunca como cero (8-dic: simétrico, o de cero al techo cuando la contabilidad o la definición fijan el signo).
- **Difusión:** Bass para las tecnologías (en Colombia q/p va de 40 a 400: casi todo es contagio); umbrales y contagio complejo para la movilización (persistencia anual de la protesta ρ ≈ 0,86); Markov para El Niño y La Niña; Poisson para los desastres; pulso con decaimiento para la migración. Las ideas cambian por escalones y cohortes, no por una curva suave.
- **Escenarios:** frecuencias de 1970-2026 con intervalos exactos. Los choques raros (pandemia, El Niño extremo, sismo de magnitud 7 cerca de una ciudad) van como pruebas de estrés, no como promedios (sección 4). (8-dic) Desde 2027 el clima ya no es estacionario: crece con la senda de M1.37.
- **Tres decisiones que propone este documento** (para el arquitecto y para Edwin):
  1. el rol de cada estudio de choque (ancla, calibración o validación), para el registro `datos/procedencia.json` que pide la arquitectura y que aún no existe;
  2. un episodio que fijó un parámetro no valida ese mismo canal: va a `eventos_anclaje` (por ejemplo, la migración de 2013-2019 en salarios);
  3. el corte de calibración de M7 en 2012, con los ajustes de Bass entrenados hasta 2008-2012 como prueba fuera de muestra.
  - (8-dic) Edwin aceptó las dos primeras como decisión D13 («un rol por estudio, y el episodio que fija un parámetro no lo valida»); la tercera sigue como propuesta. La decisión D12 hace experimental la capa de creencias de M7: los cruces de opinión (`*.opinion`) llevan su prueba de rechazo y la dinámica de opinión de la sección 3.4 va sin cifras.

## 1. Cómo entra un choque en las ecuaciones

### 1.1 Forma general

Cada motor j tiene su ecuación anual. El choque entra por M1 (reloj) y se suma así:

```
x_j,t = f_j(estado_t−1, palancas_t) + Σ_k Σ_c β_j,k,c · g_c(S_k,t−ℓ, exposición_i) + cuña_j,t
```

- `S_k,t` es el estado del choque de tipo k, con la forma que le da su proceso:
  - **tecnología:** la adopción `A_k(t)` de una curva de Bass, o un salto Δ con meseta (una semilla, una variedad); desde el 8-dic, un Bass en red entre departamentos y con memoria larga (M1.19 y M1.20; F1 y F2), con neutro idéntico a hoy;
  - **terceros:** un pulso con memoria (`S_t = ρ·S_t−1 + e_t`: ayuda, préstamos), un umbral con exención (certificación) o un decaimiento del comercio con un socio que se cierra;
  - **ideas y movimientos:** la fracción que adopta una idea (Bass con techo móvil y relevo de cohortes) y la intensidad de la protesta `I_t` (umbrales);
  - **natural:** la fase y la intensidad de El Niño o La Niña (cadena de Markov) y los desastres súbitos (Poisson con función de daño); desde el 8-dic con una senda climática creciente en los escenarios (M1.37);
  - **sanitario:** un SEIR con el rigor de las medidas y el ciclo del dengue;
  - **migratorio:** el stock y el flujo, con pico y decaimiento, repartidos por municipio;
  - **económico externo:** precios y tasas (AR(1) o remuestreo por regímenes) multiplicados por la exposición fija de cada lugar.
- `g_c` es el canal: cómo el choque se vuelve una variable del motor (exposición × choque, umbral, logit).
- `β` sale del banco de evidencia con su rango y su peldaño. Un efecto, un canal: así no se cuenta dos veces.
- `ℓ` es el rezago de la matriz.

**Tres clases** (sección 2.7 de la arquitectura). Exógenos: precios, tasa de la Reserva Federal, clima, sismos, COVID, migración venezolana. Semiendógenos: calificaciones, ayuda, certificación y preferencias de EE. UU., comercio con Venezuela, precio de la coca, FMI; también las ideas, cuya llegada es externa y cuya adopción depende del país. Propios: las decisiones de política. **La separación de factores de Q2a usa solo los exógenos.**

**(8-dic) Pesos aleatorios en los enlaces y copia de conductas.** Dos pedidos nuevos de Edwin tocan este capítulo. (1) El peso aleatorio de cada enlace de conducta entre motores (A1, `M10.A1`): el receptor usa v^rec = v⁰ + ω·(v − v⁰), con ω de media 1, memoria y cortes ocasionales; el neutro (σ = 0 y π = 0) es el acople de hoy, y los enlaces contables (plata, población) llevan σ = 0 siempre. Las 11 flechas de M1 hacia los motores (precios, tasas, clima, pandemia, migración, ayuda, certificación, tecnología, reglas, calendario y eventos) quedan con σ = 0: son datos externos, y la variación de su efecto entre episodios ya está en el ancho del banco (M0.5 y M0.6); un efecto lleva una sola incertidumbre. Si Edwin decide otra cosa (pregunta 1 de M10), el cambio es un campo de `datos/acople_aleatorio.json`. M0.22 dice de dónde sale cada σ: el intervalo de la media si el enlace es de conducta, o el de predicción con σ = 0 si es contable, para no contar dos veces la dispersión entre contextos. (2) La copia de conductas con modelos fractales (F1, F2 y F3): a quién se copia (red autosimilar), con qué memoria (diferencia fraccional) y con qué cascadas (umbrales heterogéneos de cola pesada). Los neutros devuelven la ecuación de hoy y ninguno tiene α, H ni τ medidos en Colombia (peldaño 5, o 3 con el rango doble). Ninguno de los dos cambia un cruce de la matriz: cambian cómo se propaga dentro de cada motor el estado del choque.

### 1.2 La reacción de cada motor

| Motor (módulo) | Qué reacciona | Términos de choque, con su valor central (detalle en el JSON) |
|---|---|---|
| economía (M2) | PTF sectorial, capital, empleo, tipo de cambio real, deciles | Salto agrícola con meseta (arroz +0,79 log en 1966-1974; PTF agro +0,07); roya: pérdida = 0,48·(1 − r); términos de intercambio (+20 % en el crudo → +0,2-0,3 % del PIB); El Niño −0,5/−0,6/−0,9 pp de crecimiento y +7,3 pp de alimentos a 5-9 meses; capital −daño; aislamiento con m ∈ [−0,11; 0] pp por punto de rigor; migración: salario −0,4 % y pobreza +0,5 pp por punto de migrantes; comercio con un socio que se cierra decae 0,38-0,73 al año; paros: 0,4-0,6 % del PIB por año de paros grandes; (8-dic) la IA entra por el desempleo (M2.3), la productividad (M2.4) y el reparto entre los 20 grupos (M2.27), y el clima crece con la senda de M1.37 con los mismos coeficientes de 1970-2026 |
| fiscal (M2, M9) | Recaudo, gasto, deuda, spread | Base declarada × (1 + 0,055-0,12) con la factura electrónica (Perú); ingreso petrolero con el precio del año anterior; FEPC: 0,42 billones por dólar del Brent; reconstrucción = 0,54 × daño (0,32-1,46); COVID: déficit de 2,5 % a 7,8 % del PIB; puente multilateral (DPL y LCF) y precipicio del grado de inversión en el zoom |
| estado (M3) | Asignación, ejecución, capacidad, instituciones | Ventana institucional: 5 de 5 emergencias mayores dejaron entidad o fondo; ejecución de la reconstrucción de 10-12 % a cuatro años (Fondo Adaptación, 2015); pagos digitales: +14 puntos de cuentas; Plan Colombia: 1,82 dólares de gasto propio por cada dólar de ayuda de EE. UU.; regalías por el precio |
| territorio (M4) | Transiciones de control, violencia | Café × intensidad cafetera y petróleo × exposición (patrón de calibración 18); ln(ayuda) × base militar (estimado en la cadena; Dube y Naidu solo valida); eventos por municipio según la fase de ENSO; reglas armadas en la pandemia; exposición migratoria por enclave; drones y cobertura celular (signo por estimar; 8-dic: la cobertura 4G de la cabecera se midió con 2015-2020, entre −0,63 y +0,89 logit, sin distinguirse de cero) |
| ilegal (M4) | Coca, cocaína, oro ilegal | Producción = área × rendimiento (+6,6 % al año en 2014-2023; salto de +33 % en 2022-2023); submódulo de Mejía y Restrepo (−0,007 y −0,296); aspersión −0,022 a −0,03 ha por ha; choque andino +50 %; precios de la cocaína y del oro |
| tierra (M4) | Uso, títulos, despojo | Series de tecnificación; despojo ∝ intensidad de la inundación × (1 − título) (supuesto); tomas de tierras como evento |
| política (M5) | Aprobación, votos, reformas, cortes | Voto antisistema +0,086 por cobertura 3G (Europa); efecto de agrupación en emergencias (sin ancla); fieles → votos con eficiencia de un tercio; umbrales de consultas; certificación con exención (4 de 4) |
| sociedad (M5, M7) | Protesta, organizaciones | Pr(protesta) con elasticidad 0,46 a la penetración de redes; ρ ≈ 0,86; umbrales y contagio complejo; agravio por la pobreza del año anterior |
| medios (M7) | Audiencias y plataformas | Bass del celular, internet y banda ancha; 61-72 % se informa por redes |
| religión (M7, M8) | Afiliación y voto confesional | Matriz de transición de Pew por cohorte; choque económico → afiliación pentecostal (1,603, Brasil) |
| opinión (M6, M7) | Confianza, actitudes | −0,063 de confianza en el gobierno por cobertura 3G (−0,10 sin censura); brecha de cohorte de 9 puntos; escalones con sentencias |
| alianzas (M8) | Quién se alía y cuándo | Recursos externos (apoyo codificado), garantes (γ sin estimar); el único multiplicador con cifra sigue siendo el político–armado |
| financiero (M11) | (8-dic) Tasas, crédito, mora, capital, rescates y bancarización | Pagos por cuenta digital: +14 puntos en la apertura de cuentas (Ingreso Solidario); el spread y el capital por la calificación (Ba2 en 1999, Baa3 en 2011); la indexación del UPAC y la reliquidación de 1999; los alivios agropecuarios y del terremoto de 1999; los alivios de la pandemia (9,8 billones de pesos, 695.768 deudores); la regularización de migrantes y su bancarización; la tasa de la Fed, la crisis global y los términos de intercambio en el fondeo externo (de cero al techo contable). Sin cifra: la IA y la fintech en la mora, los desastres en la mora y la norma de pago |

## 2. La matriz choque × motor

**A** alta: efecto medido en Colombia o contabilidad oficial. **M** media: magnitud medida en otro país, o en Colombia sin identificación causal. **B** baja: solo mecanismo y eventos colombianos documentados, sin magnitud del efecto. **—** sin evidencia.

| Motor | Tecnología | Terceros | Ideas y movimientos | Natural | Sanitario | Migratorio | Económico externo |
|---|---|---|---|---|---|---|---|
| economía | M · salto agrícola, roya, IA | **A** · Venezuela, TLC, preferencias | M · costo de los paros | **A** · El Niño, daños | **A** · aislamiento | **A** · salarios y pobreza | **A** · términos de intercambio |
| fiscal | M · factura electrónica | M · FMI, multilaterales, calificación | B · veto a reformas | **A** · reconstrucción | **A** · déficit, regla suspendida | B · gasto en migrantes | **A** · renta petrolera, FEPC |
| estado | M · pagos digitales | **A** · ayuda, extradición | B · reglas nuevas, carga local | **A** · ventana institucional | M · fondos, salud | M · regularización | M · regalías |
| territorio | B · drones, cobertura | **A** · ayuda militar y bases | B · protesta contra armados | M · firma de ENSO | M · reglas armadas | M · reparto por enclave | **A** · café y petróleo → violencia |
| ilegal | **A** · rendimiento de la coca | **A** · aspersión, interdicción | B · cocaleros | B · rentas de la sequía | B · mercado paralizado | — | M · cocaína y oro |
| tierra | B · tecnificación | B · sustitución, verificación | B · tomas de tierras | B · vivienda, despojo | — | — | — |
| política | M · voto antisistema | B · certificación, sanciones | M · partidos y consultas | B · visibilidad del daño | M · efecto de agrupación | B · voto contra el gobierno | M · voto pentecostal |
| sociedad | M · redes y protesta | B · ayuda vía ONG | M · ciclos y umbrales | B · damnificados | B · agravio por pobreza | B · actor nuevo | B · paros por precios |
| medios | **A** · difusión (Bass) | B · plataformas globales | B · agenda en redes | — | — | B · encuadre | — |
| religión | — | — | M · auge evangélico | — | — | — | M · choque → pentecostales |
| opinión | M · confianza en el gobierno | — | M · actitudes y cohortes | — | — | B · actitud hacia migrantes | — |
| alianzas | B · tecnología entre armados | M · garantes, apoyo externo | M · movimientos y partidos | B · Estado-ONG | — | — | B · pacto cafetero |
| financiero (8-dic) | B · cuentas digitales (+14 puntos); IA y fintech sin cifra | M · calificación, Basilea, FMI | B · UPAC, reliquidación y norma de pago | B · alivios y cartera agropecuaria | M · alivios de la pandemia | B · bancarización de migrantes | M · Fed, crisis global y términos de intercambio |

(8-dic) La fila «financiero» es nueva (M11, decisión D8): sus siete cruces son los de `datos/matriz_choques.json` con motor `financiero`. La celda tecnología × territorio sigue en B: la cobertura 4G se midió con 2015-2020 y no se distingue de cero.

### 2.1 Los canales fuertes, con su cifra

| Cruce | Canal y cifra | Fuente (rol) |
|---|---|---|
| económico externo × territorio | Caída del café de 68 % (1997-2003): ataques guerrilleros +18 %, paramilitares +31 %, combates +22 %, muertes +14 % en el municipio cafetero medio; petróleo +137 %: ataques paramilitares +14 % (productor medio; la versión publicada no da cifra para el oleoducto, cuyo coeficiente solo está en el Apéndice en línea y es significativo al 10 %) | Dube y Vargas 2013, versión publicada (Tabla 2). El patrón de calibración 18 conserva las cifras del borrador de 2008 (+4 %, +6-7 %, +7-8 % y +6 %; +13 % y +27 %) porque `datos/patrones.json` está sellado |
| económico externo × fiscal | Renta petrolera de 6,9 % del PIB (2011) a 2,6 % (2015); dividendos de Ecopetrol de 10,8 a 2,4 billones; FEPC: 0,42 billones por dólar del Brent | Fichas de plan 2010-2022 (validación y ancla contable) |
| económico externo × economía | +20 % en el crudo → +0,2-0,3 % del PIB; caída de 1999: −4,2 %; volatilidad anual del café 0,27 y del petróleo 0,33 | FMI 2006 (ancla); WDI; Pink Sheet (cálculo propio) |
| natural × economía | El Niño: −0,5, −0,6 y −0,9 pp de crecimiento (moderado, fuerte, extremo) y +1,7, +2,3 y +3,3 pp de inflación; alimentos +7,3 pp a 5-9 meses; Eje Cafetero: daño de 2,2 % del PIB y pérdida de producción de 0,19 % | Andrian y otros 2024 vía CEPAL 2026; Abril-Salcedo 2020; CEPAL 1999 (anclas). Validan Melo León y otros (El Niño de 2015) y CEPAL-BID (La Niña de 2010-11) |
| natural × fiscal | Reconstrucción sobre daño de 0,32 a 1,46 (mediana 0,54); FOREC con 38 % de crédito externo | ERN 2004 (ancla); CONPES 3131 |
| natural × estado | 5 de 5 emergencias mayores dejaron una entidad o un fondo (IC 95 %: 0,48-1); Fondo Adaptación con 10-12 % ejecutado a cuatro años | F20; Contraloría 2015 |
| sanitario × economía y fiscal | PIB −6,8 % en 2020, desempleo de 15,9 %, pobreza de 42,5 %; déficit del GNC de 2,5 % a 7,8 % | DANE y CARF (validación de M2) |
| migratorio × economía | Por punto de migrantes: salario por hora −0,4 %, empleo de baja calificación −0,1 pp, ingreso laboral −1 %, Gini +0,002, pobreza +0,5 pp | Peñaloza-Pacheco 2022; Lombardo y otros 2021 (anclas) |
| terceros × territorio | 1 % más de ayuda militar → 1,5 % más ataques paramilitares en municipios con base (3 % con variable instrumental); nada en los guerrilleros | Dube y Naidu 2015 (patrón reservado 24: solo valida) |
| terceros × ilegal | Elasticidad de la cocaína al consumidor −0,007 (producción) y −0,296 (tráfico); aspersión −0,022 a −0,03 ha por ha; cierre del puente aéreo andino: +50 % de producción en un año | Mejía y Restrepo; Mejía, Restrepo y Rozo; Angrist y Kugler (anclas) |
| terceros × economía y estado | Exportaciones a Venezuela −77 % en 2008-2010 (1,9 % del PIB) y −97 % a 2019; Plan Colombia: 3.800 millones de USD de EE. UU. y 6.900 de Colombia en 2000-2005 | WITS; Mejía y Restrepo (entrada) |
| tecnología × ilegal | Hoja de coca de 4,7 a 8,5 t/ha/año (2014-2023): +6,6 % al año y +33 % solo en 2022-2023; con la mitad del área en 2000-2006 la producción cayó solo 11 % | UNODC/SIMCI |
| tecnología × medios | Bass: celular p = 0,0011, q = 0,456, m = 124 por 100; internet p = 0,0025, q = 0,258, m = 77 % | Ajustes propios de F17 y F19 |
| tecnología × financiero (8-dic) | Pagos del Estado por cuenta digital: +14 puntos en la apertura de cuentas entre los elegibles (3.563 hogares) y +28 % de cuentas de ahorro digitales frente al control; abrir una cuenta no es usarla. La IA y la fintech en la mora: sin cifra | Ingreso Solidario (ancla de β_dig; el evento no lo valida) |
| tecnología × territorio (8-dic) | 4G en la cabecera, 2015-2020: homicidios +5,1 % (−6,5 a +18,1) y asesinatos selectivos −4,4 % (−12,5 a +4,4); no se distingue de cero y la identificación es débil (peldaño 2) | MinTIC, Policía y CNMH (estimado); validación de 2021-2024 sellada |
| económico externo × financiero (8-dic) | Resistencia de 2008-2009: solvencia de 14,9 % y mora de 4,6 % a dic-2009; el fondeo externo reacciona a la Fed, al spread y a los términos de intercambio con coeficientes de cero a su techo contable | Banco de la República, Reporte de Estabilidad Financiera de marzo de 2010 (validación) |

## 3. Modelos de difusión y sus parámetros

### 3.1 Tecnologías: Bass con techo móvil

```
dA_k,i/dt = [p_k + q_k·Σ_j w_ij·A_k,j]·(m_k,i(t) − A_k,i)·g_k,i(t)
m_k,i(t) = m_k·logit⁻¹(a + b·ln ingreso_i + c·urbano_i + d·cobertura_i)
g_k,i(t) = 1 + β·(pulso de política o precio: subasta de espectro, subsidio, ley)
```

| Tecnología | Ventana | p | q | m | Error fuera de muestra |
|---|---|---|---|---|---|
| Celular (por 100 hab.) | 1994-2019 | 0,0011 | 0,456 | 124 | 13,2 puntos si se entrena hasta 2008 (p 0,0002; q 0,674; m 110) |
| Celular | 1994-2024 | 0,0055 | 0,249 | 152 | El rebrote de 2021-2024 deforma el ajuste |
| Internet (% de la población) | 1994-2024 | 0,0025 (F19: 0,004) | 0,258 (F19: 0,24) | 77,2 (F19: 78) | 4,2 puntos si se entrena hasta 2012 (m 72,4) |
| Internet | 1994-2019 | 0,0015 | 0,324 | 67,1 | — |
| Banda ancha fija (por 100 hab.) | 2000-2024 | 0,0066 | 0,271 | 17,5 | 4,6 puntos si se entrena hasta 2012 (p 0,0025; q 0,526; m 10,3) |

- **Priors para tecnologías sin serie:** Brasil, celular 0,0011 / 0,303 / 167 e internet 0,0012 / 0,337 / 58 (Gewehr y otros 2019); celular en Colombia con Mansfield, q = 0,38 y techo de 109 (Palacios Fenech 2013); genéricos p = 0,03 y q = 0,38 (fuente secundaria, sin confirmar en el original). La desigualdad sube q/p (Van den Bulte y Stremersch): solo como dirección.
- **Reglas:**
  - el techo depende de covariables: con m fijo el error fuera de muestra es de 4 a 13 puntos;
  - se mueve la cobertura, no el uso: los estudios causales usan la expansión de la cobertura como variación exógena;
  - los efectos tienen términos cruzados (celular × recesión; internet × censura): un coeficiente fijo sobrestima en épocas buenas y subestima en crisis;
  - no usar Bass cuando el ritmo lo fija la oferta regulada (telefonía fija de 1960-2002), cuando el flujo es forzado (migración: error de 92.600 personas al año frente a un flujo medio de 259.000) ni cuando la adopción la fija un plazo (el ETPV: 29,7 % el primer mes y 87,3 % a los 11 meses).
- **Saltos discretos:** semillas y variedades entran como Δ con meseta (arroz +120 % en 1966-1974), y las obligaciones legales como escalones (factura electrónica por grupos desde el 15-jun-2020).
- **(8-dic) Copia entre unidades con red y memoria (F1 y F2).** La forma de arriba ya lleva los pesos w_ij entre unidades; desde el pedido del 8-dic esos pesos caen como una potencia de la distancia, Ω_j·(d_ij + d_0)^−α_k, anidada en municipio, subregión, departamento y nación (F1), y el impulso lleva memoria larga: una diferencia fraccional de orden δ_k = H_k − 1/2 (F2; Bass de orden fraccional). Con α = ∞ (solo vecinos), δ = 0 y ς = 0 devuelven el Bass de hoy. Ninguno tiene medición colombiana: α, H y ς entran como intervalo sin evidencia (peldaño 5) y, si no le ganan fuera de muestra a la versión de hoy, quedan como sensibilidad. M1 los usa en M1.19 y M1.20 (33 departamentos) y M7 en M7.26 y M7.27 (celular, internet y banda ancha).
- **(8-dic) Cartera de 2027-2040 (M1.38 y M1.39).** La IA generativa arranca en 2024 con U₀ = 0 (el 18,0 % de los usuarios de internet que usó herramientas de IA en 2024 es de personas y no de empleos expuestos: da el orden de magnitud de p, no U₀; pregunta 2 de M1). Los pagos inmediatos no siguen Bass: el acceso lo fijó la regulación y M1 simula el uso. El internet satelital suma a la cobertura efectiva de M4, M6 y M7 la fracción de hogares sin banda ancha fija que se suscribe (neutro U^sat = 0). El gobierno digital y las variedades adaptadas (salto con meseta, 2030) completan la cartera.

### 3.2 Ideas: Bass con techo móvil y relevo de cohortes

```
dA/dt = (p + q·A/M)·(M − A) + c·ΔCohorte
p = p0 + β_med·Digital_t + β_ev·Evento_t
q = q0·Agrupamiento_m          (iglesias, barrios, universidades)
M = M0 + γ·Norma_t             (una sentencia o una ley mueve el techo)
```

- **Las actitudes cambian por escalones, no por curvas suaves:** «nunca se justifica la homosexualidad» cae de 62,6 % (1998) a 45,6 % (2005) y se queda en 45,5 % (2012); el aborto no se mueve (72,3 % y 73,8 %). Por eso M se mueve con eventos y las cohortes entran aparte: la brecha de LAPOP 2023 entre jóvenes y mayores es de 9 a 13 puntos.
- **Religión: matriz de transición por cohorte.** Pew 2024: 22 % de los adultos fueron criados católicos y ya no lo son (13 pasaron a sin afiliación y 8 a protestantes); retención de 63 % (católicos) y 65 % (protestantes); entre los de 18 a 34 años, 50 % católicos y 33 % sin afiliación. Las series (Latinobarómetro 87 % → 57 %; LAPOP 83,4 % → 66,5 %; Pew 79 % → 60 %) sirven de banda: los niveles difieren por encuesta.
- **De idea a voto:** votos = adherentes × participación × eficiencia (un tercio para los partidos pentecostales en 2010), con umbrales legales (2 % y 3 % en el Senado; un tercio del censo en las consultas). Prueba negativa: el voto cristiano municipal de 2014 no predice el No de 2016.
- **(8-dic) Ideas con red, memoria y agendas.** La difusión de ideas por cohorte (M7.16) usa la red de F1 y el Bass de orden fraccional de F2 (M7.26 y M7.27), y la conversión religiosa depende de la influencia del entorno con la tasa nacional de Pew intacta (M7.28); los neutros son la tabla y el Bass de hoy. Las agendas pasan de siete a ocho, cada una con su contraagenda (M7.31; propuesta pendiente de Edwin). El apoyo a cada agenda mueve el voto de los partidos nuevos y, en una consulta sobre esa agenda, el resultado directo (M5.17); la contraagenda no tiene bloque propio y solo cuenta en la consulta.

### 3.3 Movilización: umbrales y contagio complejo

```
i participa  ⇔  f_i,t ≥ θ_i − φ·Agravio_t − ψ·Digital_t·Agravio_t − ω·Oportunidad_t
Pr(protesta_m,t) = σ(β0 + β1·Agravio + β2·Digital + β3·Agravio·Digital + β4·Oportunidad + β5·Pr_m,t−1)
I_t = ρ·I_t−1 + a·Oportunidad_t + b·Agravio_t − c·Represión_t + ε_t
Pr(reforma retirada) = σ(α + κ·ln(S_t/S*) + λ·DivisiónÉlites_t − ν·Represión_t)
```

| Parámetro | Valor | Fuente y estatus |
|---|---|---|
| ρ, persistencia anual de la protesta | 0,86 (e.e. 0,09) en 1976-2016; 0,37 en 1976-1990; 0,88 en 1991-2016 | AR(1) del verificador de F19 sobre la serie anual del CINEP (paquete de Díaz Pabón); sesgado al alza por la tendencia. Reestimar con 1976-2014 para no tocar la bóveda de M5 |
| Distribución de umbrales θ | Casi uniforme entre 0 y 1, con picos en 0 y 0,5 | González-Bailón y otros 2011 (15M, España): la única estimación empírica |
| Contagio complejo | 54 % de adopción en redes agrupadas frente a 38 % en redes de lazos largos, y cuatro veces más rápido | Centola 2010 (laboratorio) |
| Masa crítica | 25 % | Centola y otros 2018 (laboratorio) |
| Redes sociales y protesta | +10 % de penetración → +4,6 % de probabilidad de protesta y +19 % de manifestantes | Enikolopov, Makarin y Petrova 2020 (Rusia) |
| Celular × recesión | El celular moviliza solo en recesiones (signo del término cruzado) | Manacorda y Tesei 2020 (África) |
| Regla de 3,5 % | Tendencia internacional; el máximo colombiano fue 0,4 % (21N de 2019) | Chenoweth; La República |
| φ, ψ, ω, κ, λ, ν | Sin valor | Pendientes: con dos retiros de reforma (2011 y 2021) no hay estimación |

Lo que el CINEP muestra y el modelo debe reproducir: piso de 362 luchas al año (1991-1995) y pico de 937 (2011-2015); el paro baja de 41 % a 11 % del repertorio y la movilización sube de 27 % a 55-64 %; lo ambiental pasa de 1,2 % a 7 % de los motivos. Las ideas cambian primero el motivo y el repertorio, y después el volumen.

**(8-dic) Memoria larga y cascadas de cola pesada (F2 y F3).** La protesta pasa de un AR(1) con ρ = 0,82 a una memoria larga, (1 − ρ_I·L)(1 − L)^δ_I, con el neutro δ_I = 0 (M5.14); con la serie del CINEP de 1976-2014 la verosimilitud no separa δ_I de ρ_I, así que δ_I queda sin cifra entre −0,4 y 0,4 y se contrasta con 2015-2019. El contagio entre departamentos usa la red de F1 y el paro nacional puede salir de una cascada de umbrales heterogéneos (una fracción η con umbral uniforme, neutro η = 0; M5.16 y M7.29); M4.33 hace lo mismo con las olas de violencia. Los exponentes τ salen de la corrida y se contrastan con lo observado: con el CNMH de 1993-2012, τ̂ = 2,50 ± 0,05 en los asesinatos selectivos por municipio-año y 3,69 ± 0,05 en las víctimas por masacre, con la lognormal ajustando igual o mejor (un contraste, no una prueba de potencia). Con 4 paros en 57 años y 33 departamentos el rango no distingue una potencia de una lognormal: hacen falta los municipios del CINEP.

### 3.4 Dinámica de opinión

```
si |x_i − x_j| < d :   x_i ← x_i + μ·(x_j − x_i)          (Deffuant)
x_i ← promedio{ x_j : |x_i − x_j| ≤ ε }                     (Hegselmann-Krause)
```

- Genera polarización con d o ε pequeños; serviría para el plebiscito (marcos «paz» y «género» que se acoplan) y para 2021.
- **d, μ y ε no están estimados para Colombia** y esa familia tiene poca validación empírica (Flache y otros 2017): queda como experimento opcional de calidad baja, como ya decide la arquitectura.
- Lo que sí entra con cifra es la forma reducida del internet en la confianza (Guriev y otros: −6,3 puntos por cobertura de 0 a 1; −2,5 con la expansión media de 2008-2017). Usar la forma reducida y no la razón de variables instrumentales, que daría −29 puntos en Colombia.

### 3.5 Terceros, naturaleza y salud: otras formas de propagación

| Choque | Forma | Parámetros |
|---|---|---|
| Ayuda, préstamos, sanciones | Pulso con memoria: `S_t = ρ·S_t−1 + e_t` | ρ sin estimar: calibrar con las series de ayuda (CRS, WDI) y de préstamos (Banco Mundial, BID) |
| Certificación | Umbral con exención: sanción = 1[incumple]·(1 − w) | w = 4 de 4 (IC 95 %: 0,40-1); separar el costo de la ayuda del costo de señal |
| Socio que se cierra | `X_t = X_t−1·exp(−λ·cierre_t)` | λ = 0,73 (2008-2010), 0,59 (2014-2016), 0,38 (2016-2019) |
| Migración forzada | `flujo_t = F_pico·e^{−λ(t − t_pico)}` | Pico de 495.524 (2018); λ = 0,21 (vida media de 3,3 años); 0,12 después de 2020 |
| Redes criminales, religiosas, plataformas | Contagio de Bass | Sin serie colombiana: solo priors genéricos |
| El Niño y La Niña | Cadena de Markov e intensidad (sección 4) | ONI de NOAA |
| Desastres súbitos | Poisson; daño = exposición × vulnerabilidad × f(intensidad) | La magnitud no predice el daño: Popayán (M 5,5) 287 muertos; Atrato Medio (M 7,2) 26 |
| COVID | SEIR con `β(t) = β0·(1 − κ·R(t)/100)` | σ = 1/5,1 por día (Lauer); R0 = 2,2 (1,4-3,9; Li); κ ≈ 0,47 (orden de magnitud) |
| Dengue | `I_t = I_base·exp(θ·ONI_t−1)·inmunidad_t`, ciclo de tres años | Correlación con el ONI del año anterior de 0,62 (n = 13, exploratoria) |

## 4. Choques futuros en los escenarios

En modo escenario, M1 genera los **exógenos** con procesos estimados en 1970-2026; los **semiendógenos** dependen del estado del modelo (una rebaja de calificación es más probable con más deuda; la certificación sigue a la coca); los **propios** son las palancas. Los parámetros salen de `datos/choques_historicos.json`, del ONI y del Pink Sheet.

### 4.1 Procesos y parámetros

**(8-dic) Clima creciente (decisión 11).** Los parámetros de esta tabla son los de 1970-2026 y valen como neutro y como sensibilidad. En los escenarios, desde 2027, la pérdida esperada de los desastres, la frecuencia de las emergencias y la intensidad de El Niño y La Niña crecen con la senda de la fila «Senda climática»: todos los cruces `natural.*` cambian de estado (de estacionario a creciente) y no de módulos. Los coeficientes de M2 (β_N, β^π_N, β_D y ρ_R) se estimaron con el clima de 1970-2026 y con la senda se suponen constantes: sin adaptación ni cambio de vulnerabilidad. La fuente del multiplicador (+8 % a +39 %) no dice a qué año se refiere; la pregunta 1 de M1 ofrece (a) 2050 en línea recta (central de +14 % en 2040), (b) 2040 (+39 % en el extremo alto) o (c) las dos, lado a lado; recomienda (c), pendiente de Edwin. Con la senda, el daño directo acumulado esperado de los desastres grandes de 2027-2040 pasa de 1,61 % del PIB (sin clima) a 1,64 % (bajo), 1,73 % (central) o 2,05 % (alto), ejemplo de M1.

| Choque | Proceso | Parámetros (1970-2026) |
|---|---|---|
| El Niño y La Niña, por año | Markov de 3 estados con el ONI de OND | De La Niña: 0,476 sigue en La Niña, 0,238 pasa a neutral, 0,286 a El Niño. De neutral: 0,133 / 0,267 / 0,600. De El Niño: 0,474 / 0,316 / 0,211. Frecuencias: 39 % La Niña, 27 % neutral, 34 % El Niño |
| El Niño y La Niña, por trimestre | Markov con trimestres no solapados | Permanencia de 0,689 (La Niña), 0,664 (neutral) y 0,679 (El Niño); de El Niño a La Niña en un trimestre, 0,018 |
| Intensidad | Pico normal por fase | El Niño N(1,42; 0,61), 7 de 16 con pico ≥ 1,5; La Niña N(−1,24; 0,41), 6 de 17 con pico ≤ −1,5. Hay 34 episodios en la base |
| Desastres con 250 o más muertos | Poisson | λ = 0,123 al año (IC 95 % 0,049-0,253); 7 eventos. Con 1.000 o más: 0,053 (0,011-0,154). La lista puede estar incompleta (picos de muertes de 1974 y 1987 en DesInventar sin evento identificado) |
| Sismos | Poisson por magnitud (USGS) | M ≥ 6,0: 0,79 al año (0,58-1,06); M ≥ 6,5: 0,32 (0,19-0,50); M ≥ 7,0: 0,09 (0,03-0,21) |
| Eventos menores | Pérdida de fondo | 0,6 % del PIB por década (1971-1980), 1,47 % (1981-1990) y 1,52 % (1991-2000) |
| Daño y reconstrucción | Función de daño y gasto | Reconstrucción = 0,54 × daño (0,32-1,46); institución nueva con probabilidad cercana a 1 |
| Dengue | Ciclo de tres años más el ONI del año anterior | Epidemias en 2010, 2013, 2016, 2019 y 2024 |
| Precios del café, el petróleo, el oro y el carbón | AR(1) del log del precio nominal, o remuestreo por bloques del Pink Sheet | Coeficiente AR(1) y desviación del residuo: café 0,84 y 0,27; petróleo 0,87 y 0,30; oro 0,95 y 0,19; carbón 0,88 y 0,29. Años con \|Δln\| ≥ 0,3: café 15 de 55, petróleo 15, oro 7, carbón 11; con \|Δln\| ≥ 0,5: 3, 5, 2 y 6 (cálculo propio, indicativo) |
| Crisis financieras globales con efecto en Colombia | Régimen raro | 1982, 1998, 2008 y 2020: λ = 0,07 al año (0,019-0,18) |
| Protesta | AR(1) con agravio y digital | ρ ≈ 0,86; paros nacionales grandes (1977, 2013, 2019 y 2021): λ = 0,07 al año (0,019-0,18), agrupados |
| Certificación de EE. UU. | Bernoulli condicionada a la coca | 4 determinaciones de incumplimiento con exención desde 1986 (1996, 1997, 2025 y 2026): 0,098 al año (0,027-0,25), agrupadas en dos episodios |
| Calificación | Semiendógena: la da el mercado de deuda del zoom | Dos pérdidas del grado de inversión desde 1993 (1999 y 2021) |
| Cierre de un socio grande | Régimen raro con decaimiento λ | 2009-2010 y 2015-2022 con Venezuela: 0,035 al año (0,004-0,127) |
| Migración masiva | Pulso con pico y decaimiento | Un episodio (desde 2015); la captura del gobernante de Venezuela (ene-2026) abre escenarios de retorno o de nueva salida, sin frecuencia |
| Tecnología nueva | Llegada con fecha de escenario y difusión de Bass | p de 0,001 a 0,007 y q de 0,25 a 0,46 (Colombia); el efecto sale del banco con rango duplicado si viene de otro país. Ejemplo: IA generativa con 26-38 % de empleos expuestos y 2-5 % de sustitución total. (8-dic) Cartera de M1.38 para 2027-2040: la IA generativa como eje y cuatro más (pagos inmediatos Bre-B, internet satelital, gobierno e identidad digital, biotecnología y variedades adaptadas al clima), cada una con su unidad de adopción y su canal por dueño |
| Senda climática (8-dic) | Multiplicador de la pérdida esperada χ_t, repartido en frecuencia (ξ_t) y severidad (s_t), y corrimiento del pico de ENSO | De +8 % a +39 % al llegar a T_ref (Gobierno de Colombia 2021, vía Banco Mundial 2022; sin central ni horizonte): con 2050 y aumento lineal, de +5 % a +23 % en 2040 (central +14 %); con 2040, de +8 % a +39 %. Pico de ENSO corrido de 0 a 0,30 °C por década desde 2026 (el techo es el límite superior del IC de la pendiente de 1970-2026, +0,087 °C; la historia no la distingue de cero). Con χ = 1 y ϖ = 0 es el proceso estacionario de esta tabla |

### 4.2 Choques que van juntos

- **Alternancia de ENSO:** después de un año de El Niño viene La Niña casi la mitad de las veces (0,474).
- **ENSO y salud:** el dengue sube el año después de El Niño (correlación de 0,62); las epidemias de 2010 y 2024 siguieron a El Niño.
- **ENSO y energía:** El Niño fuerte sube la inflación de alimentos y el riesgo de racionamiento (1992) y de déficit del FEPC (diésel de 2-6 % de la generación en 2023-2024; hasta 9 % con un evento muy fuerte, según la ACP).
- **ENSO y tipo de evento:** La Niña trae movimientos en masa e inundaciones (58 % de los eventos de 2022); El Niño, incendios (70 % en 2024).
- **Crisis global, precios y flujos:** en 2008-2009 cayeron a la vez las exportaciones (−12,7 %), la inversión extranjera y las remesas; la pandemia de 2020 trajo recesión mundial y caída del petróleo.
- **Venezuela como factor común:** comercio, frontera, refugio de armados y migración se mueven juntos (2008-2010, 2015, 2019 y 2026).
- **Precio del café y violencia:** el café cae y la violencia sube en los municipios cafeteros el mismo año (patrón 18); los precios agrícolas detonan paros sectoriales (2013).

### 4.3 Choques raros y pruebas de estrés

Con uno a tres casos en 57 años no hay frecuencia útil. Esos choques van como **pruebas de estrés con fecha elegida**, y los resultados se reportan con y sin el choque raro, para que un solo evento no mueva los promedios.

| Choque raro | Casos 1970-2026 | Tasa (IC 95 %) | Cómo usarlo |
|---|---|---|---|
| Pandemia | 1 (COVID) | 0,018 (0,0004-0,098) | Repetir el perfil de 2020 (rigor de 87 durante 5 meses) en un año elegido, con y sin recesión mundial |
| El Niño extremo (pico ≥ +2,5 °C) | 2 (2015-16 y 2026) | 0,035 (0,004-0,127) | La cola ya superó la muestra: +2,73 en 2026. El corte es el escenario extraordinario de Andrian y otros (nota 20, p. 16), el que usan M1 y M10; con el de la CEPAL (+2,25 °C) eran 3, con 1997-98, y 0,053 (0,011-0,154). Probar 2 años seguidos de El Niño extremo |
| Sismo de magnitud 7 o más | 5 | 0,09 (0,03-0,21) | Ubicarlo cerca de una capital: Popayán, con M 5,5, mostró que la exposición pesa más que la magnitud |
| Desastre con 1.000 o más muertos | 3 (Armero, Páez, Eje Cafetero) | 0,053 (0,011-0,154) | Daño de 0,7-2,2 % del PIB, como los observados (Armero y Eje Cafetero; 2026: 2,3-3,4 %) |
| Éxodo masivo | 1 (Venezuela) | 0,018 (0,0004-0,098) | Pulso de unos 3 millones en una década (como 2015-2024), con pico y decaimiento, entrando o saliendo |
| Colapso de un régimen externo de precios | 1 (pacto de cuotas del café, 1989) | 0,018 (0,0004-0,098) | Caída de 36 % del precio con amortiguador del Fondo, o sin él |
| Corte abrupto de la ayuda | 1 (USAID, 2025) | 0,018 (0,0004-0,098) | Recorte de 70 % de los fondos humanitarios y de la ayuda no antinarcóticos |
| La Niña extrema (propuesta de M1, 8-dic) | 1 (2010-2011: daños y pérdidas por 11,2 billones de pesos, cerca de 2 % del PIB) | Sin frecuencia útil | Prueba de estrés con fecha elegida por M10 (daño de 2 % del PIB repartido en el año), con y sin ella: fue una temporada de lluvias y no un evento súbito, así que el generador de desastres no la produce. Pendiente de Edwin (pregunta 3 de M1) |

## 5. Canales sin evidencia

### 5.1 Regla

Lo fija la arquitectura (regla 5 y M0). Un canal sin estudio **no es cero**:

- entra como un **intervalo simétrico alrededor de cero**, tan ancho como el mayor efecto medido de su misma clase de canal;
- si ninguna fuente mide un efecto de esa clase, el canal **no da cifra**: queda como exploración (peldaño 5);
- se publica con **calidad baja** y la marca `sin_evidencia`; no entra al Shapley ni al orden de medidas robustas; la bitácora causal y el tablero lo muestran como supuesto;
- el valor neutro, que apaga el canal, solo se usa para la huella y la prueba de neutralidad.

Para el JSON y el contrato se propone: `"evidencia": "sin_evidencia"`, `"peldaño": 5`, `"intervalo": [−a, a]` y `"ancho_de": "<id del efecto de referencia>"`.

**(8-dic) Cuando la contabilidad fija el signo (decisión 7, M0.6).** El intervalo «sin dato» va de cero al techo `s_c·a_c` y no es simétrico cuando la contabilidad o la definición del término fijan el signo del efecto (un gasto fiscal no es negativo; una cota de saldo no pasa de todo el saldo). La marca `sin_evidencia`, el peldaño 5 y la calidad baja son los mismos, y un signo que sale de una teoría o de un juicio político no cuenta. En el JSON: `"forma_intervalo": "de cero al techo"`, `"signo"` y `"signo_fijado_por"` junto a `intervalo`. Hoy lo lleva `migratorio.fiscal` (el gasto de M2 por atender migrantes, de 0 a 0,5 % del PIB por año; M2 lo escribió así en c_mig) y los términos de cota contable de los siete cruces de M11 (ε_G, ε_r, ε_sp, ε_T, θ_F, ζ^mtm, β_reg y χ^al; la duración de los TES, de 0,5 a 4 años, no es de cero al techo). M1 escribió así el corrimiento de ENSO (ϖ_O) y M2 la productividad de la IA (θ_IA), pero su signo sale de una teoría y no de una identidad: con el texto de M0.6 quedarían simétricos, y la matriz los deja como sus dueños los escribieron, marcados «sin evidencia». El cambio no mueve la cuenta de cruces «sin evidencia» (9 con ancho, 9 en exploración y 33 provisionales, en la cuenta de M0, que todavía no incluye a M11): solo la forma del intervalo.

**(8-dic) Qué intervalo entra a un enlace (M0.22).** Cuando un efecto sale de un metaanálisis, M0 entrega el intervalo de la media si el enlace es de conducta y lleva el peso aleatorio de A1 (que pone la dispersión entre episodios con σ), y el intervalo de predicción con σ = 0 si el enlace es contable: la dispersión entre contextos se cuenta una vez. Hoy ninguna clase de enlace tiene σ medido y todos los parámetros de A1 y de F1 a F3 están en exploración (peldaño 5).

### 5.2 Los 18 cruces sin evidencia

**(8-dic) Cuenta al día.** La tabla es la lista del 5-dic. Con los complementos y con M11, `datos/matriz_choques.json` cubre 91 cruces posibles: 80 con entrada (75 con evidencia y 5 marcados `sin_evidencia`, los de los complementos de opinión y religión) y 11 sin entrada, es decir, 16 sin evidencia. Los siete cruces de M11 no están en esta tabla: tienen eventos que los anclan o los validan, aunque seis de ellos no tienen un efecto medido (sección 5.3).

| Cruce | Hipótesis a explorar (marcada como supuesto) | Ancho del intervalo | Qué lo cerraría |
|---|---|---|---|
| tecnología × religión | Las iglesias crecen o se movilizan por redes y emisoras (hay 135 emisoras con concesionario religioso) | Sin efecto de la clase: solo exploración | Afiliación por cobertura de internet (LAPOP o Latinobarómetro por región) |
| terceros × religión | Redes pentecostales con vínculos externos aceleran la conversión | Ancho del choque → afiliación pentecostal: ±6,1 log puntos por desviación estándar (Brasil) | Origen de las denominaciones y su financiación |
| terceros × opinión | La descertificación o las sanciones mueven la opinión sobre EE. UU. y el gobierno | ±10 puntos de confianza por unidad de exposición (Guriev y otros, con internet sin censura) | Microdatos de Latinobarómetro y LAPOP sobre EE. UU., China y Venezuela |
| natural × medios | Un desastre visible concentra la cobertura y sube la detección de fallas | Sin efecto de la clase | Cobertura de Armero, La Niña 2010-2011 y el sismo de 2026 |
| natural × religión | Las iglesias median la ayuda y ganan fieles tras el desastre | ±6,1 log puntos (Brasil) | Afiliación por región antes y después de 1999 o 2010-11 |
| natural × opinión | La confianza sube o baja según la respuesta del Estado | ±10 puntos | LAPOP 2010 y 2012 en zonas de la ola invernal |
| sanitario × tierra | La pandemia frena la titulación y la restitución | Sin efecto de la clase | Titulaciones y restituciones mensuales de 2019-2022 (ANT, URT) |
| sanitario × medios | Desinformación y más audiencia de noticias | Sin efecto de la clase | Reuters DNR 2020-2021; monitoreo de desinformación |
| sanitario × religión | Cultos cerrados, migración al culto virtual | ±6,1 log puntos (Brasil) | Afiliación 2019-2023 en la ECP |
| sanitario × opinión | Agrupación breve en la confianza y caída después | ±10 puntos. La caída de confianza de 2019-2021 (−10,3 puntos en las Fuerzas Militares) mezcla la pandemia con el estallido y no la separa | Ola de LAPOP 2021 frente a 2019 por región |
| sanitario × alianzas | Armados que gobiernan la cuarentena negocian con comunidades | Sin cifra: el único multiplicador medido es el político-armado | Hechos con fallo o informe oficial |
| migratorio × ilegal | Reclutamiento de migrantes por grupos armados y economías ilegales | ±0,24 log puntos en la violencia y ±0,50 en la producción de coca, los mayores efectos de un choque de oferta (Angrist y Kugler) | Registros de reclutamiento y capturas por nacionalidad |
| migratorio × tierra | Ocupación de predios y presión sobre la tierra en la frontera | Sin efecto de la clase | Ocupaciones por municipio |
| migratorio × religión | Las iglesias acogen migrantes y ganan fieles (reseñas de CWS e IELCO, sin abrir) | ±6,1 log puntos (Brasil) | Abrir esos informes; afiliación de los venezolanos en la ECP |
| migratorio × alianzas | Redes binacionales entre armados y comunidades de frontera | Sin cifra | Hechos con fallo o informe oficial |
| económico externo × tierra | Una bonanza agrícola o minera sube el precio de la tierra y el despojo | Sin efecto de la clase | Precios de la tierra en el tiempo (UPRA solo tiene la foto de 2022) |
| económico externo × medios | La pauta y la propiedad de los medios siguen el ciclo económico | Sin efecto de la clase | Ingresos publicitarios por año (CRC) |
| económico externo × opinión | La recesión baja la confianza y el apoyo a la democracia | ±10 puntos | Latinobarómetro 1996-2024 frente a desempleo e inflación |

### 5.3 Cruces con evidencia pero sin magnitud

Seis cruces tienen eventos documentados y ningún parámetro: natural × política, natural × alianzas, migratorio × política, migratorio × medios, económico externo × sociedad y económico externo × alianzas. Otros cruces de solidez baja tienen datos, pero no el coeficiente que mueve el motor (por ejemplo, el efecto de la cobertura celular en la violencia o el θ del anuncio de 2014). En todos ellos **la magnitud sigue la regla 5.1**, y la evidencia que sí hay sirve para fijar la dirección o para validar el «si». Los que suben de solidez solo con leer un estudio ya identificado:

| Cruce | Estudio por leer | Subiría a |
|---|---|---|
| migratorio × política | Rozo y Vargas 2021 (votos y migración venezolana) | media o alta |
| ideas × territorio y terceros × sociedad | Moreno León 2017 y 2021 (protesta contra armados y ayuda vía ONG) | media |
| natural × ilegal | Wright 2017 e Ibáñez y otros 2019 | media |
| tecnología × sociedad | Fergusson y Molina 2021 (Facebook y protesta; falta la magnitud) | media, con un ancla más |
| tecnología × territorio | Estimar con el panel de cobertura de MinTIC (2015-2023) y la violencia municipal | media o alta |

(8-dic) Dos cambios a esta tabla. Tecnología × territorio ya se estimó con 2015-2020 (pregunta 14, M4.35): el 4G en la cabecera no cambia la violencia de forma distinguible de cero y el intervalo descarta efectos grandes; acota y no fija un signo, así que la solidez sigue en baja y el cruce queda con su intervalo de peldaño 2 con identificación débil; falta la validación de 2021-2024. Los siete cruces de M11 son de este tipo salvo tecnología × financiero: tienen eventos y, en la mayoría, solo cotas contables; lo que los subiría de solidez son los balances por entidad de la Superfinanciera y de FOGAFIN (pregunta 2 de M11) y la serie de alivios de la pandemia y de 2010-2012.

## 6. Los dos archivos de datos

### 6.1 `datos/matriz_choques.json`

Un arreglo de 66 entradas, una por cruce con evidencia, en el orden choque × motor. (8-dic) Hoy son 80: las 73 de los complementos del 5-dic más los siete cruces `<familia>.financiero` de M11, que van al final en el orden de las familias.

| Campo | Qué es |
|---|---|
| `id`, `choque`, `motor` | `tecnologia.economia`, etc. Choques: tecnologia, terceros, ideas_movimientos, natural, sanitario, migratorio, economico_externo; (8-dic) el motor puede ser `financiero` (M11), el decimotercero |
| `canal`, `forma_funcional` | El mecanismo y su ecuación |
| `parametros` | Lista de `{nombre, bajo, central, alto, unidad, fuente}` más `id_fuente`, `peldaño` (1 a 5), `rol` y, a veces, `nota` |
| `rezago` | Texto con el rezago observado |
| `eventos_validacion` | Eventos posteriores al corte de calibración del módulo: solo prueban |
| `eventos_calibracion` | Eventos hasta el corte |
| `eventos_anclaje` | Eventos que ya fijaron un parámetro del canal: no prueban ese canal |
| `solidez` | alta, media o baja |
| `clase`, `clase_detalle` | exógeno, semiendógeno o propio; el detalle cuando la llegada y la adopción tienen clases distintas |
| `modulos`, `corte_calibracion` | Módulos de la arquitectura y el corte del primero: M2 y M6 2005, M3 2015, M4 2012, M5 2014, M7 2012 (propuesto), M8 2012 y, desde el 8-dic, M11 2005, el mismo de M2 |
| `pendiente`, `notas` | Qué subiría la solidez; salvedades |
| `evidencia`, `peldaño`, `intervalo`, `unidad_intervalo`, `ancho_de`, `calidad` | Solo en los cruces sin evidencia (`evidencia: sin_evidencia`, `peldaño: 5`, `calidad: baja`): el intervalo que entra por la regla 5.1 y de qué efecto sale su ancho |
| `forma_intervalo`, `signo`, `signo_fijado_por` (8-dic) | Solo en `migratorio.fiscal`: `de cero al techo`, el signo y la identidad contable que lo fija (M0.6, decisión 7). Los demás intervalos son simétricos |

- **Rangos:** `bajo ≤ central ≤ alto` en valor numérico (para un efecto negativo, «bajo» es el más negativo). `null` donde la fuente da un punto sin rango: el banco le pone el rango por regla, no por invención. Cuando el par bajo-alto describe dos años o dos casos y no incertidumbre, la unidad lo dice (por ejemplo, «bajo = 2024, alto = 2025»). Un «central» que es punto medio también lo dice.
- **Roles propuestos** (para `datos/procedencia.json`): `ancla` fija un parámetro y no prueba nada; `calibracion` es un patrón que el modelo ajusta; `validacion` solo prueba; `entrada` es el tamaño o la trayectoria del choque; `estimado` es un cálculo propio sobre datos (Bass, decaimientos, AR(1), Markov, Poisson); `supuesto` es un valor derivado sin estimación propia. El código de construcción verificó que **ningún estudio tiene dos de los tres roles excluyentes** (ancla, calibración y validación). Los roles que fija la arquitectura se respetan: Dube y Vargas calibra (patrón 18), Dube y Naidu valida (patrón 24), Mejía y Restrepo es ancla, Prem, Vargas y Mejía valida (patrón 23).
- **Cuentas:** 190 parámetros: 91 de entrada, 45 anclas (19 de peldaño 3, 18 de peldaño 2, 7 contables de peldaño 1 y 1 de peldaño 4), 19 estimados, 15 de validación, 11 supuestos y 9 de calibración.
- **(8-dic) Cuentas al día:** 80 entradas y 326 parámetros: 117 de entrada, 74 estimados, 52 anclas (21 de peldaño 3, 20 de peldaño 2, 10 de peldaño 1 y 1 de peldaño 4), 33 de validación, 32 supuestos, 15 de calibración, 2 «no usar como choque» y 1 rango; por peldaño, 190 de peldaño 1, 58 de peldaño 2, 24 de peldaño 3, 7 de peldaño 4 y 47 de peldaño 5. Los siete cruces de M11 suman 21 parámetros y las demás entradas 12 (4 en `tecnologia.economia`, 3 en `tecnologia.territorio` y 5 en `natural.economia`). Por solidez: 14 altas, 28 medias y 38 bajas; por clase: 49 exógenos, 28 semiendógenos y 3 propios. M0 contó 292 parámetros en 73 entradas (53 de peldaño 2) cuando el archivo ya traía 293 (54): la diferencia es de uno.

### 6.2 `datos/choques_historicos.json`

Un arreglo de 189 eventos de 1970 a 2026, en orden de fecha: tecnología 23, terceros 49, ideas y movimientos 26, natural 47 (34 episodios de El Niño y La Niña), sanitario 8, migratorio 4 y económico externo 32.

| Campo | Qué es |
|---|---|
| `id`, `tipo`, `subtipo` | Prefijos `tec-`, `ter-`, `ide-`, `nat-`, `san-`, `mig-`, `eco-` |
| `desde`, `hasta` | Fecha ISO con la precisión de la fuente (AAAA, AAAA-MM o AAAA-MM-DD). En los episodios de ENSO, el mes central del primer y del último trimestre móvil. `hasta` es `null` si sigue abierto o es una regla sin fin |
| `magnitud`, `unidad` | La cifra principal, como número |
| `magnitud_rango`, `otras_magnitudes` | El rango cuando las fuentes difieren; otras cifras del mismo evento |
| `motores_afectados` | Los motores que mueve |
| `descripcion`, `fuente`, `url` | Con el id del catálogo o la referencia de la ficha de plan. `url` es `null` en 5 eventos cuya nota no guardó el enlace; no se inventó ninguno |
| `clase` | exógeno 101, semiendógeno 67, propio 20 y un `resultado` (la caída de la confianza de 2019-2023, que es un efecto observado y no un choque) |
| `tipos_relacionados` | Otros tipos del mismo evento: el paro de 2021 es de ideas, con pandemia, tecnología y terceros |
| `verificacion` | verificado 135, prensa 20, pendiente 34 |
| `origen` | F17-F20, catálogos de la fase 1, fichas de plan (`fase1:PND-AAAA`) o alianzas (`fase1:alianzas`) |

- **Sin duplicados:** un evento que aparece en varias notas se fundió en uno (por ejemplo, el éxodo venezolano de F18, F20 y dos fichas; el terremoto de 2026 de F20 y de la ficha de 2026, con sus cifras distintas como rango). La marcha de 2008 es un solo evento de ideas con la tecnología como tipo relacionado.
- **Cuidado: los choques económicos externos vienen sobre todo de las fichas de plan**, que no han pasado verificación adversarial (salvo las de 1986 y 2026). Por eso 27 de los 32 están en `pendiente`.
- Se agregaron hitos de la fase 1 que las notas F17-F20 no traían: los precios del café y el petróleo de 1970-2026, la crisis de la deuda de 1982, el contagio de 1998-1999, la crisis global de 2008-2009, el pacto de cuotas de 1989, las calificaciones de Moody's desde 1993, el precio del oro y los pagos de una multinacional a las AUC (con fallo).

## 7. Qué falta, en orden

1. **Leer las magnitudes que ya están identificadas** (tabla 5.3): Rozo y Vargas, Moreno León, Wright, Ibáñez y otros, Fergusson y Molina.
2. **Cobertura móvil → violencia, protesta y confianza en Colombia**, con el panel de MinTIC por centro poblado y los rayos como instrumento. Es el hueco que más canales destapa.
3. **Factura electrónica → IVA** en Colombia, con la brecha del IVA por grupos de obligados.
4. **Estudio de eventos del EMBI** alrededor de las rebajas de calificación (series del SUAMECA por localizar).
5. **DesInventar municipal 1914-2018**, para la función de daño por municipio.
6. **Microdatos** de Latinobarómetro y LAPOP (confianza, actitudes hacia migrantes y EE. UU., afiliación por región), del CINEP evento a evento y de la ECP 2008-2023.
7. **Verificar los choques económicos** de las fichas de plan antes de usarlos como patrón.
8. **Bass municipal** con MinTIC (2017-2023) para el techo con covariables.
9. **(8-dic) Validar la cobertura celular con 2021-2024** (sello de un tercero, D9) y buscar un instrumento que no dependa de dónde instala el operador (las obligaciones de cobertura de las subastas de 2013 y 2019).
10. **(8-dic) Cuatro eventos de M11 que faltan en `datos/choques_historicos.json`:** `eco-crisis-bancaria-1982-1986`, `eco-crisis-bancaria-1998-2000`, `ide-deudores-upac-c700-1999` y `ter-basilea-adopcion-1990` (los propone M11 a M1). Los cruces los citan solo en notas, no en `eventos_*`.
11. **(8-dic) Balances por entidad de la Superfinanciera y de FOGAFIN** (pregunta 2 de M11, a nombre de Edwin): sin ellos F1 y F3 no salen del peldaño 5 y la capa de entidades de M11 queda apagada; también el costo fiscal de los alivios de 2010-2012 y de la pandemia.
12. **(8-dic) Un horizonte para la senda climática** (pregunta 1 de M1) y la serie de emergencias por mes y fase de la UNGRD, para que «La Niña extrema» pueda ser un proceso y no una prueba de estrés con fecha (pregunta 3 de M1).

## Verificación de este trabajo

- Los dos JSON parsean. El código de construcción (fuera del repo) comprobó: ids únicos; tipos, motores, clases y fechas válidos; cada evento citado en la matriz existe en la base; cada `id_fuente` existe en el catálogo, en las fichas de plan o en los archivos de alianzas; `bajo ≤ central ≤ alto`; y ningún estudio con dos roles excluyentes.
- Las cifras salen de las notas verificadas F17 a F20, de los catálogos de la fase 1 y de las fichas de plan. Son cálculos propios, hechos aquí y marcados así: los intervalos exactos de Poisson y de las proporciones 4 de 4 y 5 de 5, la volatilidad y el AR(1) de los precios del Pink Sheet (archivo de la fase 1), el crecimiento medio del rendimiento de la coca, la cofinanciación de Plan Colombia (6.900/3.800) y los intervalos de 95 % de los coeficientes con error estándar publicado.
- Lo que las notas dejaron sin verificar sigue marcado en cada evento: Bre-B, la variedad Colombia y la Castillo, el 58 % de automatización, el racionamiento de 1992, la emergencia económica de 2026 y las cifras de prensa de 2025-2026.
- **(8-dic)** Los dos JSON parsean. `datos/matriz_choques.json` conserva el formato (indent de 2, UTF-8 sin BOM, LF); cada evento citado en las entradas existe en `datos/choques_historicos.json`; ninguna entrada nueva valida lo que ancla; `bajo ≤ central ≤ alto` en los parámetros nuevos (una fila anterior, el rango «Pérdida de crecimiento por episodio extremo» de natural × economía, ordena sus tres valores de moderado a extremo: −0,6, −0,9 y −1,8). Tres `id_fuente` nuevos (`banrep-ref-2010-03`, `fogafin-2009-crisis-financiera-noventa` y `ley-546-1999`) son ids que M11 propone y que agrega el catálogo; los demás ya existen o son `nota:M1`, `nota:M2` y `nota:M11` (valores que fija el motor dueño, sin fuente externa). Los cinco términos de la senda climática y los tres del 4G son de M1 y M4; los 21 parámetros de M11 salen de su JSON (`datos/motores/M11.json`). No se afirma ningún delito: sobre los fallos de 1999 se dice que el modelo los toma como reglas dadas.

## Complementos

Secciones que agregan los trabajos de huecos del 5-dic-2026. Cada una lleva la etiqueta de quien la escribió; no se borró nada de las secciones anteriores.

### hueco-choque-1 · El caso Odebrecht, destapado desde fuera por la justicia de EE. UU. (5-dic-2026)

El hueco: el mayor choque de terceros de la década sobre la política y la confianza no estaba en `choques_historicos.json`, ni en la matriz, ni en las alianzas, y la consulta anticorrupción de 2018 quedaba como evento sin causa. Quedaba sin dato el cruce terceros × opinión (5.2) y flaco terceros × política, que solo traía certificación y sanciones.

**Qué se agregó (nada se borró)**

- `datos/choques_historicos.json`: de 189 a 196 eventos, en orden de fecha.

| Id | Fecha | Qué es | Verificación |
|---|---|---|---|
| `ter-odebrecht-pagos-colombia-2009-2014` | 2009-2014 | Más de USD 11 millones en pagos corruptos y más de USD 50 millones de beneficios (acuerdo de culpabilidad, ¶¶ 51-52) | verificado (texto del acuerdo) |
| `ter-odebrecht-acuerdo-eeuu-2016-12` | 21-dic-2016 | Declaración de culpabilidad ante el tribunal del Distrito Este de Nueva York (Cr. 16-643): USD 788 millones en sobornos en 12 países; penalidad acordada de USD 2.600 millones. Firmado en São Paulo el 15-dic-2016. Exógeno | verificado |
| `ter-odebrecht-capturas-2017-01` | 12 a 14-ene-2017 | Dos capturas (un exviceministro de Transporte y un intermediario de la empresa). Sin nombres; una captura no es fallo | prensa |
| `ter-odebrecht-expulsion-camara-infraestructura-2017-01-16` | 16-ene-2017 | La Cámara Colombiana de la Infraestructura expulsa a Odebrecht citando los USD 11 millones de la Ruta del Sol sector II | prensa (Portafolio, leído) |
| `ter-caida-confianza-partidos-2016-2017` | jun-2016 a ago-2017 | Resultado observado, no choque (clase `resultado`): confianza en partidos -6,2 puntos, en el gobierno -6,9 y en el Congreso -3,1 | verificado (cálculo propio, contrastado con dos fuentes) |
| `ter-odebrecht-fallo-tribunal-cundinamarca-2018-12-13` | 13-dic-2018 | Indemnización de más de COP 800.000 millones e inhabilidad de 10 años para contratar | prensa |
| `ter-odebrecht-aval-corficolombiana-2023-08-10` | 10 y 11-ago-2023 | Resoluciones de Corficolombiana y Grupo Aval con el DOJ y la SEC: USD 60,57 millones netos (rango 60,57-80) | verificado (formularios 6-K de Aval) |

- `datos/matriz_choques.json`: de 66 a 67 cruces.
  - **Nuevo `terceros.opinion`** (solidez baja, semiendógeno; M6 y M7, corte 2005): tamaño de la revelación, caídas observadas con intervalo, persistencia a 18 meses, percepción en el techo, nivel de 2019 y el ancho simétrico de ±10 puntos (peldaño 5, supuesto).
  - `terceros.estado`: 2 parámetros de entrada (los pagos admitidos y el costo judicial), 4 eventos y una nota.
  - `terceros.politica`: 1 parámetro de validación (la aprobación sube, no baja), 3 eventos y una nota.
  - Con esto terceros × opinión pasa de la tabla 5.2 a la 5.3 (con evidencia, sin magnitud causal): quedan 67 cruces con evidencia y 17 sin ella.

**Qué se midió** (microdatos de Latinobarómetro 2016, 2017 y 2018 y de LAPOP Colombia 2016 y 2018; cálculo propio con muestreo simple, sin efecto de diseño; el trabajo de campo de Latinobarómetro fue del 15-may al 15-jun de 2016, del 22-jun al 28-ago de 2017 y del 15-jun al 2-ago de 2018; el de LAPOP en Colombia, del 3-ago al 29-oct de 2016 y del 10-sep al 27-dic de 2018)

| Indicador (% con «mucha o algo de confianza») | 2016 | 2017 | 2018 | Cambio 2016-2017 (IC 95 %) | Frente a 8 países sin mención en el acuerdo |
|---|---|---|---|---|---|
| Partidos políticos | 16,7 | 10,5 | 16,3 | -6,2 (-8,9 a -3,4) | -5,5 (-8,7 a -2,3) |
| Gobierno | 23,8 | 17,0 | 22,4 | -6,9 (-10,1 a -3,6) | -5,1 (-10,4 a +0,2) |
| Congreso | 19,3 | 16,3 | 20,7 | -3,1 (-6,1 a 0,0) | -1,5 (-6,0 a +3,0) |
| Poder judicial | 22,8 | 21,7 | 24,3 | -1,0 (-4,4 a +2,3) | -1,2 (-5,7 a +3,2) |

- **Lectura:** el signo es negativo en partidos y gobierno a los seis meses, y a los dieciocho ya no queda caída (partidos -0,4; gobierno -1,5). No es un efecto del caso: en el mismo lapso están el plebiscito (2-oct-2016), el IVA de 19 % (2017) y la elección presidencial de 2018. LAPOP lo confirma sin aislarlo: la confianza en el ejecutivo sube 16,4 puntos de 2016 a 2018 (el informe de LAPOP publica +17,0 y lo liga a las elecciones cercanas) y la creencia de que más de la mitad o todos los políticos son corruptos se queda en 74,9 % y 75,8 %: ya estaba en el techo.
- **Perú, como cota de lo observado en un caso extremo** (sin identificación): partidos -10,1 (-12,7 a -7,4), Congreso -8,6, satisfacción con la democracia -14,9, de 2016 a 2018.
- **Nivel posterior:** en el Barómetro Global de la Corrupción de 2019 (Ipsos, 25-ene a 1-mar, n = 1.101) el 94 % de los colombianos dice que la corrupción del gobierno es un gran problema (Perú, 96 %), el 52 % cree que aumentó y el 64 % cree que la mayoría o todos los congresistas están involucrados. No hay línea de base previa.
- **Regla 5.1:** la magnitud causal sigue siendo un intervalo simétrico de ±10 puntos (ancho de Guriev y otros). Las caídas observadas caben dentro; no lo estrechan porque no están identificadas. La forma propuesta es un pulso con decaimiento `R_t = ρ·R_t−1 + revelación_t`; con dos olas, ρ no se puede estimar. Sirve para validar el signo y la ausencia de caída persistente.

**Verificación contra una segunda fuente**

| Cifra | Fuente primaria o de cálculo | Segunda fuente |
|---|---|---|
| Más de USD 11 millones (2009-2014), más de USD 50 millones de beneficios, USD 6,5 millones en 2009-2010 | Texto del acuerdo (PDF del DOJ, ¶¶ 51-52, leído) | Wikipedia ES (USD 6,5 + 4,6 millones); Portafolio, 16-ene-2017 (USD 11 millones para la Ruta del Sol sector II); ficha PND 2014 |
| USD 788 millones, 12 países, penalidad de USD 2.600 millones | Acuerdo, ¶ 20 y cláusula de penalidad | Wikipedia EN, Operation Car Wash (Labrador 2018) |
| Fecha del 21-dic-2016 | Acuerdo (el de Braskem se presentó ese día; el de Odebrecht, firmado el 15-dic) | Univision y CNN Español (22-dic), citados por Wikipedia; no se pudieron leer (CNN responde 451) |
| Expulsión del 16-ene-2017 | Portafolio (leído) | Wikipedia ES |
| Capturas de ene-2017 | Wikipedia ES (14-ene) | Referencias a Reuters y CNN Español (12-ene), no leídas |
| Fallo del 13-dic-2018 | Wikipedia ES, que cita a la Procuraduría (su página da 404) | Nota T06 de este repositorio: **misma fuente, no es independiente** (por eso `prensa`) |
| Aval: ago-2023, USD 40,27 + 20,3 = 60,57 millones | Formularios 6-K de Grupo Aval del 10 y 11-ago-2023 (SEC EDGAR, leídos) | La Silla Vacía, 17-ago-2023: USD 80 millones brutos, que bajan a 60 con la reducción del DOJ |
| Confianza de Latinobarómetro | Microdatos, cálculo propio | Informes 2017 y 2018 de Latinobarómetro: promedio regional de partidos 15 % y 13 % (mi cálculo: 14,8 y 13,6), gobierno 25 % y 22 % (24,8 y 22,8), Brasil 8 % y 7 % (8,1 y 7,2), Uruguay 25 % en partidos (25,4) |
| Confianza de LAPOP en Colombia | Microdatos de 2016 y 2018 | Informe LAPOP 2018/19 (ejecutivo +17,0; mi cálculo +16,4); informe 2016/17 (percepción 74,9 %; mi cálculo 74,9 %) |

**Correcciones y hallazgos**

1. **Los USD 80 millones de Aval son la cifra bruta de la prensa, no lo pagado.** Los formularios 6-K dicen que Corficolombiana paga USD 40,27 millones a la SEC y USD 20,3 millones al DOJ tras créditos (total USD 60,57 millones, con un impacto de unos USD 24 millones en Aval). El DOJ no presentó acción contra Aval y la SEC no le formuló reclamo por soborno. Los USD 80 millones son la cifra bruta de la prensa; los comunicados no nombran la FCPA. El evento lleva magnitud 60,57 y rango 60,57-80.
2. **El Barómetro Global de la Corrupción, edición de América Latina y el Caribe de 2019, sí incluye a Colombia** (libro de resultados con la fila de Colombia). El catálogo la tenía «sin confirmar»; la edición de 2017 sigue sin confirmar.
3. **SECOP II no sirve para medir a Odebrecht:** una consulta propia (5-dic-2026) a `jbjy-vk9h` por proveedor «ODEBRECHT» devuelve 0 contratos; las concesiones de la ANI no están ahí. La fuente primaria de obras es la ANI, aún sin ubicar en datos abiertos.
4. **Preguntas descartadas por no ser comparables:** «se puede pagar el precio de cierto grado de corrupción» sube unos 13 puntos entre 2016 y 2017 en todos los países (cambió la formulación), y la confianza en la institución electoral de 2018 no es comparable con la de 2016.
5. **La consulta anticorrupción de 2018 no se liga al caso:** las fuentes leídas (Wikipedia EN, El Espectador) no la atribuyen a Odebrecht. Solo hay contexto temporal: la recolección de firmas empezó el 24-ene-2017, diez días después de la captura del intermediario. Queda como hipótesis.
6. **El acuerdo de EE. UU. no nombra funcionarios ni obra:** habla de «un funcionario a cargo de adjudicar un proyecto». La relación con la Ruta del Sol II viene de la Fiscalía y la prensa. Los pagos a campañas de 2014 están en proceso (imputaciones de 2023) y no entran.
7. **Alianzas: no se agregó nada.** Sería la alianza empresa extranjera-funcionarios, con la condena del exdirectivo de Corficolombiana (11 años según fuentes secundarias) y la del intermediario (5 años y 5 meses): faltan los fallos primarios.

**Lo que no se pudo y lo que sigue**

- Se agotó el cupo de búsquedas web: no se halló un estudio publicado de eventos del escándalo sobre confianza o voto con magnitud para Colombia, Perú o Brasil. Lo medido aquí es descriptivo, con control por países, y no identifica el efecto.
- No se leyeron las sentencias, el laudo de 2019, el comunicado del DOJ (la página no se carga con el lector), CNN Español ni Reuters.
- Siguiente paso: LAPOP 2016/17 de Perú, Brasil, Ecuador y Panamá por fecha de entrevista; Invamer por mes; datos de la ANI sobre las concesiones; los fallos de las alianzas.

### hueco-choque-2 · La migración forzada dentro del país (5-dic-2026)

El hueco: el mayor choque migratorio y de tierras de 1985-2026 no estaba en los archivos. El tipo `migratorio` solo traía flujos externos o su regularización; el motor de tierra no tenía ningún dato de abandono ni de despojo; el cruce migratorio × tierra de la sección 5.2 hablaba solo de ocupaciones por venezolanos en la frontera; y no figuraban el pico de 1997-2002, la sentencia T-025 ni la Ley 1448.

**Qué se agregó (nada se borró)**

- `datos/choques_historicos.json`: de 196 a 202 eventos (tras el complemento de hueco-choque-1), en orden de fecha, todos de tipo `migratorio`. La serie anual va en `otras_magnitudes`, con una entrada por año, para no cambiar el esquema.

| Id | Fecha | Qué es | Verificación |
|---|---|---|---|
| `mig-desplazamiento-interno-1985-2026` | 1985-2026 | Serie anual del RUV: 10.784.227 personas por ocurrencia (corte 31-oct-2026), pico de 810.350 en 2002, crecimiento de 36 % al año en 1994-2002, decaimiento de 0,091 al año en 2002-2012 y rebrote posacuerdo. Semiendógeno | verificado (tres tablas de la UARIV y dos fuentes externas) |
| `mig-abandono-despojo-tierras-1985-2026` | 1985-2026 | Hecho «abandono o despojo forzado de tierras» del RUV: 58.040 personas (5,4 por mil de los desplazados), pico de 6.996 en 2002; ocho estimaciones de hectáreas (1,2 a 10 millones) | verificado |
| `mig-ley-387-1997` | 18-jul-1997 | Marco del desplazamiento interno; el registro oficial comienza en 1997 | verificado (texto de la ley) |
| `mig-t025-2004` | 22-ene-2004 | Estado de cosas inconstitucional: 109 tutelas, 1.150 núcleos familiares; el RUV registra en 2001-2002 3,8 veces los desplazados que preveía el CONPES 3057 | verificado (texto de la sentencia, ordinal primero) |
| `mig-ley-1448-2011` | 10-jun-2011 | Ley de Víctimas y Restitución de Tierras: hechos desde 1985, restitución desde 1991, vigencia de 10 años prorrogada otros 10 | verificado (texto consolidado) |
| `mig-restitucion-urt-2011-2026` | oct-2011 en adelante | 177.929 solicitudes; 11.823 sentencias de ruta individual (569 municipios, 312.322 ha); embudo de inscripción de 28,4 % y de sentencia de 6,6 % | verificado (dos archivos de la URT con el mismo total) |

- `datos/matriz_choques.json`: de 67 a 68 cruces.
  - **Nuevo `migratorio.tierra`** (solidez media, semiendógeno; M4, corte 2012): abandono por desplazado κ = 0,0054, predio medio de 13,2 ha con 55,4 % de los desplazados con tierra y 31,2 % de ellos con título, hectáreas abandonadas de 1,2 a 10 millones, pérdida de bienestar de 0,37, y los patrones de la restitución como validación. Sale de la tabla 5.2 el cruce de migración interna; el de ocupaciones por venezolanos en la frontera sigue sin evidencia.
  - `migratorio.territorio`: 7 parámetros (pico, g, λ, la caída del primer año, dos elasticidades frente a la violencia, y la concentración municipal), el evento como anclaje y una nota.
  - `migratorio.estado`: 5 parámetros (previsión del CONPES frente al RUV, subregistro, embudo de la URT y vigencia de la ley), 3 hitos de calibración y la restitución como validación.

**Las ecuaciones, con sus cifras**

```
D_t = D_pico·e^{−λ·(t − 2002)},  λ = 0,091 (0,052 a 0,131)     decaimiento tras el pico, ajustado con 2002-2012
D_t = D_1994·e^{g·(t − 1994)},   g = 0,307 (0,247 a 0,368)     subida de 1994 a 2002; 2003/2002 = 0,605 (salto, no curva)
D_{m,t} ∝ V_{m,t}^β,             β = 0,92 (0,86 a 0,92)        elasticidad por municipio frente a víctimas de violencia armada del CNMH
Abandono_{m,t} = κ·D_{m,t},      κ = 0,0054 (subregistrado)     personas con abandono declarado por persona desplazada
R_{m,t} = ρ·Sol_{m,t−ℓ},         Sol_m ≈ 0,0164·D_m; 6,6 % de las solicitudes con sentencia de ruta individual
```

- **El pulso con decaimiento no basta.** Con λ = 0,091 el modelo predice 182.257 desplazados en 2016 (observado 139.510), 115.537 en 2021 (observado 218.997) y 80.232 en 2025 (observado 311.977): lo observado en 2021 y 2025 es 1,9 y 3,9 veces el modelo. El éxodo venezolano decae 0,21; el desplazamiento interno, 0,09 y con rebrote. La forma correcta es la de violencia por municipio, no un pulso aislado.
- **Semiendógeno, sin contar doble.** El desplazamiento es resultado de la violencia: la elasticidad municipal es 0,92 (e.e. 0,019; R² 0,68; 1.067 municipios; descriptiva, sin controlar población), y dentro de cada departamento y año frente al homicidio del propio RUV es 0,63 en 1990-2008 y 0,31 en 2009-2019 (efectos fijos de departamento y año; e.e. 0,047 y 0,041): el vínculo se afloja a la mitad desde 2009. Regla para el motor: M4 simula la violencia y genera D; el choque migratorio solo recibe D y agrega lo que D le hace a la tierra, a los hogares y al presupuesto. La violencia no entra otra vez como choque.
- **Concentración.** 1.126 municipios con desplazamiento: los 20 primeros reúnen 23 % y los 100 primeros 54 % (Gini municipal de 0,74). El abandono declarado está en 549 municipios, con 41 % en los 20 primeros. Entre municipios, las solicitudes de restitución siguen al desplazamiento con elasticidad de 0,85 (R² 0,77) y al abandono con 0,62.
- **Dónde está la respuesta estatal.** La T-025 y la Ley 1448 se registran como cambios de reglas propios (M3). El embudo de la URT queda como patrón de validación, no como parámetro: de 177.929 solicitudes, 28,4 % inscritas y 10,6 % resueltas en sentencia de ruta individual (6,6 % si se cuentan las sentencias).

**Cómo se verificó (cada cifra contra una segunda fuente)**

| Cifra | Primera fuente | Segunda fuente | Resultado |
|---|---|---|---|
| Desplazados 2002 | UARIV krnc-8azs (municipal), corte 30-sep-2026: 816.111 | UARIV e29y-pi4y y asax-zfyb (nacionales), corte 31-oct-2026: 810.350 en ambas | La municipal suma 0,7 % más (cuenta dos veces a quien cruzó municipios); reproduce los 816.111 del catálogo |
| Desplazados 2001 y 2002 | RUV, corte oct-2026: 693.762 y 810.350 | UARIV, corte oct-2018, vía Wikipedia: 661.470 y 765.738 | Crece 4,9 % y 5,8 %: declaraciones tardías; mismo año, distinto corte |
| Acumulado 1985-2012 | RUV, corte oct-2026: 7.673.988 | CNMH, ¡Basta Ya! (2013): cerca de 5,7 millones | Difieren 35 %: el CNMH usa el RUV de 2012 más CODHES; no son comparables sin fijar el corte |
| 1985-1995 | RUV: 525.899 | CODHES, citado por el CNMH: 819.510 | El RUV subestima antes de 1997: no había registro oficial |
| Abandono o despojo | UARIV asax-zfyb: 58.040 | UARIV dyjp-uwwh: 58.043 y 9qih-4vkc: 52.445 (el catálogo ya traía 52.445) | Coinciden las tres tablas (la municipal es otra definición) |
| Solicitudes de restitución | URT 33hn-pgph: 177.929 | URT 2df8-4uep (mensual): 177.929 | Idéntico |
| Sentencias y hectáreas | URT xm93-q47q: 11.823 y 312.321,9 | Catálogo F06 (verificado por otro agente): 11.823 y 312.321,9 | Idéntico |
| Hectáreas abandonadas | CNMH 2016, Tabla 49: 1,2 a 10 millones | Ibáñez y Muñoz 2011: cerca de 2 millones | El punto de Ibáñez y Muñoz cae dentro del rango; el CNMH reproduce a Ibáñez, Moya y Velásquez en 1,2 |
| T-025 (22-ene-2004, ordinal primero) | Relatoría de la Corte Constitucional | Auto 050 de 2004, en la misma relatoría, que cita la sentencia como «T-025 de 2004» | Coinciden (misma fuente institucional, no independiente) |
| Ley 1448 (10-jun-2011; 1991; vigencia) | Texto consolidado de Función Pública | Mismo texto: la Ley 2078 de 2021 aparece como prórroga de 10 años | Coinciden (una sola fuente documental, la oficial) |
| Pérdida de bienestar del 37 % | IDEAS/RePEc, resumen de Ibáñez y Vélez (2008) | Tabla 5 del documento de trabajo (Documento CEDE 2005-35), leída el 9-dic: media de 37 % (desviación estándar de 66 %); preventivo 20 % y reactivo 33 % | Confirmado en texto completo; las tablas de la versión publicada no se leyeron (pago) |
| Elasticidad de 0,92, caída a la mitad desde 2009, ratios del embudo | Cálculo propio con los datos descargados | — | Reproducible con los scripts de la sesión; no es un resultado causal |

**Qué se encontró**

- La trampa de los cortes del conjunto krnc-8azs es real: se filtró `fecha_corte` y 2002 da 816.111 (30-sep-2026) y 817.803 (31-oct-2026), no 18,5 millones. Hay 27 cortes distintos y el último es del 31-oct-2026.
- El RUV abierto no trae el año del abandono por municipio. `9qih-4vkc` es un acumulado por municipio; la serie anual existe solo nacional (`asax-zfyb`) y departamental (`dyjp-uwwh`). Las tres tablas anualizadas de la UARIV no están en el catálogo, y hay que agregarlas: `e29y-pi4y`, `asax-zfyb` y `dyjp-uwwh` (licencia CC BY-SA 4.0).
- **Albertus y Kaplan (2013)** y **Téllez (2022)** dan la dirección y no la magnitud en sus resúmenes: las reformas grandes solo ocurrieron donde había violencia grave que amenazaba intereses de élites y ahí redujeron la actividad guerrillera, y la expansión de la palma de aceite precipita el desplazamiento oportunista. No entran como parámetro. **Ibáñez y Vélez (2008)** dan 37 % del valor presente del consumo rural de toda la vida (Tabla 5 del documento de trabajo, leída el 9-dic). **Ibáñez y Muñoz (2011)** dan las cifras de tierra. **Crowther y Klymak (2022)** (tomado del catálogo F13, sin releer) miden el efecto de la restitución en la reintegración: 15,2 % más probable vender cosechas.
- El paquete de **Peralta, Boltz y Delacote (2025)** (Zenodo, 255,8 MB, CC BY 4.0) supera el tope de descarga. Su README, que sí se leyó, dice que trae la presencia violenta de armados de 1988 a 2023 (ViPAA, diaria y municipal) y el año de presentación de cada reclamo de restitución: es justo el dato que le falta al abierto de la URT.
- El informe del CNMH (2016, p. 328) cita que la Corte Constitucional estimó en 2009 un subregistro del desplazamiento de 25 % a 74 % según el municipio (cita de segunda mano; el auto exacto no se verificó).

**Ids nuevos que no están en el catálogo** (usados como `id_fuente` o citados en `fuente`): `corte-t025-2004-estado-cosas-inconstitucional`, `ley-387-1997-desplazamiento`, `ibanez-velez-2008-conflicto-y-migracion-forzada`, y las tablas de la UARIV `e29y-pi4y`, `asax-zfyb` y `dyjp-uwwh`. Los demás ids ya estaban en el catálogo.

**Lo que no se pudo y lo que sigue**

- Se agotó el cupo de búsquedas web: se trabajó con enlaces conocidos y con los catálogos. No se halló una estimación con magnitud de Albertus y Kaplan ni de Téllez, ni se leyó entonces el texto de Ibáñez y Vélez (se leyó el 9-dic en el documento de trabajo CEDE 2005-35).
- La ruta étnica de restitución (`p4xs-jmek`) no se leyó. Tampoco el gasto público en atención a desplazados, ni los autos de seguimiento de la T-025, ni el efecto del desplazamiento sobre el precio de la tierra o el Gini.
- Siguiente paso: abrir el paquete de Peralta, Boltz y Delacote (año de reclamo por municipio y ViPAA), estimar el desplazamiento por municipio y año contra el control armado, y validar el motor de territorio contra la serie de 2013-2026, que queda fuera de la estimación de g y λ.

### hueco-choque-4 · Movimientos sociales nuevos como choque de ideas (5-dic-2026)

El hueco: entre los 26 eventos de ideas y movimientos no había ninguno del movimiento indígena ni del de mujeres como actor, ni del estudiantil de 2018 ni de los camioneros, y de 1970 a 1990 solo estaban la ANUC de 1971, el paro de 1977 y la séptima papeleta. El motor de sociedad se apoyaba en ρ ≈ 0,86 sobre una sola serie agregada. Aquí se agregan 13 eventos (ideas y movimientos pasa de 26 a 39), 17 parámetros en 5 entradas de la matriz y vínculos de eventos en 10; no se creó ningún cruce y no se cambió ninguna solidez ni ningún valor existente. Código y descargas fuera del repo (`choques/hueco-choque-4/`).

**Qué se agregó (nada se borró)**

| Id | Fecha | Qué es | Verificación |
|---|---|---|---|
| `ide-paro-universitario-1971` | feb-nov 1971 | Paro estudiantil nacional y Programa Mínimo; 10 ciudades; 20 muertos en Cali el 26-feb (sin cifra oficial) | verificado (Wikipedia, Semana, Señal Memoria) |
| `ide-cric-fundacion-1971` | 24-feb-1971 | Fundación del CRIC en Toribío: 5 cabildos fundadores (7 según Wikipedia), 138 hoy | verificado (sitio del CRIC y Wikipedia) |
| `ide-luchas-cinep-1975-1990` | 1975-1990 | 7.815 luchas del CINEP (3.015, 2.382 y 2.418 por periodo; cálculo propio) | verificado (tableros descargados) |
| `ide-eflac-bogota-1981` | jul-1981 | Primer Encuentro Feminista Latinoamericano y del Caribe: unas 200 feministas de 11 países | prensa (dos páginas de Wikipedia de la misma familia) |
| `ide-onic-congreso-1982` | 24 a 28-feb-1982 | Primer Congreso Indígena Nacional y nacimiento de la ONIC: 2.500 delegados | verificado (sitio de la ONIC y Wikipedia) |
| `ide-c-355-2006` | 10-may-2006 | Aborto: tres causales; primer escalón del techo M antes de la C-055 | verificado (sentencia y Señal Colombia) |
| `ide-minga-2008` | 12-oct a 2-nov-2008 | 10.000 a 15.000 indígenas, 120 km de Santander de Quilichao a Cali, luego hacia Bogotá | prensa (Wikipedia, una sola familia) |
| `ide-feminicidio-cely-2012` | 24-may-2012 a 2015 | Feminicidio de Rosa Elvira Cely y Ley 1761 de 2015 | prensa (Wikipedia e Infobae; la ley no se abrió) |
| `ide-contramovimientos-derechos-2015-2024` | 2015-2024 | 76 de 107 actores colombianos contra derechos fundados desde 2015 (cálculo propio sobre Payne 2026) | verificado (base descargada) |
| `ide-ni-una-menos-colombia-2016` | 19-oct-2016 | Adhesión de Colombia a #NiUnaMenos; sin cifra de asistentes | prensa |
| `ide-paro-universitario-2018` | 10-oct a 14-dic-2018 | 32 universidades, 16 sesiones; acuerdo de 4,5 billones (rango 4,5 a 6,2) | verificado (Wikipedia, Caracol, Semana, El Tiempo) |
| `ide-minga-2020` | 10 a 22-oct-2020 | Minga del Cauca a Bogotá; 7 horas de ocupación del aeropuerto; sin participantes | prensa (Wikipedia) |
| `ide-paro-camionero-2024` | sep-2024 | Paro contra el alza del ACPM: 240.000 millones de pesos al día de pérdidas según Fenalco | verificado en fechas (Wikipedia, El Tiempo, NTN24, Carnegie); las pérdidas son estimación de gremios |

- `ideas_movimientos.sociedad` (+7 parámetros): luchas por año con convocatoria femenina, étnica, estudiantil, LGBTI y de víctimas (con la serie de los 9 periodos), delegados de la ONIC y cabildos del CRIC; 8 eventos de calibración y 5 de validación.
- `ideas_movimientos.territorio` (+5): los efectos de Moreno León (2021), con el rol de calibración que ya tenía ese estudio (regla 6).
- `ideas_movimientos.religion` (+3): actores contra derechos por año, afiliación religiosa y la prueba del Bass de techo fijo.
- `ideas_movimientos.fiscal` (+1, el acuerdo estudiantil) e `ideas_movimientos.economia` (+1, el costo del paro camionero, de validación).
- Solo eventos: `estado`, `tierra`, `politica`, `opinion` y `alianzas`. Calibración si el evento es del corte del módulo o anterior; validación si es posterior.

**Qué se midió** (tableros del CINEP descargados y leídos; cálculo propio: luchas del periodo ÷ años del periodo; los periodos son de 5 años salvo 1975-1980, de 6, y 2016-2019, de 4)

| Convocante | Piso (luchas por año) | Pico (luchas por año) | Forma |
|---|---|---|---|
| Femenina | 0,7 en 1975-1980 y 0,8 hasta 1995 | 14,6 en 2001-2005 (x18 sobre 1991-1995) | Pulso con pico en 2001-2005, antes de la C-355 de 2006 |
| Étnica | 4,0 en 1996-2000 | 13,0 en 2001-2005 (9,3 en 1975-1980) | Plana de 1981 a 2000 y salto en 2001-2005; no sigue una curva de Bass |
| Estudiantil | 26,4 en 1991-1995 | 92,7 en 1975-1980 (74,4 en 2011-2015) | Caída y rebote; 2016-2019 baja a 43 pese al paro de 2018 (subregistro) |
| LGBTI | 0 hasta 1995 | 4,0 en 2011-2015 | La única con forma de adopción: aparece en 1996 y se aplana |
| Víctimas y desplazados | 0,8 en 1991-1995 | 80,2 en 2001-2005 | Pulso del conflicto armado, no de una idea |
| Total | 362 en 1991-1995 | 937 en 2011-2015 | |

- **Los picos caen en periodos distintos** (mujeres, étnicos y víctimas en 2001-2005; estudiantes en 1975-1980; LGBTI y el total en 2011-2015). El ρ ≈ 0,86 del agregado mezcla ciclos de actores que no se mueven juntos: es un promedio, no la persistencia de ningún movimiento. Con nueve puntos quinquenales no se estima una persistencia anual por actor; eso exige los microdatos del CINEP (por pedir a sig@cinep.org.co) y daría también el contagio entre municipios.
- La resolución de la base empeora: «sin información» como convocante sube de 16 % (1996-2000) a 39 %, 44 % y 44 % en los tres últimos periodos. Los conteos por convocante son pisos y el último tablero subregistra.
- **1970-1990.** Los tres primeros periodos suman 7.815 luchas (503, 476 y 484 al año). Con las fechas propias que ahora tiene la base (CRIC y paro estudiantil de 1971, encuentro feminista de 1981, ONIC de 1982), el periodo deja de ser un hueco de eventos. El libro de Archila (2003) sigue sin copia digital, pero el prólogo de *Cuando la copa se rebosa* (CINEP, 2019) lo titula «Idas y venidas, vueltas y revueltas. Protestas sociales en Colombia 1958-1990», con lo que se resuelve el «1958-1999» de la página del CINEP a favor de 1990.
- **Contramovimientos (Payne 2026).** De 107 actores colombianos con año de fundación, 31 nacieron hasta 2014 (1,1 al año entre 2005 y 2014) y 76 entre 2015 y 2024 (7,6 al año; 16 en 2022). Un Bass de techo fijo entrenado hasta 2015 da un techo de unos 49 y predice unos 36 actores en 2024 frente a 107: error fuera de muestra de unos 70. Con todos los años el ajuste no cierra (m > 900). Es la prueba empírica de que el techo M se mueve, y el salto cae en 2015-2016 (cartillas escolares, plebiscito, `ide-ideologia-de-genero-2016`). Sesgo: la base cuenta actores vigentes, así que los años antiguos están subestimados.
- **Moreno León (2021), leído en el texto completo.** Cada autonomía étnica reconocida sube 1,9 % las protestas contra armados; cada proyecto de ayuda, 4,4 %; cada protesta ajena a la guerra, 3,9 %; el efecto de la victimización se vuelve insignificante entre 6,8 % y 7,6 %; cada iglesia baja 21,5 % la probabilidad de cero protestas (solo en la ecuación de inflación). Es la primera cifra colombiana de contagio entre tipos de protesta y del efecto de la ayuda vía ONG. Faltan Moreno León (2017) y el apéndice de migración.
- **Rastreador de Carnegie.** La página lista 15 protestas colombianas de 2019 a 2026, solo con mes y año y sin desenlace; incluye los bloqueos camioneros de agosto de 2024 y una protesta indígena contra la violencia de septiembre de 2023 (más de 37.000 afectados por la violencia de enero a septiembre). No se agregaron más eventos desde ahí. ACLED pide registro y no se abrió.

**Cómo entra cada movimiento en el Bass con techo móvil de 3.2**

| Movimiento | Serie disponible para p y q | Evento que mueve M | Estado |
|---|---|---|---|
| Indígena | Cabildos del CRIC de 5 a 138; luchas étnicas del CINEP; ONIC 1982 | Constitución de 1991 (`ide-constitucion-1991`); mingas de 2008 y 2020 | Sin serie anual: p y q sin estimar; usar los priors genéricos y marcar `sin_evidencia` si el canal lo pide |
| Mujeres | Luchas femeninas del CINEP (x18); EFLAC de 1981 | C-355 de 2006, C-055 de 2022 y Ley 1761 de 2015 | Igual: sin ajuste; M sube con cada sentencia o ley |
| Estudiantil | Luchas estudiantiles del CINEP | Acuerdo del 14-dic-2018 (4,5 a 6,2 billones); MANE de 2011 | El choque es de financiación; M es el monto acordado, no una fracción de adopción |
| LGBTI | Luchas LGBTI del CINEP | SU-214 de 2016 (`ide-su-214-matrimonio-2016`) | La mejor serie para estimar p y q; conteo pequeño |
| Contramovimientos | 107 actores de Payne con año de fundación | Plebiscito y cartillas de 2016; C-055 de 2022 (16 actores) | M móvil estimado: el techo fijo de 49 falla frente a 107 |
| Camioneros | Un solo evento | Alza del ACPM | No es difusión de una idea: pulso con acuerdo; entra como costo de un paro |

**Cifras contrastadas con una segunda fuente**

- CRIC del 24-feb-1971 en Toribío: sitio del CRIC y Wikipedia. Difieren en los fundadores (5 y 7) y en los afiliados de hoy (138 y 115 cabildos, sin año en Wikipedia).
- ONIC, Bosa, febrero de 1982: sitio de la ONIC y Wikipedia (2.500 delegados). El artículo de Wikipedia sobre el congreso da más de 200 delegaciones y las fechas 24 a 28 (son otra unidad, no una contradicción).
- C-355: 10-may-2006 y tres causales, en la página de la Corte y en Señal Colombia.
- Paro de 2018: inicio del 10 u 11 de octubre, 16 sesiones y levantamiento el 14-dic en Wikipedia y Noticias Caracol; **monto: 4,5 (Duque, Wikipedia), 5,85 (líder estudiantil) y 6,2 (Semana, antes del acuerdo): no concilian**, por eso van como rango.
- Paro de 1971: 26-feb y Programa Mínimo en Wikipedia, Semana y Señal Memoria; muertos «20» (Semana) y «más de veinte» (Señal Memoria).
- Paro camionero de 2024: fin el 6-sep en Wikipedia y NTN24; inicio el 1-sep (Wikipedia), el 2-sep (El Tiempo cuenta el 4 como tercer día) y agosto (Carnegie): se dejó el mes.
- Series del CINEP: los totales de cada periodo (3.015 a 4.687) y las series étnica y LGBTI coinciden con el catálogo, que las leyó por separado. Moreno León: 1,9 %, 4,4 %, 3,9 %, 6,8-7,6 % y 21,5 % releídos con búsqueda de texto sobre el artículo completo.
- Payne: los 107 actores colombianos y los 33 religiosos coinciden con la ficha F14; los 98 contramovimientos, las 96 y 65 filas contra derechos de mujeres y de personas LGBTIQ+ y los conteos por año son cálculo propio sobre la base descargada.

**Lo que no cuadra**

- **Las mingas.** Los años 2008, 2019 y 2020 del encargo salen de memoria. Verificado: 2008 (12-oct) y 2020 (10-oct, llegada a Bogotá el 18). La lista que da Wikipedia como antecedentes del paro de 2021 es 2008, 2011, 2013, 2014 y 2018: **la minga de 2019 no se confirmó**. Del tamaño de la de 2020 no hay cifra en lo leído.
- **Camioneros de 2016.** Solo La FM, citando a Fedesarrollo, dice que hubo un paro camionero en julio de 2016. No se halló fecha de inicio ni de fin ni costo, así que no hay evento. La ficha del PND 2014 menciona un paro camionero de 16 días en 2013, que no es evento propio en la base.
- **Ni Una Menos.** Wikipedia fecha la marcha de Colombia el 19-oct-2016; la nota de Colombia Informa no la fecha. Sin cifras de asistentes de ninguna de las marchas feministas.

**Lo que no se pudo y lo que sigue**

- Se agotó el cupo de búsquedas web a poco de empezar: las fuentes salieron de páginas abiertas por enlace (Wikipedia, CRIC, ONIC, Corte Constitucional, CINEP, Cambridge Core, prensa) y de las referencias de Wikipedia. También se usó el índice de títulos de Wikipedia por prefijo para hallar artículos existentes. No se rodeó el cupo con otros buscadores.
- Microdatos del CINEP (1975-1985 y 1991-2019) por pedir al SIG: darían el contagio entre municipios y la persistencia por actor. ACLED (registro) para 2018 en adelante.
- Leer Moreno León (2017) y el apéndice de 2021. Abrir el texto de la Ley 1761 (el servidor de la Secretaría del Senado rechazó la conexión) y las leyes 581 de 2000 y 1257 de 2008.
- Archila (2003) y la serie por año de 1958-1990 siguen sin copia digital.
- Con Moreno León (2021) leído, `ideas_movimientos.territorio` cumple a medias la condición para subir de baja a media: la decisión es del arquitecto.

### hueco-choque-3 · Opinión y religión con microdatos de Latinobarómetro, LAPOP y ECP (5-dic-2026)

El hueco: cuatro cruces de opinión (terceros, natural, sanitario y económico externo) y cinco de religión (tecnología, terceros, natural, sanitario y migratorio) cerraban con «microdatos de Latinobarómetro y LAPOP», que estaban catalogados y sin usar. Aquí se descargaron, se leyeron y se corrieron los diseños de la sección 5.2. **Resultado corto: con datos colombianos ningún efecto se distingue de cero de forma robusta, pero ahora cada intervalo de la regla 5.1 sale de un ancho medido y no de la analogía de ±10 puntos (Guriev y otros) o de ±6,1 log puntos (Brasil).** Seis de los nueve cruces quedan con entrada (con la de terceros × opinión que abrió `hueco-choque-1`); no suben la cuenta de 66 cruces con evidencia, porque siguen marcados `sin_evidencia`, peldaño 5.

**Qué se agregó (nada se borró; los scripts y las descargas están fuera del repo)**

- `datos/choques_historicos.json`: 7 eventos nuevos, en orden de fecha (hoy hay 222 con los de los otros huecos).

| Id | Qué es | Verificación |
|---|---|---|
| `nat-ola-invernal-2010-2011-rud-departamentos` | 3.219.239 personas en el RUD y su reparto por departamento (Chocó 33,9 %, Magdalena 29,5 %, La Guajira 22,6 %, Bolívar 21,3 %, Cauca 19,1 %; Bogotá 0,07 %) | verificado: los 29 departamentos suman el total oficial |
| `tec-internet-movil-3g-demanda-2012-2014` | Abonados 3G de internet móvil por demanda: 1,81 millones (2012-T1) a 11,70 millones (2014-T4), 6,5 veces; serie nacional | verificado (CSV descargado, sumas propias) |
| `ter-opinion-relacion-eeuu-1997-2024` | Resultado: relación «buena o muy buena» con EE. UU. de 44,0 % (1997) a 82,3 % (2003), 93,1 % (2010) y 79,9 % (2020) | verificado (microdatos) |
| `ter-opinion-relacion-venezuela-2010-2023` | Resultado: 21,9 % (2010), 10,8 % (2020), 48,6 % (2023) | verificado (microdatos) |
| `ide-confianza-lapop-2021-antes-y-durante-paro` | Resultado: dentro de la ronda 2021 de LAPOP (19-mar a 26-may), la confianza en las Fuerzas Armadas baja 10,2 puntos después del 28-abr | verificado (microdatos) |
| `san-religion-ecp-lb-2018-2023` | Resultado: afiliación antes, durante y después de la pandemia en la ECP y el Latinobarómetro | verificado (microdatos) |
| `mig-actitud-venezolanos-lapop-lb-2018-2024` | Resultado: les molesta un vecino venezolano 14,8 % (2018), 24,6 % (2021), 21,0 % (2023) | verificado (microdatos) |

- `datos/matriz_choques.json`: 5 entradas nuevas (`natural.opinion`, `natural.religion`, `economico_externo.opinion`, `sanitario.opinion`, `sanitario.religion`), todas con `evidencia: sin_evidencia`, `peldaño: 5`, `intervalo`, `unidad_intervalo`, `ancho_de` y `calidad: baja` (los campos que propone la sección 5.1). Y parámetros agregados, sin tocar los que había, a tres entradas de otros: `terceros.opinion` (la serie de relación con EE. UU. y Venezuela, para la descertificación), `economico_externo.religion` (el análogo colombiano del coeficiente de Brasil) y `migratorio.opinion` (la actitud hacia los venezolanos). Los episodios que fijaron el intervalo van a `eventos_anclaje`, no a validación.

**Qué se descargó (todo gratis y sin sesión, lo que corrige el catálogo)**

| Fuente | Qué hay | Cómo se baja |
|---|---|---|
| Latinobarómetro | 23 olas de Colombia en Stata (1996-2024; n = 1.200 por ola, 1.202 en 1996). Sin ola en 1999, 2012, 2014, 2019 ni 2021-2022. Trae región (6) desde 2005 y `ciudad`, con el departamento en el rótulo, en 2000-2017, 2020 y 2023-2024 (código numérico en 2018; en 1996-1998 y para región antes de 2005, «no documentado»); 200 a 300 casos por región y 20 a 100 por departamento. Los ítems se armonizaron con el diccionario de la serie de tiempo (confianza en gobierno, Congreso, partidos, justicia, Policía, Fuerzas Armadas e Iglesia; democracia; aprobación; religión; inmigrantes; relación con EE. UU., China y Venezuela) | `latinobarometro.org/latinobarometro-AAAA`, enlace «dta» o «stata» de cada ola (3 a 7 MB). Campo de Colombia: sep-2010, jul-ago 2011, jun-2013, ene-feb 2015, nov-2020, feb-mar 2023, sep-2024 |
| LAPOP | 15 rondas de Colombia (2004 a 2014 año por año, 2016, 2018, 2021 y 2023; 24.194 entrevistas). **No exige inicio de sesión**: la página `lapop.app.vanderbilt.edu/datasets/download/col_AAAA` solo muestra la ficha, pero trae un enlace `/datasets/get/col_AAAA_...dta` que baja el archivo; 2023 está en `datasets.americasbarometer.org`. Departamento (`prov`) en 2008-2018 y 2023, y `prov1t` en 2021; en 2012 el código es 800 + código DANE; municipio en 2005, 2008, 2012-2018 y 2023. La ronda 2021 es más corta: no pregunta religión ni confianza en el presidente | Solo la serie combinada 2004-2018 es de pago; no hace falta |
| ECP 2019, 2021 y 2023 | Microdatos por módulo (CSV, Stata y SPSS) en `microdatos.dane.gov.co`, sin registro. Religión en `P6945` (1 católico, 2 protestante, 4 ninguna, 5 evangélica y pentecostal, 9 agnóstico o ateo); el factor `FEX_P` está en la tabla de viviendas y se une por `DIRECTORIO`. Trae región (5), no departamento. La confianza en instituciones es `P5263S1` a `S15` (escala de 1 a 5) y el DDI que se leyó no nombra las instituciones: `S3` se identificó como Fuerzas Militares por coincidir con el boletín del DANE | Catálogos del DANE 644, 730 y 822 (recursos 21017 a 21031 y 23355 a 23361) |
| Daños de La Niña | Cuadro 2.2 del informe CEPAL-BID 2012 (RUD por departamento); población departamental 2005-2017 del DANE para el denominador | PDF y xlsx |
| Macro | Desempleo e inflación anuales de WDI; desempleo anual de la GEIH (DANE) como segunda fuente | API y xlsx |

**Qué resultó, por cruce** (IC de 95 %; Latinobarómetro con errores HC3 sobre 19 a 23 olas, diferencias en diferencias por departamento con errores agrupados)

| Cruce | Diseño | Resultado | Intervalo que entra (regla 5.1) |
|---|---|---|---|
| económico externo × opinión | 23 olas del Latinobarómetro frente al desempleo y la inflación anuales, con tendencia y en diferencias | Confianza en el gobierno: -1,12 puntos por punto de desempleo (-3,87 a +1,63) y -1,50 por punto de inflación (-3,58 a +0,57); satisfacción con la democracia -1,01 (-2,47 a +0,44); confianza interpersonal -0,56 (-1,10 a -0,01); en diferencias todos incluyen cero y cambian de signo | ±3,9 puntos de confianza por punto de desempleo |
| natural × opinión | LAPOP 2008-2014, 24 departamentos, ~10.000 entrevistas; exposición = RUD / población | Por cada +10 pp de damnificados: gobierno nacional +0,28 (-2,53 a +3,09), presidente +2,20 (-1,13 a +5,53); 11 de 12 resultados incluyen cero (solo el gobierno local, +1,63, queda fuera, con p = 0,024 entre 12 contrastes). El Latinobarómetro da +6,2 en confianza en el gobierno, pero con tendencia previa no paralela (2007 frente a 2010: -11,5) y el coeficiente de 2011 es negativo: no se usa | ±5,5 puntos por +10 pp de damnificados |
| natural × religión | Mismo diseño | Evangélicos: LAPOP +1,92 (-1,13 a +4,97); Latinobarómetro -1,72 (-3,42 a -0,01). Signos contrarios | ±5,0 pp por +10 pp |
| sanitario × opinión | Latinobarómetro 2018 → nov-2020; LAPOP 2018 → 2021 partido en antes y después del paro; ECP 2019 → 2021 | Gobierno nacional +3,6 (-0,1 a +7,3). Fuerzas Armadas: Latinobarómetro -8,7, ECP -10,5, LAPOP de mar-abr 2021 +2,2 (-2,4 a +6,8); LAPOP después del 28-abr, -10,2 (-17,1 a -3,4) y satisfacción con la democracia -13,2 pp. La pandemia no se separa de las protestas de septiembre de 2020 ni del paro | ±7,3 puntos (gobierno); ±13 (Fuerzas Armadas) y ±15 (Policía) con la misma regla |
| sanitario × religión | ECP 2019 → 2021 y 2023; Latinobarómetro 2018 → nov-2020 y 2023 | ECP: católicos -0,2 (-1,1 a +0,7), evangélicos -1,15 (-1,8 a -0,5), ninguna +2,2 (+1,7 a +2,7). Latinobarómetro: católicos -4,1 (-8,0 a -0,3), evangélicos +2,5 (-0,7 a +5,6), ninguna +1,6 (-0,9 a +4,2). Las fuentes se contradicen y «ninguna» sigue su tendencia previa (+0,9 al año en 2015-2018) | ±5,6 pp de afiliación evangélica |
| terceros × opinión | (Ya abierto por `hueco-choque-1`.) Serie del Latinobarómetro sobre la relación con EE. UU. | De 44,0 % en 1997 a 82,3 % en 2003; cambio máximo entre olas consecutivas de 2003 a 2024: +9,2 (-5,3 el mayor descenso). No hay ola entre 1997 y 2003: no separa la descertificación del Plan Colombia | Complementa; el efecto en la confianza sigue en ±10 por analogía |
| económico externo × religión | 23 olas, frente al desempleo | Evangélicos +0,04 puntos por punto de desempleo (-0,42 a +0,50): no replica a Brasil | Complementa |
| migratorio × opinión | LAPOP 2018, 2021 y 2023; Latinobarómetro 2020-2024 | Niveles y cambios, sin efecto estimado | Complementa |

**Lo que no se cerró**

- **Tecnología × religión, terceros × religión y migratorio × religión** siguen sin evidencia. No hay variable de exposición que varíe entre departamentos y años: la cobertura móvil del MinTIC empieza en 2015-T4 y tiene una ruptura de definición (la cobertura 2G pasa de 42,6 % de los centros poblados en 2018-T4 a 78,8 % en 2023-T3, y la 4G figura en 0 % hasta 2018); no se halló la distribución de los venezolanos por departamento ni el origen de las denominaciones.
- **3G anterior a 2015.** La búsqueda en el MinTIC, en datos.gov.co (cobertura municipal desde 2023-T4 y desde 2015-T4) y en el PostData de la CRC no halló cobertura municipal previa. Lo único que hay es la serie nacional de abonados 3G por demanda desde 2012-T1 (evento `tec-internet-movil-3g-demanda-2012-2014`), que es una cota inferior y no por municipio. La expansión de 2008-2013 de Guriev y otros no se puede repetir con datos colombianos; sigue como ancla de peldaño 3.
- Con el Latinobarómetro (6 regiones, ~200 casos) y LAPOP (24 departamentos, 12 a 300 casos por ronda) los diseños tienen poca potencia: la regla 5.1 es la salida correcta, no una derrota. Para identificar hace falta variación municipal: LAPOP trae municipio en 2012-2018 y 2023, pero son 47 municipios por ronda, con una mediana de 24 entrevistas cada uno.

**Verificación contra una segunda fuente**

- Desempleo: el modelo de la OIT en WDI frente a la GEIH anual del DANE (2001-2021, 20 años) difiere 0,46 puntos en promedio (máximo 1,35).
- Católicos: Latinobarómetro 87,6 % (1996) y 57,9 % (2024) frente al 87 % y 57 % del informe de religión 2026 (ya en `ideas_movimientos.religion`); ECP 2019, 78,4 % frente al 78,6 % publicado.
- Fuerzas Armadas: la ECP da 38,1 % (2019), 27,7 % (2021) y 26,4 % (2023) con «confía» y «confía mucho», frente a 37,1 %, 26,8 % y 24,9 % de «mucha confianza» publicados por el DANE (diferencia de 0,9 a 1,5 puntos por la base).
- Latinobarómetro frente a LAPOP, años comunes: la confianza en el gobierno se mueve con la confianza en el presidente (r = 0,85, 8 años) y la del Congreso (r = 0,81, 12 años); la de los partidos, 0,57; la de la Policía y las Fuerzas Armadas casi nada (0,16 y 0,04): para esas dos instituciones el nivel depende de la encuesta.
- RUD: los 29 departamentos suman exactamente 3.219.239, el total del informe, y los siete departamentos más expuestos son los mismos que en el gráfico 2.2 del informe (solo La Guajira sube del quinto al tercer lugar con la población de la proyección actual; la cola difiere en cruces menores).
- Tamaños de muestra: Latinobarómetro 2023 trae 19.205 casos y 1.200 de Colombia; LAPOP 2023, 1.503; LAPOP 2021, 2.993, como dice el catálogo.

**Límites**

- Los errores del Latinobarómetro no llevan efecto de diseño (la muestra es por conglomerados); los de la ECP son por hogar. Ensanchar.
- LAPOP no tiene Chocó ni La Guajira en 2008-2014: faltan dos de los tres departamentos más golpeados.
- La ola de 2010 del Latinobarómetro se levantó en septiembre, con la emergencia en marcha; la de 2011, en julio-agosto.
- La ronda 2021 de LAPOP pudo cambiar de modo de encuesta: por verificar en su informe técnico antes de usar sus niveles.
- Los ítems del Latinobarómetro cambian de formato (la confianza en la Iglesia salta de 80,6 % en 1998 a 53,8 % en 2001 y vuelve a 75,3 % en 2005): no se usa esa serie.

## Cambios del 8-dic

### Qué cambió, por qué y con qué decisión

- **Siete cruces nuevos, `<familia>.financiero` (M11; decisión D8).** `tecnologia.financiero` (solidez baja), `terceros.financiero` (media), `ideas_movimientos.financiero` (baja), `natural.financiero` (baja), `sanitario.financiero` (media), `migratorio.financiero` (baja) y `economico_externo.financiero` (media). Cada uno con su canal, su forma funcional, sus parámetros, su rezago, sus eventos de anclaje y de validación, su clase y su corte de calibración (2005, como M2). Solo tecnología × financiero tiene un efecto medido en Colombia (β_dig, peldaño 2); los términos de cota contable de los otros van de cero al techo, sin evidencia, y la IA, la fintech, los desastres y la norma de pago en la mora quedan sin cifra.
- **`tecnologia.financiero` y la IA como eje (decisión 10).** M1 entrega U_IA y U_pag a M11; su efecto en la mora o el margen es exploración sin cifra y no se suma otra vez en otro motor. Los demás cruces de tecnología cambian de texto, no de módulos: `tecnologia.economia` (la IA por M2.3, M2.4 y M2.27; cuatro parámetros nuevos: el empleo urbano y rural expuesto, γ_dec y θ_IA), `tecnologia.estado` (la IA y el gobierno digital a la capacidad de M3, sin cifra), `tecnologia.medios`, `tecnologia.fiscal`, `tecnologia.ilegal` (ι_d en los drones), y las notas de `tecnologia.politica` y `tecnologia.opinion` (la IA como entrada de desinformación y opinión, sin efecto medido).
- **Clima creciente (decisión 11).** Los once cruces `natural.*` que ya tenían entrada dicen que su estado pasa de estacionario a creciente; los cinco parámetros de la senda (χ_T, T_ref, θ_c, φ_f y ϖ_O) viven en `natural.economia`. La sección 4.1 lo explica y anota que los coeficientes de M2 se estimaron con 1970-2026 y se suponen constantes.
- **Cobertura celular medida (pregunta 14).** `tecnologia.territorio` suma el intervalo colombiano de 2015-2020 (homicidios, asesinatos selectivos y β_cob de −0,63 a +0,89 logit, peldaño 2 con identificación débil); la solidez sigue en baja.
- **De cero al techo (pregunta 7; M0.6) y M0.22.** La regla 5.1 admite el intervalo de cero al techo cuando la contabilidad o la definición fijan el signo; `migratorio.fiscal` lo lleva, con su intervalo y tres campos nuevos (`forma_intervalo`, `signo` y `signo_fijado_por`). M0.22 dice qué intervalo de un metaanálisis se entrega a un enlace: el de la media si es de conducta y el de predicción con σ = 0 si es contable.
- **Ideas y movimientos.** Texto nuevo en `ideas_movimientos.politica`, `.sociedad` y `.alianzas` (ocho agendas; F1, F2 y F3) y una nota en `.economia` sobre la norma de los pares del zoom. D12 y D13: la capa de creencias de M7 es experimental y la regla de un rol por estudio se aplica a los siete cruces nuevos.
- **Pesos aleatorios (A1) y copia fractal (F1 a F3).** Se anotan en 1.1 y en 3.1 a 3.3: no cambian ningún cruce, y las 11 flechas de M1 pasan con σ = 0.
- **Cuentas.** De 73 a 80 entradas y de 293 a 326 parámetros; de 84 a 91 cruces posibles.

### Para la integración

- **M0 (`Los 84 cruces`, `\mathcal{A}`, `N^{\text{mat}}`).** La tabla de M0 debe pasar a 91 cruces y clasificar los siete de M11; propuesta de estado, que fija M0: tecnología × financiero, A (β_dig) con la parte de la IA y la fintech en exploración (X); terceros, sanitario, migratorio y económico externo × financiero, ancho «sin dato» de cero al techo contable (I); ideas y natural × financiero, exploración provisional (P). La cuenta de parámetros de M0 (292, con 53 de peldaño 2) debe pasar a 326 (58 de peldaño 2).
- **`datos/choques_historicos.json`.** Faltan los cuatro eventos que propone M11 (`eco-crisis-bancaria-1982-1986`, `eco-crisis-bancaria-1998-2000`, `ide-deudores-upac-c700-1999` y `ter-basilea-adopcion-1990`); este trabajo no tocó ese archivo.
- **`datos/catalogo_fuentes.json`.** Los ids `banrep-ref-2010-03`, `fogafin-2009-crisis-financiera-noventa` y `ley-546-1999` de la matriz deben existir; los demás de M1 (`bm-2023-ccdr-colombia`, `cai-2014-extreme-el-nino` y otros) los citan los motores, no esta matriz.
- **`docs/ECUACIONES-MOTORES.md` y `datos/ecuaciones_motores.json`.** La sección 3 («capa de choques común») y el cuadro de choques por motor deben contar siete cruces más de M11 y decir «de cero al techo» donde hoy dice «simétrico». M11 tiene 7 términos de choque (uno por familia) y 21 parámetros en la matriz.
- **`docs/ARQUITECTURA-MOTOR.md`.** La sección 2.7 (choques externos) debe sumar la fila de tecnología con la IA como eje, la senda climática creciente y la clase de los cruces de M11; el contador «84 cruces» pasa a 91.

### Preguntas para Edwin

Ninguna nueva. Siguen abiertas las de M1 (el horizonte de la senda climática, el arranque de la IA y «La Niña extrema» como prueba de estrés) y la de M10 (si los choques externos de M1 llevan también el peso aleatorio de A1): este documento las aplica con la recomendación de cada una y se corrige con la respuesta.
