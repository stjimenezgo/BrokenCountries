# Síntesis 03 · Contrafactuales de los planes de desarrollo (1970-2026)

> 5-dic-2026 · Fase de síntesis · Rama `contrafactuales-pnd` · Insumos: las 15 fichas de plan y las 14 fichas temáticas ya verificadas (cada cifra se tomó de su versión corregida y de su sección «Verificación»), y los bloques de datos D1 a D5 · Reglas: `investigacion/ENCARGO.md` y `docs/ARQUITECTURA-MOTOR.md` (§1, §2.1 a §2.3, §2.7 y §3) · Versión para máquina, con el mismo contenido: `datos/contrafactuales_pnd.json`.

## 0. En una página

**Qué hay aquí.** Para cada plan de 1970 a 2022, y para el de 2026-2030 como escenario abierto: (a) la línea base del periodo, con el contexto (precios de los commodities, tasa mundial, conflicto, instituciones, confianza, gobernabilidad y favorabilidad, y los choques en tres clases) y las palancas efectivas promedio con su fuente o marcadas como estimación; (b) lo que el plan prometió, traducido a palancas; (c) de 3 a 5 contrafactuales, cada uno con su etiqueta («efecto» o «techo»), los módulos por donde entra, los cambios exactos con las claves de `src/config.js` o del mecanismo nuevo, la justificación, la fuente y las seis métricas que se comparan. Al final, 10 contrafactuales transversales que atraviesan varios planes.

**Las cifras.** 69 contrafactuales por plan: 3 con etiqueta «efecto» y 66 con etiqueta «techo»; 3 no se pueden correr con el motor actual porque piden un sector financiero (decisión D8) o un mecanismo cambiario que no existe. De los 10 transversales, 5 son «efecto» y 5 son «techo». Antes de la brecha 03 eran 5 y 64, y 6 y 4: los tres contrafactuales de conflicto (CF-1982-4, CF-2002-4 y TX-3) pasaron a «techo», peldaño 5.

**Lo que sale de juntar los planes.**

1. **Casi todo es techo.** Las fichas miden brechas (lo observado frente a una meta, otro año u otro ejecutor), no efectos. Solo son «efecto» los contrafactuales cuya respuesta viene de un estudio con efecto identificado que el banco puede usar como ancla: Kugler y Kugler (2009) para el costo laboral, Eslava y otros (2013) para apertura → PTF, Acemoglu, García-Jimeno y Robinson (2015) para la capacidad municipal, Mejía y Restrepo para la política antidrogas, Andrian y otros (2024) para El Niño y Muñoz y Otero (2025) para la gerencia pública. Son los únicos que podrán entrar después a la atribución con valores de Shapley (arquitectura §2.3, M10). Cárdenas (2001) salió de esa lista con la brecha 03: su regresión de la PTF sobre los homicidios es una asociación en niveles de series I(1) del documento de trabajo de 2001 y no está en la versión publicada de 2007; ningún estudio identifica el efecto agregado del conflicto, así que en la atribución el conflicto aparece como «sin ancla identificada».
2. **Los planes fallan por las mismas cuatro familias.** Las que más se repiten entre planes son recaudo (la carga que se erosiona o la reforma que llega tarde), rigidez (transferencias y mandatos que crecen más que el plan), ejecución (lo apropiado que no se obliga ni se vuelve obra) y ahorro de bonanzas (café en 1975-77 y 1986, petróleo en 2003-2014 y 2021-22, recaudo en 2023). Son también las que más piden las fichas (arquitectura §5.1).
3. **Los choques no explican solos.** En cada plan se separan los choques exógenos (precios, tasa de la Reserva Federal, clima, sismos, COVID, migración desde 2015) de los semiendógenos (calificaciones, certificación y ayuda de EE. UU., comercio con Venezuela, coca, FMI) y de los propios. Varios contrafactuales que las fichas leían como «choque externo» son, en su mayor parte, decisiones propias: la expansión monetaria de 1973 (el café de 1974 valía en términos reales lo mismo que el de 1970), la defensa de la banda cambiaria en 1998, el subsidio implícito a los combustibles en 2021-22.
4. **Correcciones de traducción a palancas.** La rebaja de la Ley 1607 son 5 puntos de parafiscales y 8,5 de salud, no un recorte relativo de `payrollTax`; `P.inflexibleSpending` está en % del PIB (0,023) y no es la fracción inflexible del presupuesto (0,88-0,94); la base de 55,6 % del SGR no es solo SGR. La sección 6 las lista.

**Cómo se corren.** Cada contrafactual se corre como historia + Δ (arquitectura §2.1): las mismas cuñas, una palanca distinta, y el efecto es la diferencia. Se corren de uno en uno y plan por plan; las combinaciones (por ejemplo, «todos los planes con ejecución de 90 %») salen de lo observado y se reportan con calidad baja (arquitectura §3). El zoom de Steven (M9) solo entra desde 2010, como prueba de estrés fiscal pareada contra su propio statu quo con las mismas semillas: no da probabilidades absolutas ni ordena medidas (arquitectura §2.3, M9).

**Integración de las brechas (5-dic-2026).** Las ocho notas de `investigacion/brechas/` cambiaron este documento y su JSON en estos puntos (cada campo cambiado del JSON lleva `correcciones_brechas`):

- **Conflicto (brecha 03).** CF-1982-4, CF-2002-4 y TX-3 pasan a «techo», peldaño 5; TX-3 trae ahora un piso micro por plan (0 a 1,7 % del producto) frente al techo de +8 / +20 / +41 % del PIB por habitante de 2016.
- **El Niño (brecha 05).** TX-9 cuenta por episodio y no por año: 2014-18 baja de 2,3 a 0,9 puntos, 2022-26 de 2,1 a 0,6, y 2002-06, 2018-22 y 2026-30 suben de 0 a 0,5, 0,5 y 0,9. TX-10 suma la atribución abierta para 2000-2016 y una descomposición anual propia de la brecha.
- **Canales fiscales (brecha 08).** TX-1 separa el canal de capital (elasticidad 0,07 / 0,09 / 0,12) del de demanda y los convierte a PIB; el multiplicador de 0,5-1,0 de CF-2006-2 y CF-2022-3 deja de ser «sin fuente», pero su rango es de un orden de magnitud. TX-2: el ahorro de 2003-2006 no fue cero (FAEP, desde 1995). TX-5: `P.cap.policyVol` tiene un segundo uso, en el logit del default.
- **Distribución (brecha 01).** Los contrafactuales que mueven `transfers`, `vat` o `health` tienen canal contable al Gini y a la pobreza (CEQ 2010-2014 y microsimulación de 2020), como techo; la conversión de transferencias a pobreza queda en 1,3-2,3-2,6 puntos por punto del PIB, sin respaldo para el alto de 5. El Gini de 1970-1978 tiene valores de trabajo de baja calidad. `minWage` de 2018, 2022 y 2026 usa la razón mínimo/mediana de ILOSTAT.
- **Línea base (brecha 04).** 2022-2026 pasa de 0,06 % a 0,55 % de crecimiento anual del PIB por habitante; 2026-2030 queda sin dato como línea base.
- **Favorabilidad (brecha 07).** La sección 2.1 trae la coalición con dos reglas únicas (R2: partidos con ministro en los 90 primeros días; R3: techo documentado). Con R2 cambian de nivel 1982, 1998, 2006, 2014, 2018 y 2026.
- **Choques del 5-dic (brecha 05).** Ninguno de los 79 contrafactuales mueve M7 ni M8; al final de la sección 4 van cinco propuestos (MT-1 a MT-5), fuera de los conteos.

## 1. Reglas que se aplicaron

### 1.1 Etiquetas «efecto» y «techo»

- **«efecto»**: la respuesta de la métrica al cambio viene de un estudio con efecto identificado (experimental, cuasiexperimental o un parámetro estructural estimado) que el banco usa como ancla. La dosis puede ser una brecha histórica (por ejemplo, la violencia de 1987-90 frente a la de 1983-86), pero la respuesta no lo es. Se publica con el rango del estudio y su peldaño; si el estudio es de otro país, con el rango duplicado (arquitectura §2.2).
- **«techo»**: la magnitud es la brecha entre dos casos (lo observado frente a una meta, otro año, otro ejecutor u otro país), o el tramo entre la palanca y la métrica no tiene estudio. La parte contable (déficit y deuda por identidad) es cierta; lo demás es dinámica del modelo y se lee como cota: supone que toda la brecha era evitable y atribuible a la palanca.
- Cuando un contrafactual no tiene magnitud calibrable, sigue siendo «techo» y entra con un intervalo ancho y simétrico, con calidad baja (regla 5 de la arquitectura): «sin dato» no es cero.
- **Peldaño** (arquitectura §2.2): el del insumo más débil de la magnitud. 1 = contabilidad o dato; 2 = efecto medido en Colombia; 3 = efecto de otro país (rango duplicado) o simulación de un modelo ajeno; 5 = sin estudio, intervalo ancho.
- La etiqueta no dice si el contrafactual es bueno o malo; dice cuánto vale su cifra. Solo los «efecto» pueden entrar a la atribución con Shapley; las causas de cada ficha siguen siendo un juicio ordinal del analista, que no se suma ni se convierte en porcentajes (arquitectura §2.3, M10, y §5.1).

### 1.2 Módulos

| Módulo | Qué mueve en estos contrafactuales |
|---|---|
| M1 · Reloj | choques (en tres clases), reglas en gramática ADICO con fecha (por ejemplo, la Ley 20 de 1979 o el Acto Legislativo 01 de 2001), eventos |
| M2 · Nación | impuestos, gasto por rubro, deuda, sector externo, PTF, distribución en 20 grupos |
| M3 · Estado por dentro | `ejecucion`, `fuga` (solo como cota), `rigidez`, plan → presupuesto → obra |
| M4 · Territorio | `conflicto`, `ilegal`, `capacidadTerritorial`, `tierra` |
| M5 · Política | `gobernabilidad` (probabilidad de aprobar reformas), cortes, protesta |
| M6 · Normas y confianza | `cumplimiento`, `confianza`, `justicia`, evasión e informalidad |
| M7 · Tendencias | series de confianza, urbanización y tecnología (no lo mueve ningún contrafactual de plan; la brecha 05 propone cinco, MT-1 a MT-5, al final de la sección 4) |
| M8 · Alianzas | ninguno de estos contrafactuales (sus cifras solo existen para el tipo político-armado) |
| M9 · Zoom de Steven | solo desde 2010; prueba de estrés de 40 trimestres desde el estado fiscal que deja M2, en diferencias pareadas |

### 1.3 Claves exactas de las palancas

- **Palancas del zoom (`src/config.js`, `LEVERS` y `TOGGLES`):** `corpTax`, `vat`, `payrollTax`, `royalty`, `tariff`, `regulation` (índice 0-1), `competition` (% del PIB), `minWage` (mínimo / salario de mercado), y gasto en % del PIB: `transfers`, `infra`, `education`, `security`, `health`, `fire`, `enforcement`; `monetization`; interruptores `pledge`, `cac`, `autopilot`.
- **Parámetros (`P`):** `P.inflexibleSpending` (0,023 del PIB), `P.targetRevenue` (0,225: ingreso total del gobierno del zoom; los impuestos modelados más unos «otros ingresos» que cierran la diferencia, `calib.otherRev` en model.js), `P.initialDebtGDP` (0,55), `P.nonWageCost` (0,35), `P.depAllow` (0,5), `P.cap.policyVol` (0,4: peso en el costo de capital de la volatilidad de las tarifas, que el zoom mide con los cambios de las palancas en los últimos 12 trimestres; es la «estabilidad de reglas» que ya existe).
- **Mecanismos nuevos (no están en `config.js`):** `ejecucion`, `fuga`, `confianza`, `cumplimiento`, `gobernabilidad`, `rigidez`, `capacidadTerritorial`, `conflicto`, `ilegal`, `ahorroBonanza`, `estabilidadReglas`, `justicia`, `tierra` (los del encargo), y los que piden algunas fichas o temas: `ahorroVivienda` (1970), `topeAdiciones` y `exclusionPrivada` (1978), `tipoCambioReal` (1982, 1998), `tasaRealInterna` (1998), `rentaPresuntiva` (2018), `inversionExploracion` (2026), `gerenciaPublica`, `provisionalidad`, `rotacion` y `cuotas` (T04), `recaudoRetenido` (T06), `paz` (T08), `comercioVenezuela`, `ENSO`, `precioPetroleo` y `precioCommodities` (T07, series de M1). La lista completa está en `meta.mecanismos_nuevos` del JSON.
- **Cuatro trampas de unidades.** (1) `P.inflexibleSpending` está en % del PIB y cubre solo el gasto que no está en otras palancas; la rigidez medida (86-94 % del gasto o del PGN) va en el mecanismo `rigidez` de M3, y en el zoom se representa fijando las palancas de gasto que son mandato. (2) `payrollTax` (0,09) son los parafiscales; la salud y la pensión del empleador van en `P.nonWageCost` (0,35); juntos suman 0,44, cerca del costo no salarial de 2014-2026 para salarios bajos. (3) `P.targetRevenue` (0,225) es el ingreso total del gobierno del zoom; el tributario del GNC es 13-15 % del PIB desde 2010 y el ingreso del gobierno general 27-29 %: hay que fijar la cobertura antes de re-anclar. (4) La palanca `transfers` del zoom son subsidios a hogares; las transferencias territoriales (situado, SGP) son `rigidez` en M3.

### 1.4 Choques en tres clases

Con la regla de la arquitectura (§2.7) y la tabla de T07 (P3): **exógenos** (precios del café, el petróleo, el carbón y el oro; tasa de la Reserva Federal; El Niño y La Niña; terremotos; COVID; migración venezolana desde 2015); **semiendógenos** (EMBI y calificaciones; certificación, ayuda, extradición y preferencias de EE. UU.; comercio con Venezuela; precio de la coca; condicionalidad del FMI); **propios** (las decisiones de política). Solo los exógenos cuentan como fuerza externa y solo ellos entran a la separación de factores (TX-9 y TX-10). Los semiendógenos se reportan como canal de la política interna.

### 1.5 Las seis métricas

Cada contrafactual lista las seis, con la dirección esperada, la cifra cuando la hay y de qué parte sale (contabilidad, efecto medido o dinámica del modelo):

- **PIB por habitante** (WDI, USD de 2015; crecimiento por periodo).
- **Pobreza**: series con cortes. Para comparar periodos se usa la línea de USD 8,30 por día (PPA de 2021, PIP del Banco Mundial; solo urbana antes de 1992); la serie nacional del DANE cambia en 2002 (MESEP) y en 2018-2020 (líneas nuevas y marco 2018), y no se empalma. La conversión de crecimiento a pobreza (elasticidad de 0,9-1,3-2,0) es cálculo de T11. La de transferencias a pobreza tiene ahora una medición colombiana contable (brecha 01): 1,3 puntos por punto del PIB (sistema regular de 2010-2014, línea de USD 2,5 PPA de 2005) a 2,6 (microsimulación de 2020, línea nacional), central 2,3; respalda el 2,5 de `docs/MODELO.md` §12 y ningún dato respalda el alto de 5. Es contable, sin respuesta de conducta: techo, no efecto identificado.
- **Gini** (WDI y DANE; antes de 1992 solo urbano o no comparable). Canales contables de la brecha 01 (CEQ, Colombia 2010 y 2014; techo): las transferencias monetarias directas restan 0,5-1,3 puntos de Gini por punto del ingreso o del PIB; la salud y la educación en especie, ≈ 0,5 por punto del ingreso, valoradas a costo y sin calidad; los impuestos indirectos netos de subsidios, ≈ 0 (±0,3); los impuestos directos y aportes, ≈ 0,2 por cada 5 % del ingreso; el efecto de las pensiones contributivas tiene signo no identificado (±0,5). `corpTax`, `regulation`, `competition`, `royalty`, `tariff` y los mecanismos nuevos siguen sin canal. Antes de 1992 la WIID completa trae observaciones de baja calidad (≈ 0,55 en 1970, ±0,05) y Astorga (2024) reconstruye una caída de ≈ 20 % en los setenta: el signo del cambio de 1970 a 1982 no está identificado.
- **Informalidad** (OIT desde 2007; DANE 13 áreas de 2001 a 2014; ≈ 52 % en 1984-1996 en 11-13 ciudades según T05).
- **Deuda** del GNC (serie compuesta de D3) y déficit.
- **Crisis**: desde 2010, la diferencia pareada del zoom en el riesgo de default y en los deltas fiscales; antes de 2010, indicadores contables (déficit, servicio de la deuda externa sobre exportaciones, años de caída del PIB por habitante, pérdida del grado de inversión). M2 no mide el riesgo de default (arquitectura §2.3).

### 1.6 Procedencia: quién fija y quién solo valida

Un estudio, un rol (arquitectura §2.1, regla 6, y §4.1). Pueden fijar magnitudes (anclas): Kugler y Kugler (2009), Ortega y Scartascini (2020), Acemoglu, García-Jimeno y Robinson (2015), el modelo de la coca de Mejía y Restrepo, Carroll y Pachón (2016) y los canales de M2 con efecto en el banco (Eslava y otros 2013). Cárdenas (2001), que era el ancla O4 de T08, pasó a previo descriptivo (cota) por la brecha 03. **No pueden fijar nada** porque son patrones reservados: los estudios de la rebaja de 2012 (Fernández y Villar; Kugler, Kugler y Herrera-Prada; patrón 11), Dube y Naidu (patrón 24), Prem, Vargas y Mejía (patrón 23), Prem y otros (patrón 22), Ch y otros (patrón 26), Fergusson, Querubín, Ruiz y Vargas (patrón 28) y Drazen y Eslava (patrón 14). Dube y Vargas (patrón 18) calibra el canal de precios → violencia y no fija magnitudes aquí. Cada contrafactual dice cuál usó.

### 1.7 Gobiernos y personas

Los planes se nombran por su periodo y su título, no por quien gobernó. Por la decisión D11 de la arquitectura, los planes de 2022-2026 y 2026-2030 quedan en el laboratorio local y no en la capa pública. Ningún contrafactual atribuye conductas a personas; los casos ilegales solo aparecen con fallo o informe oficial, como en las fichas.

## 2. Línea base comparada entre planes

Valores promedio de cada periodo (años S+1 a E para series anuales; 48 meses de gobierno para los precios y la tasa de D4). Para 2026-2030, el último dato disponible. «s. d.» = sin dato. Las fuentes de cada columna están en la sección 3 y en `base.contexto` y `base.palancas` del JSON.

### 2.1 Contexto

| Plan | Café (índice real; × media) | Petróleo (× media) | Fondos federales reales (%) | Homicidios por 100 mil | WGI efectividad | Confianza interpersonal (LB, %) | Coalición en el Senado al iniciar (%) | F por la regla (T06 + D5) | G (tabla de T06) | R2: gabinete a 90 días (% y F) | R3: techo documentado (% y F) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1970-1974 | 252 (1,24) | 0,33 | 1,1 | 18,4 | s. d. | s. d. | 67,8 | media (alta por la coalición de 67,8 % del Senado; −1 nivel por margen de 1,6 puntos y denuncia de fraude) | media | 67,8 · media | 67,8 · media |
| 1974-1978 | 478 (2,35) | 0,87 | −1,4 | 20,2 | s. d. | s. d. | 92,0 | alta (coalición de 92,0 % del Senado) | media | 92,0 · alta | 92,0 · alta |
| 1978-1982 | 370 (1,82) | 1,73 | 2,5 | 35,2 | s. d. | s. d. | 99,1 | alta (coalición de 99,1 % del Senado) | media | 99,1 · alta | 99,1 · alta |
| 1982-1986 | 286 (1,41) | 1,15 | 5,3 | 40,6 | s. d. | s. d. | s. d. | media (piso con el partido propio, 43,0 %; coalición sin dato) | media | 91,2 · alta ¹ | 98,2 · alta |
| 1986-1990 | 201 (0,99) | 0,62 | 3,7 | 63,7 | s. d. | s. d. | 50,9 | alta (coalición de 50,9 % del Senado) | media | 50,9 · alta | 88,6 · alta |
| 1990-1994 | 115 (0,56) | 0,61 | 0,9 | 82,3 | s. d. | s. d. | 57,9 | alta (coalición de 57,9 % del Senado) | alta | 91,2 · alta | 91,2 · alta |
| 1994-1998 | 199 (0,98) | 0,50 | 2,9 | 62,5 | −0,22 | 25,2 | 54,9 | alta (coalición de 54,9 % del Senado) | baja | 74,5 · alta | 74,5 · alta |
| 1998-2002 | 98 (0,48) | 0,56 | 2,1 | 67,9 | −0,62 | 15,5 | s. d. | baja (piso con el partido propio, 14,7 %; coalición sin dato) | baja | 61,8 · alta ¹ | 68,6 · alta |
| 2002-2006 | 91 (0,45) | 0,97 | −0,6 | 47,5 | −0,34 | 18,6 | s. d. | sin dato (sin partido propio con curules; la coalición se armó después de la elección) | «alta con costo» (fuera de la regla) | 41,2 · media ¹ | 41,2 · media |
| 2006-2010 | 130 (0,64) | 1,55 | 0,2 | 36,7 | −0,13 | 16,1 | 52,0 | alta (coalición de 52,0 % del Senado) | «alta con costo» (fuera de la regla) | 37,3 · media ¹ | 52,0 · alta |
| 2010-2014 | 174 (0,86) | 2,03 | −1,9 | 33,4 | 0,02 | 17,3 | 82,4 | alta (coalición de 82,4 % del Senado) | alta | 73,5 · alta | 82,4 · alta |
| 2014-2018 | 131 (0,65) | 1,02 | −0,8 | 25,7 | 0,00 | 17,4 | 46,1 | media (coalición de 46,1 % del Senado) | media | 63,7 · alta ¹ | 63,7 · alta |
| 2018-2022 | 128 (0,63) | 1,09 | −2,4 | 24,1 | 0,00 | 13,4 | 58,3 | alta (coalición de 58,3 % del Senado) | «media-baja» (fuera de la regla) | 30,6 · baja ¹ | 58,3 · alta |
| 2022-2026 | 178 (0,88) | 1,12 | 0,7 | 25,6 | −0,04 | 16,2 | 54,6 | alta (coalición de 54,6 % del Senado) | media | 54,6 · alta ¹ | 71,3 · alta |
| 2026-2030 | 198 (0,98) | 1,27 | 0,3 | 26,3 | −0,04 | 15,3 | 61,2 | media (alta por la coalición de 61,2 % del Senado; −1 nivel por margen de 0,96 puntos) | sin dato (cuatro meses) | 36,9 · baja ¹ | 61,2 · media |

La columna F aplica con código la regla de T06 a las curules de D5. Coincide con la tabla de T06 salvo en tres gobiernos: 2002 (sin partido propio con curules: la regla no tiene con qué medir; T06 dice «media»), 2018 (la coalición de 58,3 % es un supuesto «sin verificar»: alta por la regla, media en T06) y 2026 (media por la regla con la coalición de 61,2 % y el margen de 0,96 puntos; T06 parte del partido propio, 3,9 %). En 1982 y 1998 D5 no documentaba la coalición y la regla usa el partido propio como piso (la brecha 07 la midió con el gabinete: ver el párrafo siguiente). La arquitectura pide publicar esta sensibilidad (§2.3, M5). G no se calcula: es el juicio cualitativo de T06.

**Con una regla única (brecha 07).** La columna «F por la regla» mezcla reglas: usa la coalición documentada en D5 donde la hay y el partido propio como piso donde no. Las dos últimas columnas aplican una sola regla a los 15 gobiernos: R2 cuenta los partidos con al menos un ministro y 5 % de los ministro-días en los 90 primeros días (PresCab 1970-2018, WhoGov 2019-2022 y la ficha de 2026); R3 suma los partidos que D5, T06 o H2 documentan como coalición o apoyo. Con R2 cambian de nivel 6 gobiernos (1982, 1998, 2006, 2014, 2018 y 2026); con R3, 3 (1982, 1998 y 2014). Dos datos de D5 eran de otra fecha o de otro universo: el 58,3 % de 2018-2022 se alcanza en 2021 (al posesionarse, los partidos con ministro sumaban 30,6 %) y el 61,2 % de 2026-2030 incluye partidos de apoyo legislativo (el núcleo de gobierno suma a lo sumo 36,9 %). 1998-2002 deja de ser «baja» con cualquier regla de coalición: solo el partido propio (R1) la deja ahí, y esa regla no discrimina desde 1998 (el partido del presidente nunca pasa de 27,5 % del Senado). ¹ = nivel que depende de la regla o de un umbral (no robusto o robusto solo en R2 y R3). Contraste: Freudenreich (2016), coalición del gabinete en la Cámara, correlación de 0,93 con R2 y el mismo nivel en 7 de 9 gabinetes. Qué regla define F queda para la fase de modelo (ver `investigacion/README.md`).

### 2.2 Palancas efectivas promedio

| Plan | corpTax | vat | Costo no salarial total | tariff | infra (proxy) | education | health | security (proxy) | P.targetRevenue | P.initialDebtGDP |
|---|---|---|---|---|---|---|---|---|---|---|
| 1970-1974 | s. d. | s. d. | s. d. | s. d. | 3,3 % | s. d. | s. d. | 2,1 % | 6,1 % | 12,5 % |
| 1974-1978 | 40,0 % (est.) | s. d. | s. d. | s. d. | 2,7 % | s. d. | s. d. | 1,6 % | 6,4 % | 11,9 % |
| 1978-1982 | 40,0 % (est.) | s. d. | 39,6 % | s. d. | 3,6 % | 2,0 % | s. d. | 1,7 % | 5,2 % | 5,8 % |
| 1982-1986 | 40,0 % (est.) | 10,0 % | 45,5 % | s. d. | 3,2 % | 2,9 % | s. d. | 2,1 % | 5,5 % | 6,7 % |
| 1986-1990 | 30,0 % | 10,0 % | 46,5 % | 34,5 % (est.) | 3,5 % | 2,7 % | s. d. | 2,1 % | 6,4 % | 15,5 % |
| 1990-1994 | 30,0 % (est.) | 13,0 % | 45,0 % | 10,2 % | 3,8 % | s. d. | s. d. | 2,2 % | 8,1 % | 12,4 % |
| 1994-1998 | 33,8 % | 15,5 % | 54,0 % | 12,7 % | 4,5 % | 3,9 % | s. d. | 3,4 % | 8,6 % | 10,7 % |
| 1998-2002 | 35,0 % | 16,0 % | 56,8 % | 12,7 % | 3,6 % | 4,0 % | 4,3 % | 3,4 % | 10,1 % | 21,5 % |
| 2002-2006 | 38,5 % | 16,0 % | 56,5 % | 11,9 % | 2,6 % | 4,1 % | 4,4 % | 3,4 % | 12,4 % | 45,7 % |
| 2006-2010 | 33,2 % | 16,0 % | 58,3 % | 10,9 % | 2,8 % | 4,4 % | 4,9 % | 3,6 % | 13,1 % | 40,4 % |
| 2010-2014 | 33,5 % | 16,0 % | 53,0 % | 5,8 % | 3,5 % | 4,6 % | 4,9 % | 3,1 % | 14,0 % | 38,6 % |
| 2014-2018 | 39,0 % (est.) | 17,5 % | 44,5 % | 4,4 % | 3,5 % | 4,5 % | 5,4 % | 3,1 % | 13,9 % | 40,2 % |
| 2018-2022 | 32,8 % | 19,0 % | 44,5 % | 3,0 % | 2,8 % | 4,9 % | 5,9 % | 3,2 % | 13,8 % | 48,6 % |
| 2022-2026 | 35,0 % | 19,0 % | 44,5 % | 3,5 % | 2,7 % | 5,3 % | 5,7 % | 3,1 % | 15,2 % | 60,8 % |
| 2026-2030 | 35,0 % | 19,0 % | 44,5 % | 3,5 % | 2,4 % | 5,3 % | 5,7 % | 3,2 % | 14,7 % | 64,5 % |

«(est.)» marca una estimación sin dato directo. `infra` es la formación de capital del gobierno general (tres bases que no empalman), `security` es el gasto militar (SIPRI) y `P.targetRevenue` el tributario del GNC de la serie compuesta de D3: los tres son proxies, no la definición exacta de la palanca del zoom.

### 2.3 Métricas de la línea base

| Plan | PIB por habitante, crecimiento (%) | PIB por habitante (USD de 2015) | Pobreza USD 8,30 (%) | Pobreza nacional | Gini (0-100) | Informalidad | Deuda del GNC (% PIB) | Balance del GNC (% PIB) | Servicio de la deuda externa / exportaciones (%) |
|---|---|---|---|---|---|---|---|---|---|
| 1970-1974 | 4,08 | 2.682 | s. d. | sin serie oficial | s. d. (WIID, baja calidad: ≈ 55; 52-56) | sin dato | 11,9 | −0,94 | 25,1 |
| 1974-1978 | 2,62 | 2.969 | s. d. | sin serie oficial | s. d. (WIID, baja calidad: ≈ 49; 46-52) | sin dato | 5,8 | 0,17 | 13,1 |
| 1978-1982 | 0,84 | 3.274 | 65,3 | sin serie nacional | s. d. (WIID, baja calidad: ≈ 54; 48-55) | sin dato | 6,7 | −1,77 | 21,2 |
| 1982-1986 | 1,19 | 3.297 | s. d. | NBI 45,6 % (1985, censo); línea alta del Banco Mundial ≈ 80 % (1978) y 65 % (1988), no comparable | s. d. nacional (7 ciudades, solo ingresos laborales: 52-56) | ≈ 52 % (1984-1996, 11-13 ciudades; T05) | 15,5 | −1,94 | 36,9 |
| 1986-1990 | 2,16 | 3.615 | 60,0 | siete ciudades 42,1 % (1987-90); nacional ≈ 55 % desde 1988 (estimación académica) | 53,0 | ≈ 52 % (T05) | 12,4 | −0,75 | 45,6 |
| 1990-1994 | 2,26 | 3.868 | 59,0 | sin serie verificada | 51,3 | ≈ 52 % (T05) | 10,7 | −0,98 | 41,4 |
| 1994-1998 | 0,95 | 4.217 | 66,7 | empalme de la Misión: 52,1 % (1995-98) | s. d. | ≈ 52 % (1996, T05) | 21,5 | −3,67 | 33,6 |
| 1998-2002 | −0,89 | 4.016 | 67,2 | metodología anterior 56,2 % (1999-2002); MESEP 49,4 % (2002) | 57,5 | DANE 13 áreas 54,6 %; ≈ 56 % en 2001 (T05) | 45,7 | −5,24 | 40,2 |
| 2002-2006 | 3,71 | 4.404 | 61,6 | MESEP 46,8 % (no empalmables) | 54,2 | DANE 13 áreas 52,5 % | 40,4 | −4,04 | 41,1 |
| 2006-2010 | 2,68 | 5.064 | 51,8 | MESEP 39,8 % (no empalmables) | 54,5 | OIT 67,7 %; DANE 13 áreas 51,2 % | 38,6 | −3,25 | 21,6 |
| 2010-2014 | 4,10 | 5.806 | 44,8 | MESEP 31,5 %; vigente 38,9 % (no empalmables) | 53,5 | OIT 65,7 %; DANE 13 áreas 50,0 % | 40,2 | −2,47 | 18,5 |
| 2014-2018 | 0,94 | 6.307 | 41,2 | MESEP 27,4 %; vigente 36,2 % (no empalmables) | 51,5 | OIT 62,6 % | 48,6 | −3,44 | 38,3 |
| 2018-2022 | 2,16 | 6.411 | 43,7 | MESEP 31,8 %; vigente 39,0 % (no empalmables) | 54,2 | OIT 61,1 % | 60,8 | −5,62 | 44,0 |
| 2022-2026 | 0,55 | 6.893 | 38,0 | vigente 31,5 % (no empalmables) | 54,5 | OIT 56,2 % | 64,5 | −5,75 | 45,3 |
| 2026-2030 | s. d. como línea base (estado inicial: 1,5-1,6 en 2025) | 6.865 | 37,0 | 28,0 % (2025, DANE vigente) | 53,1 (DANE 2025); 54,4 (WDI 2024) | 54,6 % (may-jul 2026); OIT 56,0 % (2025) | 64,5 | −6,35 | 45,4 |

La pobreza de USD 8,30 (PIP del Banco Mundial) es urbana antes de 1992 y tiene cortes de encuesta; la nacional del DANE no se empalma entre MESEP y la serie vigente. El nivel del Gini y de la deuda depende de la serie (ver cada ficha).

**Ajustes de la integración (brechas 01 y 04).** (1) 2022-2026: el 0,06 % promediaba solo 2023 y 2024; con 2025 cerrado y la regla de las demás filas (años S+1 a E cerrados; PIB de 2025 del DANE, 2,57 %, y población del WDI) queda en 0,55 % (0,58 con el WDI de hoy) y el PIB por habitante medio en USD 6.893 de 2015. La pobreza nacional (31,5 %) ya usaba 2023-2025; el Gini (54,5) y la informalidad (56,2 %) del WDI y la OIT siguen con 2023-2024. (2) 2026-2030: el 0,41 era el dato aislado de 2024; como línea base es «sin dato» y como estado inicial vale 1,5-1,6 % (2025). (3) Gini de 1970-1982: la WIID completa (8-sep-2026) trae 39 observaciones de 1970-1982, 35 de calidad baja; los valores de trabajo (±0,05) son 0,55 (1970), 0,49 (1974) y 0,54 (1978), sin dato nacional en 1982. Astorga (2024) reconstruye una caída de ≈ 20 % del Gini en los setenta que choca con esas encuestas casi planas: el signo del cambio de 1970 a 1982 no está identificado, y cualquier contrafactual distributivo de 1974-1982 debe llevar un intervalo ancho. Los Gini de 1986-1994 de esta tabla son urbanos (PIP). (4) La caída de la pobreza de 2025 (−3,8 puntos) fue ≈ 63 % distributiva (el Gini bajó de 0,551 a 0,531) según la descomposición lognormal de la brecha 01; en 2022-2024 casi todo había sido crecimiento del ingreso medio.

## 3. Plan por plan

Cada plan trae su lectura, la línea base (contexto, choques en tres clases, palancas y métricas), lo prometido en palancas y sus contrafactuales. Las cifras de la línea base salen de D1-D5 y del WDI; las de los contrafactuales, de la ficha del plan (versión verificada) o de la ficha temática que se cita.

### 3.1 · 1970-1974 · «Las Cuatro Estrategias»

> Ficha: `investigacion/pnd/1970-las-cuatro-estrategias.md` · capa pública · M9: no aplica (antes de 2010)

**Lectura.** Plan sin fuerza de ley ni cuantificación. Avanzó lo que no necesitó votos del Congreso (el UPAC por decreto; las exportaciones menores, con el Decreto-Ley 444 de 1967 y la demanda mundial) y se hundió o diluyó lo que cobraba o redistribuía (tasa educativa, reforma de sociedades, reforma urbana, impuesto presuntivo agrícola, reforma agraria tras Chicoral). La carga del GNC cayó de 9,0 % a 7,4 % del PIB (1971-1974) con crecimiento de 6,5 % anual, y la inflación pasó de 6,9 % a 23,9 %.

**Línea base: contexto.**

- *Commodities* (índice real, 2000 = 100; entre paréntesis, veces la media de 1970-2025): café 252 (1,24), petróleo 46 (0,33), carbón 162 (0,72), oro 106 (0,44).
- *Tasa mundial:* fondos federales 6,6 % (1,1 % real); bono a 10 años 6,6 %.
- *Conflicto:* homicidios por 100 mil: 18,4; coca: sin dato; desplazamiento: sin dato; secuestros (CNMH): 34 víctimas por año.
- *Instituciones:* WGI sin dato (empieza en 1996); IPC de Transparencia: sin dato; capacidad estatal (Hanson y Sigman): −0,16 (1970).
- *Confianza:* sin dato (no hay encuesta nacional abierta antes de 1996; T09).
- *Gobernabilidad y favorabilidad:* coalición en el Senado 67,8 % al iniciar y 67,8 % a mitad; partido del presidente sin dato. F por la regla: media (alta por la coalición de 67,8 % del Senado; −1 nivel por margen de 1,6 puntos y denuncia de fraude); F en la tabla de T06: media (alta −1 por elección disputada); G (juicio de T06): media. Aprobación (EAD): sin dato; ministros de Hacienda: 3; emergencias declaradas: 0. Con una regla única (brecha 07): R1, partido propio, sin dato; R2, partidos con ministro en los 90 primeros días, 67,8 % (media); R3, techo documentado, 67,8 % (media); robusta. Detalle: R2 y R3: bloque del Frente Nacional sin la ANAPO (80 de 118); alta −1 por elección disputada.
- *Clima:* meses de El Niño: 10 de 48; de La Niña: 32.
- *Choques exógenos:* Café: +27 % nominal en 1970-74, cerca de 0 % real frente a 1970 (+20 % sobre el valle de 1971) (ficha 1970 §8; Pink Sheet); Petróleo: de US$2,81 (1973) a US$10,97 por barril (1974); efecto en Colombia no separado; Inflación de EE. UU. de 4,3 % (1971) a 11,1 % (1974) y fin del régimen de Bretton Woods.
- *Choques semiendógenos (canal de la política interna):* Crédito externo: deuda externa de US$2.337 a 3.515 millones (+50 %); depende de la política de endeudamiento (Ley 3 de 1972); Pacto Andino (Decisión 24 de 1970): negociación.
- *Decisiones propias:* Base monetaria +33,4 % en 1973 sin esterilización; UPAC por decreto (677, 678 y 1229 de 1972); Rebaja arancelaria de cerca de 50 % de las posiciones (1973-74); Acuerdo de Chicoral (1972) y Leyes 4 y 5 de 1973; Ley 46 de 1971: situado fiscal de 13-15 % de los ingresos ordinarios.
- *Métricas base:* PIB por habitante 4,08 % anual (USD 2.682 de 2015); pobreza con USD 8,30: sin dato; pobreza nacional: sin serie oficial; Gini: s. d.; informalidad: sin dato; deuda del GNC: 11,9 % del PIB; balance del GNC: −0,94 % del PIB; servicio de la deuda externa: 25,1 % de las exportaciones; años de caída del PIB por habitante: ninguno; crisis: sin crisis fiscal abierta.

**Línea base: palancas efectivas promedio.**

| Palanca | Valor | Tipo | Nota y fuente |
|---|---|---|---|
| `corpTax` | s. d. | sin dato | Régimen anterior a la reforma de 1974, que dio «pasos hacia una tarifa única del 40 %» a las sociedades anónimas (ficha 1974 §3). Impuestos directos: 4,7 % (1971) → 3,7 % (1974) del PIB. Fuente: Junguito y Rincón (2004), Borrador 318, vía ficha 1970 §5. |
| `vat` | s. d. | sin dato | Impuesto a las ventas (no IVA); tarifa general sin dato en el repositorio. Recaudo de ventas: 0,8 % del PIB en 1970. Fuente: DIAN vía T03 P5. |
| `payrollTax` | s. d. | sin dato | Sin serie de costos no salariales antes de 1980. Fuente: T05 P3. |
| `P.nonWageCost` | s. d. | sin dato | Sin serie antes de 1980. Fuente: T05 P3. |
| `royalty` | s. d. | sin dato | Tarifa efectiva sin serie en el repositorio (regímenes legales por verificar). Base: rentas de recursos naturales de 2,3 % del PIB (WDI NY.GDP.TOTL.RT.ZS). Fuente: D1. |
| `tariff` | s. d. | sin dato | Sin promedio en el repositorio; en 1973-74 se rebajaron los aranceles de cerca de 50 % de las posiciones (ficha 1970 §8) Fuente: Fichas de plan. |
| `regulation` | s. d. | sin dato | Índice del modelo sin equivalencia medida. WGI empieza en 1996. Fuente: D1 (WGI RQ.EST); src/config.js. |
| `competition` | s. d. | sin dato | Presupuesto de la autoridad de competencia sin dato en el repositorio. Fuente: src/config.js. |
| `minWage` | s. d. | sin dato | Sin cociente mínimo / salario de mercado en el repositorio. Fuente: D3 salario_minimo_*; WDI NY.GDP.PCAP.CN. |
| `transfers` | s. d. | sin dato | Sin serie de transferencias a hogares. Fuente: T03. |
| `infra` | 0,0328 (3,3 %) | proxy | Formación bruta de capital fijo del gobierno general (base 1975); incluye edificios y equipo, no solo infraestructura; las tres bases no empalman. Fuente: D3 inversion_fbkf_gobierno_general_*. |
| `education` | s. d. | sin dato | Sin dato del WDI para el periodo. Fuente: WDI SE.XPD.TOTL.GD.ZS. |
| `security` | 0,0215 (2,1 %) | proxy | Gasto militar (SIPRI vía WDI) como proxy; la palanca del zoom es «policía y justicia» y la cobertura de la Policía en la serie no está confirmada. Fuente: WDI MS.MIL.XPND.GD.ZS. |
| `health` | s. d. | sin dato | Serie del WDI desde 2000. Fuente: WDI SH.XPD.GHED.GD.ZS. |
| `fire` | s. d. | sin dato | Gasto en bomberos y gestión del riesgo sin dato. Fuente: src/config.js. |
| `enforcement` | s. d. | sin dato | Presupuesto de la DIAN sin dato en el repositorio. Contexto: recaudo de caja de 65 % de lo reconocido a comienzos de los setenta (frente a más de 80 % en los sesenta). Fuente: T03 P5; src/config.js. |
| `monetization` | s. d. | sin dato | Régimen de financiación con deuda externa (1963-1975); base monetaria +33,4 % en 1973. Fuente: T03 P7; ficha 1970 §13. |
| `P.targetRevenue` | 0,0609 (6,1 %) | dato | Serie compuesta de D3 (base 2015 del PIB). Junguito y Rincón (base 1975) dan niveles mayores en los setenta. config.js usa 0,225 como ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos»): fijar la cobertura antes de re-anclar. Fuente: D3 gnc_ingresos_tributarios_pib_compuesta. |
| `P.initialDebtGDP` | 0,1253 (12,5 %) | dato | Valor de 1970 (serie compuesta de D3). Fuente: D3 gnc_deuda_bruta_pib_compuesta. |
| `rigidez` | s. d. | sin dato | Situado fiscal de 13 % (1973), 14 % (1974) y 15 % (desde 1975) de los ingresos ordinarios (Ley 46 de 1971). Fuente: Ficha 1970 §5. |

**Lo prometido, en palancas.** Crecer y repartir a la vez con cuatro estrategias: construcción urbana como sector líder financiada con ahorro privado; exportaciones menores; productividad agraria con redistribución de tierras; distribución por impuestos progresivos. Sin metas macro ni cifra consolidada de inversión.

- `P.targetRevenue`: subir la carga (la Misión Musgrave proponía pasar la carga total de 12,0 % a «por lo menos» 13,8 % del PIB); menos exenciones.
- `corpTax`: reforma a la renta de sociedades (no aprobada).
- `tierra`: acelerar la reforma agraria con la ANUC; impuesto presuntivo agrícola con tarifas de 4 % a 10 %.
- `education`: tasa educativa: un punto más de predial para la primaria (no aprobada).
- `tariff`: corregir la «sobrevaluación real»; CAT y Plan Vallejo; exportaciones menores +21 % a +28 % anual.
- `ahorroVivienda (nuevo)`: duplicar o triplicar la inversión en edificación con «nuevos ahorros» privados (UPAC), no con presupuesto.
- `gobernabilidad`: plan aprobado por ley en la Comisión del Plan de la reforma de 1968 (nunca se constituyó).
- Fuente: Ficha 1970 §3 y §4 (DNP 1972, parte conceptual y programas sectoriales).

**Contrafactuales.**

#### CF-1970-1 · recaudo · «techo»

- **Pregunta.** ¿Y si el recaudo del GNC se hubiera sostenido en el 9,0 % del PIB de 1971 en vez de caer a 7,4 % en 1974?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2, M6, M5.
- **Cambios.** `P.targetRevenue`: 0,074 → 0,09 [años: 1972-1974 (rampa: +0,008 / +0,011 / +0,016) · unidad: carga tributaria del GNC / PIB (base de Junguito y Rincón) · ≈ +22 % del recaudo de 1974; en la serie compuesta de D3 (base 2015) se aplica el cambio relativo]; `cumplimiento`: 0,65 → 0,8 [años: 1972-1974 · unidad: recaudo de caja / ingresos reconocidos · en los sesenta superaba 0,80; vía administrativa]; `gobernabilidad`: 0 de 3 reformas con perdedores aprobadas → tasa educativa y reforma de sociedades aprobadas [años: 1972-1973 · unidad: reformas · vía legislativa alternativa; el recaudo de cada reforma no tiene cifra].
- **Justificación.** La caída de 1,6 puntos ocurrió con crecimiento de 6,5 % anual: no es ciclo. El recaudo de caja bajó de más de 80 % a 65 % de lo reconocido. La magnitud es la brecha entre 1971 y 1974, así que es techo: supone que toda la caída era evitable.
- **Supuestos.** Recaudo por impuestos directos y ventas; sin pérdida de crecimiento; recaudo de caja de 65 % a más de 80 % de lo reconocido.
- **Fuente.** Ficha 1970 §5 y §12 (fila 1); verificación, filas 1, 7 y 29. Junguito y Rincón (2004), Borrador de Economía 318, Anexo 3 y cap. X.C. Banco Mundial (NY.GDP.MKTP.CD y PA.NUS.FCRF) para el PIB de $322.000 millones corrientes de 1974. Origen: ficha 1970 §12, fila 1 (verificada).
- **Métricas.** PIB por habitante: sin estudio del efecto de una mayor carga sobre el crecimiento: dinámica de M2; pobreza: sin canal medido; si el recaudo financia la primaria (tasa educativa), sube la educación con rezago largo; Gini: sin canal medido; informalidad: sin canal directo; deuda: balance total de 1974 de −1,2 % a +0,4 % del PIB (contabilidad); deuda del GNC ≈ 3,5 puntos menor en 1974 si el recaudo extra no se gasta (cálculo propio, sin intereses ni inflación); crisis: menor necesidad de crédito externo y de emisión; inflación: sin elasticidad.

#### CF-1970-2 · ahorro bonanza · «techo»

- **Pregunta.** ¿Y si se hubiera esterilizado la mitad del exceso de expansión monetaria de 1973?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M1, M2.
- **Cambios.** `ahorroBonanza`: 0 → 0,5 [años: 1973-1974 · unidad: fracción del exceso esterilizada · mecanismo nuevo]; `monetization`: base monetaria +33,4 % (1973) → +26,7 % [años: 1973 · unidad: crecimiento anual de la base monetaria · esterilizar 50 % del exceso de 13,4 puntos sobre el +20,0 % de 1972].
- **Justificación.** El café de 1974 vale en términos reales lo mismo que el de 1970 (el alza nominal de 27 % igualó la inflación de EE. UU.): el choque exógeno fue pequeño y la expansión de la base es sobre todo propia. Que las divisas causaran la expansión está [no verificado]; la elasticidad de la inflación a la base no se estimó.
- **Fuente.** Ficha 1970 §8 y §12 (fila 4); verificación, filas 30 y C4. Junguito y Rincón (2004), Anexo 3 (base monetaria e IPC); Banco Mundial, Pink Sheet (café). Origen: ficha 1970 §12, fila 4 (verificada).
- **Métricas.** PIB por habitante: efecto de corto plazo ambiguo; sin estudio; pobreza: menos impuesto inflacionario sobre los hogares pobres (sin dato); Gini: sin canal medido; informalidad: sin canal directo; deuda: sin cambio directo; crisis: inflación de 1973-74 (23,5 % y 26,0 %) menor; sin elasticidad: intervalo ancho (regla 5).

#### CF-1970-3 · tierra · «techo»

- **Pregunta.** ¿Y si no se hubiera firmado el Acuerdo de Chicoral y se hubiera aplicado la Ley 135 de 1961 con su criterio de explotación, cobrando el impuesto presuntivo agrícola desde 1973?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M1, M4, M6, M2.
- **Cambios.** `tierra`: Ley 4 de 1973 (criterio de «explotación adecuada» laxo) → Ley 135 de 1961 con el criterio anterior; compras y expropiaciones del INCORA sostenidas [años: 1972-1974 · unidad: regla en ADICO (M1) · hectáreas redistribuidas: sin dato]; `P.targetRevenue`: impuesto presuntivo agrícola aplazado y suspendido (1974) → cobrado desde 1973 con tarifas de 4 % a 10 % [años: 1973-1974 · unidad: regla · recaudo: sin dato].
- **Justificación.** El gremio cambió la regla por la vía política en lugar de saltársela. La reforma ya era marginal antes de 1972: hasta 1970 las compras del INCORA superaron a las expropiaciones. Sin magnitud calibrable: entra con intervalo ancho y calidad baja (regla 5).
- **Fuente.** Ficha 1970 §7, §9, §10 y §12 (fila 2); verificación, filas 13, 14, 21 y C2. DNP (1972), Programas sectoriales, cap. agropecuario (IGAC 1970); Morales Castro (2023), e-l@tina 21(83); Banco de la República, Notas editoriales (Gini rural 0,420 en 1971). Origen: ficha 1970 §12, fila 2.
- **Métricas.** PIB por habitante: ambiguo: productividad agraria frente a incertidumbre de la propiedad; pobreza: pobreza rural a la baja (sin dato); Gini: a la baja: 5,9 % de los predios tenía 72,3 % del área; magnitud sin dato; informalidad: sin canal (la formalización de la tierra no es la del trabajo); deuda: recaudo rural al alza (sin dato); crisis: conflicto agrario: dirección incierta (tomas de tierras de la ANUC).

#### CF-1970-4 · financiero · «techo»

- **Pregunta.** ¿Y si no hubiera existido el sistema de valor constante (UPAC), o se hubiera acompañado de un subsidio focalizado a vivienda popular?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M2. **No se puede correr hoy:** requiere D8: sector financiero; mecanismo nuevo ahorroVivienda.
- **Cambios.** `ahorroVivienda`: captaciones de $3.412 millones (dic-1973) y $6.388 millones (dic-1974), pesos constantes de dic-1972 → 0 [años: 1972-1974 · unidad: ahorro indexado hacia construcción · mecanismo nuevo; necesita un sector financiero (decisión D8)]; `transfers`: sin subsidio a vivienda popular → subsidio focalizado (monto sin dato) [años: 1972-1974 · unidad: fracción del PIB · variante con subsidio].
- **Justificación.** Rango del efecto en el crecimiento: 0 (la construcción siguió en ≈ 3,6 % del PIB «a pesar de los auges») a −1,6 puntos por año, que aplica «una cuarta parte del crecimiento» de un estudio de Buckley que no se pudo consultar [no verificado]. El UPAC no atendía a quienes ganaban el mínimo.
- **Fuente.** Ficha 1970 §11 y §12 (fila 3); verificación, filas 8, 20 y 28. Currie (1993), Cuadernos de Economía 18-19; Caballero Argáez (1986), p. 119; Asobancaria e ICAV (1987), Cuadro 2. Origen: ficha 1970 §12, fila 3 (alto no verificado).
- **Métricas.** PIB por habitante: 0 a −1,6 puntos por año sin UPAC (el alto, no verificado); pobreza: efecto casi nulo en el decil más pobre; con subsidio, más cobertura; Gini: sin canal medido para el UPAC; los subsidios de vivienda son neutros o regresivos en términos absolutos (12-30 % al grupo de menos de USD 4 al día en 2010-2014; CEQ, brecha 01); informalidad: menos empleo de construcción en 1973-74 (sin cifra); deuda: el subsidio sube el gasto; crisis: sin canal.

### 3.2 · 1974-1978 · «Para Cerrar la Brecha»

> Ficha: `investigacion/pnd/1974-para-cerrar-la-brecha.md` · capa pública · M9: no aplica (antes de 2010)

**Lectura.** Estabilizó el fisco (déficit del GNC de 1,2 % a superávit de 0,3 % del PIB; deuda de 15,9 % a 7,6 %, en buena parte por la inflación) y acumuló reservas, pero no alcanzó las metas sociales. La restricción del gasto y el desgaste de la reforma tributaria (inflación sin indexación y Ley 49 de 1975) coincidieron con una bonanza cafetera, y otra ilegal, que inundó de divisas una economía que quería bajar la inflación.

**Línea base: contexto.**

- *Commodities* (índice real, 2000 = 100; entre paréntesis, veces la media de 1970-2025): café 478 (2,35), petróleo 122 (0,87), carbón 302 (1,34), oro 164 (0,69).
- *Tasa mundial:* fondos federales 6,2 % (−1,4 % real); bono a 10 años 7,8 %.
- *Conflicto:* homicidios por 100 mil: 20,2; coca: sin dato; desplazamiento: sin dato; secuestros (CNMH): 34 víctimas por año.
- *Instituciones:* WGI sin dato (empieza en 1996); IPC de Transparencia: sin dato; capacidad estatal (Hanson y Sigman): −0,16 (1970) y −0,07 (1980).
- *Confianza:* sin dato (no hay encuesta nacional abierta antes de 1996; T09).
- *Gobernabilidad y favorabilidad:* coalición en el Senado 92,0 % al iniciar y 92,0 % a mitad; partido del presidente 58,9 %. F por la regla: alta (coalición de 92,0 % del Senado); F en la tabla de T06: alta (sin cuantificar); G (juicio de T06): media. Aprobación (EAD): sin dato; ministros de Hacienda: 3; emergencias declaradas: 1. Con una regla única (brecha 07): R1, partido propio, alta; R2, partidos con ministro en los 90 primeros días, 92,0 % (alta); R3, techo documentado, 92,0 % (alta); robusta. Detalle: PL + PC.
- *Clima:* meses de El Niño: 11 de 48; de La Niña: 18.
- *Choques exógenos:* Bonanza cafetera 1975-77 por las heladas de Brasil: US$1.207 millones de 1975 sobre el nivel normal; términos de intercambio +60,5 % (1976) y −20,9 % (1978); Recesión de la OCDE y primer choque petrolero: PIB +2,3 % en 1975.
- *Choques semiendógenos (canal de la política interna):* Exportaciones ilegales (marihuana y cocaína): sin cifra verificada; responden a la aplicación interna de la ley; Presión antidrogas de EE. UU. (solo fuente secundaria).
- *Decisiones propias:* Ajuste «vía reservas y no vía tipo de cambio» (1976-77); Reforma tributaria por emergencia (1974) y su reversión parcial (Ley 49 de 1975); Reparto de la bonanza: 89 % al sector cafetero y 11 % al gobierno; Liberalización financiera (1974).
- *Métricas base:* PIB por habitante 2,62 % anual (USD 2.969 de 2015); pobreza con USD 8,30: sin dato; pobreza nacional: sin serie oficial; Gini: s. d.; informalidad: sin dato; deuda del GNC: 5,8 % del PIB; balance del GNC: 0,17 % del PIB; servicio de la deuda externa: 13,1 % de las exportaciones; años de caída del PIB por habitante: ninguno; crisis: sin crisis fiscal abierta.

**Línea base: palancas efectivas promedio.**

| Palanca | Valor | Tipo | Nota y fuente |
|---|---|---|---|
| `corpTax` | 0,4 (40,0 %) | estimación | Tarifa única hacia la que apuntaba la reforma de 1974 para las sociedades anónimas («pasos hacia una tarifa única del 40 %»); tarifa efectiva sin dato. Fuente: Ficha 1974 §3; D5 reformas_tributarias_1970_2026 (1974). |
| `vat` | s. d. | sin dato | La reforma de 1974 trajo un «IVA más amplio»; la tarifa general no está en las fuentes del repositorio. Fuente: Ficha 1974 §3. |
| `payrollTax` | s. d. | sin dato | Sin serie de costos no salariales antes de 1980. Fuente: T05 P3. |
| `P.nonWageCost` | s. d. | sin dato | Sin serie antes de 1980. Fuente: T05 P3. |
| `royalty` | s. d. | sin dato | Tarifa efectiva sin serie en el repositorio (regímenes legales por verificar). Base: rentas de recursos naturales de 3,5 % del PIB (WDI NY.GDP.TOTL.RT.ZS). Fuente: D1. |
| `tariff` | s. d. | sin dato | Sin promedio; régimen de sustitución de importaciones con licencias (ficha 1974 §1) Fuente: Fichas de plan. |
| `regulation` | s. d. | sin dato | Índice del modelo sin equivalencia medida. WGI empieza en 1996. Fuente: D1 (WGI RQ.EST); src/config.js. |
| `competition` | s. d. | sin dato | Presupuesto de la autoridad de competencia sin dato en el repositorio. Fuente: src/config.js. |
| `minWage` | s. d. | sin dato | Sin cociente mínimo / salario de mercado en el repositorio. Fuente: D3 salario_minimo_*; WDI NY.GDP.PCAP.CN. |
| `transfers` | s. d. | sin dato | Sin serie de transferencias a hogares. Fuente: T03. |
| `infra` | 0,0268 (2,7 %) | proxy | Formación bruta de capital fijo del gobierno general (base 1975); incluye edificios y equipo, no solo infraestructura; las tres bases no empalman. Fuente: D3 inversion_fbkf_gobierno_general_*. |
| `education` | s. d. | sin dato | Sin dato del WDI para el periodo. Fuente: WDI SE.XPD.TOTL.GD.ZS. |
| `security` | 0,0156 (1,6 %) | proxy | Gasto militar (SIPRI vía WDI) como proxy; la palanca del zoom es «policía y justicia» y la cobertura de la Policía en la serie no está confirmada. Fuente: WDI MS.MIL.XPND.GD.ZS. |
| `health` | s. d. | sin dato | Serie del WDI desde 2000. Fuente: WDI SH.XPD.GHED.GD.ZS. |
| `fire` | s. d. | sin dato | Gasto en bomberos y gestión del riesgo sin dato. Fuente: src/config.js. |
| `enforcement` | s. d. | sin dato | Presupuesto de la DIAN sin dato en el repositorio. Fuente: T03 P5; src/config.js. |
| `monetization` | s. d. | sin dato | Régimen de financiación con emisión (1976-1991); magnitud en % del PIB sin dato. Fuente: T03 P7; ficha 1978 §12. |
| `P.targetRevenue` | 0,0639 (6,4 %) | dato | Serie compuesta de D3 (base 2015 del PIB). Junguito y Rincón (base 1975) dan niveles mayores en los setenta. config.js usa 0,225 como ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos»): fijar la cobertura antes de re-anclar. Fuente: D3 gnc_ingresos_tributarios_pib_compuesta. |
| `P.initialDebtGDP` | 0,1193 (11,9 %) | dato | Valor de 1974 (serie compuesta de D3). Fuente: D3 gnc_deuda_bruta_pib_compuesta. |
| `rigidez` | s. d. | sin dato | Situado fiscal de 15 % desde 1975; Ley 43 de 1975 (nacionaliza la educación). Fuente: Ficha 1974 §9; ficha 1978 §2. |

**Lo prometido, en palancas.** Pasar del modelo de sustitución de importaciones a un crecimiento balanceado con más campo y exportaciones; reforma tributaria redistributiva; PAN y DRI; política para el 50 % más pobre; estabilización basada en reducir el déficit. Sin metas numéricas de crecimiento, empleo ni pobreza.

- `corpTax`: pasos hacia una tarifa única de 40 % para sociedades anónimas; renta presuntiva de 8 % del patrimonio líquido; ganancias ocasionales.
- `vat`: IVA más amplio.
- `infra`: inversión del GNC de $11.145 millones (1975) a $19.465 millones (1978), es decir de 2,75 % a 2,14 % del PIB por la inflación (cálculo de la ficha).
- `transfers`: PAN de $12.829 millones (1976-80); DRI de $10.565 millones (59 % con crédito externo).
- `education`: gasto educativo hasta 25 % del presupuesto nacional; 32.000 aulas.
- `monetization`: estabilización basada en la disminución del déficit fiscal.
- Fuente: Ficha 1974 §1, §3 y §5 (DNP 1975, Aspectos financieros, Cuadros 1 a 4).

**Contrafactuales.**

#### CF-1974-1 · ahorro bonanza · «techo»

- **Pregunta.** ¿Y si se hubiera esterilizado todo el excedente público y gremial de la bonanza cafetera?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M1, M2.
- **Cambios.** `ahorroBonanza`: 11 % de la bonanza como ingreso público; más de 74 % de los recursos adicionales del Fondo del Café en Títulos Canjeables → 100 % del 36 % que recibieron gremio y gobierno (US$435 millones de 1975) [años: 1976-1977 · unidad: fracción esterilizada · el adicional real es menor que US$435 millones porque el Fondo ya había congelado más de 74 % [no verificado cuánto]]; `monetization`: base monetaria +40,5 % (1976) y +49,4 % (1977) → menor en la parte esterilizada [años: 1976-1977 · unidad: crecimiento de la base].
- **Justificación.** El canal reservas → base → inflación está documentado (Berry y Thoumi; Jaramillo); la elasticidad de la inflación a la base no lo está: supuesto de modelo con intervalo ancho.
- **Fuente.** Ficha 1974 §5, §8 y §12 (fila 1); verificación, filas 7 y 13. Junguito y Rincón (2004), Anexo 3; Jaramillo (1979), Revista del Banco de la República (reservas +US$1.282 millones en 1976-77). Origen: ficha 1974 §12, fila 1 (corregida).
- **Métricas.** PIB por habitante: menos «mal holandés» en la manufactura (respaldo parcial; sin magnitud); pobreza: menos impuesto inflacionario (sin dato); Gini: sin canal medido; informalidad: sin canal directo; deuda: sin cambio directo: el ahorro queda en reservas o en un fondo; crisis: inflación de 25,7 % y 28,4 % (1976-77) menor; sin elasticidad.

#### CF-1974-2 · recaudo · «techo»

- **Pregunta.** ¿Y si se hubiera mantenido la carga tributaria de 1975 (8,7 % del PIB) en vez de dejarla caer a 8,5 / 8,0 / 8,2 %?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2, M1, M6.
- **Cambios.** `P.targetRevenue`: 0,085 / 0,08 / 0,082 → 0,087 [años: 1976-1978 · unidad: carga tributaria del GNC / PIB (base de Junguito y Rincón) · +0,002 / +0,007 / +0,005]; `estabilidadReglas`: Ley 49 de 1975 revierte parte de la reforma; renta presuntiva y avalúos sin indexar → sin la Ley 49; renta presuntiva y avalúos indexados a la inflación [años: 1976-1978 · unidad: regla (M1)].
- **Justificación.** Suma +$1.065 / +$5.012 / +$4.547 millones corrientes (≈ $10.600 millones), cerca de 103 % del costo programado del PAN en 1976-78 ($10.339 millones). El 8,7 % de 1975 pudo incluir ingresos transitorios (amnistía) [no verificado].
- **Fuente.** Ficha 1974 §4, §5 y §12 (fila 2); verificación, filas 2 y 14. Junguito y Rincón (2004), Anexo 3; Banco Mundial (PIB nominal); DNP (1975), Cuadro 2. Origen: ficha 1974 §12, fila 2 (corregida).
- **Métricas.** PIB por habitante: dinámica de M2; sin estudio; pobreza: si financia el PAN completo, más cobertura alimentaria (sin elasticidad); Gini: sin canal medido; informalidad: sin canal directo; deuda: ≈ 1,4 puntos-año menos de déficit en 1976-78 (contabilidad); crisis: sin canal.

#### CF-1974-3 · ejecucion · «techo»

- **Pregunta.** ¿Y si el plan hubiera fijado la inversión del GNC en 2,75 % del PIB (nivel de 1975) en vez de en pesos corrientes?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2, M3.
- **Cambios.** `infra`: 0,0237 / 0,0216 / 0,0214 → 0,0275 [años: 1976-1978 · unidad: inversión del GNC / PIB · +$2.033 / +$4.254 / +$5.556 millones (≈ +25 % sobre lo planeado)]; `ejecucion`: sin dato → 0,93 [años: 1976-1978 · unidad: fracción de lo apropiado · el 93 % es el supuesto del plan solo para 1976; aquí se extiende].
- **Justificación.** El cuadro del plan, en pesos corrientes con inflación de 20-30 %, preveía un GNC que se encogía. Sin más recaudo el balance habría quedado en ≈ +0,2 / −0,1 / −0,3 % del PIB: se corre junto con CF-1974-2 o con déficit.
- **Fuente.** Ficha 1974 §5 y §12 (fila 3); verificación, filas 3, 15 y K5. DNP (1975), Aspectos financieros, Cuadro 1; Banco Mundial; Junguito y Rincón (2004). Origen: ficha 1974 §12, fila 3 (corregida).
- **Métricas.** PIB por habitante: más capital público; elasticidad del producto al capital público 0,083-0,122 (peldaño 3, Bom y Ligthart vía T08 P8); pobreza: más aulas, DRI y acueductos (sin elasticidad); Gini: sin canal medido; informalidad: sin canal directo; deuda: si va solo, el superávit acumulado de ≈ $9.500 millones de 1976-78 se vuelve un déficit de ≈ $2.300 millones (balance de ≈ +0,2 / −0,1 / −0,3 % del PIB); crisis: sin canal.

#### CF-1974-4 · ejecucion · «techo»

- **Pregunta.** ¿Y si el DRI hubiera llegado a sus 83.000 beneficiarios directos?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M4.
- **Cambios.** `ejecucion`: 18.833 → 83.000 [años: 1976-1978 · unidad: beneficiarios directos del DRI · ×4,4; variante proporcional al calendario de gasto (66,9 % en 1976-78): ≈ 55.500 (×2,9)]; `capacidadTerritorial`: 13 entidades ejecutoras sin un solo responsable → un responsable y crédito según capacidad productiva [años: 1976-1978 · unidad: regla].
- **Justificación.** El horizonte de la meta no está precisado [no verificado] y la cobertura dependía de capacidad operativa y cartera vencida (estudio de 89 veredas). Efecto distributivo acotado: 83.000 es 8,3 % de cerca de 1 millón de minifundistas.
- **Fuente.** Ficha 1974 §4, §6 y §12 (fila 4); verificación, filas 5, 16 y K3. Nitsch (fuente [15] de la ficha); DNP (1975), Cuadro 3. Origen: ficha 1974 §12, fila 4 (corregida).
- **Métricas.** PIB por habitante: sin canal medido; pobreza: pobreza rural a la baja (sin elasticidad); Gini: improbable que mueva el Gini nacional (inferencia); informalidad: sin canal; deuda: sin cambio si se reasigna el gasto programado; crisis: sin canal.

### 3.3 · 1978-1982 · «Plan de Integración Nacional (PIN)»

> Ficha: `investigacion/pnd/1978-plan-de-integracion-nacional.md` · capa pública · M9: no aplica (antes de 2010)

**Lectura.** Un programa grande de inversión (USD 13.966 millones, ≈ 10 % del PIB de un año; 42,5 % externo) financiado con crédito externo y utilidades cambiarias, sin recaudo nuevo. La inversión pública se recuperó, pero el déficit del SPNF pasó de 1,1 % a 6,8 % del PIB, el servicio de la deuda de 12,1 % a 30,5 % de las exportaciones y la inversión privada cayó 25,3 %.

**Línea base: contexto.**

- *Commodities* (índice real, 2000 = 100; entre paréntesis, veces la media de 1970-2025): café 370 (1,82), petróleo 242 (1,73), carbón 332 (1,47), oro 310 (1,30).
- *Tasa mundial:* fondos federales 13,2 % (2,5 % real); bono a 10 años 11,7 %.
- *Conflicto:* homicidios por 100 mil: 35,2; coca: sin dato; desplazamiento: sin dato; secuestros (CNMH): 120 víctimas por año.
- *Instituciones:* WGI sin dato (empieza en 1996); IPC de Transparencia: sin dato; capacidad estatal (Hanson y Sigman): −0,07 (1980).
- *Confianza:* sin dato (no hay encuesta nacional abierta antes de 1996; T09).
- *Gobernabilidad y favorabilidad:* coalición en el Senado 99,1 % al iniciar y 99,1 % a mitad; partido del presidente 55,4 %. F por la regla: alta (coalición de 99,1 % del Senado); F en la tabla de T06: alta; G (juicio de T06): media. Aprobación (EAD): sin dato; ministros de Hacienda: 2; emergencias declaradas: 0. Con una regla única (brecha 07): R1, partido propio, alta; R2, partidos con ministro en los 90 primeros días, 99,1 % (alta); R3, techo documentado, 99,1 % (alta); robusta. Detalle: PL + PC.
- *Clima:* meses de El Niño: 3 de 48; de La Niña: 0.
- *Choques exógenos:* Fin de la bonanza cafetera y caída de las exportaciones (bienes: US$3.924 a 2.916 millones en 1980-81); Alza de la tasa de la Reserva Federal (fondos federales de 5,0 % en 1976 a 16,4 % en 1981) y recesión mundial (PIB mundial +0,3 % en 1982); Segundo choque petrolero (1979), con Colombia importadora neta.
- *Choques semiendógenos (canal de la política interna):* Cierre del crédito externo tras la crisis mexicana (ago-1982): depende del endeudamiento acumulado; Economía ilegal de divisas («ventanilla siniestra»): depende del control cambiario interno.
- *Decisiones propias:* Financiar el plan con crédito externo y utilidades de la cuenta especial de cambios; Ley 20 de 1979 (reduce la base tributaria); Adiciones presupuestales sin tope (114 % del presupuesto de inversión aprobado en 1979); Política monetaria contractiva frente a un fisco expansivo.
- *Métricas base:* PIB por habitante 0,84 % anual (USD 3.274 de 2015); pobreza con USD 8,30: 65,3 %; pobreza nacional: sin serie nacional; Gini: s. d.; informalidad: sin dato; deuda del GNC: 6,7 % del PIB; balance del GNC: −1,77 % del PIB; servicio de la deuda externa: 21,2 % de las exportaciones; años de caída del PIB por habitante: 1981, 1982; crisis: déficit del SPNF de 1,1 % a 6,8 % del PIB; servicio de la deuda de 12,1 % a 30,5 % de las exportaciones.

**Línea base: palancas efectivas promedio.**

| Palanca | Valor | Tipo | Nota y fuente |
|---|---|---|---|
| `corpTax` | 0,4 (40,0 %) | estimación | Sin cambio de tarifa documentado desde la reforma de 1974; la Ley 20 de 1979 redujo la base. Fuente: D5 (1974); ficha 1978 §12, fila 3. |
| `vat` | s. d. | sin dato | Impuesto a las ventas; tarifa general sin dato. Recaudo de IVA y ventas: 2,1 % del PIB en 1980. Fuente: DIAN vía T03 P5. |
| `payrollTax` | 0,09 (9,0 %) | estimación | Valor de config.js (SENA, ICBF y cajas); las tarifas históricas de cada parafiscal no están en el repositorio. Fuente: src/config.js; T05 P3; T10 P2. |
| `P.nonWageCost` | 0,306 (30,6 %) | estimación | Costo no salarial total ≈ 39,6 % (35,5-43,8 % del salario en 1980 según el riesgo laboral (punto medio)) menos payrollTax. config.js trae 0,35 + 0,09 = 0,44. Fuente: T05 P3 (Mondragón-Vélez, Peña y Wills 2010, Tabla A3; fuente [1] de T05). |
| `royalty` | s. d. | sin dato | Tarifa efectiva sin serie en el repositorio (regímenes legales por verificar). Base: rentas de recursos naturales de 4,0 % del PIB (WDI NY.GDP.TOTL.RT.ZS). Fuente: D1. |
| `tariff` | s. d. | sin dato | Sin promedio; la licencia previa se amplió en 1982-83 (ficha 1982) Fuente: Fichas de plan. |
| `regulation` | s. d. | sin dato | Índice del modelo sin equivalencia medida. WGI empieza en 1996. Fuente: D1 (WGI RQ.EST); src/config.js. |
| `competition` | s. d. | sin dato | Presupuesto de la autoridad de competencia sin dato en el repositorio. Fuente: src/config.js. |
| `minWage` | s. d. | sin dato | Sin cociente mínimo / salario de mercado en el repositorio. Proxy de tendencia: mínimo anual / PIB por habitante = 0,893 (en 2019: 0,468). Fuente: D3 salario_minimo_*; WDI NY.GDP.PCAP.CN. |
| `transfers` | s. d. | sin dato | Sin serie de transferencias a hogares. Fuente: T03. |
| `infra` | 0,036 (3,6 %) | proxy | Formación bruta de capital fijo del gobierno general (base 1975); incluye edificios y equipo, no solo infraestructura; las tres bases no empalman. Fuente: D3 inversion_fbkf_gobierno_general_*. |
| `education` | 0,0203 (2,0 %) | dato | Gasto público en educación. Fuente: WDI SE.XPD.TOTL.GD.ZS. |
| `security` | 0,0174 (1,7 %) | proxy | Gasto militar (SIPRI vía WDI) como proxy; la palanca del zoom es «policía y justicia» y la cobertura de la Policía en la serie no está confirmada. Fuente: WDI MS.MIL.XPND.GD.ZS. |
| `health` | s. d. | sin dato | Serie del WDI desde 2000. Fuente: WDI SH.XPD.GHED.GD.ZS. |
| `fire` | s. d. | sin dato | Gasto en bomberos y gestión del riesgo sin dato. Fuente: src/config.js. |
| `enforcement` | s. d. | sin dato | Presupuesto de la DIAN sin dato en el repositorio. Fuente: T03 P5; src/config.js. |
| `monetization` | s. d. | sin dato | Régimen de financiación con emisión (1976-1991); magnitud en % del PIB sin dato. El efecto monetario del déficit consolidado absorbió 89 % (1980) y 125 % (1981) de la expansión de la base. Fuente: T03 P7; ficha 1978 §12. |
| `P.targetRevenue` | 0,0524 (5,2 %) | dato | Serie compuesta de D3 (base 2015 del PIB). Junguito y Rincón (base 1975) dan niveles mayores en los setenta. config.js usa 0,225 como ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos»): fijar la cobertura antes de re-anclar. Fuente: D3 gnc_ingresos_tributarios_pib_compuesta. |
| `P.initialDebtGDP` | 0,0583 (5,8 %) | dato | Valor de 1978 (serie compuesta de D3). Fuente: D3 gnc_deuda_bruta_pib_compuesta. |
| `rigidez` | s. d. | sin dato | Rentas de destinación específica distintas de las transferencias ≈ la mitad de los impuestos nacionales. Fuente: Junguito y Rincón vía ficha 1978 §12. |

**Lo prometido, en palancas.** El problema es de políticas, no de recursos; aun así, un gran programa de inversión en transporte, comunicaciones, energía y minería, descentralización y una nueva estrategia social, sin recaudo nuevo.

- `infra`: programa de USD 13.966 millones en 1979-82 (≈ 10 % del PIB de un año; energía 38 %, transporte 20 %); inversión del GNC de ≈ 3,2 % (1978) a 3,8-4,1 % del PIB (metas 1980-82).
- `P.targetRevenue`: sin recaudo nuevo (el plan declara que no basa su programa en él).
- `monetization`: utilidades de la cuenta especial de cambios como ingreso.
- `rigidez`: descentralización económica y autonomía regional (sin cuantificar).
- Fuente: Ficha 1978 §1, §3 y §5 (DNP 1979; Wiesner 1979).

**Contrafactuales.**

#### CF-1978-1 · ahorro bonanza · «techo»

- **Pregunta.** ¿Y si la bonanza de 1976-79 se hubiera ahorrado y el PIN se hubiera financiado con tope de deuda?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M1, M2.
- **Cambios.** `ahorroBonanza`: 0 → 0,5 [años: 1979-1982 · unidad: fracción de las reservas de 1979 en un fondo · ≈ USD 2.000 de 4.105 millones]; `infra`: crédito externo del PIN de USD 5.938 millones → ≈ USD 3.000 millones; el programa se recorta en proporción [años: 1979-1982 · unidad: financiamiento externo del plan].
- **Justificación.** Deuda externa/INB de 1982 ≈ 24 % en vez de 27,7 % solo si ≈ USD 1.400 millones del recorte se hubieran desembolsado antes de 1982 [supuesto]; servicio/exportaciones ≈ 26-27 % en vez de 30,5 %. La caída del crecimiento por menor inversión (−0,3 a −0,5 puntos por año) es supuesto sin fuente.
- **Fuente.** Ficha 1978 §2, §5 y §12 (fila 1); verificación, filas 3, 5 y C8. Banco Mundial (DT.DOD.DECT.GN.ZS, DT.TDS.DECT.EX.ZS); Wiesner (1979); Berry, Thoumi y Zerda (reservas). Origen: ficha 1978 §12, fila 1 (corregida).
- **Métricas.** PIB por habitante: −0,3 a −0,5 puntos por año en 1980-82 por menor inversión (supuesto sin fuente); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: deuda externa/INB de 1982 ≈ 3,7 puntos menor (condicional al desembolso); crisis: servicio de la deuda ≈ 4 puntos de exportaciones menor; menos exposición al cierre de 1982.

#### CF-1978-2 · rigidez · «techo»

- **Pregunta.** ¿Y si la Misión Bird-Wiesner (1981) se hubiera adoptado en 1979-80?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M5, M1.
- **Cambios.** `rigidez`: rentas atadas ≈ la mitad de los impuestos nacionales; funcionamiento y transferencias +36,3 % nominal → funcionamiento y transferencias creciendo como la inversión (+25,9 % nominal) [años: 1980-1982 · unidad: regla presupuestal · el «0,5 → 0,4» de la ficha no está verificado]; `topeAdiciones`: sin tope (adiciones de 114 % del presupuesto de inversión en 1979) → tope legal (valor por fijar) [años: 1980-1982 · unidad: regla · mecanismo nuevo]; `gobernabilidad`: 0 → 1 [años: 1980 · unidad: probabilidad de aprobar la reforma presupuestal · en la realidad llegó en parte con la Ley 14 de 1983].
- **Justificación.** El gasto del GNC subió de 8,1 % a 9,9 % del PIB (1978-81). Contenerlo libera ≈ 0,9-1,8 puntos del PIB que podrían ir a inversión sin crédito externo; el déficit del GNC de 1981 bajaría de ≈ 2,8 % a ≈ 1-2 %.
- **Fuente.** Ficha 1978 §5, §9 y §12 (fila 2); verificación, filas 6, 8 y C3. Junguito y Rincón (2004); DNP (1979), Parte II. Origen: ficha 1978 §12, fila 2.
- **Métricas.** PIB por habitante: dinámica de M2; pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: 0,9-1,8 puntos del PIB menos de gasto o de deuda por año; crisis: menor déficit en la antesala de 1982.

#### CF-1978-3 · recaudo · «techo»

- **Pregunta.** ¿Y si se hubiera mantenido la base tributaria (sin la Ley 20 de 1979) y se hubiera adelantado el IVA a 1980?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2, M1, M6.
- **Cambios.** `P.targetRevenue`: 0,071 → 0,074 / 0,077 / 0,084 (bajo / central / alto) [años: 1980-1982 · unidad: ingresos corrientes del GNC netos de utilidades cambiarias / PIB · +0,3 / +0,6 / +1,3 puntos; parte de la caída es ciclo]; `vat`: impuesto a las ventas → IVA de 10 % desde 1980 (se adoptó en 1983) [años: 1980-1982 · unidad: fracción]; `estabilidadReglas`: Ley 20 de 1979 → sin la Ley 20 [años: 1979-1982 · unidad: regla (M1)].
- **Justificación.** El recaudo neto bajó de 8,4 % a 7,1 % del PIB (1978-81). Precedente: el ajuste de 1982-86 bajó el déficit del GNC de 3,6 % a 1,4 %. Junguito y Rincón ven la Ley 20 como un factor menor frente al bajo crecimiento.
- **Fuente.** Ficha 1978 §12 (fila 3); verificación, filas 8 y C9. Junguito y Rincón (2004). Origen: ficha 1978 §12, fila 3 (corregida).
- **Métricas.** PIB por habitante: dinámica de M2; pobreza: con la línea de USD 4 PPA de 2005, de −0,3 a +1,1 puntos según las exclusiones (CEQ: +1,1 en 2010; −0,3 en 2014, tras la reforma de 2012; brecha 01); Gini: ≈ 0 (±0,3 puntos): los impuestos indirectos netos de subsidios no mueven el Gini (CEQ 2010 y 2014; brecha 01); informalidad: sin canal directo; deuda: déficit del GNC de 1981 de ≈ 2,8 % a ≈ 1,5-2,5 %; crisis: menor necesidad de crédito externo y de esterilización.

#### CF-1978-4 · financiero · «techo»

- **Pregunta.** ¿Y si la política monetaria y la fiscal se hubieran coordinado sin desplazar al sector privado?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M2. **No se puede correr hoy:** requiere D8: sector financiero; mecanismo nuevo exclusionPrivada.
- **Cambios.** `exclusionPrivada`: efecto monetario del déficit consolidado = 89 % (1980) y 125 % (1981) de la expansión de la base → ≤ 50 % [años: 1980-1982 · unidad: fracción de la expansión de la base · mecanismo nuevo]; `monetization`: utilidades cambiarias = 55,0 % (1980) y 65,6 % (1981) del efecto monetario → 0 [años: 1980-1982 · unidad: fracción · dejan de usarse como ingreso].
- **Justificación.** La inversión privada cayó 25,3 % en tres años, sin separar la recesión; hay lecturas según las cuales la inversión responde poco a las tasas. La elasticidad de la inversión al efecto monetario es supuesto sin fuente.
- **Fuente.** Ficha 1978 §12 (fila 4); verificación, filas 9, 11 y C5. Clavijo (cuadros 7 y 8); Berry, Thoumi y Zerda; arquitectura §5.1 (pide sector financiero, decisión D8). Origen: ficha 1978 §12, fila 4.
- **Métricas.** PIB por habitante: +0,5 a +1,0 puntos por año en 1981-82 (supuesto sin fuente); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: depende de cómo se financie el menor efecto monetario; crisis: menos presión sobre tasas reales.

### 3.4 · 1982-1986 · «Cambio con Equidad»

> Ficha: `investigacion/pnd/1982-cambio-con-equidad.md` · capa pública · M9: no aplica (antes de 2010)

**Lectura.** Plan de intenciones con poca atadura presupuestal sobre un diagnóstico que subestimó el choque externo. La política real la hicieron los programas macro de 1983 (control de importaciones y devaluación), 1985 y 1986: el ajuste salió sin reestructuración forzosa de la deuda, pero el desempleo subió de 9,1 % a 14,0 % y la inversión pública cayó.

**Línea base: contexto.**

- *Commodities* (índice real, 2000 = 100; entre paréntesis, veces la media de 1970-2025): café 286 (1,41), petróleo 161 (1,15), carbón 228 (1,01), oro 220 (0,93).
- *Tasa mundial:* fondos federales 8,9 % (5,3 % real); bono a 10 años 10,9 %.
- *Conflicto:* homicidios por 100 mil: 40,6; coca: sin dato; desplazamiento: 25.337 personas por año; secuestros (CNMH): 268 víctimas por año.
- *Instituciones:* WGI sin dato (empieza en 1996); IPC de Transparencia: sin dato; capacidad estatal (Hanson y Sigman): −0,07 (1980).
- *Confianza:* sin dato (no hay encuesta nacional abierta antes de 1996; T09).
- *Gobernabilidad y favorabilidad:* coalición en el Senado sin dato al iniciar y sin dato a mitad; partido del presidente 43,0 %. F por la regla: media (piso con el partido propio, 43,0 %; coalición sin dato); F en la tabla de T06: media; G (juicio de T06): media. Aprobación (EAD): sin dato; ministros de Hacienda: 3; emergencias declaradas: 1. Con una regla única (brecha 07): R1, partido propio, media; R2, partidos con ministro en los 90 primeros días, 91,2 % (alta); R3, techo documentado, 98,2 % (alta); robusta en R2 y R3. Detalle: R2: PL + PC; R3: con el Nuevo Liberalismo.
- *Clima:* meses de El Niño: 11 de 48; de La Niña: 14.
- *Choques exógenos:* Recesión mundial y tasas altas (1980-83): PIB mundial +0,3 % en 1982; Caída del café y de los términos de intercambio: ≈ USD 1.000 millones menos de café y exportaciones menores entre 1980 y 1982.
- *Choques semiendógenos (canal de la política interna):* Cierre del crédito voluntario tras la moratoria mexicana: la cuenta de capital bajó de USD 2.235 millones (1982) a 944 (1984); Devaluaciones de Venezuela y Ecuador (1983): mercados de frontera; Condicionalidad del FMI y de la banca (monitoría desde 1984).
- *Decisiones propias:* Atraso cambiario heredado: tipo de cambio real 27,4 % por debajo del de 1975 (1983); Reforma tributaria por emergencia declarada inexequible (feb-1983); Ley 12 de 1986: cesión de IVA a los municipios sin reasignar funciones; Apertura política con tregua (1984) sin protección a la Unión Patriótica.
- *Métricas base:* PIB por habitante 1,19 % anual (USD 3.297 de 2015); pobreza con USD 8,30: sin dato; pobreza nacional: NBI 45,6 % (1985, censo); línea alta del Banco Mundial ≈ 80 % (1978) y 65 % (1988), no comparable; Gini: s. d.; informalidad: ≈ 52 % (1984-1996, 11-13 ciudades; T05); deuda del GNC: 15,5 % del PIB; balance del GNC: −1,94 % del PIB; servicio de la deuda externa: 36,9 % de las exportaciones; años de caída del PIB por habitante: 1983; crisis: cierre del crédito voluntario; ajuste sin reestructuración forzosa.

**Línea base: palancas efectivas promedio.**

| Palanca | Valor | Tipo | Nota y fuente |
|---|---|---|---|
| `corpTax` | 0,4 (40,0 %) | estimación | Hasta la Ley 75 de 1986, que la unificó en 30 % para sociedades. Fuente: D5 (1986). |
| `vat` | 0,1 (10,0 %) | dato | IVA con tarifa única de 10 % desde 1983; minorista desde abril de 1984. Fuente: D5 (1983); ficha 1982 §4. |
| `payrollTax` | 0,09 (9,0 %) | estimación | Valor de config.js (SENA, ICBF y cajas); las tarifas históricas de cada parafiscal no están en el repositorio. Fuente: src/config.js; T05 P3; T10 P2. |
| `P.nonWageCost` | 0,365 (36,5 %) | estimación | Costo no salarial total ≈ 45,5 % (≈ 45,5 % (1984) y 38,5-46,8 % (1985)) menos payrollTax. config.js trae 0,35 + 0,09 = 0,44. Fuente: T05 P3 (Mondragón-Vélez, Peña y Wills 2010, Tabla A3; fuente [1] de T05). |
| `royalty` | s. d. | sin dato | Tarifa efectiva sin serie en el repositorio (regímenes legales por verificar). Base: rentas de recursos naturales de 3,5 % del PIB (WDI NY.GDP.TOTL.RT.ZS). Fuente: D1. |
| `tariff` | s. d. | sin dato | Sin promedio; 83 % de las posiciones con licencia previa y sobretasa de 8 % a las importaciones (1983-84; ficha 1982 §5 y §12) Fuente: Fichas de plan. |
| `regulation` | s. d. | sin dato | Índice del modelo sin equivalencia medida. WGI empieza en 1996. Fuente: D1 (WGI RQ.EST); src/config.js. |
| `competition` | s. d. | sin dato | Presupuesto de la autoridad de competencia sin dato en el repositorio. Fuente: src/config.js. |
| `minWage` | s. d. | sin dato | Sin cociente mínimo / salario de mercado en el repositorio. Proxy de tendencia: mínimo anual / PIB por habitante = 0,951 (en 2019: 0,468). Salario mínimo real: $931.893 de 2025 por mes (D3). Fuente: D3 salario_minimo_*; WDI NY.GDP.PCAP.CN. |
| `transfers` | s. d. | sin dato | Sin serie de transferencias a hogares. Fuente: T03. |
| `infra` | 0,0323 (3,2 %) | proxy | Formación bruta de capital fijo del gobierno general (base 1975); incluye edificios y equipo, no solo infraestructura; las tres bases no empalman. Fuente: D3 inversion_fbkf_gobierno_general_*. |
| `education` | 0,0286 (2,9 %) | dato | Gasto público en educación. Fuente: WDI SE.XPD.TOTL.GD.ZS. |
| `security` | 0,0214 (2,1 %) | proxy | Gasto militar (SIPRI vía WDI) como proxy; la palanca del zoom es «policía y justicia» y la cobertura de la Policía en la serie no está confirmada. Fuente: WDI MS.MIL.XPND.GD.ZS. |
| `health` | s. d. | sin dato | Serie del WDI desde 2000. Fuente: WDI SH.XPD.GHED.GD.ZS. |
| `fire` | s. d. | sin dato | Gasto en bomberos y gestión del riesgo sin dato. Fuente: src/config.js. |
| `enforcement` | s. d. | sin dato | Presupuesto de la DIAN sin dato en el repositorio. Fuente: T03 P5; src/config.js. |
| `monetization` | s. d. | sin dato | Régimen de financiación con emisión (1976-1991); magnitud en % del PIB sin dato. Fuente: T03 P7; ficha 1978 §12. |
| `P.targetRevenue` | 0,0552 (5,5 %) | dato | Serie compuesta de D3 (base 2015 del PIB). Junguito y Rincón (base 1975) dan niveles mayores en los setenta. config.js usa 0,225 como ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos»): fijar la cobertura antes de re-anclar. Fuente: D3 gnc_ingresos_tributarios_pib_compuesta. |
| `P.initialDebtGDP` | 0,0668 (6,7 %) | dato | Valor de 1982 (serie compuesta de D3). Fuente: D3 gnc_deuda_bruta_pib_compuesta. |
| `rigidez` | 0,52 (52,0 %) | dato | Según el plan; no es fracción del gasto. Fuente: Ficha 1982 §5. |

**Lo prometido, en palancas.** Reactivar con estabilidad de precios usando la vivienda popular como motor, protección arancelaria, crédito de fomento y concertación de precios y salarios; consolidar el ahorro público; «ordenar el cambio social» con medidas sobre todo administrativas. El plan no asigna gasto.

- `infra`: inversión del nivel nacional de 8,5 % a 9,6 % del PIB (+7 % real anual); 400.000 soluciones de vivienda por COP 515.200 millones (73 % de los programas cuantificados).
- `tariff`: arancel +20 %, licencia previa y compras oficiales nacionales.
- `vat`: IVA en lugar del impuesto a las ventas; elasticidad de la renta de 1,30 a 1,50.
- `rigidez`: 52 % del ahorro propio de la Nación a departamentos y municipios.
- `security`: Plan Nacional de Rehabilitación de COP 68.200 millones en 131 municipios; Ley 35 de 1982 de amnistía.
- *Metas de resultado y fiscales:* déficit del GNC de 3,5 % a menos de 2 % del PIB; servicio de la deuda por debajo de 25 % de los ingresos de divisas.
- Fuente: Ficha 1982 §1, §3, §4 y §5 (DNP 1983).

**Contrafactuales.**

#### CF-1982-1 · comercio cambio · «techo»

- **Pregunta.** ¿Y si el ajuste externo de abril de 1983 se hubiera hecho desde 1981-82?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M2, M1.
- **Cambios.** `tariff`: licencia previa parcial (1982) → 83 % de las posiciones con licencia y sobretasa de 8 % desde 1982 [años: 1982-1983 · unidad: régimen de importaciones]; `tipoCambioReal`: 27,4 % por debajo del de 1975 → devaluación nominal de 25-30 % anual desde 1982 [años: 1982-1983 · unidad: tipo de cambio real · mecanismo nuevo (no es palanca del zoom)].
- **Justificación.** Solo el techo tiene fuente: entre 1982 y 1984 el déficit comercial mejoró USD 1.700 millones. El extremo bajo (0,5 mil millones) y los efectos en reservas y PIB (+0,5 a +1,0 puntos en 1982-83) son supuestos [no verificado].
- **Fuente.** Ficha 1982 §8 y §12 (fila 1); verificación, fila 18. Ocampo y Lora; Muñoz y Gaviria (fuentes [8] y [9] de la ficha). Origen: ficha 1982 §12, fila 1 (confianza baja).
- **Métricas.** PIB por habitante: +0,5 a +1,0 puntos en 1982-83 por sustitución de importaciones [no verificado]; pobreza: la devaluación sube precios (efecto en contra, sin dato); Gini: sin canal medido; informalidad: sin canal directo; deuda: deuda externa menor si sube la balanza; crisis: reservas de fin de 1983 entre USD 0,5 y 1,7 mil millones más altas [no verificado].

#### CF-1982-2 · gobernabilidad reglas · «techo»

- **Pregunta.** ¿Y si la reforma tributaria y el IVA minorista hubieran regido desde abril de 1983, aprobados por ley ordinaria y no por emergencia?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M2, M5, M1.
- **Cambios.** `vat`: IVA minorista desde abr-1984 → desde abr-1983 [años: 1983-1984 · unidad: fecha de vigencia de la base ampliada]; `estabilidadReglas`: reforma por emergencia, inexequible en feb-1983 → reforma por ley ordinaria [años: 1983 · unidad: regla (M1)]; `gobernabilidad`: trámite de emergencia → aprobación en el Congreso con costo moderado (probabilidad central 0,65 de T06) [años: 1983 · unidad: probabilidad de aprobar].
- **Justificación.** La magnitud (déficit del GNC 0,5-1,0 puntos menor en 1983-84) es estimación propia sin fuente: entra con intervalo ancho. La caída de 4,0 % a 1,4 % en 1984-85 mezcla IVA, Ley 50 de 1985, congelación salarial y recorte de inversión.
- **Fuente.** Ficha 1982 §5 y §12 (fila 2); verificación, fila 19. Junguito y Rincón (2004); Ocampo y Lora (Fedesarrollo). T06 P12 (probabilidad de aprobar una tributaria: 0,50-0,65-0,75). Origen: ficha 1982 §12, fila 2 (confianza baja).
- **Métricas.** PIB por habitante: dinámica de M2; pobreza: con la línea de USD 4 PPA de 2005, de −0,3 a +1,1 puntos según las exclusiones (CEQ: +1,1 en 2010; −0,3 en 2014, tras la reforma de 2012; brecha 01); Gini: ≈ 0 (±0,3 puntos): los impuestos indirectos netos de subsidios no mueven el Gini (CEQ 2010 y 2014; brecha 01); informalidad: sin canal directo; deuda: déficit del GNC de 1983-84 menor en 0,5-1,0 puntos [no verificado]; crisis: menos emisión y deuda en 1983-84.

#### CF-1982-3 · rigidez · «techo»

- **Pregunta.** ¿Y si un estatuto presupuestal hubiera eliminado los auxilios y bajado de 52 % a 40 % la parte del ahorro propio de la Nación comprometida con los territorios?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M5.
- **Cambios.** `rigidez`: 0,52 → 0,4 [años: 1983-1986 · unidad: fracción del ahorro propio de la Nación comprometida con transferencias territoriales · el 40 % es supuesto]; `fuga`: auxilios parlamentarios → sin auxilios [años: 1983-1986 · unidad: regla · magnitud de la fuga: sin dato].
- **Justificación.** Libera ≈ COP 107 mil millones corrientes de 1983-86 (0,12 × 890), 6,7 % de la inversión nacional prevista (COP 1.589 mil millones).
- **Fuente.** Ficha 1982 §5 y §12 (fila 3); verificación, fila 20 (aritmética verificada). DNP (1983), capítulo de financiamiento del plan; Junguito y Rincón (2004). Origen: ficha 1982 §12, fila 3 (verificada).
- **Métricas.** PIB por habitante: +6,7 % de inversión nacional (dinámica de M2); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: sin cambio si se reasigna a inversión; crisis: sin canal.

#### CF-1982-4 · conflicto seguridad · «techo»

- **Pregunta.** ¿Y si la tregua de 1984 se hubiera sostenido, con el PNR financiado al 100 % y protección a la Unión Patriótica, y los homicidios se hubieran quedado en el nivel de 1983-86?
- **Etiqueta y peldaño.** «techo», peldaño 5 (antes «efecto», peldaño 2; brecha 03). **Módulos:** M4, M2, M5.
- **Cambios.** `conflicto`: homicidios de 40,6 (1983-86) a 63,7 por 100 mil (1987-90), promedios de los años con dato en D3 → ≈ 40 por 100 mil sostenido [años: 1987-1990 · unidad: tasa de homicidios · dosis supuesta; respuesta sin identificar (brecha 03)]; `security`: PNR sin ejecución verificada → PNR al 100 % (COP 68.200 millones en 1983-86) más protección y justicia en las zonas de la UP [años: 1983-1990 · unidad: gasto].
- **Justificación.** Techo, no efecto (brecha 03): la elasticidad de la PTF a los homicidios de 0,02-0,04-0,08 sale de una regresión en niveles de series I(1) del documento de trabajo de 2001 (Cárdenas, CID WP 83, p. 14), que el autor llama «indicación parcial» y que no está en la versión publicada de 2007; el rango ×0,5 y ×2 es una convención, no un intervalo. Con ln(63,7/40) ≈ 0,47, la PTF de 1987-90 sería 0,9 / 1,9 / 3,7 % mayor como techo (cálculo propio). La regla micro de la brecha 03 (plantas manufactureras de Rozo 2018, con la fe de erratas de 2026) da un piso de ≈ 0,5 % del producto (central) a 0,9 % (alto) para ese cambio, y su intervalo incluye el cero. La dosis (que la tregua se sostuviera) es supuesto, y las víctimas de la UP vienen de fuentes no comparables.
- **Procedencia.** Cárdenas (2001) deja de ser ancla y pasa a previo descriptivo (cota) por la brecha 03; el contrafactual sale de la atribución con Shapley y el conflicto de este plan se muestra «sin ancla identificada».
- **Fuente.** Ficha 1982 §7 y §12 (fila 5); T08 P3, P4 y P8 (Cárdenas 2001, CID WP 83, p. 14; t = −3,81); D3 homicidios_tasa_por_gobierno. Brecha 03 (§1, §3 y §5). Origen: ficha 1982 §12, fila 5 (reformulada con el canal de T08).
- **Métricas.** PIB por habitante: techo: PTF 0,9 / 1,9 / 3,7 % mayor hacia 1990 (peldaño 5); piso micro de ≈ 0,5-0,9 % del producto (brecha 03); pobreza: a la baja por el crecimiento (conversión de M2); Gini: sin canal medido; informalidad: sin canal directo; deuda: gasto de seguridad +COP 68.200 millones en cuatro años; crisis: menos violencia política y protesta (M5).

#### CF-1982-5 · rigidez · «techo»

- **Pregunta.** ¿Y si la cesión de IVA de la Ley 12 de 1986 se hubiera atado a competencias transferidas y a capacidad local medida?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M3, M4.
- **Cambios.** `capacidadTerritorial`: cesión de IVA +20 puntos (de 30,5 % a 50 %) sin reasignar funciones → cesión progresiva atada a funciones (educación, salud, agua) y capacidad medida [años: 1986-1990 · unidad: regla]; `rigidez`: transferencias sin funciones → transferencias con funciones [años: 1986-1990 · unidad: regla].
- **Justificación.** Menor rigidez y riesgo fiscal; la magnitud en % del PIB no tiene dato (requiere el recaudo de IVA de 1986-92). Entra con intervalo ancho.
- **Fuente.** Ficha 1982 §9 y §12 (fila 4); T14 (hallazgo 1: 14 fechas de régimen; Ley 12 de 1986). Origen: ficha 1982 §12, fila 4.
- **Métricas.** PIB por habitante: sin canal medido; pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: menor riesgo fiscal (sin magnitud); crisis: sin canal.

### 3.5 · 1986-1990 · «Plan de Economía Social»

> Ficha: `investigacion/pnd/1986-plan-de-economia-social.md` · capa pública · M9: no aplica (antes de 2010)

**Lectura.** Reorientó el gasto hacia los pobres (Plan de Pobreza, PNR, DRI) sin romper el ajuste. Cumplió las metas de déficit y deuda, pero la inversión pública cayó 19 % real en 1986-90, 35 % del plan social dependía de recursos futuros y la violencia ligada al narcotráfico y al paramilitarismo se impuso en la agenda.

**Línea base: contexto.**

- *Commodities* (índice real, 2000 = 100; entre paréntesis, veces la media de 1970-2025): café 201 (0,99), petróleo 87 (0,62), carbón 186 (0,82), oro 215 (0,91).
- *Tasa mundial:* fondos federales 7,7 % (3,7 % real); bono a 10 años 8,4 %.
- *Conflicto:* homicidios por 100 mil: 63,7; coca: sin dato; desplazamiento: 35.443 personas por año; secuestros (CNMH): 520 víctimas por año.
- *Instituciones:* WGI sin dato (empieza en 1996); IPC de Transparencia: sin dato; capacidad estatal (Hanson y Sigman): −0,05 (1990).
- *Confianza:* sin dato (no hay encuesta nacional abierta antes de 1996; T09).
- *Gobernabilidad y favorabilidad:* coalición en el Senado 50,9 % al iniciar y 50,9 % a mitad; partido del presidente 50,9 %. F por la regla: alta (coalición de 50,9 % del Senado); F en la tabla de T06: alta; G (juicio de T06): media. Aprobación (EAD): sin dato; ministros de Hacienda: 2; emergencias declaradas: 0. Con una regla única (brecha 07): R1, partido propio, alta; R2, partidos con ministro en los 90 primeros días, 50,9 % (alta); R3, techo documentado, 88,6 % (alta); robusta. Detalle: R2: solo PL; R3: + PC (un ministro con 2 % de los ministro-días).
- *Clima:* meses de El Niño: 17 de 48; de La Niña: 13.
- *Choques exógenos:* Bonanza cafetera de 1986: excedente de ≈ $160.000 millones; precio interno real +35 %; Ruptura del pacto de cuotas del Acuerdo Internacional del Café (1989): cafés suaves de US$1,39 a 0,89 la libra.
- *Choques semiendógenos (canal de la política interna):* Crisis de la deuda latinoamericana: participación privada en los créditos nuevos de 73,4 % (1979) a 14,2 % (1985); Guerra contra las drogas y presión de EE. UU. (1989): extradición y confiscaciones.
- *Decisiones propias:* Reparto de la bonanza (Acuerdo de enero de 1986) y sostén del precio interno con el patrimonio del Fondo del Café (≈ $110.000 millones en 1989-91); Crédito externo del PNR contratado tarde (20 % de la cuota en el presupuesto básico de 1988); Reforma constitucional hundida en el Congreso (dic-1989); Decretos 813 y 815 de 1989 (política antiparamilitar).
- *Métricas base:* PIB por habitante 2,16 % anual (USD 3.615 de 2015); pobreza con USD 8,30: 60,0 %; pobreza nacional: siete ciudades 42,1 % (1987-90); nacional ≈ 55 % desde 1988 (estimación académica); Gini: 53,0; informalidad: ≈ 52 % (T05); deuda del GNC: 12,4 % del PIB; balance del GNC: −0,75 % del PIB; servicio de la deuda externa: 45,6 % de las exportaciones; años de caída del PIB por habitante: ninguno; crisis: sin crisis fiscal abierta.

**Línea base: palancas efectivas promedio.**

| Palanca | Valor | Tipo | Nota y fuente |
|---|---|---|---|
| `corpTax` | 0,3 (30,0 %) | dato | Ley 75 de 1986: tarifa de 30 % unificada para sociedades. Fuente: D5 (1986). |
| `vat` | 0,1 (10,0 %) | dato | IVA de 10 % hasta la Ley 49 de 1990. Fuente: D5 (1983, 1990). |
| `payrollTax` | 0,09 (9,0 %) | estimación | Valor de config.js (SENA, ICBF y cajas); las tarifas históricas de cada parafiscal no están en el repositorio. Fuente: src/config.js; T05 P3; T10 P2. |
| `P.nonWageCost` | 0,375 (37,5 %) | estimación | Costo no salarial total ≈ 46,5 % (45,5 % (1984) a 47,5 % (1990)) menos payrollTax. config.js trae 0,35 + 0,09 = 0,44. Fuente: T05 P3 (Mondragón-Vélez, Peña y Wills 2010, Tabla A3; fuente [1] de T05). |
| `royalty` | s. d. | sin dato | Tarifa efectiva sin serie en el repositorio (regímenes legales por verificar). Base: rentas de recursos naturales de 5,5 % del PIB (WDI NY.GDP.TOTL.RT.ZS). Fuente: D1. |
| `tariff` | 0,345 (34,5 %) | estimación | 34,5 % en oct-1990 (DNP, documento 2494): valor del final del periodo; antes, licencias y sobretasas. Fuente: Ficha 1990 §4. |
| `regulation` | s. d. | sin dato | Índice del modelo sin equivalencia medida. WGI empieza en 1996. Fuente: D1 (WGI RQ.EST); src/config.js. |
| `competition` | s. d. | sin dato | Presupuesto de la autoridad de competencia sin dato en el repositorio. Fuente: src/config.js. |
| `minWage` | s. d. | sin dato | Sin cociente mínimo / salario de mercado en el repositorio. Proxy de tendencia: mínimo anual / PIB por habitante = 0,788 (en 2019: 0,468). Salario mínimo real: $919.261 de 2025 por mes (D3). Fuente: D3 salario_minimo_*; WDI NY.GDP.PCAP.CN. |
| `transfers` | s. d. | sin dato | Sin serie de transferencias a hogares. Fuente: T03. |
| `infra` | 0,0345 (3,5 %) | proxy | Formación bruta de capital fijo del gobierno general (base 1975); incluye edificios y equipo, no solo infraestructura; las tres bases no empalman. Fuente: D3 inversion_fbkf_gobierno_general_*. |
| `education` | 0,0271 (2,7 %) | dato | Gasto público en educación. Fuente: WDI SE.XPD.TOTL.GD.ZS. |
| `security` | 0,0206 (2,1 %) | proxy | Gasto militar (SIPRI vía WDI) como proxy; la palanca del zoom es «policía y justicia» y la cobertura de la Policía en la serie no está confirmada. Fuente: WDI MS.MIL.XPND.GD.ZS. |
| `health` | s. d. | sin dato | Serie del WDI desde 2000. Fuente: WDI SH.XPD.GHED.GD.ZS. |
| `fire` | s. d. | sin dato | Gasto en bomberos y gestión del riesgo sin dato. Fuente: src/config.js. |
| `enforcement` | s. d. | sin dato | Presupuesto de la DIAN sin dato en el repositorio. Fuente: T03 P5; src/config.js. |
| `monetization` | s. d. | sin dato | Régimen de financiación con emisión (1976-1991); magnitud en % del PIB sin dato. Fuente: T03 P7; ficha 1978 §12. |
| `P.targetRevenue` | 0,0638 (6,4 %) | dato | Serie compuesta de D3 (base 2015 del PIB). Junguito y Rincón (base 1975) dan niveles mayores en los setenta. config.js usa 0,225 como ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos»): fijar la cobertura antes de re-anclar. Fuente: D3 gnc_ingresos_tributarios_pib_compuesta. |
| `P.initialDebtGDP` | 0,155 (15,5 %) | dato | Valor de 1986 (serie compuesta de D3). Fuente: D3 gnc_deuda_bruta_pib_compuesta. |
| `rigidez` | 0,021 (2,1 %) | dato | 2,1 % del PIB en 1986-1990. Fuente: T03 P2. |

**Lo prometido, en palancas.** Reorientar el gasto hacia los pobres y las regiones marginadas sin romper el ajuste, con tres planes: Erradicación de la Pobreza Absoluta, Plan Nacional de Rehabilitación y Desarrollo Rural Integrado.

- `infra`: formación de capital del sector público de 7,1 % (1987) a 8,2 % (1990) del PIB (otra tabla del plan: 6,8 % a 7,4 %); inversión pública +8,8 % real anual.
- `transfers`: Plan de Pobreza de $2.135 mil millones de 1987 (jul-1987 a dic-1990), 65 % con fuentes identificadas.
- `capacidadTerritorial`: PNR en 250 municipios; Fondo DRI de $68.000 millones de 1987; descentralización (Ley 12 de 1986; Decretos 77-81 de 1987).
- *Metas de resultado y fiscales:* déficit del SPNF de 2,5-2,8 % y del GNC de 1,3 % del PIB; deuda externa/PIB de 40,6 % a 31,7 %.
- *Metas de resultado y fiscales:* crecimiento de 5 %; desempleo por debajo de 10 %; inflación «alrededor del promedio histórico».
- Fuente: Ficha 1986 §3, §4 y §5.

**Contrafactuales.**

#### CF-1986-1 · ahorro bonanza · «techo»

- **Pregunta.** ¿Y si la parte del Tesoro de la bonanza cafetera de 1986 se hubiera ahorrado?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M1, M2.
- **Cambios.** `ahorroBonanza`: ≈ 0 (destino de esa tercera parte no verificado) → 1 [años: 1986-1987 · unidad: fracción ahorrada de la tercera parte del excedente que recibió el Gobierno · ≈ $53 mil millones corrientes de 1986 (≈ 0,7 % del PIB de 1987)].
- **Justificación.** Cubre ≈ 48 % de la descapitalización del Fondo del Café de 1989-90 (≈ $110 mil millones, comparación nominal) o amortigua el déficit; no evita la caída del precio externo (−36 %).
- **Fuente.** Ficha 1986 §8 y §12 (fila 1); verificación (aritmética verificada). DNP (1987), documento macro del plan, Cuadro 1; Lanzetta (fuente [14] de la ficha). Origen: ficha 1986 §12, fila 1 (verificada).
- **Métricas.** PIB por habitante: dinámica de M2: menos gasto en 1986-87 y menos ajuste en 1989-90; pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: ≈ 0,7 puntos del PIB de colchón en 1989-90 (contabilidad); crisis: amortigua la caída de 1989 (ingreso cafetero).

#### CF-1986-2 · ejecucion · «techo»

- **Pregunta.** ¿Y si el crédito externo del PNR se hubiera contratado antes de la vigencia y se hubiera ampliado la contratación comunitaria?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M4.
- **Cambios.** `ejecucion`: 0,2 → 1 [años: 1988-1990 · unidad: fracción de la cuota del PNR en el presupuesto básico al empezar el año · ≈ $71 mil millones de $89.030 millones (ilustrativo, [no verificado])]; `capacidadTerritorial`: Fondo de Proyectos Especiales en 3,4 % de la apropiación (1987) → 9,4 % (nivel de 1990) desde 1987 [años: 1987-1990 · unidad: fracción de la apropiación].
- **Justificación.** Reduce el «periodo muerto» de la obra física hasta un semestre por vigencia; el efecto en cobertura o pobreza no tiene dato de ejecución.
- **Fuente.** Ficha 1986 §6 y §12 (fila 2); verificación (no verificable en la base). Fuente [10] de la ficha (PNR). Origen: ficha 1986 §12, fila 2 (ilustrativa).
- **Métricas.** PIB por habitante: sin canal medido; pobreza: a la baja en los 250-370 municipios del PNR (sin dato); Gini: sin canal medido; informalidad: sin canal directo; deuda: sin cambio (es calendario, no monto); crisis: sin canal.

#### CF-1986-3 · conflicto seguridad · «techo»

- **Pregunta.** ¿Y si la política antiparamilitar de abril de 1989 y más justicia se hubieran aplicado desde 1987?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M4, M6, M2.
- **Cambios.** `conflicto`: Decretos 813 y 815 en abr-1989 → en 1987 [años: 1987-1990 · unidad: regla (M1)]; `justicia`: 0,0006 → 0,003 [años: 1987-1990 · unidad: inversión en justicia / PIB · ×5: supuesto de modelo, no medida de la fuente].
- **Justificación.** No hay elasticidad de la violencia al gasto en justicia en las fuentes: el tramo política → homicidios es supuesto. Si los homicidios bajaran, el tramo homicidios → PTF sí tiene estudio (Cárdenas 2001; ver CF-1982-4). Muertes por violencia política: ≈ 4.000 (1988) y 3.200 (1989).
- **Fuente.** Ficha 1986 §7 y §12 (fila 4); verificación (no verificable). Americas Watch (fuente [15] de la ficha). Origen: ficha 1986 §12, fila 4.
- **Métricas.** PIB por habitante: solo si bajan los homicidios (canal de Cárdenas 2001); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: +0,24 puntos del PIB por año de gasto en justicia; crisis: menos violencia política (sin elasticidad).

#### CF-1986-4 · recaudo · «techo»

- **Pregunta.** ¿Y si la carga del GNC hubiera subido un punto del PIB y se hubiera dedicado al plan de pobreza?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2, M6.
- **Cambios.** `P.targetRevenue`: 0,081 → 0,091 [años: 1987-1990 · unidad: carga tributaria del GNC / PIB (Junguito y Rincón) · +≈ $345 mil millones de 1987 acumulados]; `transfers`: plan de pobreza con 65 % de fuentes identificadas → ≈ 82 % identificado [años: 1987-1990 · unidad: fracción financiada].
- **Justificación.** Subir un punto era factible (la carga subió 1,1 puntos de 1984 a 1986). Financia 47 % de la fase complementaria ($739 mil millones) y 84 % de los recursos «adicionales» ($410 mil millones).
- **Fuente.** Ficha 1986 §5, §11 y §12 (fila 5); verificación (aritmética verificada). Junguito y Rincón (2004); fuente [11] de la ficha (fases del plan). Origen: ficha 1986 §12, fila 5 (verificada).
- **Métricas.** PIB por habitante: dinámica de M2; pobreza: a la baja: 1,3-2,3-2,6 puntos de pobreza por punto del PIB transferido (CEQ 2010-2014 y microsimulación de 2020; techo contable, sin conducta; brecha 01); el alto de 5 que usaba esta síntesis no tiene respaldo; Gini: a la baja: −0,5 a −1,3 puntos de Gini por punto del PIB en transferencias monetarias bien dirigidas (CEQ 2010 y microsimulación de 2020; techo contable; brecha 01); informalidad: sin canal directo; deuda: neutro (financiado con impuestos); crisis: sin canal.

### 3.6 · 1990-1994 · «La Revolución Pacífica»

> Ficha: `investigacion/pnd/1990-la-revolucion-pacifica.md` · capa pública · M9: no aplica (antes de 2010)

**Lectura.** Cumplió el crecimiento y buena parte de las reformas, adelantó la apertura (arancel de 34,5 % a 14,8 % en menos de un año) y convivió con la Constitución de 1991, que fijó pisos a las transferencias. Falló en lo físico y lo social: la inversión del GNC quedó en ≈ 87 % de lo previsto, la inflación no bajó de 22 % y hubo racionamiento eléctrico en 1992-93.

**Línea base: contexto.**

- *Commodities* (índice real, 2000 = 100; entre paréntesis, veces la media de 1970-2025): café 115 (0,56), petróleo 86 (0,61), carbón 170 (0,75), oro 159 (0,67).
- *Tasa mundial:* fondos federales 4,4 % (0,9 % real); bono a 10 años 7,0 %.
- *Conflicto:* homicidios por 100 mil: 82,3; coca: 44.700 ha; desplazamiento: 53.438 personas por año; secuestros (CNMH): 481 víctimas por año.
- *Instituciones:* WGI sin dato (empieza en 1996); IPC de Transparencia: sin dato; capacidad estatal (Hanson y Sigman): −0,05 (1990).
- *Confianza:* sin dato (no hay encuesta nacional abierta antes de 1996; T09).
- *Gobernabilidad y favorabilidad:* coalición en el Senado 57,9 % al iniciar y 63,7 % a mitad; partido del presidente 57,9 %. F por la regla: alta (coalición de 57,9 % del Senado); F en la tabla de T06: alta; G (juicio de T06): alta. Aprobación (EAD): 53,5 %; ministros de Hacienda: 1; emergencias declaradas: 1. Con una regla única (brecha 07): R1, partido propio, alta; R2, partidos con ministro en los 90 primeros días, 91,2 % (alta); R3, techo documentado, 91,2 % (alta); robusta. Detalle: PL + PC.
- *Clima:* meses de El Niño: 13 de 48; de La Niña: 0.
- *Choques exógenos:* El Niño de 1991-92, detonante del racionamiento (mar-1992 a feb-1993); Petróleo WTI a la baja (de 24,5 a 17,2 US$/barril en 1990-94); Café bajo hasta 1992 (61,7 c/lb) y helada de Brasil en 1994 (147,4 c/lb).
- *Choques semiendógenos (canal de la política interna):* Entrada de capitales y revaluación: cuenta corriente de +4,8 % (1991) a −4,5 % del PIB (1994); responde a la apertura financiera y al diferencial de tasas.
- *Decisiones propias:* Calendario de apertura adelantado (ago-1991); Artículos 356-357 de la Constitución y Ley 60 de 1993 (transferencias con piso); Atraso del Guavio y del mantenimiento térmico; Leyes 49 de 1990 y 6 de 1992 (IVA de 10 % a 14 %).
- *Métricas base:* PIB por habitante 2,26 % anual (USD 3.868 de 2015); pobreza con USD 8,30: 59,0 %; pobreza nacional: sin serie verificada; Gini: 51,3; informalidad: ≈ 52 % (T05); deuda del GNC: 10,7 % del PIB; balance del GNC: −0,98 % del PIB; servicio de la deuda externa: 41,4 % de las exportaciones; años de caída del PIB por habitante: 1991; crisis: sin crisis fiscal abierta.

**Línea base: palancas efectivas promedio.**

| Palanca | Valor | Tipo | Nota y fuente |
|---|---|---|---|
| `corpTax` | 0,3 (30,0 %) | estimación | Sin cambio de tarifa documentado entre la Ley 75 de 1986 y la Ley 223 de 1995. Fuente: D5. |
| `vat` | 0,13 (13,0 %) | dato | 12 % en 1991-92 (Ley 49 de 1990) y 14 % desde 1993 (Ley 6 de 1992). Fuente: D5 (1990, 1992). |
| `payrollTax` | 0,09 (9,0 %) | estimación | Valor de config.js (SENA, ICBF y cajas); las tarifas históricas de cada parafiscal no están en el repositorio. Fuente: src/config.js; T05 P3; T10 P2. |
| `P.nonWageCost` | 0,36 (36,0 %) | estimación | Costo no salarial total ≈ 45,0 % (47,5 % (1990), 44,3 % tras la Ley 50 de 1990 y 41,0-48,3 % (1992)) menos payrollTax. config.js trae 0,35 + 0,09 = 0,44. Fuente: T05 P3 (Mondragón-Vélez, Peña y Wills 2010, Tabla A3; fuente [1] de T05). |
| `royalty` | s. d. | sin dato | Tarifa efectiva sin serie en el repositorio (regímenes legales por verificar). Base: rentas de recursos naturales de 3,3 % del PIB (WDI NY.GDP.TOTL.RT.ZS). Fuente: D1. |
| `tariff` | 0,1016 (10,2 %) | dato | Arancel aplicado, promedio simple (ponderado: 9,55 %). El plan da 14,8 % en ago-1991 con sobretasa. Fuente: WDI TM.TAX.MRCH.SM.AR.ZS y TM.TAX.MRCH.WM.AR.ZS. |
| `regulation` | s. d. | sin dato | Índice del modelo sin equivalencia medida. WGI empieza en 1996. Fuente: D1 (WGI RQ.EST); src/config.js. |
| `competition` | s. d. | sin dato | Presupuesto de la autoridad de competencia sin dato en el repositorio. Fuente: src/config.js. |
| `minWage` | s. d. | sin dato | Sin cociente mínimo / salario de mercado en el repositorio. Proxy de tendencia: mínimo anual / PIB por habitante = 0,646 (en 2019: 0,468). Salario mínimo real: $871.976 de 2025 por mes (D3). Fuente: D3 salario_minimo_*; WDI NY.GDP.PCAP.CN. |
| `transfers` | s. d. | sin dato | Pensiones del GNC de 0,8 % del PIB (1990). Fuente: T03 P1-P2 (Junguito y Rincón; CARF); T10 P1. |
| `infra` | 0,0382 (3,8 %) | proxy | Formación bruta de capital fijo del gobierno general (base 1975); incluye edificios y equipo, no solo infraestructura; las tres bases no empalman. Fuente: D3 inversion_fbkf_gobierno_general_*. |
| `education` | s. d. | sin dato | Sin dato del WDI para el periodo. Fuente: WDI SE.XPD.TOTL.GD.ZS. |
| `security` | 0,0225 (2,2 %) | proxy | Gasto militar (SIPRI vía WDI) como proxy; la palanca del zoom es «policía y justicia» y la cobertura de la Policía en la serie no está confirmada. Fuente: WDI MS.MIL.XPND.GD.ZS. |
| `health` | s. d. | sin dato | Serie del WDI desde 2000. Fuente: WDI SH.XPD.GHED.GD.ZS. |
| `fire` | s. d. | sin dato | Gasto en bomberos y gestión del riesgo sin dato. Fuente: src/config.js. |
| `enforcement` | s. d. | sin dato | Presupuesto de la DIAN sin dato en el repositorio. Fuente: T03 P5; src/config.js. |
| `monetization` | 0 (0,0 %) | dato | Constitución de 1991 (arts. 371-373) y Ley 31 de 1992: el Banco de la República no financia al Gobierno salvo unanimidad; deuda interna desde 1991. Fuente: T10 P5; T03 P7. |
| `P.targetRevenue` | 0,0806 (8,1 %) | dato | Serie compuesta de D3 (base 2015 del PIB). Junguito y Rincón (base 1975) dan niveles mayores en los setenta. config.js usa 0,225 como ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos»): fijar la cobertura antes de re-anclar. Fuente: D3 gnc_ingresos_tributarios_pib_compuesta. |
| `P.initialDebtGDP` | 0,124 (12,4 %) | dato | Valor de 1990 (serie compuesta de D3). Fuente: D3 gnc_deuda_bruta_pib_compuesta. |
| `rigidez` | s. d. | dato | Transferencias del GNC de 4,1 % (1991) a 6,2 % del PIB (1994). Fuente: Ficha 1990 §5 y §12. |

**Lo prometido, en palancas.** Abrir la economía, modernizar con más mercado e inversión privada, y reorientar la inversión pública hacia infraestructura, capital humano y ciencia, dentro de la Constitución de 1991 y la descentralización.

- `tariff`: arancel medio de 34,5 % (oct-1990) a 15,9 % en tres años; adelantado a 14,8 % en ago-1991.
- `infra`: inversión del GNC de 2,17 % a 2,61 % del PIB (1991-94); sector público consolidado 6,85-7,92 %.
- `vat`: IVA de 10 % a 12 % (Ley 49 de 1990) y a 14 % (Ley 6 de 1992); +1,1 puntos del PIB de ingresos tributarios.
- `regulation`: reformas laboral (Ley 50 de 1990), cambiaria, financiera y de banca central.
- *Metas de resultado y fiscales:* crecimiento de 4,0 / 4,7 / 5,0 % (1992-94); inflación de 22 / 20 / 18 %; déficit del GNC de 0,66 % del PIB en promedio.
- Fuente: Ficha 1990 §3, §4 y §5 (DNP 1991).

**Contrafactuales.**

#### CF-1990-1 · comercio cambio · «efecto»

- **Pregunta.** ¿Y si la apertura hubiera seguido el calendario de tres años del documento DNP 2494 (oct-1990) y no el de agosto de 1991?
- **Etiqueta y peldaño.** «efecto», peldaño 2. **Módulos:** M2, M1.
- **Cambios.** `tariff`: 0,345 → 0,148 en ago-1991 → 0,345 → 0,159 en tres años [años: 1991-1993 · unidad: arancel medio · ≈ dos años de diferencia en el ritmo].
- **Justificación.** Solo el canal de productividad tiene estudio: la selección de empresas tras la baja de aranceles subió la PTF 3,3-4,6 log-puntos en 1992-98 (Eslava y otros 2013, Tabla 7; canal del banco en M2, peldaño 2); con el calendario lento esa ganancia llega ≈ dos años después. El canal externo (salto de importaciones, revaluación, déficit corriente de −3,2 % y −4,5 % del PIB en 1993-94) no tiene estudio y entra con intervalo ancho. El +0,8 de Colcge mide apertura frente a no apertura y no sirve aquí.
- **Procedencia.** Eslava y otros (2013) es un canal de M2 con efecto en el banco (arquitectura §2.3); solo cubre la PTF.
- **Fuente.** Ficha 1990 §4, §8 y §12 (fila 1). DNP (1990), documento 2494; Eslava, Haltiwanger, Kugler y Kugler (2013), vía T08 P8 y F01. Origen: ficha 1990 §12, fila 1 (reetiquetada).
- **Métricas.** PIB por habitante: ganancia de PTF de 3,3-4,6 log-puntos retrasada ≈ dos años (efecto); menor costo de ajuste (sin dato); pobreza: sin canal medido; Gini: sin canal medido; informalidad: menos destrucción de empleo industrial en la transición (sin dato); deuda: deuda externa menor si baja el déficit corriente; crisis: déficit corriente menor que el observado (−3,2 % y −4,5 % del PIB son la cota).

#### CF-1990-2 · rigidez · «techo»

- **Pregunta.** ¿Y si las transferencias del GNC no hubieran subido de 4,1 % a 6,2 % del PIB?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M4, M2.
- **Cambios.** `rigidez`: transferencias del GNC de 4,14 % (1991) a 6,2 % del PIB (1994) → 0,0414 [años: 1992-1994 · unidad: transferencias del GNC / PIB · libera hasta 2,0 puntos en 1994; la parte de los arts. 356-357 y la Ley 60 no se pudo aislar (rango 0-2,0); la línea incluye pensiones].
- **Justificación.** Con el mismo recaudo, deja espacio para cerrar el faltante de inversión y reducir deuda. Requiere otro diseño constitucional. No se confunde con la palanca `transfers` del zoom (subsidios a hogares).
- **Fuente.** Ficha 1990 §5 y §12 (fila 2). Revista del Banco de la República (fuente [5] de la ficha, sin segunda fuente). Origen: ficha 1990 §12, fila 2.
- **Métricas.** PIB por habitante: dinámica de M2; pobreza: menos cobertura territorial de educación y salud (efecto en contra, sin dato); Gini: sin canal medido; informalidad: sin canal directo; deuda: hasta 2,0 puntos del PIB menos de gasto en 1994; crisis: sin canal.

#### CF-1990-3 · ejecucion · «techo»

- **Pregunta.** ¿Y si el presupuesto de inversión se hubiera ejecutado según el plan y no se hubiera contaminado?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M2.
- **Cambios.** `ejecucion`: 0,87 → 1 [años: 1991-1994 · unidad: inversión del GNC ejecutada / prevista en el plan · +0,31 puntos del PIB por año (1,25 puntos-año); cota de «descontaminar»: 31 % de la apropiación de 1991 no era inversión]; `infra`: 0,0212 → 0,0243 [años: 1991-1994 · unidad: inversión del GNC / PIB (promedio)].
- **Justificación.** Requiere financiación: el déficit ya superó la proyección (1,0 % frente a 0,66 % del PIB), así que va con más recaudo o menos transferencias (CF-1990-2).
- **Fuente.** Ficha 1990 §4, §5 y §12 (fila 3). Revista del Banco de la República; Banco Mundial (PIB). Origen: ficha 1990 §12, fila 3.
- **Métricas.** PIB por habitante: más capital público (elasticidad 0,083-0,122, peldaño 3); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: +0,31 puntos del PIB de déficit por año si no se financia; crisis: sin canal.

#### CF-1990-4 · choque · «techo»

- **Pregunta.** ¿Y si no hubiera habido racionamiento eléctrico en 1992-93?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M1, M2, M3.
- **Cambios.** `infra`: Guavio atrasado y térmicas sin mantenimiento → obras y mantenimiento a tiempo [años: 1991-1993 · unidad: ejecución del sector eléctrico · separa lo propio del detonante exógeno (El Niño)]; `regulation`: sector eléctrico sin reforma → reforma previa (sin escala medida) [años: 1991-1993 · unidad: regla].
- **Justificación.** Magnitud: «cerca de 1 % del PIB» atribuida a Fedesarrollo [no verificado]; rango alto «varios puntos» (Contraloría, sin cifra). Antes de la reforma el sector pesaba 30 % de la deuda pública externa y 33 % del déficit fiscal (ECSIM).
- **Fuente.** Ficha 1990 §8 y §12 (fila 4); T07 P12 (racionamiento de 1992). Fuentes [8] y [9] de la ficha. Origen: ficha 1990 §12, fila 4.
- **Métricas.** PIB por habitante: ≈ +1 % del PIB en 1992-93 [no verificado]; pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: menos deuda del sector eléctrico (sin cifra); crisis: evita la emergencia económica de abr-1992.

### 3.7 · 1994-1998 · «El Salto Social»

> Ficha: `investigacion/pnd/1994-el-salto-social.md` · capa pública · M9: no aplica (antes de 2010)

**Lectura.** Subió el gasto social (de 12,0 % a 15,2 % del PIB en 1994-97) y amplió el aseguramiento en salud, pero el ingreso no siguió al gasto: el déficit del GNC pasó de 1,4 % a 4,9 % del PIB, la mezcla de fisco expansivo y política monetaria restrictiva frenó el crecimiento y la crisis de legitimidad demoró las reformas.

**Línea base: contexto.**

- *Commodities* (índice real, 2000 = 100; entre paréntesis, veces la media de 1970-2025): café 199 (0,98), petróleo 70 (0,50), carbón 152 (0,67), oro 142 (0,60).
- *Tasa mundial:* fondos federales 5,5 % (2,9 % real); bono a 10 años 6,5 %.
- *Conflicto:* homicidios por 100 mil: 62,5; coca: 74.825 ha; desplazamiento: 203.361 personas por año; secuestros (CNMH): 1.528 víctimas por año.
- *Instituciones:* WGI efectividad −0,22, estado de derecho −0,91, control de la corrupción −0,56; IPC de Transparencia: 26,5/100; capacidad estatal (Hanson y Sigman): −0,05 (1990) y 0,17 (2000).
- *Confianza:* interpersonal 25,2 % (Latinobarómetro) y sin dato (WVS; no empalman); confianza en el Congreso 24,1 %.
- *Gobernabilidad y favorabilidad:* coalición en el Senado 54,9 % al iniciar y 54,9 % a mitad; partido del presidente 54,9 %. F por la regla: alta (coalición de 54,9 % del Senado); F en la tabla de T06: alta; G (juicio de T06): baja. Aprobación (EAD): 43,2 %; ministros de Hacienda: 3; emergencias declaradas: 1. Con una regla única (brecha 07): R1, partido propio, alta; R2, partidos con ministro en los 90 primeros días, 74,5 % (alta); R3, techo documentado, 74,5 % (alta); robusta. Detalle: PL + PC.
- *Clima:* meses de El Niño: 17 de 48; de La Niña: 9.
- *Choques exógenos:* Café alto (122-189 c/lb en 1994-97; 147,3 en 1994 por la helada de Brasil) y petróleo de Cusiana (producción +26 % en 1995); Crisis de Asia y Rusia (1997-98): reversión de los flujos a emergentes.
- *Choques semiendógenos (canal de la política interna):* Descertificación de EE. UU. (1996-97): responde a la política antidrogas; Entrada de capitales y revaluación (IED neta de 2,8 % del PIB en 1995).
- *Decisiones propias:* Impulso fiscal de 2,8 puntos del PIB en 1996; Transferencias atadas a los ingresos corrientes (Ley 60 de 1993); Ley 100 de 1993: +9,5 puntos de costos no salariales en 1994-96; Emergencia económica de 1997 con impuestos (inexequible).
- *Métricas base:* PIB por habitante 0,95 % anual (USD 4.217 de 2015); pobreza con USD 8,30: 66,7 %; pobreza nacional: empalme de la Misión: 52,1 % (1995-98); Gini: s. d.; informalidad: ≈ 52 % (1996, T05); deuda del GNC: 21,5 % del PIB; balance del GNC: −3,67 % del PIB; servicio de la deuda externa: 33,6 % de las exportaciones; años de caída del PIB por habitante: 1998; crisis: sin crisis fiscal abierta.

**Línea base: palancas efectivas promedio.**

| Palanca | Valor | Tipo | Nota y fuente |
|---|---|---|---|
| `corpTax` | 0,3375 (33,8 %) | dato | 30 % en 1995 y 35 % desde 1996 (Ley 223 de 1995); promedio del periodo. Fuente: D5 (1995). |
| `vat` | 0,155 (15,5 %) | dato | 14 % en 1995 y 16 % desde 1996 (Ley 223 de 1995). Fuente: D5 (1992, 1995). |
| `payrollTax` | 0,09 (9,0 %) | estimación | Valor de config.js (SENA, ICBF y cajas); las tarifas históricas de cada parafiscal no están en el repositorio. Fuente: src/config.js; T05 P3; T10 P2. |
| `P.nonWageCost` | 0,45 (45,0 %) | estimación | Costo no salarial total ≈ 54,0 % (50,3-51,3 % (1994-95) a 56,3-57,3 % (1996): la Ley 100 sumó 9,5 puntos) menos payrollTax. config.js trae 0,35 + 0,09 = 0,44. Fuente: T05 P3 (Mondragón-Vélez, Peña y Wills 2010, Tabla A3; fuente [1] de T05). |
| `royalty` | s. d. | sin dato | Tarifa efectiva sin serie en el repositorio (regímenes legales por verificar). Base: rentas de recursos naturales de 3,0 % del PIB (WDI NY.GDP.TOTL.RT.ZS). Fuente: D1. |
| `tariff` | 0,127 (12,7 %) | dato | Arancel aplicado, promedio simple (ponderado: 11,40 %). Fuente: WDI TM.TAX.MRCH.SM.AR.ZS y TM.TAX.MRCH.WM.AR.ZS. |
| `regulation` | s. d. | sin dato | Índice del modelo sin equivalencia medida. Contexto: WGI calidad regulatoria −0,22 (escala −2,5 a 2,5). Fuente: D1 (WGI RQ.EST); src/config.js. |
| `competition` | s. d. | sin dato | Presupuesto de la autoridad de competencia sin dato en el repositorio. Fuente: src/config.js. |
| `minWage` | s. d. | sin dato | Sin cociente mínimo / salario de mercado en el repositorio. Proxy de tendencia: mínimo anual / PIB por habitante = 0,628 (en 2019: 0,468). Salario mínimo real: $869.112 de 2025 por mes (D3). Fuente: D3 salario_minimo_*; WDI NY.GDP.PCAP.CN. |
| `transfers` | s. d. | sin dato | Pensiones del GNC de 0,8 % (1990) a 3,1 % del PIB (2003). Fuente: T03 P1-P2 (Junguito y Rincón; CARF); T10 P1. |
| `infra` | 0,0448 (4,5 %) | proxy | Formación bruta de capital fijo del gobierno general (base 1994); incluye edificios y equipo, no solo infraestructura; las tres bases no empalman. Fuente: D3 inversion_fbkf_gobierno_general_*. |
| `education` | 0,0393 (3,9 %) | dato | Gasto público en educación. Fuente: WDI SE.XPD.TOTL.GD.ZS. |
| `security` | 0,0338 (3,4 %) | proxy | Gasto militar (SIPRI vía WDI) como proxy; la palanca del zoom es «policía y justicia» y la cobertura de la Policía en la serie no está confirmada. Fuente: WDI MS.MIL.XPND.GD.ZS. |
| `health` | s. d. | sin dato | Serie del WDI desde 2000. Fuente: WDI SH.XPD.GHED.GD.ZS. |
| `fire` | s. d. | sin dato | Gasto en bomberos y gestión del riesgo sin dato. Fuente: src/config.js. |
| `enforcement` | s. d. | sin dato | Presupuesto de la DIAN sin dato en el repositorio. Fuente: T03 P5; src/config.js. |
| `monetization` | 0 (0,0 %) | dato | Constitución de 1991 (arts. 371-373) y Ley 31 de 1992: el Banco de la República no financia al Gobierno salvo unanimidad; deuda interna desde 1991. Fuente: T10 P5; T03 P7. |
| `P.targetRevenue` | 0,0861 (8,6 %) | dato | Serie compuesta de D3 (base 2015 del PIB). Junguito y Rincón (base 1975) dan niveles mayores en los setenta. config.js usa 0,225 como ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos»): fijar la cobertura antes de re-anclar. Fuente: D3 gnc_ingresos_tributarios_pib_compuesta. |
| `P.initialDebtGDP` | 0,107 (10,7 %) | dato | Valor de 1994 (serie compuesta de D3). Fuente: D3 gnc_deuda_bruta_pib_compuesta. |
| `rigidez` | s. d. | estimación | Gasto atado subió 5,5 puntos del PIB frente a 2 de ingresos (1990-96); inflexibilidad de ≈ 45 % de los ingresos corrientes a fines de los noventa (patrón 8, por verificar). Fuente: Ficha 1994 §12; arquitectura §4.1. |

**Lo prometido, en palancas.** Un «modelo alternativo»: consolidar la apertura y subir el gasto social con una Red de Solidaridad Social, un Pacto Social contra la inflación y un plan de inversiones de $38,12 billones de 1994.

- `transfers`: gasto social de 12,0 % a 14,6 % del PIB; Red de Solidaridad Social.
- `infra`: plan de inversiones de $38,12 billones de 1994 (1995-98; 30,9 % infraestructura, 31,9 % transferencias territoriales).
- `P.targetRevenue`: racionalización tributaria de +1,4 % del PIB en 1998 (+0,8 neto de transferencias), sin subir tarifas.
- `health`: 12 millones en el régimen subsidiado y 15 millones en el contributivo.
- *Metas de resultado y fiscales:* crecimiento de 5,7 % anual; 1,5-1,6 millones de empleos; SPNF con superávit de 0,2 % y GNC con déficit de 3,5 % del PIB.
- Fuente: Ficha 1994 §3, §4 y §5 (DNP 1995; CONPES 2917).

**Contrafactuales.**

#### CF-1994-1 · recaudo · «techo»

- **Pregunta.** ¿Y si la racionalización tributaria del plan se hubiera aprobado y recaudado desde 1996, sin las demoras que tuvo en el Congreso?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2, M5, M1.
- **Cambios.** `P.targetRevenue`: faltante de 1,7 puntos del PIB en 1996 frente a lo previsto → rampa de +0,0047 / +0,0093 / +0,014 brutos (+0,0027 / +0,0053 / +0,008 netos de transferencias) [años: 1996-1998 · unidad: fracción del PIB · la rampa lineal es supuesto]; `gobernabilidad`: agenda demorada (crisis de legitimidad) → aprobada en 1995-96 (probabilidad central 0,65 de T06) [años: 1995-1996 · unidad: probabilidad de aprobar · ninguna fuente vincula la demora con la crisis [no verificado]].
- **Justificación.** Con la rampa neta, el déficit del GNC de 3,6 / 3,7 / 4,9 % pasaría a 3,3 / 3,2 / 4,1 %: cubre entre 16 % (neto) y 28 % (bruto) del faltante de 1996. No habría evitado el choque de 1998.
- **Fuente.** Ficha 1994 §4 y §12 (fila 1); verificación (fila del contrafactual 1, corregida). CONPES 2917 (fuente [4]); Banco de la República (fuente [21]). Origen: ficha 1994 §12, fila 1 (corregida).
- **Métricas.** PIB por habitante: sin dato del efecto sobre el crecimiento; pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: déficit del GNC 0,3-0,8 puntos menor por año en 1996-98; crisis: algo más de colchón para 1998-99.

#### CF-1994-2 · rigidez · «techo»

- **Pregunta.** ¿Y si las transferencias territoriales no hubieran seguido atadas a los ingresos corrientes de la Nación?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M4, M2.
- **Cambios.** `rigidez`: transferencias ligadas a los ingresos corrientes (Ley 60 de 1993) → congeladas en su peso de 1994 [años: 1995-1998 · unidad: regla · 0,5 puntos del PIB (gasto social central atribuible a transferencias) a 1,0 (gasto territorial pagado con transferencias) en 1996].
- **Justificación.** Déficit del GNC de 1996 de 3,6 % a 2,6-3,1 % (14 % a 28 % del déficit). Costo: menos cupos escolares y afiliados (sin dato). Supone que los territorios no compensan con deuda, que subió 1,5 puntos del PIB en 1994-96.
- **Fuente.** Ficha 1994 §12 (fila 2); verificación (verificada). CONPES 2917, notas 7 y 10. Origen: ficha 1994 §12, fila 2 (verificada).
- **Métricas.** PIB por habitante: dinámica de M2; pobreza: menos cobertura territorial (efecto en contra, sin dato); Gini: sin canal medido; informalidad: sin canal directo; deuda: 0,5-1,0 puntos del PIB menos de déficit en 1996; crisis: sin canal.

#### CF-1994-3 · ahorro bonanza · «techo»

- **Pregunta.** ¿Y si el impulso fiscal de 1995-96 hubiera sido neutro y se hubieran ahorrado los ingresos de las privatizaciones de 1997?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M2, M1.
- **Cambios.** `ahorroBonanza`: 0 → 1 [años: 1997 · unidad: fracción ahorrada de los ingresos por privatizaciones (3,67 % del PIB)]; `P.targetRevenue`: impulso fiscal de 2,8 puntos del PIB en 1996 → impulso neutro (regla de balance estructural) [años: 1995-1996 · unidad: fracción del PIB · mecanismo nuevo de regla estructural].
- **Justificación.** Cota superior de la ganancia de crecimiento: lo que DNP y Hacienda atribuyen al sobreajuste monetario (1,5 a 2 puntos en 1996; estimación de parte [no verificado]) menos la contracción fiscal; el neto queda entre 0 y +2 puntos con un multiplicador fiscal bajo (supuesto).
- **Fuente.** Ficha 1994 §7, §8 y §12 (fila 3). Fuentes [5], [8], [11] y [21] de la ficha. Origen: ficha 1994 §12, fila 3.
- **Métricas.** PIB por habitante: 0 a +2 puntos en 1996-97 (cota, no verificada); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: 3,67 puntos del PIB de colchón si se ahorran las privatizaciones (contabilidad); crisis: más margen ante la crisis de 1998-99.

#### CF-1994-4 · costo laboral · «efecto»

- **Pregunta.** ¿Y si la Ley 100 de 1993 no hubiera subido 9,5 puntos los costos no salariales (financiando el alza con impuestos generales)?
- **Etiqueta y peldaño.** «efecto», peldaño 2. **Módulos:** M6, M2.
- **Cambios.** `P.nonWageCost`: +0,095 sobre 1993 (salud de 8 % a 12 %; pensión de 8 % a 13,5 % en tres años) → sin el alza [años: 1994-1998 · unidad: fracción del salario · la ley es de dic-1993 (gobierno anterior); el alza corrió en 1994-96]; `P.targetRevenue`: cotizaciones sobre la nómina → impuestos generales por el mismo monto (sin dato del monto) [años: 1994-1998 · unidad: regla de financiación].
- **Justificación.** Kugler y Kugler (2009) miden precisamente las alzas de aportes de los noventa: el empleo formal de las plantas cae 0,16-0,50 % por punto de aportes (central 0,27) y el salario formal 0,14-0,23 % por punto. Sin el alza: empleo formal +1,5 / +2,6 / +4,8 % y salario formal +1,3 a +2,2 % (cálculo propio con 9,5 puntos). Con la asociación de Mondragón-Vélez y otros (2010), la informalidad sería 4,3 a 8,0 puntos menor (observacional, no efecto).
- **Supuestos.** Equivalencia: los 9,5 puntos de costo no salarial de Mondragón-Vélez y otros se tratan como 9,5 puntos de la tasa de aportes τ de Kugler y Kugler; el modelo no separa la parte del empleador de la del trabajador.
- **Procedencia.** Kugler y Kugler (2009) es el ancla de M6; los estudios de la rebaja de 2012 (patrón reservado 11) no se usan aquí.
- **Fuente.** T05 P3 (Mondragón-Vélez, Peña y Wills 2010, p. 78 y Tabla A3) y mecanismos T05-01, T05-02 y T05-03; Kugler y Kugler (2009), NBER WP 13855, Tabla 3; arquitectura §2.3 M6 (ancla). Ficha 1994 §11. Origen: nuevo (T05 P3 y arquitectura §2.3 M6).
- **Métricas.** PIB por habitante: más empleo formal (dinámica de M2); pobreza: a la baja por empleo formal (conversión de M2); Gini: sin canal medido; informalidad: 4,3 a 8,0 puntos menos (asociación); empleo formal +1,5 a +4,8 % (efecto); deuda: sube si el alza no se compensa con otro impuesto; crisis: sin canal.

#### CF-1994-5 · ejecucion · «techo»

- **Pregunta.** ¿Y si los subsidios de oferta en salud se hubieran convertido en subsidios a la demanda en 1995 y el régimen subsidiado hubiera llegado a 12 millones?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M4.
- **Cambios.** `capacidadTerritorial`: subsidiado de 7,0-7,5 millones (1997-98) → 12 millones [años: 1995-1998 · unidad: afiliados · a $151.000 por afiliado (FOSYGA): $0,68-0,76 billones de 1998 por año si es costo anual [no verificado], 0,48-0,54 % del PIB]; `health`: subsidios de oferta (situado) → reasignados a demanda [años: 1995-1998 · unidad: regla · efecto neto sobre el gasto ≈ 0 si se reasigna].
- **Justificación.** Cierra la brecha de 4,5 a 5 millones de afiliados frente a la meta; el efecto sobre resultados de salud no tiene dato.
- **Fuente.** Ficha 1994 §12 (fila 5); verificación (no verificable en parte). CONPES 3000 (fuente [16]); Banco Mundial (PIB de $140,5 billones de 1998). Origen: ficha 1994 §12, fila 5.
- **Métricas.** PIB por habitante: sin canal medido; pobreza: a la baja vía salud (sin elasticidad); Gini: salud en especie: ≈ −0,5 puntos de Gini por punto del ingreso, valorada a costo y sin calidad; el régimen subsidiado es la transferencia mejor dirigida (52-57 % al grupo de menos de USD 4 al día; CEQ 2010 y 2014, brecha 01); informalidad: sin canal directo; deuda: ≈ 0 si se reasigna el situado; crisis: sin canal.

### 3.8 · 1998-2002 · «Cambio para Construir la Paz»

> Ficha: `investigacion/pnd/1998-cambio-para-construir-la-paz.md` · capa pública · M9: no aplica (antes de 2010)

**Lectura.** Buscó la paz y un ajuste fiscal en medio de la peor recesión del periodo (PIB −4,2 % en 1999). La inversión directa del GNC quedó plana en ≈ 1,5 % del PIB mientras transferencias (+2,6 puntos) e intereses (+1,4 puntos) crecían; la reforma de transferencias llegó dos años después de radicada y la Ley 508 cayó por vicio de trámite.

**Línea base: contexto.**

- *Commodities* (índice real, 2000 = 100; entre paréntesis, veces la media de 1970-2025): café 98 (0,48), petróleo 78 (0,56), carbón 106 (0,47), oro 101 (0,43).
- *Tasa mundial:* fondos federales 4,6 % (2,1 % real); bono a 10 años 5,4 %.
- *Conflicto:* homicidios por 100 mil: 67,9; coca: 140.597 ha; desplazamiento: 612.018 personas por año; secuestros (CNMH): 3.828 víctimas por año.
- *Instituciones:* WGI efectividad −0,62, estado de derecho −1,01, control de la corrupción −0,43; IPC de Transparencia: 33,8/100; capacidad estatal (Hanson y Sigman): 0,17 (2000).
- *Confianza:* interpersonal 15,5 % (Latinobarómetro) y 10,7 % (1998) (WVS; no empalman); confianza en el Congreso 19,1 %.
- *Gobernabilidad y favorabilidad:* coalición en el Senado sin dato al iniciar y sin dato a mitad; partido del presidente 14,7 %. F por la regla: baja (piso con el partido propio, 14,7 %; coalición sin dato); F en la tabla de T06: baja; G (juicio de T06): baja. Aprobación (EAD): 35,0 %; ministros de Hacienda: 2; emergencias declaradas: 2. Con una regla única (brecha 07): R1, partido propio, baja; R2, partidos con ministro en los 90 primeros días, 61,8 % (alta); R3, techo documentado, 68,6 % (alta); robusta en R2 y R3. Detalle: R2: PL 48 + PC 15 de 102; R3: + MNC 7.
- *Clima:* meses de El Niño: 1 de 48; de La Niña: 28.
- *Choques exógenos:* Contagio de mercados emergentes (Asia y Rusia, 1998-99) y reversión de flujos; Café de 188,9 (1997) a 62,3 c/lb (2001), −67 %; Terremoto del Eje Cafetero (ene-1999): FOREC de $1,4 billones (≈ 0,9 % del PIB).
- *Choques semiendógenos (canal de la política interna):* Condicionalidad del FMI (línea de USD 2.700 millones desde dic-1999); Plan Colombia y ayuda de EE. UU. (USD 1.019 millones en el AF2000); Coca en máximo (≈ 160 mil ha hacia 2000).
- *Decisiones propias:* Defensa de la banda cambiaria con tasa real de 15,1 % (1998); Ley 508 de 1999 inexequible por vicio de trámite; Transferencias atadas a los ingresos corrientes hasta el Acto Legislativo 01 de 2001; Zona de distensión (1998-2002).
- *Métricas base:* PIB por habitante −0,89 % anual (USD 4.016 de 2015); pobreza con USD 8,30: 67,2 %; pobreza nacional: metodología anterior 56,2 % (1999-2002); MESEP 49,4 % (2002); Gini: 57,5; informalidad: DANE 13 áreas 54,6 %; ≈ 56 % en 2001 (T05); deuda del GNC: 45,7 % del PIB; balance del GNC: −5,24 % del PIB; servicio de la deuda externa: 40,2 % de las exportaciones; años de caída del PIB por habitante: 1999; crisis: PIB −4,2 % (1999); crisis financiera e hipotecaria; programa con el FMI (dic-1999).

**Línea base: palancas efectivas promedio.**

| Palanca | Valor | Tipo | Nota y fuente |
|---|---|---|---|
| `corpTax` | 0,35 (35,0 %) | dato | 35 % desde la Ley 223 de 1995. Fuente: D5 (1995). |
| `vat` | 0,16 (16,0 %) | dato | D5 cita 16 % con la Ley 488 de 1998 (Junguito y Rincón); una rebaja temporal a 15 % en 1999-2000 queda por verificar; la Ley 633 de 2000 extendió el 16 % a servicios. Fuente: D5 (1998, 2000). |
| `payrollTax` | 0,09 (9,0 %) | estimación | Valor de config.js (SENA, ICBF y cajas); las tarifas históricas de cada parafiscal no están en el repositorio. Fuente: src/config.js; T05 P3; T10 P2. |
| `P.nonWageCost` | 0,478 (47,8 %) | estimación | Costo no salarial total ≈ 56,8 % (56,3-57,3 % (1996-2002)) menos payrollTax. config.js trae 0,35 + 0,09 = 0,44. Fuente: T05 P3 (Mondragón-Vélez, Peña y Wills 2010, Tabla A3; fuente [1] de T05). |
| `royalty` | s. d. | sin dato | Tarifa efectiva sin serie en el repositorio (regímenes legales por verificar). Base: rentas de recursos naturales de 4,5 % del PIB (WDI NY.GDP.TOTL.RT.ZS). Fuente: D1. |
| `tariff` | 0,127 (12,7 %) | dato | Arancel aplicado, promedio simple (ponderado: 10,94 %). Fuente: WDI TM.TAX.MRCH.SM.AR.ZS y TM.TAX.MRCH.WM.AR.ZS. |
| `regulation` | s. d. | sin dato | Índice del modelo sin equivalencia medida. Contexto: WGI calidad regulatoria −0,08 (escala −2,5 a 2,5). Fuente: D1 (WGI RQ.EST); src/config.js. |
| `competition` | s. d. | sin dato | Presupuesto de la autoridad de competencia sin dato en el repositorio. Fuente: src/config.js. |
| `minWage` | s. d. | sin dato | Sin cociente mínimo / salario de mercado en el repositorio. Proxy de tendencia: mínimo anual / PIB por habitante = 0,629 (en 2019: 0,468). Salario mínimo real: $932.684 de 2025 por mes (D3). Fuente: D3 salario_minimo_*; WDI NY.GDP.PCAP.CN. |
| `transfers` | s. d. | sin dato | Pensiones del GNC de 0,8 % (1990) a 3,1 % del PIB (2003). Fuente: T03 P1-P2 (Junguito y Rincón; CARF); T10 P1. |
| `infra` | 0,0364 (3,6 %) | proxy | Formación bruta de capital fijo del gobierno general (base 1994); incluye edificios y equipo, no solo infraestructura; las tres bases no empalman. Fuente: D3 inversion_fbkf_gobierno_general_*. |
| `education` | 0,0398 (4,0 %) | dato | Gasto público en educación. Fuente: WDI SE.XPD.TOTL.GD.ZS. |
| `security` | 0,0338 (3,4 %) | proxy | Gasto militar (SIPRI vía WDI) como proxy; la palanca del zoom es «policía y justicia» y la cobertura de la Policía en la serie no está confirmada. Fuente: WDI MS.MIL.XPND.GD.ZS. |
| `health` | 0,0434 (4,3 %) | dato | Gasto público interno en salud (incluye seguridad social). Fuente: WDI SH.XPD.GHED.GD.ZS. |
| `fire` | s. d. | sin dato | Gasto en bomberos y gestión del riesgo sin dato. Fuente: src/config.js. |
| `enforcement` | s. d. | sin dato | Presupuesto de la DIAN sin dato en el repositorio. Fuente: T03 P5; src/config.js. |
| `monetization` | 0 (0,0 %) | dato | Constitución de 1991 (arts. 371-373) y Ley 31 de 1992: el Banco de la República no financia al Gobierno salvo unanimidad; deuda interna desde 1991. Fuente: T10 P5; T03 P7. |
| `P.targetRevenue` | 0,1013 (10,1 %) | dato | Serie compuesta de D3 (base 2015 del PIB). Junguito y Rincón (base 1975) dan niveles mayores en los setenta. config.js usa 0,225 como ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos»): fijar la cobertura antes de re-anclar. Fuente: D3 gnc_ingresos_tributarios_pib_compuesta. |
| `P.initialDebtGDP` | 0,215 (21,5 %) | dato | Valor de 1998 (serie compuesta de D3). Fuente: D3 gnc_deuda_bruta_pib_compuesta. |
| `rigidez` | 0,048 (4,8 %) | dato | Pico de 4,8 % del PIB; transferencias +2,6 puntos e intereses +1,4 en 1998-2002. Fuente: T03 P2; ficha 1998. |

**Lo prometido, en palancas.** Buscar y conservar la paz para crecer con cohesión social, con ajuste fiscal (menos gasto corriente y menos inversión), exportaciones como motor y un Estado participativo.

- `infra`: inversión pública de 7,7 % a 6,8 % del PIB; plan de inversiones de $63,6 billones de 1998 (decreto).
- `security`: negociación (zona de distensión) y Plan Colombia (USD 7.500 millones anunciados).
- `rigidez`: reforma de transferencias y del régimen territorial.
- *Metas de resultado y fiscales:* déficit del SPNF de 3,9 % a 0,9 % del PIB; consumo público de 16,4 % a 13,7 %.
- *Metas de resultado y fiscales:* crecimiento de 1,6 % (1999) a 5,1 % (2002); cuenta corriente de 6,6 % a 3,5 % del PIB.
- Fuente: Ficha 1998 §3, §4 y §5 (Ley 508 de 1999; Decreto 955 de 2000).

**Contrafactuales.**

#### CF-1998-1 · rigidez · «techo»

- **Pregunta.** ¿Y si el tope al crecimiento de las transferencias del Acto Legislativo 01 de 2001 hubiera regido desde 2000?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M4, M2.
- **Cambios.** `rigidez`: transferencias de 10,7 % del PIB (2002, línea de Confis) → ≈ 9,8 % (crecimiento real de 2 % desde la base de 1999) [años: 2000-2002 · unidad: transferencias / PIB · ahorro de ≈ 0,86 puntos en 2002 y ≈ $3,0 billones de 1998 en 2001-02; el AL limita el SGP, no toda la línea (incluye pensiones): cota alta].
- **Justificación.** Déficit del GNC de 2002 ≈ 6,1 % en vez de 6,9 %; el ahorro equivale a 35 % de la inversión directa real del GNC de 1999-2002. No modela el crecimiento adicional que el AL permitía si el PIB superaba 4 %.
- **Fuente.** Ficha 1998 §12 (fila 1); verificación, filas 28 y 29 (corrección menor: 10,7 %). Confis (fuente [9]); Acto Legislativo 01 de 2001 (fuente [21]). Origen: ficha 1998 §12, fila 1 (corregida).
- **Métricas.** PIB por habitante: dinámica de M2; pobreza: menos cobertura territorial (en contra, sin dato); Gini: sin canal medido; informalidad: sin canal directo; deuda: ≈ 0,86 puntos del PIB menos de déficit en 2002; crisis: menos deuda de rescate en la recesión.

#### CF-1998-2 · comercio cambio · «techo»

- **Pregunta.** ¿Y si el Banco de la República y el Gobierno hubieran abandonado la banda cambiaria seis a doce meses antes?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M2, M1. **No se puede correr hoy:** requiere mecanismo nuevo tipoCambioReal; D8: sector financiero.
- **Cambios.** `tipoCambioReal`: banda defendida con tasa de interés real de 15,1 % (1998) → flotación desde 1998 [años: 1998-1999 · unidad: régimen cambiario · mecanismo nuevo]; `tasaRealInterna`: 0,151 → 0,06 [años: 6 a 12 meses de 1998-99 · unidad: tasa de interés real · hasta 9 puntos menos; supone que la baja observada se debió a la flotación].
- **Justificación.** Solo el informe oficial atribuye la baja de la tasa real a la flotación; no hay medición que separe ese efecto [no verificado]. Sin sector financiero (decisión D8) el modelo recibe la crisis de 1999 por los choques y las cuñas.
- **Fuente.** Ficha 1998 §12 (fila 2); verificación, fila 30. FMI (fuente [12]); CONPES 3100 (fuente [4]); arquitectura §3 (el sistema financiero queda fuera). Origen: ficha 1998 §12, fila 2 (confianza baja).
- **Métricas.** PIB por habitante: menor caída del crédito (−2,0 % en 1999 y −7,6 % en 2000); sin magnitud sobre el PIB; pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: deuda en dólares sube con la devaluación (efecto en contra); crisis: menos profundidad de la crisis financiera (sin cifra).

#### CF-1998-3 · recaudo · «techo»

- **Pregunta.** ¿Y si el recaudo estructural de 2001 (13,2 % del PIB) hubiera llegado en 1999?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2, M1.
- **Cambios.** `P.targetRevenue`: 0,106 → 0,132 [años: 1999-2000 · unidad: recaudo tributario del GNC / PIB (Confis) · +2,6 puntos; la subida real de 2000 a 2001 coincide con la Ley 633 de 2000]; `vat`: 0,16 → 0,16 con base ampliada a servicios (Ley 633 de 2000) desde 1999 [años: 1999-2000 · unidad: fracción]; `corpTax`: 0,35 → 0,35 con renta presuntiva de 6 % del patrimonio líquido desde 1999 [años: 1999-2000 · unidad: fracción].
- **Justificación.** Déficit a financiar de 1999 ≈ 5,1 % en vez de 7,7 % (cota alta). Una reforma procíclica en recesión podría profundizar la caída; el multiplicador no se estimó.
- **Fuente.** Ficha 1998 §12 (fila 4); verificación, fila 32. Confis (fuente [9]); Ley 633 de 2000 (fuente [24]). Origen: ficha 1998 §12, fila 4 (verificada).
- **Métricas.** PIB por habitante: menor en el corto plazo (procíclico; sin multiplicador); pobreza: con la línea de USD 4 PPA de 2005, de −0,3 a +1,1 puntos según las exclusiones (CEQ: +1,1 en 2010; −0,3 en 2014, tras la reforma de 2012; brecha 01); Gini: ≈ 0 (±0,3 puntos): los impuestos indirectos netos de subsidios no mueven el Gini (CEQ 2010 y 2014; brecha 01); el impuesto a las empresas no tiene incidencia medida; informalidad: sin canal directo; deuda: déficit 2,6 puntos menor en 1999 (contabilidad); crisis: menos deuda de rescate; riesgo de profundizar la recesión.

#### CF-1998-4 · conflicto seguridad · «techo»

- **Pregunta.** ¿Y si el esfuerzo de seguridad y presencia estatal del Plan Colombia hubiera empezado en 1998?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M4, M3, M2.
- **Cambios.** `security`: gasto militar de 3,4 % del PIB (1998) y ayuda menor de EE. UU. → ayuda de ≈ USD 1.019 millones desde el AF1999 y gasto militar de ≈ 3,4-3,8 % [años: 1999-2002 · unidad: fracción del PIB · la ayuda de EE. UU. es semiendógena]; `capacidadTerritorial`: presencia estatal sin cambio → presencia en las zonas de expansión armada [años: 1999-2002 · unidad: regla].
- **Justificación.** La ficha no trae evidencia causal sobre homicidios. Dube y Naidu (2015) es el patrón reservado 24 (la ayuda se asocia a más ataques paramilitares cerca de las bases): no fija la magnitud. El coeficiente de la ayuda se estima en la cadena de M4.
- **Procedencia.** Dube y Naidu (2015) solo valida (patrón reservado 24).
- **Fuente.** Ficha 1998 §12 (fila 5); verificación, fila 33. GAO (fuente [17]); Banco Mundial (gasto militar); arquitectura §4.1 (patrón 24). Origen: ficha 1998 §12, fila 5 (confianza baja).
- **Métricas.** PIB por habitante: solo si baja la violencia (canal de Cárdenas 2001); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: +gasto militar (cifra según la dosis); crisis: homicidios de 61,1 a 70,4 observados: dirección esperada a la baja, sin evidencia causal.

### 3.9 · 2002-2006 · «Hacia un Estado Comunitario»

> Ficha: `investigacion/pnd/2002-hacia-un-estado-comunitario.md` · capa pública · M9: no aplica (antes de 2010)

**Lectura.** Recuperó control territorial y bajó la violencia (homicidios de 70,4 a 40,9 por 100 mil, 2002-06) con un auge externo y sin regla de ahorro. Cumplió crecimiento, déficit consolidado y aseguramiento en salud; incumplió el déficit del GNC (el referendo no pasó) y la ejecución física de vías, tierras y transporte masivo.

**Línea base: contexto.**

- *Commodities* (índice real, 2000 = 100; entre paréntesis, veces la media de 1970-2025): café 91 (0,45), petróleo 136 (0,97), carbón 142 (0,63), oro 137 (0,58).
- *Tasa mundial:* fondos federales 2,3 % (−0,6 % real); bono a 10 años 4,3 %.
- *Conflicto:* homicidios por 100 mil: 47,5; coca: 82.575 ha; desplazamiento: 481.933 personas por año; secuestros (CNMH): 1.508 víctimas por año.
- *Instituciones:* WGI efectividad −0,34, estado de derecho −0,62, control de la corrupción −0,14; IPC de Transparencia: 38,5/100; capacidad estatal (Hanson y Sigman): 0,17 (2000).
- *Confianza:* interpersonal 18,6 % (Latinobarómetro) y sin dato (WVS; no empalman); confianza en el Congreso 24,8 %.
- *Gobernabilidad y favorabilidad:* coalición en el Senado sin dato al iniciar y sin dato a mitad; partido del presidente 0,0 %. F por la regla: sin dato (sin partido propio con curules; la coalición se armó después de la elección); F en la tabla de T06: media; G (juicio de T06): «alta con costo» (fuera de la regla). Aprobación (EAD): 63,2 %; ministros de Hacienda: 2; emergencias declaradas: 0. Con una regla única (brecha 07): R1, partido propio, baja; R2, partidos con ministro en los 90 primeros días, 41,2 % (media); R3, techo documentado, 41,2 % (media); no robusta. Detalle: R2: PC 13 + PL 29 (el ministro liberal pesa 7,7 % de los ministro-días en 90 días); con umbral de 10 % o ventana de 365 días, 12,7 % (baja).
- *Clima:* meses de El Niño: 14 de 48; de La Niña: 5.
- *Choques exógenos:* Petróleo WTI de 26,1 (2002) a 66,1 US$/barril (2006); Auge de los socios y de la demanda mundial: exportaciones +76,9 % (2002-05).
- *Choques semiendógenos (canal de la política interna):* Remesas (2,5-3,25 % del PIB) y revaluación del peso (−19,3 % en 2003-05): responden en parte a la política; Preferencias de EE. UU. (ATPDEA) y negociación del TLC; Ayuda del Plan Colombia.
- *Decisiones propias:* Seguridad democrática (pie de fuerza +25 %); Siete reformas tributarias y el impuesto al patrimonio; Referendo de 2003 (no superó el umbral); Reforma del SGP heredada (2001-02) con tope de crecimiento real.
- *Métricas base:* PIB por habitante 3,71 % anual (USD 4.404 de 2015); pobreza con USD 8,30: 61,6 %; pobreza nacional: MESEP 46,8 % (no empalmables); Gini: 54,2; informalidad: DANE 13 áreas 52,5 %; deuda del GNC: 40,4 % del PIB; balance del GNC: −4,04 % del PIB; servicio de la deuda externa: 41,1 % de las exportaciones; años de caída del PIB por habitante: ninguno; crisis: sin crisis fiscal abierta.

**Línea base: palancas efectivas promedio.**

| Palanca | Valor | Tipo | Nota y fuente |
|---|---|---|---|
| `corpTax` | 0,385 (38,5 %) | dato | 35 % más una sobretasa de 10 % (Ley 863 de 2003 para 2004-06; la de 2003 por la Ley 788 de 2002, por verificar). Fuente: D5 (2002, 2003). |
| `vat` | 0,16 (16,0 %) | dato | 16 %. Fuente: D5 (2000). |
| `payrollTax` | 0,09 (9,0 %) | estimación | Valor de config.js (SENA, ICBF y cajas); las tarifas históricas de cada parafiscal no están en el repositorio. Fuente: src/config.js; T05 P3; T10 P2. |
| `P.nonWageCost` | 0,475 (47,5 %) | estimación | Costo no salarial total ≈ 56,5 % (56,3-57,3 % (2002) y 55,3-56,3 % (2003, tras la Ley 789)) menos payrollTax. config.js trae 0,35 + 0,09 = 0,44. Fuente: T05 P3 (Mondragón-Vélez, Peña y Wills 2010, Tabla A3; fuente [1] de T05). |
| `royalty` | s. d. | sin dato | Tarifa efectiva sin serie en el repositorio (regímenes legales por verificar). Base: rentas de recursos naturales de 6,0 % del PIB (WDI NY.GDP.TOTL.RT.ZS). Fuente: D1. |
| `tariff` | 0,1191 (11,9 %) | dato | Arancel aplicado, promedio simple (ponderado: 9,80 %). Fuente: WDI TM.TAX.MRCH.SM.AR.ZS y TM.TAX.MRCH.WM.AR.ZS. |
| `regulation` | s. d. | sin dato | Índice del modelo sin equivalencia medida. Contexto: WGI calidad regulatoria 0,03 (escala −2,5 a 2,5). Fuente: D1 (WGI RQ.EST); src/config.js. |
| `competition` | s. d. | sin dato | Presupuesto de la autoridad de competencia sin dato en el repositorio. Fuente: src/config.js. |
| `minWage` | s. d. | sin dato | Sin cociente mínimo / salario de mercado en el repositorio. Proxy de tendencia: mínimo anual / PIB por habitante = 0,574 (en 2019: 0,468). Salario mínimo real: $983.157 de 2025 por mes (D3). Fuente: D3 salario_minimo_*; WDI NY.GDP.PCAP.CN. |
| `transfers` | s. d. | sin dato | Pensiones del GNC ≈ 3,1 % del PIB (2003); Familias en Acción desde 2001. Fuente: T03 P1-P2 (Junguito y Rincón; CARF); T10 P1. |
| `infra` | 0,0264 (2,6 %) | proxy | Formación bruta de capital fijo del gobierno general (base 2015); incluye edificios y equipo, no solo infraestructura; las tres bases no empalman. Fuente: D3 inversion_fbkf_gobierno_general_*. |
| `education` | 0,0409 (4,1 %) | dato | Gasto público en educación. Fuente: WDI SE.XPD.TOTL.GD.ZS. |
| `security` | 0,034 (3,4 %) | proxy | Gasto militar (SIPRI vía WDI) como proxy; la palanca del zoom es «policía y justicia» y la cobertura de la Policía en la serie no está confirmada. Fuente: WDI MS.MIL.XPND.GD.ZS. |
| `health` | 0,0441 (4,4 %) | dato | Gasto público interno en salud (incluye seguridad social). Fuente: WDI SH.XPD.GHED.GD.ZS. |
| `fire` | s. d. | sin dato | Gasto en bomberos y gestión del riesgo sin dato. Fuente: src/config.js. |
| `enforcement` | s. d. | sin dato | Presupuesto de la DIAN sin dato en el repositorio. Contexto: evasión del IVA de 30 % (2005); sin gasto de la DIAN en el repositorio. Fuente: T03 P5; src/config.js. |
| `monetization` | 0 (0,0 %) | dato | Constitución de 1991 (arts. 371-373) y Ley 31 de 1992: el Banco de la República no financia al Gobierno salvo unanimidad; deuda interna desde 1991. Fuente: T10 P5; T03 P7. |
| `P.targetRevenue` | 0,1239 (12,4 %) | dato | Serie compuesta de D3 (base 2015 del PIB). Junguito y Rincón (base 1975) dan niveles mayores en los setenta. config.js usa 0,225 como ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos»): fijar la cobertura antes de re-anclar. Fuente: D3 gnc_ingresos_tributarios_pib_compuesta. |
| `P.initialDebtGDP` | 0,457 (45,7 %) | dato | Valor de 2002 (serie compuesta de D3). Fuente: D3 gnc_deuda_bruta_pib_compuesta. |
| `rigidez` | 0,25 (25,0 %) | dato | 25,2 % (2002) y 29,1 % (2003); el SGP es 46 % del plan de inversiones. Fuente: T03 P2; ficha 2002 §5. |

**Lo prometido, en palancas.** Recuperar el control del territorio y bajar la violencia para atraer inversión; cerrar la brecha fiscal con el FMI (reformas pensional, laboral y de renovación del Estado); ampliar la cobertura social. Plan de inversiones de $112,7 billones de 2002 (46 % SGP por fórmula).

- `security`: presencia de la Fuerza Pública en todos los municipios; 160.000 soldados y 100.000 policías.
- `rigidez`: referendo: congelar el gasto dos años y suprimir contralorías territoriales.
- `health`: +5 millones de afiliados al régimen subsidiado.
- `education`: 1,5 millones de cupos en básica y media.
- `infra`: plan 2500 (3.232 km de pavimentación); 155,5 km de transporte masivo.
- `tierra`: 150.000 ha adjudicadas.
- *Metas de resultado y fiscales:* déficit del GNC de −6,4 % a −3,4 % del PIB (2005); consolidado de −4,0 % a −2,2 %.
- *Metas de resultado y fiscales:* crecimiento de 2,0 / 3,3 / 3,7 / 3,9 % (2003-06); desempleo de 10 % al final.
- Fuente: Ficha 2002 §3, §4 y §5 (Ley 812 de 2003; Bases).

**Contrafactuales.**

#### CF-2002-1 · gobernabilidad reglas · «techo»

- **Pregunta.** ¿Y si el referendo de 2003 hubiera superado el umbral y se hubieran aprobado el congelamiento del gasto por dos años y la supresión de contralorías territoriales?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M5, M3, M2.
- **Cambios.** `gobernabilidad`: 0 → 1 [años: 2003-2004 · unidad: probabilidad de aprobar el paquete del referendo · solo la pregunta 1 superó el umbral (25,11 %)]; `rigidez`: gasto indexado → congelado dos años [años: 2004-2005 · unidad: regla]; `fuga`: contralorías territoriales → suprimidas [años: 2004-2006 · unidad: regla · signo ambiguo: quitar control local podría subir la fuga].
- **Justificación.** Brecha del déficit del GNC en 2005: −4,9 % observado frente a −3,4 % planeado (1,5 puntos). El valor central de 0,5 puntos no tiene base [no verificado]: se usa el rango 0-1,5. Parte de la brecha es el traslado de pensiones del ISS (2004). Sin referendo, los cupos escolares llegaron a 94,6 % de la meta: evidencia en contra de un efecto grande en cupos.
- **Fuente.** Ficha 2002 §4 y §12 (fila 1); verificación, fila 15. Bases (cuadro 17); Informe al Congreso de 2006 (gráfica 9); T06 P3 y P13. Origen: ficha 2002 §12, fila 1 (central no verificado).
- **Métricas.** PIB por habitante: dinámica de M2; pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: déficit del GNC de 2005 0 a 1,5 puntos menor; deuda 0 a 4 puntos menor a 2006; crisis: sin canal.

#### CF-2002-2 · choque · «techo»

- **Pregunta.** ¿Y si el crudo se hubiera quedado cerca de US$26 (2002) en vez de subir a US$56,5 (2005) y US$66 (2006)?
- **Etiqueta y peldaño.** «techo», peldaño 3. **Módulos:** M1, M2.
- **Cambios.** `precioPetroleo`: WTI de 26,1 a 31,1, 41,4, 56,5 y 66,1 (2002-06) → ≈ 26 constante [años: 2003-2006 · unidad: US$ por barril · choque exógeno: separación de factores (Q2a)].
- **Justificación.** +20 % del crudo = +0,2-0,3 % del PIB a un año (estimación de las autoridades citada por el FMI); llevarlo a +117 % es extrapolación lineal fuera de rango: techo. Ingresos por propiedad del Gobierno Central de 2,6 % a 3,4 % del PIB (+0,5 a +0,8 puntos). El FMI anota que la bonanza fue más amplia que el petróleo.
- **Fuente.** Ficha 2002 §8 y §12 (fila 2); verificación, fila 16. FMI (Artículo IV, caja de petróleo y cuadro 3); FRED (WTI); Banco Mundial. Origen: ficha 2002 §12, fila 2 (corregida).
- **Métricas.** PIB por habitante: −0,4 a −0,6 puntos por año en 2003-06 sin el alza; pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: déficit consolidado de 2005 0,5-0,8 puntos peor; crisis: más presión fiscal sin el auge.

#### CF-2002-3 · rigidez · «techo»

- **Pregunta.** ¿Y si el SGP hubiera seguido atado a los ingresos corrientes en vez del tope de crecimiento real de 2001-2002?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M2, M4.
- **Cambios.** `rigidez`: SGP con crecimiento real de 2,5 % anual (Acto Legislativo 01 de 2001) → SGP atado a los ingresos corrientes (recaudo real +34,3 % en 2002-05) [años: 2003-2005 · unidad: regla · ≈ $3,5 billones de 2002 en 2005 ≈ 1,2-1,4 % del PIB].
- **Justificación.** Mide el valor de la regla heredada: sin ella, el déficit de 2005 habría sido 1,2-1,4 puntos mayor o la inversión menor. La senda legal exacta del SGP no se verificó en el acto legislativo [no verificado].
- **Fuente.** Ficha 2002 §12 (fila 3); verificación, fila 17 (rango recalculado). FMI (caja 1); Informe al Congreso de 2006. Origen: ficha 2002 §12, fila 3 (corregida).
- **Métricas.** PIB por habitante: dinámica de M2; pobreza: más gasto territorial (sin elasticidad); Gini: sin canal medido; informalidad: sin canal directo; deuda: +1,2 a +1,4 puntos del PIB de déficit en 2005 (contabilidad); crisis: más presión fiscal.

#### CF-2002-4 · conflicto seguridad · «techo»

- **Pregunta.** ¿Y si los homicidios se hubieran quedado en el nivel de 2002 (70,4 por 100 mil) en vez de caer a ≈ 41-48?
- **Etiqueta y peldaño.** «techo», peldaño 5 (antes «efecto», peldaño 2; brecha 03). **Módulos:** M4, M2.
- **Cambios.** `conflicto`: homicidios de 70,4 (2002) a 47,5 por 100 mil (promedio 2003-06) → 70,4 sostenido [años: 2003-2006 · unidad: tasa de homicidios · contrafactual inverso: mide cuánto aportó la caída].
- **Justificación.** Techo, no efecto (brecha 03): la elasticidad de la PTF a los homicidios de 0,02-0,04-0,08 sale de una regresión en niveles de series I(1) del documento de trabajo de 2001 (Cárdenas, CID WP 83, p. 14), que el autor llama «indicación parcial» y que no está en la versión publicada de 2007; el rango ×0,5 y ×2 es una convención, no un intervalo. ln(70,4/47,5) ≈ 0,39 ⇒ PTF 0,8 / 1,6 / 3,1 % menor sin la caída, como techo (cálculo propio). La regla micro de la brecha 03 da un piso de ≈ 0,4 % (central) a 0,8 % (alto) del producto, con un intervalo que incluye el cero. El «2 puntos de crecimiento por año» del propio plan no tiene fuente [no verificado] y no se usa. La caída coincide con la desmovilización de las AUC, la expansión militar y el auge externo: la atribución a la política es parcial.
- **Procedencia.** Cárdenas (2001) deja de ser ancla y pasa a previo descriptivo (cota) por la brecha 03; el contrafactual sale de la atribución con Shapley.
- **Fuente.** Ficha 2002 §4 y §12 (fila 4); verificación, fila 18. T08 P8 (Cárdenas 2001, p. 14); D3 homicidios_tasa_100mil_compuesta. Brecha 03 (§1, §3 y §5). Origen: ficha 2002 §12, fila 4 (reformulada con el canal de T08).
- **Métricas.** PIB por habitante: techo: PTF 0,8 / 1,6 / 3,1 % menor sin la caída (peldaño 5); piso micro de ≈ 0,4-0,8 % del producto (brecha 03); pobreza: más alta sin la caída (vía crecimiento); Gini: sin canal medido; informalidad: sin canal directo; deuda: gasto de defensa casi igual (≈ 3,4 % del PIB); crisis: más violencia y desplazamiento.

#### CF-2002-5 · ejecucion · «techo»

- **Pregunta.** ¿Y si la estructuración del plan 2500 y la delegación de tierras hubieran funcionado (ejecución física de 66 % a 100 %)?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M4, M2.
- **Cambios.** `ejecucion`: 0,662 → 1 [años: 2003-2006 · unidad: fracción de la meta física de pavimentación (3.232 km) · faltaron ≈ 1.090 km; tierras 54 de 150 mil ha; masivo 66,5 de 155,5 km]; `infra`: gasto efectivo del componente vial → +≈ 51 % [años: 2003-2006 · unidad: fracción].
- **Justificación.** La ejecución física fue el cuello («fallas en la estructuración financiera del plan 2500»); la plata estaba. El efecto en crecimiento no tiene dato en la ficha: se usa la elasticidad del capital público (peldaño 3).
- **Fuente.** Ficha 2002 §4 y §12 (fila 5); verificación, fila 19 (aritmética verificada). Informe al Congreso de 2006 (fuente [4]). Origen: ficha 2002 §12, fila 5 (verificada).
- **Métricas.** PIB por habitante: más capital público (elasticidad 0,083-0,122, peldaño 3); pobreza: sin canal medido; Gini: tierras: a la baja si se adjudican 96 mil ha más (sin dato); informalidad: sin canal directo; deuda: sin cambio si la plata ya estaba apropiada; crisis: sin canal.

### 3.10 · 2006-2010 · «Estado Comunitario: Desarrollo para Todos»

> Ficha: `investigacion/pnd/2006-estado-comunitario-desarrollo-para-todos.md` · capa pública · M9: no aplica (antes de 2010)

**Lectura.** Medido por productos (90-94 % de cumplimiento) mientras fallaban las metas de resultado: crecimiento de 3,9 % frente a ≥ 5 %, Gini sin cambio y homicidios por encima de la meta. La bonanza de 2007-08 no se ahorró, la crisis de 2009 subió el déficit y la obra (corredores arteriales) quedó en 19 de 1.554 km a mayo de 2010.

**Línea base: contexto.**

- *Commodities* (índice real, 2000 = 100; entre paréntesis, veces la media de 1970-2025): café 130 (0,64), petróleo 217 (1,55), carbón 262 (1,16), oro 252 (1,06).
- *Tasa mundial:* fondos federales 2,4 % (0,2 % real); bono a 10 años 3,9 %.
- *Conflicto:* homicidios por 100 mil: 36,7; coca: 77.422 ha; desplazamiento: 371.097 personas por año; secuestros (CNMH): 456 víctimas por año.
- *Instituciones:* WGI efectividad −0,13, estado de derecho −0,44, control de la corrupción −0,29; IPC de Transparencia: 37,0/100; capacidad estatal (Hanson y Sigman): 0,17 (2000) y 0,62 (2015).
- *Confianza:* interpersonal 16,1 % (Latinobarómetro) y 14,3 % (2010) (WVS; no empalman); confianza en el Congreso 32,5 %.
- *Gobernabilidad y favorabilidad:* coalición en el Senado 52,0 % al iniciar y 52,0 % a mitad; partido del presidente 19,6 %. F por la regla: alta (coalición de 52,0 % del Senado); F en la tabla de T06: alta; G (juicio de T06): «alta con costo» (fuera de la regla). Aprobación (EAD): 64,0 %; ministros de Hacienda: 2; emergencias declaradas: 2. Con una regla única (brecha 07): R1, partido propio, baja; R2, partidos con ministro en los 90 primeros días, 37,3 % (media); R3, techo documentado, 52,0 % (alta); no robusta. Detalle: R2: PU + PC (CR sin ministro); R3: + CR.
- *Clima:* meses de El Niño: 14 de 48; de La Niña: 18.
- *Choques exógenos:* Crisis financiera global (2008-09): PIB de 6,7 % a 1,1 %; exportaciones −12,7 % en 2009; Términos de intercambio de 119 (2006) a 132,4 (2008) y 145 (2010) (2000 = 100).
- *Choques semiendógenos (canal de la política interna):* Ruptura comercial con Venezuela (2009-10): exportaciones −33,5 % y −64,9 %; decisión de ambos gobiernos; TLC con EE. UU. sin ratificar y dependencia del ATPDEA.
- *Decisiones propias:* Ley 1111 de 2006 (renta de 35 % a 33 % y deducción de 40 % por inversión); Bonanza sin regla de ahorro; Incentivos por resultados militares (ejecuciones extrajudiciales, JEP); Apreciación real (≈ +20 % en 2006-10) frente a un plan que suponía devaluación.
- *Métricas base:* PIB por habitante 2,68 % anual (USD 5.064 de 2015); pobreza con USD 8,30: 51,8 %; pobreza nacional: MESEP 39,8 % (no empalmables); Gini: 54,5; informalidad: OIT 67,7 %; DANE 13 áreas 51,2 %; deuda del GNC: 38,6 % del PIB; balance del GNC: −3,25 % del PIB; servicio de la deuda externa: 21,6 % de las exportaciones; años de caída del PIB por habitante: 2009; crisis: crisis global de 2009 (PIB 1,1 %).

**Línea base: palancas efectivas promedio.**

| Palanca | Valor | Tipo | Nota y fuente |
|---|---|---|---|
| `corpTax` | 0,3325 (33,2 %) | dato | 34 % en 2007 y 33 % en 2008-10 (Ley 1111 de 2006). Fuente: D5 (2006); ficha 2006 (verificada). |
| `vat` | 0,16 (16,0 %) | dato | 16 %. Fuente: D5. |
| `payrollTax` | 0,09 (9,0 %) | estimación | Valor de config.js (SENA, ICBF y cajas); las tarifas históricas de cada parafiscal no están en el repositorio. Fuente: src/config.js; T05 P3; T10 P2. |
| `P.nonWageCost` | 0,493 (49,3 %) | estimación | Costo no salarial total ≈ 58,3 % (57,3-59,3 % (2006)) menos payrollTax. config.js trae 0,35 + 0,09 = 0,44. Fuente: T05 P3 (Mondragón-Vélez, Peña y Wills 2010, Tabla A3; fuente [1] de T05). |
| `royalty` | s. d. | sin dato | Tarifa efectiva sin serie en el repositorio (regímenes legales por verificar). Base: rentas de recursos naturales de 6,8 % del PIB (WDI NY.GDP.TOTL.RT.ZS). Fuente: D1. |
| `tariff` | 0,1088 (10,9 %) | dato | Arancel aplicado, promedio simple (ponderado: 8,70 %). Fuente: WDI TM.TAX.MRCH.SM.AR.ZS y TM.TAX.MRCH.WM.AR.ZS. |
| `regulation` | s. d. | sin dato | Índice del modelo sin equivalencia medida. Contexto: WGI calidad regulatoria 0,15 (escala −2,5 a 2,5). Fuente: D1 (WGI RQ.EST); src/config.js. |
| `competition` | s. d. | sin dato | Presupuesto de la autoridad de competencia sin dato en el repositorio. Fuente: src/config.js. |
| `minWage` | s. d. | sin dato | Sin cociente mínimo / salario de mercado en el repositorio. Proxy de tendencia: mínimo anual / PIB por habitante = 0,517 (en 2019: 0,468). Salario mínimo real: $1.036.832 de 2025 por mes (D3). Fuente: D3 salario_minimo_*; WDI NY.GDP.PCAP.CN. |
| `transfers` | s. d. | sin dato | Familias en Acción a ≈ 2,2 millones de familias (2009-2010); pensiones sin dato anual. Fuente: T03 P1-P2 (Junguito y Rincón; CARF); T10 P1. |
| `infra` | 0,0284 (2,8 %) | proxy | Formación bruta de capital fijo del gobierno general (base 2015); incluye edificios y equipo, no solo infraestructura; las tres bases no empalman. Fuente: D3 inversion_fbkf_gobierno_general_*. |
| `education` | 0,0441 (4,4 %) | dato | Gasto público en educación. Fuente: WDI SE.XPD.TOTL.GD.ZS. |
| `security` | 0,0364 (3,6 %) | proxy | Gasto militar (SIPRI vía WDI) como proxy; la palanca del zoom es «policía y justicia» y la cobertura de la Policía en la serie no está confirmada. Fuente: WDI MS.MIL.XPND.GD.ZS. |
| `health` | 0,0493 (4,9 %) | dato | Gasto público interno en salud (incluye seguridad social). Fuente: WDI SH.XPD.GHED.GD.ZS. |
| `fire` | s. d. | sin dato | Gasto en bomberos y gestión del riesgo sin dato. Fuente: src/config.js. |
| `enforcement` | s. d. | sin dato | Presupuesto de la DIAN sin dato en el repositorio. Contexto: evasión del IVA de 24-28 % (2006-2010) y de renta de sociedades de 34-45 % (2007-2012). Fuente: T03 P5; src/config.js. |
| `monetization` | 0 (0,0 %) | dato | Constitución de 1991 (arts. 371-373) y Ley 31 de 1992: el Banco de la República no financia al Gobierno salvo unanimidad; deuda interna desde 1991. Fuente: T10 P5; T03 P7. |
| `P.targetRevenue` | 0,1307 (13,1 %) | dato | Serie compuesta de D3 (base 2015 del PIB). Junguito y Rincón (base 1975) dan niveles mayores en los setenta. config.js usa 0,225 como ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos»): fijar la cobertura antes de re-anclar. Fuente: D3 gnc_ingresos_tributarios_pib_compuesta. |
| `P.initialDebtGDP` | 0,404 (40,4 %) | dato | Valor de 2006 (serie compuesta de D3). Fuente: D3 gnc_deuda_bruta_pib_compuesta. |
| `rigidez` | 0,226 (22,6 %) | dato |  Fuente: T03 P2. |

**Lo prometido, en palancas.** Estado «promotor y subsidiario»: seguridad → confianza → inversión → crecimiento no inferior a 5 % → empleo y recaudo → gasto social y menos pobreza. Plan plurianual de $228,56 billones de 2006 (25,3 % privado).

- `corpTax`: renta de 35 % a 33 % y deducción de 40 % por inversión en activos fijos (Ley 1111 de 2006).
- `infra`: inversión total de 25,2 % a 26,1 % del PIB; inversión pública de 6,6 % a 7,6 % del PIB (prevista); corredores arteriales de 1.554 km.
- `transfers`: Familias en Acción a 1,5 millones de familias; Red Juntos.
- *Metas de resultado y fiscales:* pobreza de 49,2 % a 39 %; Gini de 0,55 a 0,50; desempleo de 11,9 % a 8,8 %; homicidios de 25 por 100 mil en 2010.
- Fuente: Ficha 2006 §3, §4 y §5 (Ley 1151 de 2007).

**Contrafactuales.**

#### CF-2006-1 · ahorro bonanza · «techo»

- **Pregunta.** ¿Y si la bonanza de 2007-2008 se hubiera ahorrado con una regla fiscal como la de 2011?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M1, M2.
- **Cambios.** `ahorroBonanza`: 0 → 0,5-1,0 [años: 2007-2008 · unidad: fracción del exceso de los excedentes financieros del GNC sobre su nivel de 2006 ($4,2 billones) · exceso de $1,5 billones (0,36 % del PIB) en 2007 y $4,9 billones (1,03 %) en 2008]; `estabilidadReglas`: sin regla fiscal → regla con ahorro del componente cíclico [años: 2007-2010 · unidad: regla (M1)].
- **Justificación.** El fondo acumulado (0,7 % a 1,4 % del PIB) habría cubierto entre un tercio y tres cuartos del salto del déficit de 2009 (+1,9 puntos) sin deuda nueva. La deuda bruta de 2009 (38,9 %) baja 0,7-1,4 puntos solo si el gasto de 2007-08 se reduce en esos montos.
- **Fuente.** Ficha 2006 §5 y §12 (fila 1); verificación (corregida). Confis vía Banco de la República (fuente [13]); CONPES 3665 (fuente [10]). Origen: ficha 2006 §12, fila 1 (corregida).
- **Métricas.** PIB por habitante: menos gasto en 2007-08 y menos ajuste en 2009-10 (dinámica); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: 0,7-1,4 puntos menos de deuda en 2009 (condicional); crisis: colchón ante 2009.

#### CF-2006-2 · ejecucion · «techo»

- **Pregunta.** ¿Y si los proyectos anticíclicos y los corredores hubieran estado estructurados (estudios, predios, licencias) antes de 2009?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M2.
- **Cambios.** `ejecucion`: 0,872 → 0,9 [años: 2009 · unidad: ejecución pública de la política anticíclica · +$0,63 billones (0,12 % del PIB); cota ilustrativa de 0,72 a 0,90 (toda la política): +$4,0 billones (0,80 % del PIB)].
- **Justificación.** Con el multiplicador de la ficha (0,5 a 1,0), el impulso adicional al PIB de 2009 sería de 0,06 a 0,13 puntos (0,4 a 0,8 en la cota). El efecto sobre los corredores (adjudicados en jun-2009) no se cuantifica. Ese multiplicador ya no es «sin fuente», pero el rango de los estudios es de un orden de magnitud (brecha 08): 0,12-0,17 (SVAR 1990-2005) a 1,12-1,20 (SVAR 1980-2007) para el gasto total, y 0,3 / 1,1 / 2,5 para la inversión pública según la eficiencia. En el motor, el canal consistente con M2 es el de capital (elasticidad 0,07-0,12), no el de demanda. Con ese rango el impulso de 2009 va de +0,01 a +0,30 puntos.
- **Fuente.** Ficha 2006 §5 y §12 (fila 2); verificación (corregida: 87,2 % es la ejecución pública). Balance de 2009, cuadro A1 (fuentes [5] y [8]). Origen: ficha 2006 §12, fila 2 (corregida).
- **Métricas.** PIB por habitante: +0,01 a +0,30 puntos en 2009 según el multiplicador (brecha 08); +0,06 a +0,13 con el 0,5-1,0 de la ficha; pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: sube el déficit de 2009 si no se compensa; crisis: sin canal.

#### CF-2006-3 · recaudo · «techo»

- **Pregunta.** ¿Y si la reforma de 2006 no hubiera bajado la renta de 35 % a 33 % ni subido la deducción por inversión de 30 % a 40 %?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2.
- **Cambios.** `corpTax`: 0,33 → 0,35 [años: 2008-2010 · unidad: tarifa de renta de sociedades]; `P.depAllow`: deducción de 40 % por inversión en activos fijos → 30 % (deducción previa [no verificado]) [años: 2007-2010 · unidad: valor presente de las deducciones (0,5 en config.js) · bajar en proporción].
- **Justificación.** Cota superior del valor fiscal de la deducción adicional: 0,10 × 33 % × inversión privada (22 % del PIB × 70,4 % privada) ≈ 0,5 % del PIB por año. El efecto de la rebaja de 2 puntos queda sin calcular por falta de la base. La inversión subió en 2007 y cayó en 2008: no se separa del ciclo.
- **Fuente.** Ficha 2006 §12 (fila 4); verificación (cota recalculada). Ley 1111 de 2006 (fuente [21]); Banco Mundial (inversión); plan (participación privada). Origen: ficha 2006 §12, fila 4 (corregida).
- **Métricas.** PIB por habitante: menor inversión privada (elasticidad al costo de capital sin estudio colombiano); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: hasta 0,5 puntos del PIB más de recaudo por año (cota); crisis: sin canal.

#### CF-2006-4 · conflicto seguridad · «techo»

- **Pregunta.** ¿Y si los resultados militares se hubieran medido con indicadores verificables de captura y desmovilización bajo control judicial?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M6, M4.
- **Cambios.** `justicia`: incentivos por bajas → indicadores verificables con control judicial [años: 2006-2008 · unidad: regla · evitar los casos de 2006-08: 1.254 + 1.634 + 792 = 3.680 víctimas (cifras provisionales de la JEP, Auto 033 de 2021)]; `cumplimiento`: sanción débil y detección tardía → control judicial previo [años: 2006-2008 · unidad: regla].
- **Justificación.** La victimización registrada cayó 92 % entre 2007 y 2009 mientras los homicidios pasaron de 39 a 35,2 por 100 mil: compatible con que la baja de homicidios no dependiera de esos hechos, sin demostrarlo. Efecto macro no medible con esta evidencia.
- **Fuente.** Ficha 2006 §10 y §12 (fila 3); verificación (corregida). JEP, Auto 033 de 2021 (fuentes [16] y [17]); Policía (fuente [9]). Origen: ficha 2006 §12, fila 3 (corregida).
- **Métricas.** PIB por habitante: sin canal medido; pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: sin canal; crisis: más legitimidad y confianza (M6, hipótesis).

#### CF-2006-5 · choque · «techo»

- **Pregunta.** ¿Y si el comercio con Venezuela se hubiera mantenido en 2009-2010?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2, M1.
- **Cambios.** `comercioVenezuela`: λ = 0,73 por año (2008-10) → 0 [años: 2009-2010 · unidad: decaimiento anual de las exportaciones a Venezuela (T07) · ≈ USD 4.700 millones menos en 2009-10; techo de ≈ 1,9 % del PIB en exportaciones perdidas].
- **Justificación.** Choque semiendógeno (decisión de ambos gobiernos): se reporta como canal de la política exterior, no como fuerza externa (arquitectura §2.7). El efecto en el PIB no tiene magnitud.
- **Fuente.** Ficha 2006 §8; T07 P1, P3 (fila 17) y P11 (WITS; cálculo propio verificado). Origen: nuevo (T07 P11).
- **Métricas.** PIB por habitante: más exportaciones manufactureras (sin elasticidad); pobreza: sin canal medido; Gini: sin canal medido; informalidad: empleo en la frontera (sin dato); deuda: sin canal directo; crisis: sin canal.

### 3.11 · 2010-2014 · «Prosperidad para Todos»

> Ficha: `investigacion/pnd/2010-prosperidad-para-todos.md` · capa pública · M9: aplica (prueba de estrés pareada desde el estado fiscal del plan)

**Lectura.** Buena nota en lo macro (regla fiscal, grado de inversión) y en lo social (pobreza de 37,2 % a 28,5 % en la serie empalmada), en buena parte sobre la bonanza petrolera; mala en la ejecución de obras y del SGR. Donde hubo un ejecutor con meta clara (vivienda gratuita) se cumplió; donde hubo muchos, se atrasó.

**Línea base: contexto.**

- *Commodities* (índice real, 2000 = 100; entre paréntesis, veces la media de 1970-2025): café 174 (0,86), petróleo 286 (2,03), carbón 278 (1,23), oro 401 (1,69).
- *Tasa mundial:* fondos federales 0,1 % (−1,9 % real); bono a 10 años 2,4 %.
- *Conflicto:* homicidios por 100 mil: 33,4; coca: 57.218 ha; desplazamiento: 307.286 personas por año; secuestros (CNMH): 381 víctimas por año.
- *Instituciones:* WGI efectividad 0,02, estado de derecho −0,43, control de la corrupción −0,36; IPC de Transparencia: 35,8/100; capacidad estatal (Hanson y Sigman): 0,62 (2015).
- *Confianza:* interpersonal 17,3 % (Latinobarómetro) y 14,3 % (2010) (WVS; no empalman); confianza en el Congreso 24,8 %.
- *Gobernabilidad y favorabilidad:* coalición en el Senado 82,4 % al iniciar y 82,4 % a mitad; partido del presidente 27,5 %. F por la regla: alta (coalición de 82,4 % del Senado); F en la tabla de T06: alta; G (juicio de T06): alta. Aprobación (EAD): 51,1 %; ministros de Hacienda: 2; emergencias declaradas: 2. Con una regla única (brecha 07): R1, partido propio, baja; R2, partidos con ministro en los 90 primeros días, 73,5 % (alta); R3, techo documentado, 82,4 % (alta); robusta. Detalle: R2: PU, PC, PL y CR; R3: + PIN.
- *Clima:* meses de El Niño: 0 de 48; de La Niña: 17.
- *Choques exógenos:* Bonanza petrolera: Brent de USD 79,8 (2010) a 111,5-112,0 (2011-12) y 99,3 (2014); Ola invernal de La Niña (2010-11): $11,2 billones de daños (≈ 2 % del PIB); Desaceleración global de 2011-12.
- *Choques semiendógenos (canal de la política interna):* Grado de inversión (S&P, Fitch y DBRS en 2011): depende de la política fiscal; Entrada de capitales y apreciación (IED de USD 6.430 a 16.169 millones, 2010-14).
- *Decisiones propias:* Regla fiscal (Ley 1473 de 2011) y nuevo SGR (2012); Ley 1607 de 2012: rebaja de 13,5 puntos de aportes de nómina con el CREE; Paros estudiantil, minero y agrario (2011-13) y sus concesiones.
- *Métricas base:* PIB por habitante 4,10 % anual (USD 5.806 de 2015); pobreza con USD 8,30: 44,8 %; pobreza nacional: MESEP 31,5 %; vigente 38,9 % (no empalmables); Gini: 53,5; informalidad: OIT 65,7 %; DANE 13 áreas 50,0 %; deuda del GNC: 40,2 % del PIB; balance del GNC: −2,47 % del PIB; servicio de la deuda externa: 18,5 % de las exportaciones; años de caída del PIB por habitante: ninguno; crisis: grado de inversión ganado en 2011.

**Línea base: palancas efectivas promedio.**

| Palanca | Valor | Tipo | Nota y fuente |
|---|---|---|---|
| `corpTax` | 0,335 (33,5 %) | dato | 33 % en 2011-12; 25 % + CREE de 9 % = 34 % en 2013-14 (Ley 1607 de 2012). Fuente: D5 (2012); T10 P2. |
| `vat` | 0,16 (16,0 %) | dato | 16 %. Fuente: D5. |
| `payrollTax` | 0,07 (7,0 %) | estimación | 0,09 en 2011-12 y 0,04 desde 2013-14 para salarios de menos de 10 mínimos. Fuente: src/config.js; T05 P3; T10 P2. |
| `P.nonWageCost` | 0,46 (46,0 %) | estimación | Costo no salarial total ≈ 53,0 % (≈ 58 % hasta 2012; −5 puntos desde mayo de 2013 y −8,5 desde enero de 2014 para salarios de menos de 10 mínimos (Ley 1607)) menos payrollTax. config.js trae 0,35 + 0,09 = 0,44. Fuente: T05 P3 (Mondragón-Vélez, Peña y Wills 2010, Tabla A3; fuente [1] de T05). |
| `royalty` | 0,08 (8,0 %) | estimación | Tarifa efectiva sin serie en el repositorio (regímenes legales por verificar). Base: rentas de recursos naturales de 8,0 % del PIB (WDI NY.GDP.TOTL.RT.ZS). Se deja el valor de config.js. Fuente: src/config.js; D1. |
| `tariff` | 0,0578 (5,8 %) | dato | Arancel aplicado, promedio simple (ponderado: 4,67 %). Fuente: WDI TM.TAX.MRCH.SM.AR.ZS y TM.TAX.MRCH.WM.AR.ZS. |
| `regulation` | 0,5 | estimación | Índice del modelo sin equivalencia medida. Contexto: WGI calidad regulatoria 0,30 (escala −2,5 a 2,5). Se deja el valor de config.js. Fuente: D1 (WGI RQ.EST); src/config.js. |
| `competition` | 0,0005 (0,05 %) | estimación | Presupuesto de la autoridad de competencia sin dato en el repositorio. Valor de config.js. Fuente: src/config.js. |
| `minWage` | 0,86 | estimación | Proxy: ≈ 0,85-0,90 del salario mediano en 2019 (OCDE vía Banco de la República, de segunda mano, no verificado) escalado con el cociente mínimo anual / PIB por habitante (0,461 en el periodo frente a 0,468 en 2019). No es un índice de Kaitz. Fuente: T05 P3 (fuente [34], no verificada); cálculo propio con D3 y WDI NY.GDP.PCAP.CN. Contraste: ILOSTAT (microdatos de la GEIH): mínimo / mediana mensual de los asalariados de 0,89 (2010) y 0,88 (2014); sin los años intermedios en la brecha 01. El proxy queda dentro de 0,02-0,03 de esos puntos. |
| `transfers` | 0,045 (4,5 %) | estimación | Pensiones del GNC sin dato anual en el repositorio (3,2 % en 2019) más programas focalizados sin serie consolidada. Estimación de trabajo; config.js trae 0,07. Fuente: T03 P1-P2 (Junguito y Rincón; CARF); T10 P1. |
| `infra` | 0,0354 (3,5 %) | proxy | Formación bruta de capital fijo del gobierno general (base 2015); incluye edificios y equipo, no solo infraestructura; las tres bases no empalman. Fuente: D3 inversion_fbkf_gobierno_general_*. |
| `education` | 0,0459 (4,6 %) | dato | Gasto público en educación. Fuente: WDI SE.XPD.TOTL.GD.ZS. |
| `security` | 0,0315 (3,1 %) | proxy | Gasto militar (SIPRI vía WDI) como proxy; la palanca del zoom es «policía y justicia» y la cobertura de la Policía en la serie no está confirmada. Fuente: WDI MS.MIL.XPND.GD.ZS. |
| `health` | 0,0491 (4,9 %) | dato | Gasto público interno en salud (incluye seguridad social). Fuente: WDI SH.XPD.GHED.GD.ZS. |
| `fire` | 0,002 (0,20 %) | estimación | Gasto en bomberos y gestión del riesgo sin dato. Valor de config.js. Fuente: src/config.js. |
| `enforcement` | 0,003 (0,30 %) | estimación | Presupuesto de la DIAN sin dato en el repositorio. Contexto: evasión del IVA de 25-27 % (2009-2010) y de renta de sociedades de 34-43 % (2010-2012). Valor de config.js. Fuente: T03 P5; src/config.js. |
| `monetization` | 0 (0,0 %) | dato | Constitución de 1991 (arts. 371-373) y Ley 31 de 1992: el Banco de la República no financia al Gobierno salvo unanimidad; deuda interna desde 1991. Fuente: T10 P5; T03 P7. |
| `P.targetRevenue` | 0,1403 (14,0 %) | dato | Serie compuesta de D3 (base 2015 del PIB). Junguito y Rincón (base 1975) dan niveles mayores en los setenta. config.js usa 0,225 como ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos»): fijar la cobertura antes de re-anclar. Fuente: D3 gnc_ingresos_tributarios_pib_compuesta. |
| `P.initialDebtGDP` | 0,386 (38,6 %) | dato | Valor de 2010 (serie compuesta de D3). Fuente: D3 gnc_deuda_bruta_pib_compuesta. |
| `rigidez` | 0,66 (66,0 %) | estimación | Estimación académica citada por Hacienda (Iregui y otros, 2006, vía MFMP 2019). Fuente: Ficha 2014 §12; T13 (k.rigidez_inversion). |

**Lo prometido, en palancas.** Cinco locomotoras (innovación, agro, infraestructura, minería y energía, vivienda), regla fiscal, reforma de regalías, Ley de víctimas y un plan de inversiones de $564 billones de 2010 (40 % privado).

- `infra`: inversión total a 30 % del PIB; plan de inversiones de $563,9 billones de 2010 (34,6 % PGN, 40,3 % privado).
- `estabilidadReglas`: regla fiscal estructural (Ley 1473 de 2011).
- `capacidadTerritorial`: Sistema General de Regalías (reparto entre todos los territorios).
- *Metas de resultado y fiscales:* crecimiento de 4,5 % a 6,2 %; desempleo de 12,0 % a 8,9 %; pobreza de 45,5 % a 38 % (serie anterior); Gini de 0,58 a 0,54; recaudo de 14 % del PIB; déficit del GNC de 4,2 % a 2,4 %.
- Fuente: Ficha 2010 §3, §4 y §5 (Ley 1450 de 2011).

**Contrafactuales.**

#### CF-2010-1 · ahorro bonanza · «techo»

- **Pregunta.** ¿Qué habría pasado en 2015-2016 si una parte mayor de la renta petrolera de 2011-2014 se hubiera ahorrado?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M1, M2, M9.
- **Cambios.** `ahorroBonanza`: ≈ 0 (el SGR ya tenía fondos de ahorro; cuantía sin dato) → 0,5 [años: 2011-2014 · unidad: fracción del exceso de renta petrolera sobre el nivel de 2010 (4,4 % del PIB) · exceso de 6,7 puntos del PIB acumulados ⇒ ≈ 3,35 puntos ahorrados (cota: la parte fiscal del exceso no está medida)].
- **Justificación.** Compensa la caída de los dividendos de Ecopetrol al GNC en 2015-16 (de $10,8 a $4,1 y $2,4 billones; ≈ 0,9 y 1,1 % del PIB de 2014): el déficit proyectado de 3,0 % (2015) y 3,6 % (2016) bajaría ≈ 0,9 y 1,1 puntos. En M9 se corre como prueba de estrés desde el estado fiscal de 2014, pareada contra el statu quo.
- **Fuente.** Ficha 2010 §8 y §12 (fila 1); verificación (aritmética verificada). Banco Mundial (renta petrolera); Banco de la República, Recuadro 3 (dividendos y déficit proyectado). Origen: ficha 2010 §12, fila 1 (verificada).
- **Métricas.** PIB por habitante: menos gasto en 2011-14 y menos ajuste en 2015-16 (dinámica); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: ≈ 0,9-1,1 puntos menos de déficit en 2015-16; crisis: M9: diferencia pareada del riesgo de default desde 2014.

#### CF-2010-2 · ejecucion · «techo»

- **Pregunta.** ¿Y si el SGR hubiera reconocido las diferencias de capacidad municipal (proyectos tipo, ejecutor nacional para los débiles, asistencia técnica por etapa)?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M4, M2, M9.
- **Cambios.** `ejecucion`: 0,556 → 0,87 [años: 2012-2014 · unidad: compromiso de recursos territoriales de inversión (la base no es solo SGR) · +$5,6 billones (≈ 0,7 % del PIB de 2014); 55,6 % (compromiso) y 87 % (ejecución nacional) miden cosas distintas]; `capacidadTerritorial`: SGR sin reconocer capacidades (29,8 días de verificación) → proyectos tipo, ejecutor nacional y asistencia técnica [años: 2012-2014 · unidad: regla].
- **Justificación.** Es el ejemplo de techo de la arquitectura (§2.3 M10): la magnitud es la brecha entre dos ejecutores distintos. Fedesarrollo halló que los municipios más pobres presentaban más proyectos pero se les aprobaba una fracción menor (−76 % de probabilidad de aprobación por punto de IPM).
- **Fuente.** Ficha 2010 §6 y §12 (fila 2); verificación (corregida: la base no es SGR). La República citando a la Contraloría (fuente [10]); Presidencia (fuente [24]); T14 (mecanismos M11 y M12). Origen: ficha 2010 §12, fila 2 (corregida; ilustrativa).
- **Métricas.** PIB por habitante: más inversión regional (elasticidad del capital público, peldaño 3); pobreza: a la baja en municipios pobres (sin elasticidad); Gini: convergencia regional (sin dato); informalidad: sin canal directo; deuda: sube el gasto ejecutado; crisis: M9: diferencia pareada.

#### CF-2010-3 · costo laboral · «efecto»

- **Pregunta.** ¿Y si la rebaja de aportes de nómina de la Ley 1607 (13,5 puntos) se hubiera hecho en 2011, con el plan, y no con efecto en 2013-2014?
- **Etiqueta y peldaño.** «efecto», peldaño 2. **Módulos:** M6, M2, M9.
- **Cambios.** `payrollTax`: 0,09 → 0,04 [años: 2011-2012 (desde mayo de 2013 igual a lo observado) · unidad: fracción del salario formal · SENA 2 % + ICBF 3 % (T05 P3)]; `P.nonWageCost`: 0,35 → 0,265 [años: 2011-2013 (desde enero de 2014 igual a lo observado) · unidad: fracción del salario · salud del empleador, 8,5 %]; `corpTax`: 0,33 → 0,34 [años: 2011-2012 · unidad: fracción · compensación como en la Ley 1607: renta de 25 % más CREE de 9 %].
- **Justificación.** Respuesta con estudio: Kugler y Kugler (2009, ancla de M6) dan −0,16 a −0,50 % de empleo formal por punto de aportes (central −0,27): −13,5 puntos ⇒ +2,2 / +3,6 / +6,8 % de empleo formal y +1,9 a +3,1 % de salario formal, dos años antes. La ficha traducía la rebaja como payrollTax 0,09 → 0,049 (rebaja relativa sobre la palanca equivocada); aquí se separan los 5 puntos de parafiscales y los 8,5 de salud (T05 P3; verificación de T05, fila 20). El modelo no distingue salarios menores de 10 mínimos: aplicarlo a todo el empleo formal es cota alta.
- **Procedencia.** La magnitud la fija Kugler y Kugler (2009), ancla de M6. Fernández y Villar (2017), Kugler, Kugler y Herrera-Prada (2017) y Bernal y otros (2017) son el patrón reservado 11: validan el Δ y no fijan nada.
- **Fuente.** Ficha 2010 §12 (fila 3); verificación (aritmética de config verificada). T05 P3 y mecanismos T05-01 y T05-02; Kugler y Kugler (2009), NBER WP 13855, Tabla 3; T10 P2. Origen: ficha 2010 §12, fila 3 (traducción a palancas corregida).
- **Métricas.** PIB por habitante: más empleo formal (dinámica de M2); pobreza: a la baja leve (empleo formal; conversión de M2); Gini: sin canal medido; informalidad: a la baja: validación con el patrón reservado 11 (−4,8 puntos en los afectados, Fernández y Villar 2017); deuda: ≈ neutra (compensada con el CREE); crisis: M9: diferencia pareada desde el estado fiscal neutro.

#### CF-2010-4 · ejecucion · «techo»

- **Pregunta.** ¿Y si la reconstrucción de la ola invernal se hubiera ejecutado con el modelo de la vivienda gratuita (un ejecutor, meta anual, fiducia)?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M2.
- **Cambios.** `ejecucion`: 0,117 → 0,803 [años: 2011-2014 · unidad: fracción entregada de la meta de vivienda · +68,6 puntos ≈ +39.800 viviendas (6.787 de 58.087 entregadas a mar-2015 frente a 80,3 % de la meta de vivienda gratuita)].
- **Justificación.** La arquitectura (§5.1) advierte que comparar el Fondo Adaptación con la vivienda gratuita «con igual desempeño por unidad» compara casos no comparables: es techo, no efecto. Un ejecutor único tampoco bastó en la refinería de Cartagena ni en la red férrea.
- **Fuente.** Ficha 2010 §12 (fila 4); verificación (aritmética verificada). Contraloría (fuente [11]); DNP (fuente [4]); T07 P12 (Fondo Adaptación: 10-12 % de ejecución a cuatro años). Origen: ficha 2010 §12, fila 4 (techo: casos no comparables).
- **Métricas.** PIB por habitante: sin canal medido; pobreza: damnificados con vivienda tres años antes (sin elasticidad); Gini: sin canal medido; informalidad: sin canal directo; deuda: sin cambio (plata ya apropiada); crisis: sin canal.

#### CF-2010-5 · regulacion · «techo»

- **Pregunta.** ¿Y si el trámite minero hubiera respondido en 180 días en vez de 403 y el Código de Minas se hubiera consultado antes?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2, M4, M9.
- **Cambios.** `regulation`: 403 días de respuesta de concesión → 180 días (−55 %) [años: 2011-2014 · unidad: tiempo del trámite minero (la escala 0-1 de regulation no tiene equivalencia medida) · en el zoom: bajar regulation solo en minería, con valor por fijar]; `ilegal`: minería sin título → más minería con título [años: 2011-2014 · unidad: fracción ilegal del área minera · hipótesis].
- **Justificación.** Techo de producción de carbón: de 88,6 a 124 millones de toneladas (+35,4). El DNP atribuye el menor aporte minero de 2014 a la tasa de cambio y a los precios, no al trámite: el efecto real es una fracción del techo.
- **Fuente.** Ficha 2010 §12 (fila 5). DNP (fuente [4]); Corte Constitucional (fuente [17], Ley 1382 inexequible por falta de consulta previa). Origen: ficha 2010 §12, fila 5.
- **Métricas.** PIB por habitante: más producción minera formal (techo de +35,4 Mt de carbón); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: más regalías (sin cuantificar); crisis: menos presión de la minería ilegal (hipótesis).

### 3.12 · 2014-2018 · «Todos por un Nuevo País»

> Ficha: `investigacion/pnd/2014-todos-por-un-nuevo-pais.md` · capa pública · M9: aplica (prueba de estrés pareada desde el estado fiscal del plan)

**Lectura.** Paz, equidad y educación sobre un crecimiento supuesto de 4,6 % que la caída del petróleo bajó a 2,2 %. Solo 36,7 % del plan de inversiones era presupuesto del Gobierno central: el choque lo recortó donde el Gobierno no tenía mando. La regla fiscal se cumplió recortando inversión; la ejecución directa con capacidad se sobrecumplió y la de APP (4G) quedó en 46,8 % de los kilómetros.

**Línea base: contexto.**

- *Commodities* (índice real, 2000 = 100; entre paréntesis, veces la media de 1970-2025): café 131 (0,65), petróleo 144 (1,02), carbón 204 (0,90), oro 315 (1,33).
- *Tasa mundial:* fondos federales 0,6 % (−0,8 % real); bono a 10 años 2,2 %.
- *Conflicto:* homicidios por 100 mil: 25,7; coca: 145.684 ha; desplazamiento: 174.047 personas por año; secuestros (CNMH): 150 víctimas por año.
- *Instituciones:* WGI efectividad 0,00, estado de derecho −0,35, control de la corrupción −0,35; IPC de Transparencia: 36,8/100; capacidad estatal (Hanson y Sigman): 0,62 (2015).
- *Confianza:* interpersonal 17,4 % (Latinobarómetro) y 4,1 % (2014) (WVS; no empalman); confianza en el Congreso 18,9 %.
- *Gobernabilidad y favorabilidad:* coalición en el Senado 46,1 % al iniciar y 46,1 % a mitad; partido del presidente 20,6 %. F por la regla: media (coalición de 46,1 % del Senado); F en la tabla de T06: media; G (juicio de T06): media. Aprobación (EAD): 34,4 %; ministros de Hacienda: 1; emergencias declaradas: 0. Con una regla única (brecha 07): R1, partido propio, baja; R2, partidos con ministro en los 90 primeros días, 63,7 % (alta); R3, techo documentado, 63,7 % (alta); robusta salvo si se excluye al PC. Detalle: PU, PC, PL y CR (D5 sin el PC: 46,1 %).
- *Clima:* meses de El Niño: 20 de 48; de La Niña: 5.
- *Choques exógenos:* Caída del petróleo: Brent de USD 108,6 (2013) a 52,3 (2015) y 43,6 (2016); términos de intercambio −40,6 % (2011-16); El Niño de 2015-16 (alimentos +12,3 %); Migración venezolana desde 2015.
- *Choques semiendógenos (canal de la política interna):* Devaluación de 37 % (2015) y 10 % (2016); Debilidad de Venezuela y Ecuador y alza de tasas en EE. UU.
- *Decisiones propias:* Ajuste fiscal procíclico con regla (inflexibilidad de la inversión de 66 %); IVA de 19 % solo desde 2017 (Ley 1819 de 2016); Plebiscito de 2016 y renegociación del acuerdo.
- *Métricas base:* PIB por habitante 0,94 % anual (USD 6.307 de 2015); pobreza con USD 8,30: 41,2 %; pobreza nacional: MESEP 27,4 %; vigente 36,2 % (no empalmables); Gini: 51,5; informalidad: OIT 62,6 %; deuda del GNC: 48,6 % del PIB; balance del GNC: −3,44 % del PIB; servicio de la deuda externa: 38,3 % de las exportaciones; años de caída del PIB por habitante: 2017; crisis: choque petrolero; déficit del GNC de 4,0 % (2016).

**Línea base: palancas efectivas promedio.**

| Palanca | Valor | Tipo | Nota y fuente |
|---|---|---|---|
| `corpTax` | 0,39 (39,0 %) | estimación | 2015: 25 % + CREE 9 % + sobretasa 5 %; 2016: 25 + 9 + 6; 2017: 34 % + sobretasa 6 %; 2018: 33 % + 4 % (Leyes 1739 de 2014 y 1819 de 2016). Las sobretasas no están en D5: por verificar. Fuente: D5 (2014, 2016); conocimiento de las leyes, por verificar. |
| `vat` | 0,175 (17,5 %) | dato | 16 % en 2015-16 y 19 % desde 2017 (Ley 1819 de 2016). Fuente: D5 (2016). |
| `payrollTax` | 0,04 (4,0 %) | dato | Solo cajas de compensación (4 %) para salarios de menos de 10 mínimos tras la Ley 1607 (SENA e ICBF exonerados); 9 % para los demás. Fuente: src/config.js; T05 P3; T10 P2. |
| `P.nonWageCost` | 0,405 (40,5 %) | estimación | Costo no salarial total ≈ 44,5 % (≈ 44-46 % para salarios de menos de 10 mínimos tras la Ley 1607 (57,3-59,3 − 13,5)) menos payrollTax. config.js trae 0,35 + 0,09 = 0,44. Fuente: T05 P3 (Mondragón-Vélez, Peña y Wills 2010, Tabla A3; fuente [1] de T05). |
| `royalty` | 0,08 (8,0 %) | estimación | Tarifa efectiva sin serie en el repositorio (regímenes legales por verificar). Base: rentas de recursos naturales de 3,9 % del PIB (WDI NY.GDP.TOTL.RT.ZS). Se deja el valor de config.js. Fuente: src/config.js; D1. |
| `tariff` | 0,0441 (4,4 %) | dato | Arancel aplicado, promedio simple (ponderado: 5,30 %). Fuente: WDI TM.TAX.MRCH.SM.AR.ZS y TM.TAX.MRCH.WM.AR.ZS. |
| `regulation` | 0,5 | estimación | Índice del modelo sin equivalencia medida. Contexto: WGI calidad regulatoria 0,27 (escala −2,5 a 2,5). Se deja el valor de config.js. Fuente: D1 (WGI RQ.EST); src/config.js. |
| `competition` | 0,0005 (0,05 %) | estimación | Presupuesto de la autoridad de competencia sin dato en el repositorio. Valor de config.js. Fuente: src/config.js. |
| `minWage` | 0,86 | estimación | Proxy: ≈ 0,85-0,90 del salario mediano en 2019 (OCDE vía Banco de la República, de segunda mano, no verificado) escalado con el cociente mínimo anual / PIB por habitante (0,458 en el periodo frente a 0,468 en 2019). No es un índice de Kaitz. Fuente: T05 P3 (fuente [34], no verificada); cálculo propio con D3 y WDI NY.GDP.PCAP.CN. Contraste: ILOSTAT: 0,88 (2014) y 0,91 (2018); el proxy queda 0,02-0,05 por debajo (brecha 01). |
| `transfers` | 0,045 (4,5 %) | estimación | Ídem. Estimación de trabajo; config.js trae 0,07. Fuente: T03 P1-P2 (Junguito y Rincón; CARF); T10 P1. |
| `infra` | 0,0348 (3,5 %) | proxy | Formación bruta de capital fijo del gobierno general (base 2015); incluye edificios y equipo, no solo infraestructura; las tres bases no empalman. Fuente: D3 inversion_fbkf_gobierno_general_*. |
| `education` | 0,0448 (4,5 %) | dato | Gasto público en educación. Fuente: WDI SE.XPD.TOTL.GD.ZS. |
| `security` | 0,0311 (3,1 %) | proxy | Gasto militar (SIPRI vía WDI) como proxy; la palanca del zoom es «policía y justicia» y la cobertura de la Policía en la serie no está confirmada. Fuente: WDI MS.MIL.XPND.GD.ZS. |
| `health` | 0,0537 (5,4 %) | dato | Gasto público interno en salud (incluye seguridad social). Fuente: WDI SH.XPD.GHED.GD.ZS. |
| `fire` | 0,002 (0,20 %) | estimación | Gasto en bomberos y gestión del riesgo sin dato. Valor de config.js. Fuente: src/config.js. |
| `enforcement` | 0,003 (0,30 %) | estimación | Presupuesto de la DIAN sin dato en el repositorio. Contexto: evasión del IVA de 20,2-23,9 % (2015-2018) y de renta de sociedades de 33,8-37,8 %. Valor de config.js. Fuente: T03 P5; src/config.js. |
| `monetization` | 0 (0,0 %) | dato | Constitución de 1991 (arts. 371-373) y Ley 31 de 1992: el Banco de la República no financia al Gobierno salvo unanimidad; deuda interna desde 1991. Fuente: T10 P5; T03 P7. |
| `P.targetRevenue` | 0,1388 (13,9 %) | dato | Serie compuesta de D3 (base 2015 del PIB). Junguito y Rincón (base 1975) dan niveles mayores en los setenta. config.js usa 0,225 como ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos»): fijar la cobertura antes de re-anclar. Fuente: D3 gnc_ingresos_tributarios_pib_compuesta. |
| `P.initialDebtGDP` | 0,402 (40,2 %) | dato | Valor de 2014 (serie compuesta de D3). Fuente: D3 gnc_deuda_bruta_pib_compuesta. |
| `rigidez` | 0,66 (66,0 %) | estimación | SGP / PGN sin deuda de 18,5 % (2014). Fuente: T03 P2; ficha 2014. |

**Lo prometido, en palancas.** Tres pilares (paz, equidad, educación) y un plan de inversiones 2015-2018 de $703,9 billones de 2014: 36,7 % presupuesto del Gobierno central y 34,2 % inversión privada.

- `infra`: concesiones 4G (36 proyectos); plan de inversiones de $703,9 billones de 2014.
- `cumplimiento`: evasión del IVA de 22,5 % a 20,0 % (Bases) y meta de 16,5 % en Sinergia (2016).
- *Metas de resultado y fiscales:* déficit del GNC de 2,4 % a 2,0 % del PIB; deuda neta de 35,7 % a 34,2 %.
- *Metas de resultado y fiscales:* crecimiento de 4,6 %; pobreza de 30,6 % a 24,5 %; desempleo de 9,6 % a 7,6 %; Gini de 0,54 a 0,52; homicidios de 32,7 a 23,0 por 100 mil.
- Fuente: Ficha 2014 §3, §4 y §5 (Ley 1753 de 2015).

**Contrafactuales.**

#### CF-2014-1 · ahorro bonanza · «techo»

- **Pregunta.** ¿Y si parte de la bonanza petrolera de 2012-2014 se hubiera ahorrado?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M1, M2, M9.
- **Cambios.** `ahorroBonanza`: ≈ 0 [no verificado: la regla fiscal ya ajustaba por el ciclo minero-energético] → 0,5 [años: 2012-2014 · unidad: fracción del ingreso petrolero en exceso (≈ USD 51 sobre el promedio de 2015-18, USD 55,4, durante tres años) · fondo de ≈ $20 billones de 2017 (2,2 % del PIB) con la elasticidad de $261 mil millones por dólar al alza].
- **Justificación.** Cubre cerca de un año del choque de 2015 y evita parte de la «austeridad inteligente» de ≈ 1,2 % del PIB; extrapola una elasticidad promedio, asimétrica y no lineal, al rango de ±USD 51. El FMI da una pérdida de ≈ 3 % del PIB, por encima del 2,2-2,6 % de la ficha.
- **Fuente.** Ficha 2014 §8 y §12 (fila 1); verificación, fila A12. MFMP 2019, recuadro 2.A ($261 y $429 mil millones por dólar); Brent (fuente [11]). Origen: ficha 2014 §12, fila 1 (corregida).
- **Métricas.** PIB por habitante: menos recorte de inversión en 2015-16 (dinámica); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: ≈ 2,2 puntos del PIB de colchón en 2015-16; crisis: M9: diferencia pareada del riesgo desde 2014.

#### CF-2014-2 · ejecucion · «techo»

- **Pregunta.** ¿Y si la tercera ola de 4G hubiera tenido vigencias futuras y la gestión de predios y licencias hubiera funcionado?
- **Etiqueta y peldaño.** «techo», peldaño 3. **Módulos:** M3, M2, M9.
- **Cambios.** `ejecucion`: 0,468 → 1 [años: 2015-2018 · unidad: kilómetros de concesión / meta · +701 km; 36 de 36 proyectos]; `estabilidadReglas`: predios y licencias con atrasos (76 % de los proyectos con ≥ 70 % de obra tenían ≤ 70 % de gestión predial) → gestión predial y licencias a tiempo [años: 2015-2018 · unidad: regla · T13 P5].
- **Justificación.** El aporte de ≈ 0,2 puntos de crecimiento por año es una simulación del DNP (Tabla 7.15 de las Bases), no un efecto observado: techo. No cambia la historia del crecimiento (hueco de 2,4 puntos) pero sí la de empleo y logística.
- **Fuente.** Ficha 2014 §6 y §12 (fila 2). DNP, Bases (Tabla 7.15); informes de seguimiento (fuente [4]); T13 P5. Origen: ficha 2014 §12, fila 2.
- **Métricas.** PIB por habitante: +≈ 0,2 puntos por año (simulación del DNP, peldaño 3); pobreza: sin canal medido; Gini: sin canal medido; informalidad: empleo de obra (sin dato); deuda: vigencias futuras suben la rigidez (contabilidad); crisis: M9: diferencia pareada.

#### CF-2014-3 · recaudo · «techo»

- **Pregunta.** ¿Y si el IVA de 19 % se hubiera aplicado desde 2015 y no desde 2017?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2, M9.
- **Cambios.** `vat`: 0,16 → 0,19 [años: 2015-2016 · unidad: tarifa general del IVA · un punto ≈ 0,30 % del PIB ⇒ +≈ 0,9 % del PIB por año (≈ $7,2 billones corrientes de 2015)].
- **Justificación.** Cubre entre 35 % y 41 % de la pérdida petrolera potencial de 2015-16 (0,9 frente a 2,2-2,6 % del PIB). Costo de demanda: el DNP atribuye al IVA parte de 0,2 puntos de brecha de crecimiento en 2017.
- **Fuente.** Ficha 2014 §12 (fila 3); verificación, fila A12. MFMP 2019 (IVA interno $38,5 y externo $17,4 billones de 2018); DNP (fuente [4]). Origen: ficha 2014 §12, fila 3 (verificada).
- **Métricas.** PIB por habitante: consumo algo menor en 2015-16 (parte de 0,2 puntos según el DNP); pobreza: el sistema de impuestos y subsidios indirectos ya no subía la pobreza de USD 4 en 2014 (−0,3 puntos; +1,1 en 2010); sin compensación, el alza de 3 puntos puede subirla (sin elasticidad; CEQ, brecha 01); Gini: ≈ 0 (±0,3 puntos): los impuestos indirectos netos de subsidios no mueven el Gini (CEQ 2010 y 2014; brecha 01); informalidad: sin canal directo; deuda: ≈ 0,9 puntos del PIB más de recaudo por año (contabilidad); crisis: M9: diferencia pareada del riesgo.

#### CF-2014-4 · recaudo · «techo»

- **Pregunta.** ¿Y si se hubiera cumplido la meta de evasión del IVA (16,5 %)?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M6, M2, M9.
- **Cambios.** `cumplimiento`: 0,234 → 0,165 [años: 2016-2018 · unidad: tasa de evasión del IVA · +≈ $5 billones de 2018 (0,5 % del PIB)]; `enforcement`: gasto de la DIAN sin dato → el necesario para la meta (sin dato) [años: 2016-2018 · unidad: fracción del PIB].
- **Justificación.** Cubre ≈ 77 % del hueco entre el recaudo de 2017 ($136,5 billones) y la senda del plan ($143,0 billones). Ortega y Scartascini (ancla de M6) miden la respuesta al contacto de la DIAN, no la evasión agregada: no fijan esta magnitud.
- **Fuente.** Ficha 2014 §4 y §12 (fila 4); verificación, fila A12 (corregida: 77 %, no un tercio). DNP (evasión); MFMP 2019 (recaudo); T05 (T05-07). Origen: ficha 2014 §12, fila 4 (corregida).
- **Métricas.** PIB por habitante: dinámica de M2; pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: ≈ 0,5 puntos del PIB más de recaudo; crisis: M9: diferencia pareada.

#### CF-2014-5 · ejecucion · «techo»

- **Pregunta.** ¿Y si el plan de choque de regalías se hubiera hecho en 2015 y no en 2017?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M4.
- **Cambios.** `capacidadTerritorial`: $215 mil millones aprobados por mes (2015-16) → $898 mil millones por mes (×4,2, como el plan de choque de 2017) [años: 2015-2016 · unidad: aprobaciones del SGR · sin más reglas].
- **Justificación.** El cuello era la formulación, no la plata. La aprobación se traduce en ejecución con rezago; sin dato de ejecución física el efecto en el producto no se cuantifica.
- **Fuente.** Ficha 2014 §6 y §12 (fila 5). Informe de seguimiento (fuente [5]); T14 (mecanismos M09 a M12). Origen: ficha 2014 §12, fila 5.
- **Métricas.** PIB por habitante: más inversión regional (sin elasticidad propia); pobreza: sin canal medido; Gini: convergencia regional (sin dato); informalidad: sin canal directo; deuda: sube el gasto del SGR ejecutado (fondos ya asignados); crisis: sin canal.

### 3.13 · 2018-2022 · «Pacto por Colombia, Pacto por la Equidad»

> Ficha: `investigacion/pnd/2018-pacto-por-colombia-pacto-por-la-equidad.md` · capa pública · M9: aplica (prueba de estrés pareada desde el estado fiscal del plan)

**Lectura.** Plan indicativo (33 % del plan de inversiones era privado) con metas desalineadas de sus instrumentos, golpeado por la pandemia (PIB −7,2 % en 2020) y por la inestabilidad legislativa: la Ley 1943 cayó por vicio de trámite, la reforma de 2021 se retiró tras el paro y se perdió el grado de inversión. Lo que funcionó tuvo dueño único y respaldo legal claro.

**Línea base: contexto.**

- *Commodities* (índice real, 2000 = 100; entre paréntesis, veces la media de 1970-2025): café 128 (0,63), petróleo 153 (1,09), carbón 304 (1,35), oro 381 (1,60).
- *Tasa mundial:* fondos federales 1,0 % (−2,4 % real); bono a 10 años 1,8 %.
- *Conflicto:* homicidios por 100 mil: 24,1; coca: 182.886 ha; desplazamiento: 203.377 personas por año; secuestros (CNMH): 114 víctimas por año.
- *Instituciones:* WGI efectividad 0,00, estado de derecho −0,47, control de la corrupción −0,26; IPC de Transparencia: 38,5/100; capacidad estatal (Hanson y Sigman): sin dato posterior a 2015.
- *Confianza:* interpersonal 13,4 % (Latinobarómetro) y sin dato (WVS; no empalman); confianza en el Congreso 15,2 %.
- *Gobernabilidad y favorabilidad:* coalición en el Senado 58,3 % al iniciar y sin dato a mitad; partido del presidente 17,6 %. F por la regla: alta (coalición de 58,3 % del Senado); F en la tabla de T06: media; G (juicio de T06): «media-baja» (fuera de la regla). Aprobación (EAD): 35,5 %; ministros de Hacienda: 2; emergencias declaradas: 2. Con una regla única (brecha 07): R1, partido propio, baja; R2, partidos con ministro en los 90 primeros días, 30,6 % (baja); R3, techo documentado, 58,3 % (alta); no robusta. Detalle: R2: CD + PC al posesionarse (33 de 108); 32,4 % (2019), 45,4 % (2020) y 58,3 % (2021-2022, WhoGov); el 58,3 % se alcanza en 2021.
- *Clima:* meses de El Niño: 16 de 48; de La Niña: 19.
- *Choques exógenos:* COVID-19: PIB −7,2 % (2020) y rebote de 10,8 % (2021); Migración venezolana: de 1,17 a 2,48 millones de personas (×2,1); Inflación y ciclo global (2022).
- *Choques semiendógenos (canal de la política interna):* Pérdida del grado de inversión (S&P may-2021, Fitch jul-2021): depende de la política fiscal; Precio interno de los combustibles (FEPC) frente al Brent de 2021-22.
- *Decisiones propias:* Rebaja de la renta (Leyes 1943 de 2018 y 2010 de 2019) y renta presuntiva a 0; Retiro de la reforma tributaria de 2021 y Ley 2155; Subsidio implícito a los combustibles (FEPC); Suspensión de la regla fiscal (2020-21).
- *Métricas base:* PIB por habitante 2,16 % anual (USD 6.411 de 2015); pobreza con USD 8,30: 43,7 %; pobreza nacional: MESEP 31,8 %; vigente 39,0 % (no empalmables); Gini: 54,2; informalidad: OIT 61,1 %; deuda del GNC: 60,8 % del PIB; balance del GNC: −5,62 % del PIB; servicio de la deuda externa: 44,0 % de las exportaciones; años de caída del PIB por habitante: 2020; crisis: COVID (PIB −7,2 % en 2020); pérdida del grado de inversión (2021).

**Línea base: palancas efectivas promedio.**

| Palanca | Valor | Tipo | Nota y fuente |
|---|---|---|---|
| `corpTax` | 0,3275 (32,8 %) | dato | 33 % (2019), 32 % (2020), 31 % (2021) y 35 % (2022, Ley 2155). Fuente: D5 (2018, 2019, 2021). |
| `vat` | 0,19 (19,0 %) | dato | 19 %. Fuente: D5 (2016). |
| `payrollTax` | 0,04 (4,0 %) | dato | Solo cajas de compensación (4 %) para salarios de menos de 10 mínimos tras la Ley 1607 (SENA e ICBF exonerados); 9 % para los demás. Fuente: src/config.js; T05 P3; T10 P2. |
| `P.nonWageCost` | 0,405 (40,5 %) | estimación | Costo no salarial total ≈ 44,5 % (ídem, para salarios de menos de 10 mínimos) menos payrollTax. config.js trae 0,35 + 0,09 = 0,44. Fuente: T05 P3 (Mondragón-Vélez, Peña y Wills 2010, Tabla A3; fuente [1] de T05). |
| `royalty` | 0,08 (8,0 %) | estimación | Tarifa efectiva sin serie en el repositorio (regímenes legales por verificar). Base: rentas de recursos naturales de 4,1 % del PIB (WDI NY.GDP.TOTL.RT.ZS). Se deja el valor de config.js. Fuente: src/config.js; D1. |
| `tariff` | 0,0303 (3,0 %) | dato | Arancel aplicado, promedio simple (ponderado: 2,68 %). Fuente: WDI TM.TAX.MRCH.SM.AR.ZS y TM.TAX.MRCH.WM.AR.ZS. |
| `regulation` | 0,5 | estimación | Índice del modelo sin equivalencia medida. Contexto: WGI calidad regulatoria 0,27 (escala −2,5 a 2,5). Se deja el valor de config.js. Fuente: D1 (WGI RQ.EST); src/config.js. |
| `competition` | 0,0005 (0,05 %) | estimación | Presupuesto de la autoridad de competencia sin dato en el repositorio. Valor de config.js. Fuente: src/config.js. |
| `minWage` | 0,94 | dato parcial | Dato parcial: media de la razón mínimo / mediana mensual de los asalariados de ILOSTAT en 2019 (0,92), 2021 (1,00) y 2022 (0,91; serie revisada en 2022); sin 2020 (brecha 01). Reemplaza el proxy de 0,88. Fuente: ILOSTAT EAR_EMTM_SEX_NB_A y EAR_INEE_NOC_NB_A, vía la brecha 01; D3 salario_minimo_sobre_mediana_asalariados_ilo. |
| `transfers` | 0,05 (5,0 %) | estimación | Pensiones del GNC de 3,2-4,2 % (2019-21) más Ingreso Solidario ($5,6 billones a abr-2021) y Colombia Mayor. Estimación de trabajo; config.js trae 0,07. Fuente: T03 P1-P2 (Junguito y Rincón; CARF); T10 P1. |
| `infra` | 0,0282 (2,8 %) | proxy | Formación bruta de capital fijo del gobierno general (base 2015); incluye edificios y equipo, no solo infraestructura; las tres bases no empalman. Fuente: D3 inversion_fbkf_gobierno_general_*. |
| `education` | 0,0489 (4,9 %) | dato | Gasto público en educación. Fuente: WDI SE.XPD.TOTL.GD.ZS. |
| `security` | 0,0317 (3,2 %) | proxy | Gasto militar (SIPRI vía WDI) como proxy; la palanca del zoom es «policía y justicia» y la cobertura de la Policía en la serie no está confirmada. Fuente: WDI MS.MIL.XPND.GD.ZS. |
| `health` | 0,0591 (5,9 %) | dato | Gasto público interno en salud (incluye seguridad social). Fuente: WDI SH.XPD.GHED.GD.ZS. |
| `fire` | 0,002 (0,20 %) | estimación | Gasto en bomberos y gestión del riesgo sin dato. Valor de config.js. Fuente: src/config.js. |
| `enforcement` | 0,003 (0,30 %) | estimación | Presupuesto de la DIAN sin dato en el repositorio. Contexto: evasión del IVA de 23,2 % y de renta de sociedades de 31,6 % (2019); sin estimación oficial posterior. Valor de config.js. Fuente: T03 P5; src/config.js. |
| `monetization` | 0 (0,0 %) | dato | Constitución de 1991 (arts. 371-373) y Ley 31 de 1992: el Banco de la República no financia al Gobierno salvo unanimidad; deuda interna desde 1991. Fuente: T10 P5; T03 P7. |
| `P.targetRevenue` | 0,1378 (13,8 %) | dato | Serie compuesta de D3 (base 2015 del PIB). Junguito y Rincón (base 1975) dan niveles mayores en los setenta. config.js usa 0,225 como ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos»): fijar la cobertura antes de re-anclar. Fuente: D3 gnc_ingresos_tributarios_pib_compuesta. |
| `P.initialDebtGDP` | 0,486 (48,6 %) | dato | Valor de 2018 (serie compuesta de D3). Fuente: D3 gnc_deuda_bruta_pib_compuesta. |
| `rigidez` | 0,89 (89,0 %) | dato | 0,900 (2019), 0,901 (2020), 0,879 (2021). Fuente: CARF vía T03 P2. |

**Lo prometido, en palancas.** Legalidad + emprendimiento = equidad, con un plan plurianual indicativo de $1.096,1 billones de 2018 (33 % privado) y focalización con Sisbén IV.

- `corpTax`: rebaja gradual de la renta (de 33 % a 30 %) y renta presuntiva a 0.
- `infra`: tasa de inversión de 22,0 % a 26,1 % del PIB.
- `tierra`: catastro actualizado de 5,6 % a 60 % del área.
- *Metas de resultado y fiscales:* crecimiento de 4,5 % en 2022; desempleo de 9,4 % a 7,9 %; pobreza de 26,9 % a 21,0 % (serie MESEP); Gini de 0,508 a 0,478; homicidios de 23,2 por 100 mil.
- Fuente: Ficha 2018 §3, §4 y §5 (Ley 1955 de 2019).

**Contrafactuales.**

#### CF-2018-1 · gobernabilidad reglas · «techo»

- **Pregunta.** ¿Y si el ajuste fiscal de 2021 (el equivalente de la Ley 2155) se hubiera aprobado con consulta desde 2020 en vez de presentarse y retirarse en abril-mayo de 2021?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2, M5, M9.
- **Cambios.** `P.targetRevenue`: ajuste vigente desde 2022 (≈ $15,2 billones; 1,3 % del PIB de 2021) → vigente desde 2021 [años: 2021 · unidad: recaudo permanente / PIB · el proyecto retirado era de ≈ $23 billones (≈ 1,9 % del PIB)]; `gobernabilidad`: proyecto retirado el 2-may-2021 tras el paro → aprobado tras consulta desde 2020 [años: 2020-2021 · unidad: probabilidad de aprobar]; `confianza`: paro de 2021 → consulta previa con actores [años: 2020-2021 · unidad: eje de la malla de escenarios].
- **Justificación.** Orden de magnitud: ≈ 1,3 puntos del PIB menos de deuda neta por año de adelanto (aritmética simple, sin intereses ni crecimiento). Que S&P y Fitch no hubieran rebajado la calificación es un supuesto fuerte: la calificación es semiendógena y M9 solo da la diferencia pareada del riesgo.
- **Fuente.** Ficha 2018 §7 y §12 (fila 1). Fuentes [28], [29], [31] y [32] de la ficha; T06 P5 y P13; T07 P12. Origen: ficha 2018 §12, fila 1.
- **Métricas.** PIB por habitante: dinámica de M2 (impuestos en 2021, año de rebote); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: ≈ 1,3 puntos menos de deuda neta por año de adelanto; crisis: M9: diferencia pareada; pérdida del grado de inversión en 2021 como canal semiendógeno.

#### CF-2018-2 · ahorro bonanza · «techo»

- **Pregunta.** ¿Y si el precio interno de la gasolina y el ACPM hubiera seguido la paridad internacional (o la bonanza de 2021-2022 se hubiera ahorrado)?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2, M9.
- **Cambios.** `transfers`: subsidio implícito acumulado de $31-34 billones de 2022 (hasta $38 billones) → 0 [años: 2021-2022 · unidad: subsidio a los combustibles (FEPC) · ≈ 2,1-2,3 % del PIB con el PIB de la ficha; el 2,7 % del CARF no cuadra]; `ahorroBonanza`: 0 → ahorro del mayor ingreso petrolero de 2021-22 [años: 2021-2022 · unidad: fracción · variante].
- **Justificación.** El déficit de 2022 sin el FEPC habría sido hasta 1,7 puntos menor (proyección del CARF de sep-2022: 7,3 % con el FEPC frente a la meta de 5,6 %). El alza de precios pasa a inflación (10,2 % promedio en 2022): el ahorro fiscal no es gratis.
- **Fuente.** Ficha 2018 §5 y §12 (fila 2); verificación (corregida la cifra de 2,7 %). La República citando al CARF (fuentes [19] y [20]); T03 P6.c. Origen: ficha 2018 §12, fila 2 (corregida).
- **Métricas.** PIB por habitante: algo menos de consumo en 2022 (sin elasticidad); pobreza: más inflación de combustibles (incidencia por quintil sin dato); Gini: ≈ 0: los subsidios indirectos netos de impuestos indirectos no mueven el Gini (CEQ 2010, brecha 01); la incidencia del FEPC por decil no está medida; informalidad: sin canal directo; deuda: hasta 1,7 puntos menos de déficit en 2022; crisis: M9: diferencia pareada del riesgo.

#### CF-2018-3 · recaudo · «techo»

- **Pregunta.** ¿Y si no se hubiera rebajado la renta (33 % constante) ni eliminado la renta presuntiva?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M2, M9.
- **Cambios.** `corpTax`: 0,32 / 0,31 → 0,33 [años: 2020-2021 · unidad: tarifa de renta de sociedades · +1 punto en 2020 y +2 en 2021 frente a lo legislado]; `rentaPresuntiva`: 0,5 % (2020) y 0 % (2021) → 3,5 % [años: 2020-2021 · unidad: fracción del patrimonio líquido · palanca nueva o vía corpTax efectivo].
- **Justificación.** Recaudo ≈ 0,1 % del PIB mayor por año: estimación sin cálculo documentado [no verificado]. La inversión de 2020-21 la dominó la pandemia (formación de capital de 21,4 % a 19,1 % del PIB): el efecto de la rebaja sobre la inversión queda indeterminado.
- **Fuente.** Ficha 2018 §12 (fila 3). Banco Mundial (fuente [14]); fuentes [23] y [47] de la ficha. Origen: ficha 2018 §12, fila 3 (no verificada).
- **Métricas.** PIB por habitante: indeterminado (sin elasticidad colombiana); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: ≈ 0,1 puntos del PIB más de recaudo por año [no verificado]; crisis: M9: diferencia pareada.

#### CF-2018-4 · ejecucion · «techo»

- **Pregunta.** ¿Y si los compromisos del plan de inversiones (por ejemplo, los acuerdos étnicos) se hubieran apropiado a la par del plan?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M2.
- **Cambios.** `ejecucion`: 0,0483 → 0,5 [años: 2019-2020 · unidad: fracción de compromisos indicativos con apropiación · +≈ $13 billones de 2018 (pro rata a dos de cuatro años de $29 billones)]; `rigidez`: compromisos sin apropiación plurianual → apropiación plurianual [años: 2019-2022 · unidad: regla · reasignando de otras líneas].
- **Justificación.** Menos metas étnicas rezagadas (hoy 36 %); menor espacio en otras metas (sin dato). La rigidez limita el espacio: 72,8 % del crecimiento del gasto fue funcionamiento.
- **Fuente.** Ficha 2018 §5 y §12 (fila 4). Fuentes [24] y [36] de la ficha. Origen: ficha 2018 §12, fila 4.
- **Métricas.** PIB por habitante: sin canal medido; pobreza: a la baja en comunidades étnicas (sin elasticidad); Gini: sin canal medido; informalidad: sin canal directo; deuda: ≈ 0 si se reasigna; crisis: sin canal.

#### CF-2018-5 · tierra · «techo»

- **Pregunta.** ¿Y si el catastro multipropósito se hubiera financiado y ejecutado como pedía el CONPES 3958?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M4, M3, M2.
- **Cambios.** `tierra`: 0,0568 → 0,6 [años: 2019-2022 · unidad: fracción del área con catastro actualizado · $5,28 billones de 2019 (≈ 0,5 % del PIB) repartidos en 2019-2025]; `capacidadTerritorial`: ingresos propios territoriales (10,6 % del plan de inversiones) → más predial (sin elasticidad) [años: 2020-2022 · unidad: fracción].
- **Justificación.** La elasticidad del predial a la actualización catastral no tiene evaluación en Colombia (T10 P4: peldaño 5); T14 reporta que fortalecer el ingreso propio rinde al menos diez veces el efecto de una regalía (cuasiexperimental), pero no da la elasticidad del catastro. En jul-2026 el catastro iba en 41,34 % del territorio.
- **Fuente.** Ficha 2018 §12 (fila 5). CONPES 3958 (fuentes [2] y [43]); T10 P4; T14 (medidas). Origen: ficha 2018 §12, fila 5.
- **Métricas.** PIB por habitante: sin canal medido; pobreza: sin canal medido; Gini: tierra y predial más progresivos (sin dato); informalidad: sin canal directo; deuda: +0,5 % del PIB de gasto; recaudo predial al alza (sin elasticidad); crisis: sin canal.

### 3.14 · 2022-2026 · «Colombia, Potencia Mundial de la Vida»

> Ficha: `investigacion/pnd/2022-colombia-potencia-mundial-de-la-vida.md` · laboratorio local (decisión D11) · M9: aplica (prueba de estrés pareada desde el estado fiscal del plan)

**Lectura.** El plan se perdió entre el presupuesto y la obra más que en la meta: compromisos de 95-97 % y obligaciones de 57-64 % en 2024-25. Ingresos sobreestimados, gasto rígido (≈ 88 %), reformas y leyes de financiamiento sin votos y una regla fiscal suspendida. La pobreza y el desempleo bajaron; la violencia y la coca, no.

**Línea base: contexto.**

- *Commodities* (índice real, 2000 = 100; entre paréntesis, veces la media de 1970-2025): café 178 (0,88), petróleo 157 (1,12), carbón 346 (1,53), oro 543 (2,28).
- *Tasa mundial:* fondos federales 4,5 % (0,7 % real); bono a 10 años 4,1 %.
- *Conflicto:* homicidios por 100 mil: 25,6; coca: 256.979 ha; desplazamiento: 294.688 personas por año; secuestros (CNMH): 222 víctimas por año.
- *Instituciones:* WGI efectividad −0,04, estado de derecho −0,57, control de la corrupción −0,29; IPC de Transparencia: 38,7/100; capacidad estatal (Hanson y Sigman): sin dato posterior a 2015.
- *Confianza:* interpersonal 16,2 % (Latinobarómetro) y 4,5 % (2022) (WVS; no empalman); confianza en el Congreso 17,3 %.
- *Gobernabilidad y favorabilidad:* coalición en el Senado 54,6 % al iniciar y 48,1 % a mitad; partido del presidente 18,5 %. F por la regla: alta (coalición de 54,6 % del Senado); F en la tabla de T06: alta (2022-23) → media → baja (2025-26); G (juicio de T06): media. Aprobación (EAD): sin dato; ministros de Hacienda: 4; emergencias declaradas: 3. Con una regla única (brecha 07): R1, partido propio, baja; R2, partidos con ministro en los 90 primeros días, 54,6 % (alta); R3, techo documentado, 71,3 % (alta); robusta al inicio. Detalle: R2: Pacto, PL, PC y PU; R3: declarados «de gobierno» ante el CNE (+AV y Comunes).
- *Clima:* meses de El Niño: 14 de 48; de La Niña: 6.
- *Choques exógenos:* Brent de USD 100,9 (2022) a 69,1 (2025); Inflación global y tasas altas (2022-24); El Niño de 2023-24.
- *Choques semiendógenos (canal de la política interna):* Calificadoras: S&P de BB a BB- (8-abr-2026); Fitch BB (dic-2025); Política de EE. UU. (aranceles anunciados, sanciones de la OFAC en oct-2025); Coca en máximo (261 mil ha en 2024).
- *Decisiones propias:* Recaudo extraordinario de 2023 gastado; Aforo de ingresos por encima del recaudo (0,6 puntos del PIB en promedio); Leyes de financiamiento hundidas (2024, 2025) y emergencia económica de dic-2025 (inexequible); Suspensión de la regla fiscal (cláusula de escape).
- *Distribución (brecha 01):* la caída de la pobreza de 2025 (−3,8 puntos) fue ≈ 63 % distributiva (Gini de 0,551 a 0,531) y casi proporcional entre grupos; la razón mínimo/mediana de los asalariados pasó de 0,91 (2022) a 1,00 (2024) y 0,95 (2025), y el Gini del ingreso por hora de los asalariados de 0,395 a 0,356 (ILOSTAT). Es asociación: no identifica el canal.
- *Métricas base:* PIB por habitante 0,55 % anual (USD 6.893 de 2015; regla R1b de la brecha 04, años cerrados 2023-2025; antes 0,06, con solo 2023-2024); pobreza con USD 8,30: 38,0 %; pobreza nacional: vigente 31,5 % (no empalmables); Gini: 54,5; informalidad: OIT 56,2 %; deuda del GNC: 64,5 % del PIB; balance del GNC: −5,75 % del PIB; servicio de la deuda externa: 45,3 % de las exportaciones; años de caída del PIB por habitante: 2023; crisis: regla fiscal suspendida; S&P de BB a BB- (abr-2026).

**Línea base: palancas efectivas promedio.**

| Palanca | Valor | Tipo | Nota y fuente |
|---|---|---|---|
| `corpTax` | 0,35 (35,0 %) | dato | 35 % más sobretasas sectoriales de la Ley 2277 de 2022 (financiero y extractivo). Fuente: D5 (2021, 2022). |
| `vat` | 0,19 (19,0 %) | dato | 19 %. Fuente: D5. |
| `payrollTax` | 0,04 (4,0 %) | dato | Solo cajas de compensación (4 %) para salarios de menos de 10 mínimos tras la Ley 1607 (SENA e ICBF exonerados); 9 % para los demás. Fuente: src/config.js; T05 P3; T10 P2. |
| `P.nonWageCost` | 0,405 (40,5 %) | estimación | Costo no salarial total ≈ 44,5 % (ídem, para salarios de menos de 10 mínimos) menos payrollTax. config.js trae 0,35 + 0,09 = 0,44. Fuente: T05 P3 (Mondragón-Vélez, Peña y Wills 2010, Tabla A3; fuente [1] de T05). |
| `royalty` | 0,08 (8,0 %) | estimación | Tarifa efectiva sin serie en el repositorio (regímenes legales por verificar). Se deja el valor de config.js. Fuente: src/config.js; D1. |
| `tariff` | 0,0355 (3,5 %) | dato | Arancel aplicado, promedio simple (ponderado: 2,83 %). Último dato: 2022. Fuente: WDI TM.TAX.MRCH.SM.AR.ZS y TM.TAX.MRCH.WM.AR.ZS. |
| `regulation` | 0,5 | estimación | Índice del modelo sin equivalencia medida. Contexto: WGI calidad regulatoria 0,13 (escala −2,5 a 2,5). Se deja el valor de config.js. Fuente: D1 (WGI RQ.EST); src/config.js. |
| `competition` | 0,0005 (0,05 %) | estimación | Presupuesto de la autoridad de competencia sin dato en el repositorio. Valor de config.js. Fuente: src/config.js. |
| `minWage` | 0,97 | dato | Dato: media de la razón mínimo / mediana mensual de los asalariados de ILOSTAT en 2023-2025 (0,97; 1,00; 0,95); en 2024 la mitad de los asalariados ganaba el mínimo o menos (brecha 01). Reemplaza el proxy de 0,89. Fuente: ILOSTAT EAR_EMTM_SEX_NB_A y EAR_INEE_NOC_NB_A, vía la brecha 01; D3 salario_minimo_sobre_mediana_asalariados_ilo. |
| `transfers` | 0,045 (4,5 %) | estimación | Pensiones del GNC de 2,6-3,8 % (2022-25) más programas focalizados. Estimación de trabajo; config.js trae 0,07. Fuente: T03 P1-P2 (Junguito y Rincón; CARF); T10 P1. |
| `infra` | 0,0272 (2,7 %) | proxy | Formación bruta de capital fijo del gobierno general (base 2015); incluye edificios y equipo, no solo infraestructura; las tres bases no empalman. Fuente: D3 inversion_fbkf_gobierno_general_*. |
| `education` | 0,0526 (5,3 %) | dato | Gasto público en educación; último dato del WDI: 2020. Fuente: WDI SE.XPD.TOTL.GD.ZS. |
| `security` | 0,0315 (3,1 %) | proxy | Gasto militar (SIPRI vía WDI) como proxy; la palanca del zoom es «policía y justicia» y la cobertura de la Policía en la serie no está confirmada. Fuente: WDI MS.MIL.XPND.GD.ZS. |
| `health` | 0,0571 (5,7 %) | dato | Gasto público interno en salud (incluye seguridad social). Fuente: WDI SH.XPD.GHED.GD.ZS. |
| `fire` | 0,002 (0,20 %) | estimación | Gasto en bomberos y gestión del riesgo sin dato. Valor de config.js. Fuente: src/config.js. |
| `enforcement` | 0,003 (0,30 %) | estimación | Presupuesto de la DIAN sin dato en el repositorio. Contexto: sin estimación oficial de evasión posterior a 2019; recaudo por gestión de la DIAN de $42,2 billones (2024) y $57,6 billones (2025). Valor de config.js. Fuente: T03 P5; src/config.js. |
| `monetization` | 0 (0,0 %) | dato | Constitución de 1991 (arts. 371-373) y Ley 31 de 1992: el Banco de la República no financia al Gobierno salvo unanimidad; deuda interna desde 1991. Fuente: T10 P5; T03 P7. |
| `P.targetRevenue` | 0,1518 (15,2 %) | dato | Serie compuesta de D3 (base 2015 del PIB). Junguito y Rincón (base 1975) dan niveles mayores en los setenta. config.js usa 0,225 como ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos»): fijar la cobertura antes de re-anclar. Fuente: D3 gnc_ingresos_tributarios_pib_compuesta. |
| `P.initialDebtGDP` | 0,6078 (60,8 %) | dato | Valor de 2022 (serie compuesta de D3). Fuente: D3 gnc_deuda_bruta_pib_compuesta. |
| `rigidez` | 0,89 (89,0 %) | dato | 0,880 (2022), 0,873 (2023), 0,906 (2024), 0,897 (2025). Fuente: CARF vía T03 P2. |

**Lo prometido, en palancas.** Cinco transformaciones (ordenamiento del territorio alrededor del agua, seguridad humana, derecho a la alimentación, transformación productiva y acción climática, convergencia regional) y Paz Total, con un plan plurianual indicativo de $1.154,8 billones de 2022.

- `P.targetRevenue`: reforma tributaria (Ley 2277 de 2022; ≈ 1,25 puntos del PIB según el CARF, vía ficha).
- `tierra`: 1,5 millones de ha entregadas por el Fondo de Tierras; 3,97 millones de ha formalizadas.
- `conflicto`: Paz Total (Ley 2272 de 2022).
- *Metas de resultado y fiscales:* pobreza de 39,3 % a 35,5 %; desempleo de 8,8 %; crecimiento supuesto de 1,3 / 2,8 / 3,6 / 3,6 % (2023-26); homicidios de 24,4 por 100 mil.
- Fuente: Ficha 2022 §3, §4 y §5 (Ley 2294 de 2023).

**Contrafactuales.**

#### CF-2022-1 · ahorro bonanza · «techo»

- **Pregunta.** ¿Y si el excedente tributario de 2023 se hubiera ahorrado en vez de gastarse?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2, M9.
- **Cambios.** `ahorroBonanza`: 0 → 0,5-1,0 [años: 2023 · unidad: fracción del exceso de ingresos tributarios de 2023 (16,7 % del PIB frente a 14,4 % en 2022 y 14,3 % en 2024) · ≈ 2,3 puntos ≈ $36,5 billones; la parte transitoria sería ≈ 1,0 punto si el aporte de la reforma (≈ 1,25 puntos) fuera permanente].
- **Justificación.** Con el fondo no habrían sido necesarios el recorte de $20,6 billones ni las transacciones de única vez de 1,4 puntos del PIB de 2024. El exceso fue transitorio (el CARF registra una reversión de 2,7 puntos del PIB en 2024).
- **Fuente.** Ficha 2022 §5 y §12 (fila 1); verificación, fila 16 (PIB corregido). CARF, informe de abril de 2026 (secciones 3.1 y 3.2); Banco Mundial (PIB nominal de $1.587,2 billones). Origen: ficha 2022 §12, fila 1 (corregida).
- **Métricas.** PIB por habitante: menos gasto en 2023 y menos recorte en 2024 (dinámica); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: deuda neta de 2024 entre 1,2 y 2,3 puntos menor; crisis: M9: diferencia pareada; menos presión sobre la calificación.

#### CF-2022-2 · gobernabilidad reglas · «techo»

- **Pregunta.** ¿Y si los ingresos se hubieran aforado con realismo, la ley de financiamiento se hubiera aprobado o la meta fiscal de 2025 se hubiera cumplido?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2, M5, M9.
- **Cambios.** `P.targetRevenue`: aforo 0,6 puntos del PIB por encima del recaudo (promedio desde 2022; 4,1 en 2024 y 2,5 en 2025) → aforo realista [años: 2022-2026 · unidad: fracción del PIB]; `gobernabilidad`: ley de financiamiento hundida → aprobada ($12 billones ≈ 0,65 % del PIB de 2025) [años: 2025 · unidad: probabilidad de aprobar]; `estabilidadReglas`: cláusula de escape con meta incumplida (balance primario −3,5 % frente a −2,4 % en 2025) → meta cumplida [años: 2025-2026 · unidad: regla].
- **Justificación.** El CARF estima que retomar la regla en 2026-2028 exigiría 1,4 % del PIB si se hubieran cumplido las metas de 2025-26, frente a 4,1 % hoy: −2,7 puntos. Que se hubiera evitado el escalón de calificación no está medido.
- **Fuente.** Ficha 2022 §12 (fila 2); verificación, fila 17 (cita textual verificada). CARF (resumen y sección 3.1). Origen: ficha 2022 §12, fila 2 (verificada).
- **Métricas.** PIB por habitante: impuestos nuevos frente a déficit evitado: dinámica de M2; pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: ajuste requerido de 4,1 % a 1,4 % del PIB (−2,7 puntos); crisis: M9: diferencia pareada; calificación como canal semiendógeno.

#### CF-2022-3 · ejecucion · «techo»

- **Pregunta.** ¿Y si la inversión se hubiera obligado al promedio histórico (76,8 %) en vez de 57 % (2024) y 64 % (2025)?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M2, M9.
- **Cambios.** `ejecucion`: 0,57 / 0,642 → 0,768 [años: 2024-2025 · unidad: obligaciones / apropiación de inversión del PGN · +$18,0 billones (2024, ≈ 1,05 % del PIB) y +$9,8 billones (2025); +$4,6 billones en 2023; ≈ $32,4 billones en 2023-25].
- **Justificación.** Supone que la brecha es de capacidad y no de recortes deliberados, lo cual es discutible: en 2024-25 hubo recortes y aplazamientos en plena vigencia. El multiplicador de 0,5 a 1,0 es el de la ficha. Más gasto entregado sube el déficit salvo que se combine con CF-2022-1 o CF-2022-2. Ese multiplicador ya no es «sin fuente», pero el rango de los estudios es de un orden de magnitud (brecha 08): 0,12-0,17 (SVAR 1990-2005) a 1,12-1,20 (SVAR 1980-2007) para el gasto total, y 0,3 / 1,1 / 2,5 para la inversión pública según la eficiencia. En el motor, el canal consistente con M2 es el de capital (elasticidad 0,07-0,12), no el de demanda. Con ese rango el impulso de 2024 va de +0,13 a +2,6 puntos.
- **Fuente.** Ficha 2022 §5, §6 y §12 (fila 3); verificación, fila 18 (aritmética verificada). DNP, bitácora de inversión; T03 P3; T13 P3. Origen: ficha 2022 §12, fila 3 (supuesto discutible).
- **Métricas.** PIB por habitante: +0,13 a +2,6 puntos en 2024 según el multiplicador (brecha 08); +0,5 a +1,0 con el 0,5-1,0 de la ficha; pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: ≈ 1,05 puntos más de déficit en 2024 si no se financia; crisis: M9: diferencia pareada.

#### CF-2022-4 · recaudo · «techo»

- **Pregunta.** ¿Y si la intensidad de fiscalización de la DIAN de 2025 hubiera operado desde 2023?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M6, M2, M9.
- **Cambios.** `enforcement`: recaudo por gestión de $42,2 billones (2024) → intensidad de 2025 ($57,6 billones) desde 2023 [años: 2023-2024 · unidad: recaudo por acciones de control · extraordinario de ≈ 0,4-0,64 % del PIB por año; cifras de la propia DIAN, sin auditoría].
- **Justificación.** Que el extraordinario se repita o se acumule año tras año no está demostrado; la cuenta original de «cerrar la mitad del hueco de aforo en tres años» no era reproducible [no verificado].
- **Fuente.** Ficha 2022 §12 (fila 4); verificación, fila 19. DIAN, plan de choque de 2025 (fuente [11]). Origen: ficha 2022 §12, fila 4 (corregida).
- **Métricas.** PIB por habitante: dinámica de M2; pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: +0,4 a +0,64 puntos del PIB de recaudo en el año; crisis: M9: diferencia pareada.

#### CF-2022-5 · tierra · «techo»

- **Pregunta.** ¿Y si cada hectárea comprada hubiera llegado a la entrega a la velocidad de la compra?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M4, M6.
- **Cambios.** `tierra`: 0,36 → 1 [años: 2023-2026 · unidad: fracción de la tierra comprada que llega a entrega · +163.495 ha con el mismo dinero (90.608 de 254.103 ha); frente a la meta de 1,5 millones, de 6 % a 17 %].
- **Justificación.** Las dos series de la CGR quizá no cubren el mismo universo, y que el cuello sea solo administrativo (acto y registro) es supuesto.
- **Fuente.** Ficha 2022 §6 y §12 (fila 5); verificación, fila 20. Portafolio citando a la CGR (fuente [8]). Origen: ficha 2022 §12, fila 5 (supuesto no sostenido).
- **Métricas.** PIB por habitante: más inversión rural (sin elasticidad); pobreza: pobreza rural a la baja (sin dato); Gini: concentración de la tierra a la baja (sin dato); informalidad: sin canal directo; deuda: sin cambio (mismo dinero); crisis: sin canal.

### 3.15 · 2026-2030 · «Plan del gobierno 2026-2030 (en preparación; corte 5-dic-2026)»

> Ficha: `investigacion/pnd/2026-gobierno-2026-2030.md` · laboratorio local (decisión D11) · M9: aplica (prueba de estrés pareada desde el estado fiscal del plan) · escenario abierto

**Lectura.** Escenario abierto: las Bases se presentaron el 13-nov-2026 y no hay proyecto de ley radicado. El plan nace con las cuentas hechas por otro (93,7 % del PGN inflexible, déficit total proyectado de 7,2 % del PIB en 2026) y con un terremoto (Mw 7,4, ago-2026) sobre un presupuesto rígido; su meta de 6 % de crecimiento y 25 % de inversión parte de 2,6 % y 16-17 %.

**Línea base: contexto.**

- *Commodities* (índice real, 2000 = 100; entre paréntesis, veces la media de 1970-2025): café 198 (0,98), petróleo 178 (1,27), carbón 266 (1,18), oro 824 (3,47).
- *Tasa mundial:* fondos federales 3,7 % (0,3 % real); bono a 10 años 4,6 %.
- *Conflicto:* homicidios por 100 mil: 26,3; coca: 261.386 ha; desplazamiento: 311.977 personas por año; secuestros (CNMH): 278 víctimas por año.
- *Instituciones:* WGI efectividad −0,04, estado de derecho −0,57, control de la corrupción −0,28; IPC de Transparencia: 37,0/100; capacidad estatal (Hanson y Sigman): sin dato posterior a 2015.
- *Confianza:* interpersonal 15,3 % (Latinobarómetro) y sin dato (WVS; no empalman); confianza en el Congreso 16,9 %.
- *Gobernabilidad y favorabilidad:* coalición en el Senado 61,2 % al iniciar y sin dato a mitad; partido del presidente 3,9 %. F por la regla: media (alta por la coalición de 61,2 % del Senado; −1 nivel por margen de 0,96 puntos); F en la tabla de T06: baja con el partido propio (3,9 %); alta posible con la coalición; −1 por margen de 0,96 puntos; G (juicio de T06): sin dato (cuatro meses). Aprobación (EAD): sin dato; ministros de Hacienda: 1; emergencias declaradas: 1. Con una regla única (brecha 07): R1, partido propio, baja; R2, partidos con ministro en los 90 primeros días, 36,9 % (baja); R3, techo documentado, 61,2 % (media); no robusta. Detalle: R2: a lo sumo 38 de 103 (CD 17, PC 10, CR-ALMA ≤ 7, MSN 4), media −1 por margen de 0,96 puntos; R3: 63 de 103 con La U, PL y PDC (apoyo legislativo), alta −1.
- *Clima:* periodo en curso; el ONI de 2026 está en D4 hasta SON-2026 (ver TX-9).
- *Choques exógenos:* Terremoto del 10-ago-2026 (Mw 7,4): daños y pérdidas de ≈ 2,3 % del PIB (PNUD); Brent ≈ USD 91,6 (4-dic-2026), +43,7 % en un año; Riesgo de El Niño en 2027 (proyección de analistas).
- *Choques semiendógenos (canal de la política interna):* Calificación soberana (S&P BB- desde abr-2026); Tasa de cambio y tasas de interés internas (tasa de política de 12,25 %); Relación con EE. UU.
- *Decisiones propias:* Ley de Rescate Económico (PL 477 de 2026): sobretasa de renta, RUGE, facultades extraordinarias; Recorte de gasto anunciado de $24 billones; Operación Destrabe y megaproyectos.
- *Métricas base:* PIB por habitante sin dato como línea base (el 0,41 % era el dato aislado de 2024; estado inicial: 1,5-1,6 % en 2025, brecha 04) (USD 6.865 de 2015); pobreza con USD 8,30: 37,0 %; pobreza nacional: 28,0 % (2025, DANE vigente); Gini: 53,1 (DANE 2025); 54,4 (WDI 2024); informalidad: 54,6 % (may-jul 2026); OIT 56,0 % (2025); deuda del GNC: 64,5 % del PIB; balance del GNC: −6,35 % del PIB; servicio de la deuda externa: 45,4 % de las exportaciones; años de caída del PIB por habitante: ninguno; crisis: S&P BB- (abr-2026); déficit total proyectado de 7,2 % del PIB en 2026 (8,2 % sin medidas); regla fiscal en cláusula de escape.
- *Escenarios de choque para correr sobre la base:* El Niño de 2026-27 (episodio abierto; pico de +2,73 °C en SON de 2026, muy fuerte): por su pico le corresponde a 2026-2030, no a 2022-2026; −0,9 puntos de crecimiento por episodio (rango 0,6-1,8 según la persistencia) e inflación +3,3 puntos; para un episodio moderado o fuerte, −0,5 / −0,6 y +1,7 / +2,3 (Andrian y otros 2024 vía CEPAL 2026; T07 P11, peldaño 2; recuento por episodio de la brecha 05); Reconstrucción del terremoto: necesidades de $58,29 billones; razón reconstrucción/daño de 0,32-0,54-1,46 en cinco desastres (T07 P11); Precio del petróleo: Brent +43,7 % en un año; elasticidad del GNC de $261 mil millones por dólar al alza y $429 mil millones a la baja (pesos de 2017; MFMP 2019, vía ficha 2014).

**Línea base: palancas efectivas promedio.**

| Palanca | Valor | Tipo | Nota y fuente |
|---|---|---|---|
| `corpTax` | 0,35 (35,0 %) | dato | 35 %; el proyecto de ley sube a 40 % las rentas de 38.000 UVT o más en 2027-30. Fuente: Ficha 2026 §5; D5 (2026). |
| `vat` | 0,19 (19,0 %) | dato | 19 %; el proyecto amplía la base (computadores, celulares, software, compras de menos de USD 200). Fuente: Ficha 2026 §5. |
| `payrollTax` | 0,04 (4,0 %) | dato | Solo cajas de compensación (4 %) para salarios de menos de 10 mínimos tras la Ley 1607 (SENA e ICBF exonerados); 9 % para los demás. Fuente: src/config.js; T05 P3; T10 P2. |
| `P.nonWageCost` | 0,405 (40,5 %) | estimación | Costo no salarial total ≈ 44,5 % (ídem; el proyecto de 2026 sube los aportes de salud de ingresos altos (umbral no claro)) menos payrollTax. config.js trae 0,35 + 0,09 = 0,44. Fuente: T05 P3 (Mondragón-Vélez, Peña y Wills 2010, Tabla A3; fuente [1] de T05). |
| `royalty` | 0,08 (8,0 %) | estimación | Tarifa efectiva sin serie en el repositorio (regímenes legales por verificar). Se deja el valor de config.js. Fuente: src/config.js; D1. |
| `tariff` | 0,0355 (3,5 %) | dato | Arancel aplicado, promedio simple (ponderado: 2,83 %). Último dato: 2022. Fuente: WDI TM.TAX.MRCH.SM.AR.ZS y TM.TAX.MRCH.WM.AR.ZS. |
| `regulation` | 0,5 | estimación | Índice del modelo sin equivalencia medida. Contexto: WGI calidad regulatoria 0,07 (escala −2,5 a 2,5). Se deja el valor de config.js. Fuente: D1 (WGI RQ.EST); src/config.js. |
| `competition` | 0,0005 (0,05 %) | estimación | Presupuesto de la autoridad de competencia sin dato en el repositorio. Valor de config.js. Fuente: src/config.js. |
| `minWage` | 0,95 | dato | Punto de partida: razón de ILOSTAT de 2025 (0,95). La razón de 2026 no se puede calcular (sin mediana); el alza de 2026 (+23 % nominal, +17 % real) la sube y queda fuera de toda muestra de evidencia (brecha 01). Reemplaza el proxy de 0,92. Fuente: ILOSTAT EAR_EMTM_SEX_NB_A y EAR_INEE_NOC_NB_A, vía la brecha 01; D3 salario_minimo_sobre_mediana_asalariados_ilo. |
| `transfers` | 0,045 (4,5 %) | estimación | Pensiones del GNC de 3,6 % (2026, CARF) más programas focalizados. Estimación de trabajo; config.js trae 0,07. Fuente: T03 P1-P2 (Junguito y Rincón; CARF); T10 P1. |
| `infra` | 0,0237 (2,4 %) | proxy | Formación bruta de capital fijo del gobierno general (base 2015); incluye edificios y equipo, no solo infraestructura; las tres bases no empalman. Último dato: 2024. Fuente: D3 inversion_fbkf_gobierno_general_*. |
| `education` | 0,0526 (5,3 %) | dato | Gasto público en educación; último dato del WDI: 2020. Fuente: WDI SE.XPD.TOTL.GD.ZS. |
| `security` | 0,032 (3,2 %) | proxy | Gasto militar (SIPRI vía WDI) como proxy; la palanca del zoom es «policía y justicia» y la cobertura de la Policía en la serie no está confirmada. Último dato: 2025. Fuente: WDI MS.MIL.XPND.GD.ZS. |
| `health` | 0,0568 (5,7 %) | dato | Gasto público interno en salud (incluye seguridad social). Último dato: 2024. Fuente: WDI SH.XPD.GHED.GD.ZS. |
| `fire` | 0,002 (0,20 %) | estimación | Gasto en bomberos y gestión del riesgo sin dato. Valor de config.js. Fuente: src/config.js. |
| `enforcement` | 0,003 (0,30 %) | estimación | Presupuesto de la DIAN sin dato en el repositorio. Contexto: sin estimación oficial de evasión posterior a 2019. Valor de config.js. Fuente: T03 P5; src/config.js. |
| `monetization` | 0 (0,0 %) | dato | Constitución de 1991 (arts. 371-373) y Ley 31 de 1992: el Banco de la República no financia al Gobierno salvo unanimidad; deuda interna desde 1991. Fuente: T10 P5; T03 P7. |
| `P.targetRevenue` | 0,1467 (14,7 %) | dato | Serie compuesta de D3 (base 2015 del PIB). Junguito y Rincón (base 1975) dan niveles mayores en los setenta. config.js usa 0,225 como ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos»): fijar la cobertura antes de re-anclar. Último dato: 2025. Fuente: D3 gnc_ingresos_tributarios_pib_compuesta. |
| `P.initialDebtGDP` | 0,6445 (64,5 %) | dato | Valor de 2025 (serie compuesta de D3, deuda bruta); las Bases proyectan una deuda neta del GNC de 59,7 % al cierre de 2026. Fuente: D3 gnc_deuda_bruta_pib_compuesta; ficha 2026 §2. |
| `rigidez` | 0,937 (93,7 %) | dato | El CARF proyecta 0,866 (2026) y 0,907 (2027) del gasto del GNC. Fuente: Bases, p. 422 (ficha 2026 §2); T03 P2. |

**Lo prometido, en palancas.** «Patria Milagro»: crecer a 6 % y llevar la inversión a 25 % del PIB en 2030, con pobreza de 20 %, deuda estabilizada en 64 % del PIB, inflación de 3 % y regreso a la regla fiscal; plan plurianual de $2.839 billones (44,7 % privado).

- `corpTax`: 35 % más sobretasa de 5 puntos (40 %) en 2027-30 para rentas de 38.000 UVT o más; RUGE con tarifas de 20 % a 26 % y 16 años de estabilidad para inversiones de más de $135.000 millones.
- `rigidez`: recorte de gasto de $24 billones: nómina −20 % ($12 billones), contratos de prestación de servicios −50 % ($4 billones), transferencias y fondos ($8 billones).
- `regulation`: Operación Destrabe: simplificar trámites por cadenas; consulta previa y licenciamiento en paralelo.
- `estabilidadReglas`: regresar a la regla fiscal; RUGE.
- *Metas de resultado y fiscales:* crecimiento de 6 %; inversión de 25 % del PIB en 2030; pobreza de 20 %; deuda de 64 % del PIB; inflación de 3 %.
- Fuente: Ficha 2026 §1, §3, §4 y §5 (Bases del plan, 13-nov-2026).

**Contrafactuales.**

#### CF-2026-1 · recaudo · «techo»

- **Pregunta.** ¿Qué pasa con la inversión y el recaudo si se aprueba la sobretasa de 5 puntos con alivios, frente a mantener 35 % con RUGE?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M2, M1, M9.
- **Cambios.** `corpTax`: 0,35 → 0,4 [años: 2027-2030 · unidad: tarifa para rentas líquidas de 38.000 UVT o más (≈ $1.990 millones) · con descuento de 50 % del ICA y del 4×1000; carga efectiva según el Gobierno de 36,7 % a 34,2 %; según la ANDI, +14,3 % del impuesto]; `estabilidadReglas`: reglas tributarias que cambian → RUGE: 16 años de estabilidad para inversiones de más de $135.000 millones [años: 2027-2042 · unidad: regla (M1) · mejora solo para los proyectos del RUGE].
- **Justificación.** El modelo no distingue por tamaño de firma: se usa la carga efectiva neta (34,2 %) para las grandes y 35 % para el resto. No hay elasticidad nacional de la inversión a la tarifa: intervalo ancho. El déficit primario de 3,6 % a 1,8 % «hacia 2028» es de BBVA Research, sin unidad ni escenario precisos [no verificado].
- **Fuente.** Ficha 2026 §5, §11 y §12 (fila 1). La República (fuente [27]); Portafolio (fuentes [16] y [21]). Origen: ficha 2026 §12, fila 1.
- **Métricas.** PIB por habitante: en disputa (gremios frente a Gobierno); sin elasticidad; pobreza: sin canal medido; Gini: algo más progresivo (sin dato); informalidad: sin canal directo; deuda: más recaudo de las grandes (sin estimación oficial); crisis: M9: diferencia pareada desde el estado fiscal que deja.

#### CF-2026-2 · rigidez · «techo»

- **Pregunta.** ¿Cuánto espacio fiscal da flexibilizar parte del gasto inflexible?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M2, M9.
- **Cambios.** `rigidez`: 0,937 → 0,9 [años: 2027-2030 · unidad: fracción inflexible del PGN · ≈ $20 billones (0,037 × ≈ $542 billones) ≈ 1,0 % del PIB; ≈ 83 % del recorte de $24 billones].
- **Justificación.** Requiere una reforma legal que libere gasto de SGP, pensiones o salud (hoy con mandatos constitucionales) y que el Congreso la apruebe. $12 billones del recorte son nómina, que las Bases cuentan como inflexible: la comparación es orientativa.
- **Supuestos.** Equivalencia en el zoom (M9): no es P.inflexibleSpending = 0,90, porque esa clave está en % del PIB (0,023) y cubre solo el gasto que no está en otras palancas; liberar 3,7 puntos de rigidez equivale a ≈ 0,01 del PIB de gasto mandatorio que el gobierno puede reasignar (bajar `transfers` o subir `infra` en 0,01).
- **Fuente.** Ficha 2026 §2, §5 y §12 (fila 2). Bases, p. 422 (93,7 % del PGN 2026, más de $508 billones); T03 P2 (vector de rigidez del CARF). Origen: ficha 2026 §12, fila 2 (unidad de M9 corregida).
- **Métricas.** PIB por habitante: depende de a qué se reasigne (dinámica); pobreza: si se recorta gasto social, en contra (sin dato); Gini: sin canal medido; informalidad: sin canal directo; deuda: ≈ 1,0 punto del PIB de espacio; crisis: M9: diferencia pareada.

#### CF-2026-3 · ejecucion · «techo»

- **Pregunta.** ¿Qué habría sido de la reconstrucción con un ejecutor único, metas anuales y cierre financiero previo, frente a un diseño con muchos ejecutores?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M4, M2.
- **Cambios.** `ejecucion`: 0,117 → 0,803 [años: 2027-2029 · unidad: fracción repuesta de las 51.778 viviendas destruidas en tres años · ≈ +35.500 viviendas; las dos tasas miden cosas distintas [no verificado]; las 203.301 averiadas quedan fuera]; `capacidadTerritorial`: 65,8 → 88,7 [años: 2027-2029 · unidad: índice de desempeño institucional (territorial → nacional) · municipios afectados].
- **Justificación.** Traslada el desempeño relativo por tipo de ejecutor de 2010-2014 a 2026: techo con casos no comparables (como CF-2010-4).
- **Fuente.** Ficha 2026 §6, §8 y §12 (fila 3). Bases, pp. 125, 450 y 471; ficha 2010 (Contraloría y DNP). Origen: ficha 2026 §12, fila 3.
- **Métricas.** PIB por habitante: reconstrucción más rápida de un gasto de $58,29 billones (≈ 3,0 % del PIB); sin elasticidad local; pobreza: damnificados a la baja (sin dato); Gini: sin canal medido; informalidad: sin canal directo; deuda: sin cambio de monto; crisis: sin canal.

#### CF-2026-4 · gobernabilidad reglas · «techo»

- **Pregunta.** ¿Qué pasa si la Ley de Rescate no se aprueba, o se aprueba sin facultades, antes de que cierre el periodo legislativo?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M5, M2, M9.
- **Cambios.** `gobernabilidad`: 1 → 0 [años: 2027 · unidad: probabilidad de aprobar la Ley de Rescate con facultades · aprobada en primer debate el 4-dic-2026; faltan plenarias].
- **Justificación.** Sin ajuste: déficit de hasta 9,4 % del PIB en 2027 (titular de prensa, sin metodología) frente a 7,2 % en 2026 con medidas, ≈ +2,2 puntos (mezcla años y escenarios); ajuste no realizado de $51 billones ≈ 2,6 % del PIB. El escenario sin ajuste de las Bases lleva la deuda a 82,1 % en 2030, frente al ancla de 55 % y el límite de 71 %.
- **Fuente.** Ficha 2026 §5, §9 y §12 (fila 4). La República (fuente [29]); Bases, pp. 405 y 439; Portafolio (fuentes [16] y [22]). Origen: ficha 2026 §12, fila 4.
- **Métricas.** PIB por habitante: dinámica de M2; pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: déficit ≈ +2,2 puntos en 2027; deuda hacia 82,1 % en 2030 (escenario de las Bases); crisis: M9: diferencia pareada del riesgo de default; calificación semiendógena.

#### CF-2026-5 · regulacion · «techo»

- **Pregunta.** ¿Qué pasa si la exploración de hidrocarburos vuelve al nivel de 2022 gracias a la Operación Destrabe?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M2, M1, M9.
- **Cambios.** `regulation`: trámites y consultas sin destrabar → consulta previa y licenciamiento en paralelo [años: 2027-2030 · unidad: regla (la escala 0-1 no tiene equivalencia medida)]; `inversionExploracion`: 740 → 1.290 [años: 2027-2030 · unidad: millones de USD por año · +USD 550 millones (+74 %)]; `royalty`: 0,08 → 0,08 [años: 2027-2030 · unidad: tarifa en config.js · sin cambio de tarifa; sube la base].
- **Justificación.** La producción y las reservas responden con rezago (reservas/producción de 7,4 años en petróleo y 5,9 en gas). El efecto fiscal vía regalías no está cuantificado.
- **Fuente.** Ficha 2026 §2 y §12 (fila 5). Bases, p. 321 (ACP, ANH). Origen: ficha 2026 §12, fila 5.
- **Métricas.** PIB por habitante: más inversión minero-energética (sin elasticidad); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: más regalías y renta (sin cuantificar); crisis: M9: diferencia pareada.

## 4. Contrafactuales transversales

Atraviesan varios planes y se corren plan por plan sobre la línea base de cada uno (no todos a la vez). Los que comparten familia con un contrafactual de plan usan la misma unidad, para que sean comparables.

### TX-1 · Ejecución sostenida del presupuesto de inversión · «techo»

- **Pregunta.** ¿Y si la inversión del PGN se hubiera obligado todos los años al 85 % de lo apropiado (media de 2007-2017), o al 90 % en la variante alta, en vez de lo observado?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M3, M2, M4, M9. **Planes:** 2002, 2006, 2010, 2014, 2018, 2022, 2026.
- **Cambios.** `ejecucion`: obligaciones / apropiación observadas (0,56 a 0,89 en 2000-2025; media 0,76) → 0,85 (variante alta: 0,90) [años: cada año del plan · unidad: obligaciones / apropiación de inversión del PGN · 0,90 está en el borde del soporte: el máximo observado es 0,89 (2013)]; `fuga`: rango previo 0,02-0,06-0,14 → el mismo rango (no se calibra) [años: cada año · unidad: fracción · el bien público efectivo es ejecucion × (1 − fuga): se publica como cota].
- **Justificación.** La magnitud es la brecha entre lo observado y un año bueno del mismo sistema: techo. Antes de 2000 no hay serie homogénea de ejecución (T03 P3; T13 P3), así que 1970-1998 quedan fuera y se usan los contrafactuales propios de cada ficha (CF-1990-3, CF-1974-3). Más obligaciones no equivalen a más bien público: las obras inconclusas (1.795 proyectos por $21,1 billones, corte de ene-2024) y los sobrecostos (12,3 % del valor adjudicado en obra) quedan dentro de la fuga. La arquitectura advierte que «todos los planes ejecutados al 100 %» sale de lo observado y se reporta con calidad baja: se corre plan por plan, no todos a la vez. La meta de 0,85 es la media de 2007-2017 de obligación sobre apropiación de inversión del PGN, recalculada con el PTE (0,854; 0,850 solo con recursos de la Nación; máximo 0,889 en 2013); la media de 0,76 de 2000-2025 mezcla periodos (0,656 en 2000-2006) (brecha 06 §3). Regla de no doble conteo (brecha 08 §1.3): o la elasticidad del capital con ejecución × (1 − fuga), o un multiplicador condicional a la eficiencia, con ejecución y fuga fuera de él; no ambos.
- **Fuente.** T03 P1, P3, P9 y «Resumen por plan» (PTE de MinHacienda, hojas C2, C5 y C8B); T13 P3 y P6; fichas 2002 (CF-2002-5), 2006 (CF-2006-2), 2022 (CF-2022-3); arquitectura §3 («Lo que no podrá responder»). Brecha 06 §3 (PTE, ejecución del PGN 2000-2018); brecha 08 §1 (Bom y Ligthart 2014; Calderón, Moral-Benito y Servén 2015; Izquierdo y otros 2019; Ardanaz y otros 2025; FMI 2015).
- **Métricas.** PIB por habitante: más capital público: elasticidad del producto al capital público de 0,07 / 0,09 / 0,12 (brecha 08: Calderón, Moral-Benito y Servén 2015, con Colombia en el panel, 0,07-0,10; Bom y Ligthart 2014: 0,083, 0,106 y 0,122 son corto plazo, promedio y largo plazo, no un intervalo; peldaño 3). Con un capital público/PIB supuesto de 0,4-0,7, el canal de capital da de +0,04 a +0,37 puntos del PIB por año de flujo según el plan; el de demanda, de +0,04 a +3,0 según el multiplicador (0,15-2,5). No se suman: M2 modela la oferta, así que el canal consistente es el de capital; pobreza: indirecta, vía crecimiento; Gini: sin canal medido; informalidad: sin canal directo; deuda: sube el déficit del año si se financia con deuda; neutra si sale del rezago o de la pérdida de apropiación; crisis: M9 (desde 2010): diferencia pareada desde el estado fiscal que deja.

| Plan | Inversión del PGN apropiada (% PIB) | Obligación / apropiación observada | Δ con 0,85 (puntos del PIB por año) | Δ con 0,90 | Canal de capital: PIB (puntos), bajo / central / alto | Canal de demanda: PIB (puntos), m = 0,15 / 0,6 / 1,1 / 2,5 |
|---|---|---|---|---|---|---|
| 2002 | 3,7 | 0,64 | 0,78 | 0,96 | 0,10 / 0,17 / 0,24 | 0,12 / 0,47 / 0,86 / 1,95 |
| 2006 | 4,9 | 0,79 | 0,29 | 0,54 | 0,04 / 0,06 / 0,09 | 0,04 / 0,17 / 0,32 / 0,72 |
| 2010 | 5,5 | 0,85 | 0 | 0,28 | 0,00 / 0,00 / 0,00 | 0,00 / 0,00 / 0,00 / 0,00 |
| 2014 | 5,2 | 0,87 | 0 | 0,16 | 0,00 / 0,00 / 0,00 | 0,00 / 0,00 / 0,00 / 0,00 |
| 2018 | 4,3 | 0,78 | 0,3 | 0,52 | 0,04 / 0,06 / 0,09 | 0,04 / 0,18 / 0,33 / 0,75 |
| 2022 | 4,9 | 0,675 | 0,86 | 1,1 | 0,11 / 0,18 / 0,26 | 0,13 / 0,52 / 0,95 / 2,15 |
| 2026 | 4,3 | 0,569 | 1,21 | 1,42 | 0,15 / 0,26 / 0,37 | 0,18 / 0,73 / 1,33 / 3,02 |

Δ = (meta − obligación observada) × apropiación de inversión, en puntos del PIB por año (cálculo propio con T03). Conversión a PIB (brecha 08 §1.6, cálculo propio): canal de capital = elasticidad (0,083 con k = 0,65; 0,106 con k = 0,50; 0,122 con k = 0,40) × Δ / k, en puntos del PIB por año de flujo, acumulable sin depreciación y reducido por (1 − fuga); canal de demanda = multiplicador × Δ, en el mismo año y sin acumular. No se suman. k = capital público / PIB, supuesto (no hay serie oficial).

### TX-2 · Regla de ahorro de bonanzas · «techo»

- **Pregunta.** ¿Y si cada bonanza de 1970-2026 se hubiera ahorrado a la mitad en un fondo que solo se gasta cuando el precio cae por debajo de su referencia?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M1, M2, M9. **Planes:** 1974, 1978, 1986, 1994, 2002, 2006, 2010, 2014, 2018, 2022, 2026.
- **Cambios.** `ahorroBonanza`: ≈ 0 en casi todos los episodios (el Banco de la República acumuló reservas en 1976-77; el SGR ahorra desde 2012; la regla fiscal de 2011 ajusta por el ciclo pero no obliga a ahorrar); en 2003-2006 el FAEP, que existe desde 1995, recibió 0,0 / 0,1 / 0,2 / 0,3 % del PIB, ≈ 25-33 % del aumento del excedente de Ecopetrol sobre 2003 (17-20 % frente al excedente nocional), mientras los subsidios a los combustibles costaban 1,2-1,8 % del PIB al año (brecha 08 §2.1) → 0,5 [años: años de bonanza · unidad: fracción del ingreso extraordinario de commodities (o del recaudo extraordinario) sobre su nivel previo · mecanismo nuevo; liberación cuando el precio cae por debajo de la referencia].
- **Justificación.** No hay estudio con el efecto de un fondo de ahorro en Colombia (T08 P8: «sin parámetro cuantitativo»; T07 P11: la única razón medida es 1,04-1,07 de reservas sobre la bonanza de 1976-77, que el autor llama casualidad). La parte fiscal es contabilidad (menos deuda al caer el precio); el efecto en el crecimiento y en el tipo de cambio lo da la dinámica de M2. El Fondo de Ahorro y Estabilización Petrolera (FAEP) existe desde 1995 (Sugawara 2014, Apéndice 2; brecha 08); la norma exacta (Ley 209 de 1995 y su reforma de 2002) sigue sin corroborar. En 2002-2006 el cambio es de ≈ 0,2-0,3 a 0,5, no de 0 a 0,5. Tres piezas, ninguna con efecto causal colombiano: el multiplicador del gasto es ≈ 1 en expansión y mayor que 1 en contracción (Restrepo-Ángel, Rincón-Castro y Ospina-Tejeiro 2020; solo resumen), lo que contradice que ahorrar en el auge casi no cueste crecimiento; el tipo de cambio real se mueve 0,07 / 0,28 / 0,33 por unidad de log del precio del crudo (cálculo de la brecha 08 con el BIS y el Banco Mundial; descriptivo); y los fondos de estabilización bajan 13 % la volatilidad del gasto (Sugawara 2014; volatilidad, no crecimiento). Colombia no se «graduó» de la prociclicidad: correlación de los ciclos del gasto y del PIB de 0,04 en 1960-2009 y +0,17 en 2000-2009 (Frankel, Végh y Vuletin 2013).
- **Fuente.** T07 P2.3, P11 y P12; T08 P8; fichas 1974 (CF-1974-1), 1978 (CF-1978-1), 1986 (CF-1986-1), 1994 (CF-1994-3), 2006 (CF-2006-1), 2010 (CF-2010-1), 2014 (CF-2014-1), 2018 (CF-2018-2), 2022 (CF-2022-1). Brecha 08 §2 (Sugawara 2014; FMI CR 06/408; Frankel, Végh y Vuletin 2013; Restrepo-Ángel y otros 2020).
- **Métricas.** PIB por habitante: menos gasto en el auge y menos ajuste en la caída (dinámica; menos «mal holandés»); pobreza: protege el gasto social en la caída si el fondo se usa allí (dinámica); Gini: sin canal medido; informalidad: sin canal directo; deuda: menos deuda al caer el precio (contabilidad); crisis: M9 (desde 2010): diferencia pareada; antes, servicio de la deuda y déficit en la caída.

| Plan | Magnitud o hecho que pesa |
|---|---|
| 1974 | episodio: café 1975-77; magnitud: bonanza de US$1.207 millones de 1975; gobierno 11 % y gremio 25,1 %; el Fondo ya congeló más de 74 % de sus recursos adicionales: el adicional fiscal es pequeño; el canal principal es monetario |
| 1978 | episodio: reservas de 1979; magnitud: 50 % de USD 4.105 millones ≈ USD 2.000 millones en un fondo |
| 1986 | episodio: café 1986; magnitud: tercera parte del Tesoro: ≈ $53 mil millones (≈ 0,7 % del PIB de 1987) |
| 1994 | episodio: café, Cusiana y privatizaciones; magnitud: privatizaciones de 3,67 % del PIB (1997) |
| 2002 | episodio: petróleo 2003-06; magnitud: ingresos por propiedad del Gobierno Central de 2,6 % a 3,4 % del PIB (+0,5 a +0,8 puntos); el FAEP recibió 0,0-0,3 % del PIB por año (≈ 25-33 % del aumento del excedente de Ecopetrol; brecha 08) |
| 2006 | episodio: petróleo 2007-08; magnitud: 0,7 % (50 %) a 1,4 % del PIB (100 %) acumulado a 2008 |
| 2010 | episodio: petróleo 2011-14; magnitud: exceso de renta petrolera de 6,7 puntos del PIB acumulados; 50 % ≈ 3,35 puntos (parte fiscal sin medir) |
| 2014 | episodio: petróleo 2012-14; magnitud: fondo de ≈ $20 billones de 2017 (2,2 % del PIB) |
| 2018 | episodio: petróleo 2021-22 (FEPC); magnitud: subsidio implícito de $31-38 billones (≈ 2,1-2,7 % del PIB) |
| 2022 | episodio: recaudo extraordinario de 2023; magnitud: ≈ 2,3 puntos del PIB; parte transitoria ≈ 1,0 |
| 2026 | episodio: Brent +43,7 % en un año (dic-2026); magnitud: regla ex ante; elasticidad del GNC de $261 mil millones de 2017 por dólar al alza |

### TX-3 · Paz temprana · «techo»

- **Pregunta.** ¿Y si desde 1982 la violencia se hubiera quedado en la intensidad de 1978-1982 (35 homicidios por 100 mil) en vez de subir a 64-82 en 1986-2002?
- **Etiqueta y peldaño.** «techo», peldaño 5 (antes «efecto», peldaño 2; brecha 03). **Módulos:** M4, M2, M5, M6. **Planes:** 1982, 1986, 1990, 1994, 1998, 2002, 2006.
- **Cambios.** `conflicto`: homicidios observados por periodo (D3) → 35 por 100 mil (promedio de los años con dato de 1979-1982 en D3) [años: 1983-2010 · unidad: tasa de homicidios · la dosis es un escenario; la respuesta no está identificada (brecha 03)].
- **Justificación.** Techo de peldaño 5 (brecha 03). Dos canales, que no se suman porque cuentan el mismo hecho (T08 P8, «No sumar»): (a) PTF: la elasticidad de la PTF a los homicidios de 0,02-0,04-0,08 sale de una regresión en niveles de series I(1) del documento de trabajo de 2001 (Cárdenas, CID WP 83, p. 14), que el autor llama «indicación parcial» y que no está en la versión publicada de 2007; el rango ×0,5 y ×2 es una convención, no un intervalo; (b) crecimiento perdido de 0,3 / 0,54 / 2,0 puntos por año (Vargas 2003; Echeverry, Salazar y Navas 2001; Rubio 1995 solo en los ochenta), de estudios que sus autores no presentan como identificados (Villa, Restrepo y Moscoso 2014 rechazan la exogeneidad estricta y llaman «predicciones» a sus coeficientes). Con (b) y sin recuperación, el PIB por habitante de 2016 sería +8 % / +20 % / +41 % mayor: es un techo que supone que la pérdida no se recupera. Piso micro (brecha 03 §5): con la elasticidad de Rozo (2018) corregida por su fe de erratas de mayo de 2026 (−0,08 a −0,13, instrumento débil; la elasticidad agregada de −0,39 ya no existe), la manufactura formal como población de soporte (s = 0,10-0,15) y una transferencia micro-macro supuesta (φ = 0-1), un cambio de 0,60 en el log de los homicidios vale 0 / 0,6 / 1,2 % del producto, entre 7 y 34 veces menos que el canal (b). Sobre el cese al fuego de 2014 los diseños se contradicen según el grupo de comparación (De Roux y Martínez: +0,14 log de luces nocturnas; Fajardo-Steinhäuser: ceros precisos), y una diferencia en diferencias propia sobre el valor agregado municipal del DANE da de −4,5 % a +2,7 % (exploratoria). Homicidio común y conflicto armado no son la misma variable: M4 debe emitirlos por separado. Validación reservada: pérdida de nivel de 8-16 % en casos externos (O12) y crecimiento de 2,37 % en 2017-19 para el dividendo de paz (O9).
- **Procedencia.** Cárdenas (2001) deja de ser ancla (O4) y pasa a previo descriptivo (cota) por la brecha 03; Echeverry y otros fija el −0,54 y no se usa como patrón (O13). En la atribución con Shapley, `conflicto_ilegalidad` de los planes de 1982 a 2006 aparece como «sin ancla identificada», no como cero ni como residuo.
- **Fuente.** T08 P4, P7 (A6), P8 y P9 (O4, O9, O12); T12 (M-01); D3 homicidios_tasa_por_gobierno; arquitectura §2.3 M2 (canal de violencia con rango ancho). Brecha 03 (§1 a §5): Rozo (2018) y su fe de erratas (REStat 108(3): 862, 2026); Cárdenas (2001 y 2007); Camacho y Rodríguez (2013); Pshisva y Suárez (2010); Villa, Restrepo y Moscoso (2014); De Roux y Martínez (2021); Fajardo-Steinhäuser (2024).
- **Métricas.** PIB por habitante: techo: PIB por habitante de 2016 +8 % / +20 % / +41 % (canal b) o PTF +1,2 a +6,8 % según el periodo (canal a); piso micro: 0 a 1,7 % del producto según el plan (regla de la brecha 03); pobreza: a la baja vía crecimiento (conversión de M2) y menos desplazamiento; Gini: sin canal medido; informalidad: sin canal directo; deuda: menos gasto de defensa (2,8-3,6 % del PIB en 1990-2010) si la violencia es menor (sin elasticidad); crisis: menos violencia política y protesta (M5).
- **Variante TX-3b · Dividendo de paz desde 2016 · «techo»** (planes 2014, 2018, 2022). `paz`: sin dividendo → +1,1 a +1,9 puntos de crecimiento por año (DNP 2016) frente a +0,17 a +0,28 (Betancur, Libos y Ortiz 2020, de segunda mano) [años: 2017-2026 · unidad: puntos de crecimiento por año]. La cifra del DNP es un estudio de eventos sin econometría (techo); la de Betancur y otros es el efecto disponible. La prueba posterior (crecimiento de 3,72 % en 2012-16 y 2,37 % en 2017-19) no respalda el dividendo del DNP, sin aislar el efecto de la paz; el control sintético de la CEPAL tiene significancia débil. Fuente: T08 P5, P7 (A12) y P9 (O9).

| Plan | Homicidios observados | ln(observado / 35) | Techo: PTF mayor (%), bajo / central / alto | Piso micro: producto (%), central / alto | Piso micro: PTF (%), central / alto |
|---|---|---|---|---|---|
| 1982 | 40,6 | 0,148 | 0,3 / 0,59 / 1,19 | 0,14 / 0,30 | 0,12 / 0,27 |
| 1986 | 63,7 | 0,599 | 1,2 / 2,4 / 4,79 | 0,58 / 1,19 | 0,47 / 1,07 |
| 1990 | 82,3 | 0,855 | 1,71 / 3,42 / 6,84 | 0,83 / 1,70 | 0,68 / 1,53 |
| 1994 | 62,5 | 0,58 | 1,16 / 2,32 / 4,64 | 0,57 / 1,15 | 0,46 / 1,04 |
| 1998 | 67,9 | 0,663 | 1,33 / 2,65 / 5,3 | 0,65 / 1,32 | 0,52 / 1,19 |
| 2002 | 47,5 | 0,305 | 0,61 / 1,22 / 2,44 | 0,30 / 0,61 | 0,24 / 0,55 |
| 2006 | 36,7 | 0,047 | 0,09 / 0,19 / 0,38 | 0,05 / 0,09 | 0,04 / 0,08 |

Techo: PTF mayor = elasticidad (0,02 / 0,04 / 0,08) × ln(homicidios observados / 35); cálculo propio con D3. Piso micro (brecha 03 §5) = s × ε × Δln V × φ, con s = 0,15, ε = 0,13 (central) y 0,133 (alto), φ = 0,5 (central) y 1 (alto); PTF = (1 − θ) × producto, con θ = 0,19 (central) y 0,10 (alto). El bajo de la regla es 0. Lo que excede el piso es techo.

### TX-4 · Servicio civil por mérito · «efecto»

- **Pregunta.** ¿Y si los gerentes públicos se hubieran seleccionado por concurso con perfil (como la Alta Dirección Pública de Chile), la provisionalidad se hubiera mantenido por debajo de 10 % y la rotación de Hacienda y el DNP hubiera sido la de 2002-2017?
- **Etiqueta y peldaño.** «efecto», peldaño 3. **Módulos:** M3, M5, M6. **Planes:** 1986, 1990, 2002, 2010, 2018, 2022, 2026.
- **Cambios.** `gerenciaPublica`: 0 → 1 [años: desde el inicio del plan · unidad: 0 = libre nombramiento (Ley 909, arts. 47-49); 1 = concurso obligatorio con perfil · mecanismo nuevo (T04 P10: `merito_gerentes`)]; `provisionalidad`: 22-27 % de los empleos de carrera (2024); vacancia definitiva de 41-45 % → < 10 % [años: cuatrienio · unidad: fracción]; `rotacion`: permanencia media de Hacienda de 15,9 meses (2018-2026) a 18,5 (1970-1989) → 38,4 meses (2002-2017) [años: cuatrienio · unidad: meses]; `cuotas`: reparto de cargos de ejecución → sin cuotas en cargos de ejecución local [años: cuatrienio · unidad: regla].
- **Justificación.** Efecto medido en otro país, con rango duplicado: la selección competitiva de directores bajó la mortalidad hospitalaria ≈ 8 % (rango 0 a −16 %) en tres años, por el cambio de perfil y no por el pago (Muñoz y Otero 2025, diferencias en diferencias; peldaño 3). En Colombia, la alineación alcalde-gobernador sube los estudiantes fantasma 1,2-1,5 puntos y los directivos nuevos 3 puntos (Fergusson y otros 2023, regresión discontinua; peldaño 2). La traducción a `fuga` y `ejecucion` de todo el Estado no tiene estudio: entra con intervalo ancho (regla 5). Evans y Rauch (mérito +0,33 a +0,5 DE en corrupción y calidad, 35 países) es observacional.
- **Procedencia.** Muñoz y Otero (2025) y Fergusson y otros (2023) no figuran como patrones reservados: pueden anclar.
- **Fuente.** T04 P2, P4, P5, P10, P14 y P15; Muñoz y Otero (2025), AER 115(11); Fergusson, Harker, Molina y Yamín (2023), Tabla 3; Evans y Rauch (1999).
- **Métricas.** PIB por habitante: eficiencia sectorial mayor (sin traducción macro medida); pobreza: mejor focalización y servicios (sin elasticidad); Gini: sin canal medido; informalidad: sin canal directo; deuda: sin cambio de monto; menos fuga (cota); crisis: sin canal.

| Plan | Magnitud o hecho que pesa |
|---|---|
| 1986 | el propio plan diagnostica «rotación de funcionarios técnicos de alto nivel» y carrera «desviada» |
| 1990 | Constitución de 1991, art. 125 (mérito) |
| 2002 | Ley 909 de 2004 y CNSC |
| 2010 | contratistas: de 20 % (2007) a 70 % (2017) de los entrantes al sector público |
| 2018 | alta rotación ministerial |
| 2022 | 4 titulares de Hacienda; 38 ministros en dos años |
| 2026 | recorte de nómina (−20 %) y de contratos (−50 %) propuesto |

### TX-5 · Estabilidad tributaria · «techo»

- **Pregunta.** ¿Y si cada gobierno hubiera hecho una sola reforma tributaria estructural, por ley ordinaria (sin emergencia), con trámite sin vicios y estable al menos ocho años?
- **Etiqueta y peldaño.** «techo», peldaño 5. **Módulos:** M1, M2, M5, M9. **Planes:** 1970, 1974, 1978, 1982, 1986, 1990, 1994, 1998, 2002, 2006, 2010, 2014, 2018, 2022, 2026.
- **Cambios.** `estabilidadReglas`: ≈ 30 reformas tributarias relevantes en 1973-2026 (una cada ≈ 1,8 años; 17 desde 2000, de ellas dos proyectos hundidos y uno en trámite) → una por gobierno (cada cuatro años) [años: 1970-2030 · unidad: frecuencia de reformas · en M9 la senda de `corpTax`, `vat`, `payrollTax`, `royalty` y `tariff` cambia una sola vez por gobierno; la volatilidad que mide el zoom (raíz de la suma de los cambios al cuadrado en 12 trimestres, `policyVolatility` en model.js) baja sola; P.cap.policyVol (0,4), el peso de esa volatilidad en el costo de capital, no se toca porque no hay estudio que lo fije]; `gobernabilidad`: probabilidad de inexequibilidad por trámite de 0,2 (T06) y emergencias tributarias → trámite sin vicios y sin emergencia [años: 1970-2030 · unidad: regla]; `recaudoRetenido`: 0,78 → 1 [años: reformas tributarias · unidad: fracción del recaudo pedido que retiene una reforma (T06)].
- **Justificación.** No hay estudio colombiano del efecto de la inestabilidad tributaria sobre la inversión: la magnitud es la brecha entre la frecuencia observada y una regla (techo), y el efecto en el costo de capital lo da el peso P.cap.policyVol del zoom, que es una creencia del modelo de Steven y no un efecto medido. Caídas por trámite y por emergencia: reforma de 1982-83 (inexequible), emergencia de 1997 (C-122/97), Ley 1943 de 2018 (C-481/19), emergencia de dic-2025 (inexequible). `P.cap.policyVol` tiene dos usos (brecha 08 §3.1): entra con 0,4 en el costo de capital (src/model.js, línea 311) y con 6 en el logit de la probabilidad anual de default (src/debt.js, línea 60), un segundo uso sin fuente. Mide cambios realizados de las tarifas, no incertidumbre: un cambio de 1 punto de una tarifa suma +40 pb al costo de capital durante 12 trimestres y +0,06 al logit. Calibración posible, peldaño 3: prueba de equivalencia con Fernández-Villaverde y otros (2015), en los que dos desviaciones de incertidumbre fiscal equivalen a un alza de 25 pb de la tasa de política en el producto (70 %) y en la inversión (100 %). Rango propuesto: 0 / 0,4 / 0,8 en el costo de capital y un rango que incluya 0 para el 6 del default. Dirección colombiana: la incertidumbre fiscal enfría el ciclo (Delgado-Rojas y Rincón-Castro 2017, BE 1008; solo resumen, sin magnitud). Serie de contraste: índice de incertidumbre de política económica para Colombia (El Tiempo, 1994-2016), que sube con las recesiones y no identifica el efecto de los impuestos.
- **Fuente.** D5 reformas_tributarias_1970_2026 y emergencias_economicas_declaradas; T06 P5, P8 y P12; T01 (leyes del plan e inexequibilidades); src/config.js (P.cap.policyVol = 0,4). src/debt.js (línea 60); brecha 08 §3 (Fernández-Villaverde y otros 2015; Delgado-Rojas y Rincón-Castro 2017; índice de Perico en policyuncertainty.com).
- **Métricas.** PIB por habitante: costo de capital menor (sin efecto medido: intervalo ancho); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: recaudo más predecible; menos ingresos contingentes (0,8 % del PIB al año en 2012-2024, T03 P7); crisis: M9: diferencia pareada con una senda tributaria de un cambio por gobierno.

| Plan | Reformas tributarias relevantes | Caídas o hundidas | Emergencias declaradas |
|---|---|---|---|
| 1970 | 1 | 0 | 0 |
| 1974 | 3 | 0 | 1 |
| 1978 | 0 | 0 | 0 |
| 1982 | 1 | 1 | 1 |
| 1986 | 1 | 0 | 0 |
| 1990 | 3 | 0 | 1 |
| 1994 | 2 | 1 | 1 |
| 1998 | 3 | 0 | 2 |
| 2002 | 2 | 0 | 0 |
| 2006 | 2 | 0 | 2 |
| 2010 | 2 | 0 | 2 |
| 2014 | 2 | 0 | 0 |
| 2018 | 3 | 1 | 2 |
| 2022 | 4 | 2 | 3 |
| 2026 | 1 | 0 | 1 |

Conteo de los eventos de D5 (selección de reformas relevantes, no un censo; el año de la ley se asigna al gobierno que la tramitó). «Caídas o hundidas» cuenta las inexequibles y los proyectos no aprobados que D5 registra.

### TX-6 · Costo laboral formal más bajo y compensado · «efecto»

- **Pregunta.** ¿Y si los aportes sobre la nómina se hubieran bajado 13,5 puntos (como en la Ley 1607 de 2012) desde 1997, cuando los costos no salariales llegaron a 56-57 % del salario, compensando con un impuesto a las utilidades?
- **Etiqueta y peldaño.** «efecto», peldaño 2. **Módulos:** M6, M2, M9. **Planes:** 1994, 1998, 2002, 2006, 2010.
- **Cambios.** `payrollTax`: 0,09 → 0,04 [años: 1997-2012 · unidad: fracción del salario formal · SENA e ICBF (5 puntos)]; `P.nonWageCost`: total observado menos 0,09 (≈ 0,47-0,49 en 1996-2012) → el observado menos 0,085 [años: 1997-2013 · unidad: fracción del salario · salud del empleador (8,5 puntos)]; `corpTax`: observado → +0,09 (como el CREE) [años: 1997-2012 · unidad: fracción · compensación del costo fiscal].
- **Justificación.** Efecto con ancla colombiana: Kugler y Kugler (2009) dan −0,16 / −0,27 / −0,50 % de empleo formal y −0,14 a −0,23 % de salario formal por punto de aportes. Con −13,5 puntos: empleo formal +2,2 / +3,6 / +6,8 % y salario +1,9 a +3,1 %. La asociación de Mondragón-Vélez y otros (2010) sugiere 6,1 a 11,4 puntos menos de informalidad (observacional, mayor que lo medido en 2013-14). El patrón reservado 11 (−4,8 puntos en los afectados tras la Ley 1607) valida el Δ y no fija nada.
- **Procedencia.** Kugler y Kugler (2009), ancla de M6; patrón 11 solo valida.
- **Fuente.** T05 P3 y mecanismos T05-01 a T05-03; T10 P2; Kugler y Kugler (2009), NBER WP 13855, Tabla 3; arquitectura §2.3 M6 y §4.1 (patrón 11).
- **Métricas.** PIB por habitante: más empleo formal y productividad (dinámica); pobreza: a la baja leve vía empleo formal; Gini: sin canal medido; informalidad: empleo formal +2,2 a +6,8 % (efecto); informalidad −6,1 a −11,4 puntos (asociación, cota alta); deuda: ≈ neutra con la compensación; crisis: M9 (2010): diferencia pareada.

| Plan | Magnitud o hecho que pesa |
|---|---|
| 1994 | costo no salarial de 50,3-51,3 % (1994-95) a 56,3-57,3 % (1996) |
| 1998 | 56,3-57,3 % |
| 2002 | 55,3-56,3 % (2003) |
| 2006 | 57,3-59,3 % (2006) |
| 2010 | ver CF-2010-3 (adelanto a 2011) |

### TX-7 · Capacidad estatal local en red · «efecto»

- **Pregunta.** ¿Y si los municipios por debajo de la mediana de presencia estatal (agencias y empleados municipales) se hubieran llevado a la mediana?
- **Etiqueta y peldaño.** «efecto», peldaño 2. **Módulos:** M4, M3, M2. **Planes:** 1990, 1994, 1998, 2002, 2006, 2010, 2014, 2018, 2022, 2026.
- **Cambios.** `capacidadTerritorial`: presencia estatal municipal observada → mediana para los municipios bajo la mediana [años: cuatrienio · unidad: agencias y empleados municipales · elasticidad a la presencia de los vecinos: 0,016-0,020-0,022].
- **Justificación.** Efecto identificado (Acemoglu, García-Jimeno y Robinson 2015; variables instrumentales con instrumentos coloniales; 1.019 municipios): población fuera de la pobreza +1,4 a +2,9 puntos (equilibrio parcial) y +11,2 a +12,9 (equilibrio general con red, de 57 % a 68-70 %); servicios públicos +20,4 a +21,1; matrícula secundaria +19,8 a +25,8; multiplicador de red de 3,9 a 10,2. Es un equilibrio estático de 1995, sin tiempo de ajuste: la senda la da M4. T04 lo etiqueta techo por la dosis; aquí es efecto porque la respuesta está identificada. Costo fiscal: sin dato.
- **Procedencia.** AGJR (2015) es ancla del banco (arquitectura §4.1); no se usa como patrón.
- **Fuente.** T02 (mecanismos de capacidadTerritorial), T04 P15, T14; Acemoglu, García-Jimeno y Robinson (2015), NBER w19813, Tablas 3 y 5; arquitectura §2.3 M3 y §4.1 (ancla).
- **Métricas.** PIB por habitante: indirecta (servicios y matrícula); pobreza: +11,2 a +12,9 puntos de población fuera de la pobreza en equilibrio general (+1,4 a +2,9 parcial); Gini: a la baja (convergencia; sin cifra); informalidad: sin canal directo; deuda: costo sin dato; crisis: sin canal.
- **Por plan.** la brecha FURAG nación-territorio es de 23-29 puntos (2022-2025) y la de MDM ciudades-G5 de 27-30 (2016-2020)

### TX-8 · Interdicción antes que erradicación · «efecto»

- **Pregunta.** ¿Y si el gasto antidrogas se hubiera reasignado de la erradicación y la aspersión a la interdicción?
- **Etiqueta y peldaño.** «efecto», peldaño 2. **Módulos:** M4, M2. **Planes:** 1998, 2002, 2006, 2010, 2014, 2018, 2022, 2026.
- **Cambios.** `ilegal`: mezcla observada de gasto (erradicación y aspersión dominantes) → más interdicción con el mismo gasto [años: cuatrienio · unidad: composición del gasto antidrogas].
- **Justificación.** Modelo estructural de Mejía y Restrepo (ancla de M4): 1 % más de gasto contra el tráfico baja 0,296 % la cocaína que llega al consumidor, frente a 0,007 % contra la producción; costo por kilo de USD 3.700-175.000 (interdicción) frente a 163.000-940.000 (producción). Aspersión: 0,022-0,03 ha de coca menos por ha asperjada (cuasiexperimental). Ojo: el anuncio de beneficios sin entrega subió la coca (patrón reservado 23).
- **Procedencia.** Mejía y Restrepo, ancla de M4; Prem, Vargas y Mejía (2023) es patrón reservado 23.
- **Fuente.** T07 P11 y medidas; T10 P3; T12 (medidas); arquitectura §2.7 (submódulo de Mejía y Restrepo 2016, ancla).
- **Métricas.** PIB por habitante: menos rentas armadas (canal de M4; sin elasticidad al PIB); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: ≈ neutra (mismo gasto); crisis: menos violencia ligada a rentas (M4).

### TX-9 · Separación de factores: El Niño · «efecto»

- **Pregunta.** ¿Cuánto del resultado de cada plan se explica por los episodios de El Niño (choque exógeno)?
- **Etiqueta y peldaño.** «efecto», peldaño 2. **Módulos:** M1, M2. **Planes:** 1970, 1974, 1978, 1982, 1986, 1990, 1994, 1998, 2002, 2006, 2010, 2014, 2018, 2022, 2026.
- **Cambios.** `ENSO`: episodios observados (D4) → sin El Niño (ONI en 0) [años: años de El Niño · unidad: fase y pico del ONI · solo choques exógenos (arquitectura §2.7); un episodio cuenta una vez, en el gobierno de su pico (brecha 05)].
- **Justificación.** Separación de factores (Q2a) con un choque exógeno, contado por episodio (brecha 05). Andrian y otros (2024; VAR con El Niño como variable exógena, leído en el resumen de Crossref y en el Cuadro 2 de CEPAL 2026; el original del BID no abrió) es un escenario para el año 2024: un El Niño moderado, fuerte o extremo resta 0,5 / 0,6 / 0,9 puntos de crecimiento y suma 1,7 / 2,3 / 3,3 puntos de inflación ese año; no es un efecto por cada año de un episodio. «Extremo» = +2,25 °C en Niño 3.4 (CEPAL 2026, nota 2). Medición colombiana de un episodio: −0,6 % del PIB en 2015 (Melo León y otros 2020, DNP; solo ese año). La persistencia está en disputa: reversión antes de dos años (Beltran y otros, FMI 2023, vía CEPAL) frente a −2 % del PIB regional en tres años (CEPAL 2026). Rango por episodio extremo: 0,6 a 1,8 puntos, central 0,9. Con series anuales de 1972-2025 el coeficiente de El Niño no es significativo con ninguna codificación: los datos ni confirman ni contradicen el parámetro. La parte propia de los daños (por ejemplo, el racionamiento de 1992) va en los contrafactuales del plan (CF-1990-4).
- **Fuente.** T07 P10, P11 (ENSO) y P12; D4 GOB_MESES_EL_NINO y ONI_PICO_ANUAL. D4 ENSO_EPISODIOS; NOAA, tabla ONI v6; brecha 05 §2 (Andrian y otros 2024 vía Crossref y CEPAL 2026; Melo León y otros 2020; Beltran y otros 2023).
- **Métricas.** PIB por habitante: +0,5 a +0,9 puntos de crecimiento por episodio, en el gobierno de su pico (rango por episodio extremo: 0,6-1,8); pobreza: precios de alimentos menores (+7,3 puntos acumulados en los eventos fuertes); Gini: sin canal medido; informalidad: sin canal directo; deuda: sin canal directo; crisis: inflación menor.

| Plan | Meses de El Niño (de 48) | Episodio asignado por su pico (trimestre, ONI, categoría) | Por episodio (puntos) | Reparto por meses del episodio | Con «extremo» ≥ 2,25 | Antes: suma por año (TX-9 original) |
|---|---|---|---|---|---|---|
| 1970 | 10 | 1972-73 · pico OND 1972 · +1,84 · fuerte | **0,6** | 0,60 | 0,6 | 0,6 |
| 1974 | 11 | ninguno | **0** | 0,00 | 0 | 0 |
| 1978 | 3 | ninguno (el pico de 1982-83 es posterior al 7-ago-1982) | **0** | 0,19 | 0 | 0,9 |
| 1982 | 11 | 1982-83 · pico DJF 1983 · +2,14 · muy fuerte | **0,9** | 0,71 | 0,6 | 1,4 |
| 1986 | 17 | 1986-88 · pico ASO 1987 · +1,49 · moderado | **0,5** | 0,50 | 0,5 | 0,5 |
| 1990 | 13 | 1991-92 · pico DJF 1992 · +1,54 · fuerte | **0,6** | 0,60 | 0,6 | 1,1 |
| 1994 | 17 | 1997-98 · pico NDJ 1997 · +2,37 · muy fuerte | **0,9** | 0,90 | 0,9 | 1,8 |
| 1998 | 1 | ninguno (el pico de 2002-03 es posterior al 7-ago-2002) | **0** | 0,06 | 0 | 0,5 |
| 2002 | 14 | 2002-03 · pico OND 2002 · +1,19 · moderado | **0,5** | 0,44 | 0,5 | 0 |
| 2006 | 14 | 2009-10 · pico NDJ 2009 · +1,50 · fuerte | **0,6** | 0,60 | 0,6 | 0,6 |
| 2010 | 0 | ninguno | **0** | 0,00 | 0 | 0 |
| 2014 | 20 | 2014-16 · pico NDJ 2015 · +2,59 · muy fuerte | **0,9** | 0,90 | 0,9 | 2,3 |
| 2018 | 16 | 2018-19 · pico NDJ 2018 · +1,05 · moderado | **0,5** | 0,50 | 0,5 | 0 |
| 2022 | 14 | 2023-24 · pico NDJ 2023 · +1,99 · fuerte | **0,6** | 1,05 | 0,6 | 2,1 |
| 2026 | s. d. | 2026 (abierto) · pico SON 2026 · +2,73 · muy fuerte (escenario) | **0,9** | 0,45 | 0,9 | 0 |

Episodio = al menos 5 trimestres móviles consecutivos con ONI ≥ +0,5 (NOAA y D4 ENSO_EPISODIOS). Cada episodio se asigna al gobierno en que cae su pico (trimestre de máximo ONI) y entra una sola vez, con la pérdida de su categoría: moderado (1,0-1,5) −0,5, fuerte (1,5-2,0) −0,6 y muy fuerte o extremo (≥ 2,0) −0,9 puntos de crecimiento (cortes de esta síntesis; CEPAL define «extremo» como +2,25 °C, columna aparte). Los episodios con pico menor de 1,0 no cuentan. La versión anterior sumaba el pico de cada año calendario (D4 ONI_PICO_ANUAL): contaba dos veces los episodios que cruzan el 31 de diciembre (1982-83, 1986-88, 1991-92, 1997-98, 2015-16 y 2023-24) y asignaba mal por calendario 1982-83, 2002-03, 2018-19 y 2026. El recuento reproduce los 14 valores de GOB_MESES_EL_NINO y los picos de la tabla ONI v6 de la NOAA. Bordes: ASO 1987 (1,49), DJF 1992 (1,54), NDJ 2009 (1,50) y NDJ 2018 (1,05) mueven ±0,1 punto con un redondeo. Rango por episodio extremo: 0,6 (Melo León y otros 2020, 2015) a 1,8 puntos (persistencia de CEPAL 2026), central 0,9. El episodio de 2026 sigue abierto: repetir el recuento al cerrarlo (brecha 05 §2).

### TX-10 · Separación de factores: precios de commodities · «techo»

- **Pregunta.** ¿Cuánto del resultado de cada plan se explica porque el café, el petróleo, el carbón y el oro estuvieron por encima o por debajo de su media real de 1970-2025?
- **Etiqueta y peldaño.** «techo», peldaño 1. **Módulos:** M1, M2, M4. **Planes:** 1970, 1974, 1978, 1982, 1986, 1990, 1994, 1998, 2002, 2006, 2010, 2014, 2018, 2022, 2026.
- **Cambios.** `precioCommodities`: índices reales observados (D4) → media real de 1970-2025 [años: cada año · unidad: índice real 2000 = 100 (deflactor IPC de EE. UU.) · solo choques exógenos].
- **Justificación.** La brecha entre el precio observado y su media es la magnitud (techo). Canales: fisco por identidad (renta petrolera del GNC de 2,6 % a 6,9 % del PIB en 2010-2015; elasticidad de $261 y $429 mil millones de 2017 por dólar), crecimiento por términos de intercambio con elasticidad pequeña (0,0212 puntos de crecimiento trimestral por punto de términos de intercambio; Hernández 2013, peldaño 2) y violencia por el canal calibrado con Dube y Vargas (patrón de calibración 18). Los términos de intercambio solo explican ≈ 5-12 % de la varianza de la actividad (T07 P2.1). Atribución fuera de 1986-2011 (brecha 05): en 2000-2014 los choques de precios de las materias primas explican 43,5 % (DSGE) o 47 % (SVAR) de la varianza del ingreso real de Colombia (Fernández, González y Rodríguez 2015, BE 915); en 138 países, 33 % de las fluctuaciones del producto en 1960-2015 y 79 % desde 2000 (Fernández, Schmitt-Grohé y Uribe 2017). Para 1970-1985 y 2017-2025 no hay estudio abierto (Edwards 1984, Kamas 1986 y Ocampo 1989 quedaron sin leer). En 2014-16, el pronóstico condicional de Gruss (FMI 2014) suma 1,55-1,75 puntos de desaceleración frente a 1,74 observados; es ex ante y del exportador promedio de América Latina, no una atribución. Con series anuales de 1972-2025 (descriptivo), los factores externos medidos explican a lo sumo 1,4 puntos de la brecha de crecimiento de un plan y casi siempre menos de 0,5; las brechas grandes quedan en el residuo.
- **Procedencia.** Dube y Vargas (2013) calibra el canal de precios → violencia (patrón 18); no fija magnitudes aquí.
- **Fuente.** T07 P1, P2, P11 y P12; D4 GOB_* (promedio mensual de los 48 meses de cada gobierno); MFMP 2019 (vía ficha 2014). Brecha 05 §1 (BE 915, BE 728, Fernández, Schmitt-Grohé y Uribe 2017, Gruss 2014; cálculo propio con D1, D4 y WDI).
- **Métricas.** PIB por habitante: pequeña por términos de intercambio (Hernández 2013); pobreza: sin canal medido; Gini: sin canal medido; informalidad: sin canal directo; deuda: renta y regalías por identidad; crisis: en las caídas, déficit y servicio de deuda mayores.

| Plan | Café | Petróleo | Carbón | Oro |
|---|---|---|---|---|
| 1970 | 1,24 | 0,33 | 0,72 | 0,44 |
| 1974 | 2,35 | 0,87 | 1,34 | 0,69 |
| 1978 | 1,82 | 1,73 | 1,47 | 1,30 |
| 1982 | 1,41 | 1,15 | 1,01 | 0,93 |
| 1986 | 0,99 | 0,62 | 0,82 | 0,91 |
| 1990 | 0,56 | 0,61 | 0,75 | 0,67 |
| 1994 | 0,98 | 0,50 | 0,67 | 0,60 |
| 1998 | 0,48 | 0,56 | 0,47 | 0,43 |
| 2002 | 0,45 | 0,97 | 0,63 | 0,58 |
| 2006 | 0,64 | 1,55 | 1,16 | 1,06 |
| 2010 | 0,86 | 2,03 | 1,23 | 1,69 |
| 2014 | 0,65 | 1,02 | 0,90 | 1,33 |
| 2018 | 0,63 | 1,09 | 1,35 | 1,60 |
| 2022 | 0,88 | 1,12 | 1,53 | 2,28 |
| 2026 | 0,98 | 1,27 | 1,18 | 3,47 |

Índice real del periodo (D4, 48 meses) sobre la media anual real de 1970-2025; 1,00 = precio medio. Un valor de 2,0 significa el doble de la media.

**Descomposición anual descriptiva (brecha 05 §1.4; no causal; no sustituye al FAVAR).** Mínimos cuadrados con el crecimiento de Colombia (D1) sobre el crecimiento mundial, el Δln del crudo y del café reales (D4), la Δ de la tasa de los fondos federales y El Niño por episodio, 1972-2025, con variables de COVID (2020: −8,0 puntos; rebote de 2021: +5,0). Brecha = crecimiento medio del plan menos la media de 1972-2025 (3,68 %). Ningún coeficiente de El Niño es significativo.

| Plan | Años | Crecimiento medio (%) | Brecha frente a 3,68 % | Externo anual (mundo, precios, Fed) | El Niño | COVID | Residuo |
|---|---|---|---|---|---|---|---|
| 1970 | 1972-74 | 6,71 | 3,03 | 1,41 | −0,04 | 0,06 | 1,61 |
| 1974 | 1975-78 | 4,83 | 1,15 | 0,24 | 0,04 | 0,06 | 0,81 |
| 1978 | 1979-82 | 3,35 | −0,33 | −0,39 | 0,04 | 0,06 | −0,04 |
| 1982 | 1983-86 | 3,58 | −0,10 | −0,15 | −0,03 | 0,06 | 0,02 |
| 1986 | 1987-90 | 4,03 | 0,34 | −0,03 | −0,01 | 0,06 | 0,33 |
| 1990 | 1991-94 | 4,27 | 0,58 | −0,55 | −0,01 | 0,06 | 1,09 |
| 1994 | 1995-98 | 3,14 | −0,54 | 0,04 | −0,03 | 0,06 | −0,60 |
| 1998 | 1999-2002 | 0,36 | −3,32 | −0,44 | 0,00 | 0,06 | −2,95 |
| 2002 | 2003-06 | 5,08 | 1,40 | 0,82 | 0,04 | 0,06 | 0,48 |
| 2006 | 2007-10 | 3,91 | 0,23 | −0,36 | −0,01 | 0,06 | 0,54 |
| 2010 | 2011-14 | 5,12 | 1,44 | −0,07 | 0,04 | 0,06 | 1,41 |
| 2014 | 2015-18 | 2,24 | −1,44 | −0,14 | −0,08 | 0,06 | −1,28 |
| 2018 | 2019-22 | 3,53 | −0,15 | −0,11 | 0,04 | −0,69 | 0,61 |
| 2022 | 2023-25 | 1,63 | −2,05 | 0,11 | −0,04 | 0,06 | −2,17 |

### Propuestos por la brecha 05 · Choques de tecnología, terceros e ideas (fuera de los conteos)

Ninguno de los 79 contrafactuales mueve M7 ni M8, y ninguno de los cinco de la familia «choque» es de tecnología, terceros no estatales o ideas; en su texto no aparecen «celular», «internet», «digital», «redes», «evangél» ni «estallido». El único efecto medido en Colombia es la apertura de cuentas de Ingreso Solidario. La brecha 05 propone cinco contrafactuales que moverían M7, todos «techo» o «sin magnitud», y codificar las causas externas de las fichas con dos atributos sin tocar las 10 claves: `subtipo` (precio, financiero, clima, sanitario, tecnologia, tercero_estatal, tercero_no_estatal, movimiento_idea) y `clase` (exogeno, semiendogeno). Están en `propuestos_choques_5dic` del JSON y esperan decisión.

| Id | Pregunta | Palanca o mecanismo | Magnitud y fuente | Etiqueta |
|---|---|---|---|---|
| MT-1 | ¿Y si la obligación de factura electrónica hubiera cubierto a todos los grupos desde 2016 y no desde junio de 2020? | enforcement y cumplimiento (evasión del IVA, 0,236 en el modelo); M1 como escalón | +5,5 a +12 % de ventas gravables reportadas (Perú, rango duplicado); 0,2 a 1,1 % del PIB (DT-CARF, otros países); en Colombia, la DIAN no ve el efecto en el recaudo de enero de 2024 | techo, peldaño 3 |
| MT-2 | ¿Y si Familias en Acción y programas similares hubieran pagado por cuenta digital desde 2018? | M3 (entrega) y M7 (adopción) | +14 puntos de apertura de cuentas (Ingreso Solidario, regresión discontinua); efecto sobre la fuga: sin dato | efecto solo para la apertura de cuentas; techo para lo demás, peldaño 2 |
| MT-3 | ¿Y si la penetración de las redes sociales en 2019 hubiera sido 10 % menor? | M7 → M5 (protesta) | elasticidad de 0,46 (0,23-0,92) de la probabilidad de protesta y 1,9 del número de manifestantes (Rusia, Enikolopov y otros; otro país) | techo, peldaño 3 |
| MT-4 | ¿Y si el rendimiento de la coca hubiera crecido la mitad de lo supuesto? | M4 ilegal | sin magnitud hasta que UNODC actualice el indicador (el +33 % de 2022-23 es un artefacto de medición) | sin magnitud (techo con intervalo ancho), peldaño 5 |
| MT-5 | ¿Y si el régimen de contratos de exploración de 2003-04 (ANH) no se hubiera adoptado? | M2 y M1 (escalón) | producción de 541 mil barriles diarios (2003) a ≈ 1.000 (2013-15), confundida con el precio (×3,9 en 2002-08) y la seguridad | sin magnitud (techo con intervalo ancho), peldaño 5 |

## 5. Conteo: qué es «efecto» y qué es «techo»

De 69 contrafactuales por plan, **3 son «efecto»** y **66 son «techo»**; 3 no se pueden correr con el motor actual. De 10 transversales, 5 son «efecto» y 5 «techo». (Antes de la brecha 03: 5 y 64 por plan; 6 y 4 transversales.)

| Plan | Contrafactuales | «efecto» | «techo» | No ejecutables hoy |
|---|---|---|---|---|
| 1970-1974 | 4 | 0 | 4 | 1 |
| 1974-1978 | 4 | 0 | 4 | 0 |
| 1978-1982 | 4 | 0 | 4 | 1 |
| 1982-1986 | 5 | 0 | 5 | 0 |
| 1986-1990 | 4 | 0 | 4 | 0 |
| 1990-1994 | 4 | 1 | 3 | 0 |
| 1994-1998 | 5 | 1 | 4 | 0 |
| 1998-2002 | 4 | 0 | 4 | 1 |
| 2002-2006 | 5 | 0 | 5 | 0 |
| 2006-2010 | 5 | 0 | 5 | 0 |
| 2010-2014 | 5 | 1 | 4 | 0 |
| 2014-2018 | 5 | 0 | 5 | 0 |
| 2018-2022 | 5 | 0 | 5 | 0 |
| 2022-2026 | 5 | 0 | 5 | 0 |
| 2026-2030 | 5 | 0 | 5 | 0 |

**Por familia** (cuántos contrafactuales de plan hay de cada una): ejecucion 14; recaudo 12; ahorro bonanza 10; rigidez 8; gobernabilidad reglas 5; conflicto seguridad 5; tierra 3; comercio cambio 3; choque 3; financiero 2; costo laboral 2; regulacion 2.

**Por módulo** (cuántos contrafactuales de plan entran por cada uno): M1 23; M2 60; M3 26; M4 21; M5 10; M6 12; M9 19.

**Los que pueden entrar a la atribución con Shapley** (tienen efecto con ancla en el banco):

- CF-1990-1: ¿Y si la apertura hubiera seguido el calendario de tres años del documento DNP 2494 (oct-1990) y no el de agosto de 1991?
- CF-1994-4: ¿Y si la Ley 100 de 1993 no hubiera subido 9,5 puntos los costos no salariales (financiando el alza con impuestos generales)?
- CF-2010-3: ¿Y si la rebaja de aportes de nómina de la Ley 1607 (13,5 puntos) se hubiera hecho en 2011, con el plan, y no con efecto en 2013-2014?
- TX-4 · Servicio civil por mérito: ¿Y si los gerentes públicos se hubieran seleccionado por concurso con perfil (como la Alta Dirección Pública de Chile), la provisionalidad se hubiera mantenido por debajo de 10 % y la rotación de Hacienda y el DNP hubiera sido la de 2002-2017?
- TX-6 · Costo laboral formal más bajo y compensado: ¿Y si los aportes sobre la nómina se hubieran bajado 13,5 puntos (como en la Ley 1607 de 2012) desde 1997, cuando los costos no salariales llegaron a 56-57 % del salario, compensando con un impuesto a las utilidades?
- TX-7 · Capacidad estatal local en red: ¿Y si los municipios por debajo de la mediana de presencia estatal (agencias y empleados municipales) se hubieran llevado a la mediana?
- TX-8 · Interdicción antes que erradicación: ¿Y si el gasto antidrogas se hubiera reasignado de la erradicación y la aspersión a la interdicción?
- TX-9 · Separación de factores: El Niño: ¿Cuánto del resultado de cada plan se explica por los episodios de El Niño (choque exógeno)? Entra a la separación de factores exógenos (Stein y Alpert), no al reparto entre causas propias.

Salieron de esta lista por la brecha 03 (pasan a «techo», peldaño 5): CF-1982-4, CF-2002-4 y TX-3 · Paz temprana. En la atribución, `conflicto_ilegalidad` de los planes de 1982 a 2006 se muestra como «sin ancla identificada», no como cero ni como residuo: de lo contrario el conflicto queda subatribuido sin que se vea.

Todo lo demás es «techo»: sirve para decir «a lo sumo esto», no para repartir el resultado de un plan entre causas.

## 6. Correcciones a las fichas al traducir a palancas

Las 15 fichas proponen 74 contrafactuales (los 69 que contó la arquitectura en 14 fichas, más 5 de la ficha de 1994). Aquí quedan 69: se descartaron 7 que no tenían magnitud ni efecto que el modelo pudiera mover y se agregaron 2.

- **Descartados:** 1970, fuerza de ley del plan (se fusionó en CF-1970-1 como vía legislativa; sin magnitud propia); 1978, «ventanilla siniestra» (sin magnitud de las divisas ilegales); 1986, reforma constitucional de 1988-89 (magnitud «supuesto de calibración, sin fuente»); 1990, esfuerzo tributario imprescindible (es la contabilidad del propio plan, no una política distinta); 1994, sin descertificación (choque semiendógeno con efecto macro «pequeño» según la GAO y cifras de crédito sin validar); 1998, Ley 508 válida (efecto sobre el gasto supuesto en cero); 2006, tope a Agro Ingreso Seguro (fuga de 0,003 % del PIB: despreciable en lo macro).
- **Agregados:** CF-1994-4 (la Ley 100 subió 9,5 puntos los costos no salariales; ancla de Kugler y Kugler 2009, desde T05) y CF-2006-5 (comercio con Venezuela, choque semiendógeno, desde T07).

Al traducirlos se corrigió lo siguiente (la ficha de cada plan conserva su versión). Las filas 15 a 22 son de la integración de las brechas del 5-dic:

| # | Dónde | Qué decía | Cómo quedó y por qué |
|---|---|---|---|
| 1 | Ficha 2010 §12, fila 3 (rebaja de aportes en 2011) | `payrollTax` de 0,09 a ≈ 0,049 (rebaja relativa de 46 %) y magnitud tomada de Fernández y Villar (2017) | `payrollTax` 0,09 → 0,04 (SENA e ICBF, 5 puntos) y `P.nonWageCost` 0,35 → 0,265 (salud del empleador, 8,5 puntos), según T05 P3 y su verificación (fila 20). La magnitud la fija Kugler y Kugler (2009), ancla de M6; los estudios de la reforma de 2012 son el patrón reservado 11 y solo validan |
| 2 | Ficha 2022 §12 (nota final) y ficha 2026 §12, fila 2 | `P.inflexibleSpending` ≈ 0,88-0,937 | Esa clave está en % del PIB (0,023) y cubre solo el gasto que no está en otras palancas. La fracción inflexible va en el mecanismo `rigidez` (M3); en el zoom, liberar 3,7 puntos de rigidez equivale a ≈ 0,01 del PIB de gasto reasignable |
| 3 | Ficha 2022 §12 (nota final) | `P.targetRevenue` ≈ 0,147 | Es el tributario del GNC; `P.targetRevenue` (0,225) es el ingreso total del gobierno del zoom (impuestos modelados más «otros ingresos» que cierran la diferencia). Hay que fijar la cobertura antes de re-anclar |
| 4 | Ficha 2010 §12, fila 2 (SGR) | «Llevar la ejecución del SGR de 55,6 % a 87 %» | La base de $17,8 billones no es solo SGR y los dos porcentajes miden cosas distintas (compromiso frente a ejecución). Queda como techo ilustrativo, el mismo ejemplo de techo que da la arquitectura |
| 5 | Ficha 1982 §12, fila 5, y ficha 2002 §12, fila 4 (conflicto) | Sin magnitud (1982) y «2 puntos de crecimiento por año» del propio plan sin fuente (2002) | Se reformularon con el canal de T08: elasticidad de la PTF a los homicidios de 0,02-0,04-0,08 (Cárdenas 2001). Por la brecha 03 quedan «techo», peldaño 5: esa regresión es del documento de trabajo de 2001, en niveles de series I(1), y no está en la versión publicada de 2007 |
| 6 | Ficha 1990 §12, fila 1 (calendario de la apertura) | Magnitud neta sin dato | Se etiqueta «efecto» solo por el canal de PTF (Eslava y otros 2013, canal del banco en M2); el canal externo entra con intervalo ancho |
| 7 | Ficha 1998 §12, fila 5 (Plan Colombia desde 1998) | Dirección esperada sin evidencia | Dube y Naidu (2015) es el patrón reservado 24 y no puede fijar la magnitud; el coeficiente de la ayuda se estima en la cadena de M4 |
| 8 | Ficha 1978 §12, fila 2 (Bird-Wiesner) | `rigidez` ≈ 0,5 → 0,4 | El valor no está verificado (verificación de la ficha); se expresa como cambio de regla y la magnitud es 0,9-1,8 puntos del PIB de gasto contenido |
| 9 | Ficha 2002 §12, fila 2 (crudo en US$26) | «Techo» como cota superior | Es techo en el sentido de la arquitectura (brecha entre dos precios), pero no es una cota segura: extrapola linealmente +20 % a +117 % |
| 10 | Ficha 1974 §12, fila 1 (esterilizar la bonanza) | US$435 millones como ahorro adicional | Es lo recibido por gremio y gobierno; el adicional es menor porque el Fondo ya congeló más de 74 % |
| 11 | Fichas 2006, 2010 y 2022 (multiplicador de 0,5 a 1,0) | Multiplicador del gasto de inversión | Ya no es «sin fuente», pero el rango es ancho (brecha 08): 0,12-1,2 para el gasto total (SVAR colombianos de 1980-2018) y 0,3 / 1,1 / 2,5 para la inversión según la eficiencia. El canal consistente con M2 es la elasticidad del producto al capital público: 0,07 / 0,09 / 0,12 (Calderón, Moral-Benito y Servén 2015, con Colombia en el panel; en Bom y Ligthart 2014, 0,083, 0,106 y 0,122 son corto plazo, promedio y largo plazo, no un intervalo) |
| 12 | T04 P15 (capacidad municipal en red) | Etiqueta «techo» | Aquí es «efecto»: la dosis es la brecha a la mediana, pero la respuesta está identificada (AGJR 2015, variables instrumentales). Es un equilibrio estático de 1995 |
| 13 | T07 P12 | Tercera etiqueta «sin magnitud» | Se mapea a «techo» con intervalo ancho (regla 5), porque el encargo admite solo dos etiquetas |
| 14 | Ficha 1994 | Sin contrafactual de costo laboral | Se agregó CF-1994-4 (la Ley 100 subió 9,5 puntos los costos no salariales en 1994-96; ancla Kugler y Kugler 2009) |
| 15 | TX-9 (El Niño) | Parámetro sumado en cada año calendario con pico del ONI ≥ 1,0 | Por episodio, en el gobierno de su pico (brecha 05): 2014-18 de 2,3 a 0,9 puntos; 2022-26 de 2,1 a 0,6; 1994-98 de 1,8 a 0,9; 1990-94 de 1,1 a 0,6; 1982-86 de 1,4 a 0,9; 1978-82 y 1998-2002 a 0; 2002-06, 2018-22 y 2026-30 de 0 a 0,5, 0,5 y 0,9 |
| 16 | TX-2 (ahorro de bonanzas) | `ahorroBonanza` ≈ 0 en casi todos los episodios; FAEP [no verificado] | 0,2-0,3 del aumento del excedente de Ecopetrol en 2003-2006; el FAEP existe desde 1995 (brecha 08) |
| 17 | TX-5 (estabilidad tributaria) | `P.cap.policyVol` con un solo uso | Dos usos (costo de capital y logit del default); mide cambios y no incertidumbre; prueba de equivalencia de peldaño 3 (brecha 08) |
| 18 | Línea base 2022-2026 | Crecimiento del PIB por habitante de 0,06 % anual | 0,55 % con los años cerrados 2023-2025 (brecha 04) |
| 19 | Línea base 2026-2030 | 0,41 % | Sin dato como línea base; estado inicial de 1,5-1,6 % en 2025 (brecha 04) |
| 20 | Gini y pobreza de CF-1970-4, CF-1978-3, CF-1982-2, CF-1986-4, CF-1994-5, CF-1998-3, CF-2014-3 y CF-2018-2 | «Sin canal medido» o conversión de 1,25-2,5-5 | Canal contable del CEQ (brecha 01), como techo |
| 21 | `minWage` de 2018, 2022 y 2026 | Proxy de 0,88, 0,89 y 0,92 | Razón de ILOSTAT de 0,94, 0,97 y 0,95 (brecha 01) |
| 22 | §2.1, favorabilidad | Regla mixta (coalición documentada o partido propio) | Columnas con R2 y R3 (brecha 07) |

## 7. Lo que falta para correrlos

**Decisiones y mecanismos.**

- **D8, un sector financiero mínimo:** sin él no corren CF-1970-4 (UPAC), CF-1978-4 (exclusión del crédito privado) ni la parte financiera de CF-1998-2 (flotación); la crisis de 1999 entra solo por choques y cuñas (arquitectura §3).
- **Mecanismos nuevos que piden los contrafactuales:** `tipoCambioReal` (1982, 1998), `ahorroVivienda` (1970), `exclusionPrivada` y `topeAdiciones` (1978), `gerenciaPublica` (TX-4), `comercioVenezuela` (2006), `recaudoRetenido` y `rentaPresuntiva` (TX-5, 2018), `inversionExploracion` (2026). Cada uno necesita su contrato en `src/acople/contrato.js` (unidad, dueño, rango, neutro y peldaño).

**Series de palancas que no están en el repositorio.**

- Tarifas de renta de sociedades antes de 1986 y sobretasas de 2015-2018 (aquí marcadas «por verificar»); tarifa general del impuesto a las ventas en 1970-1982; arancel promedio antes de 1991; tarifas efectivas de regalías por régimen (Ley 141 de 1994 y Ley 756 de 2002, por verificar).
- Presupuesto de la DIAN (`enforcement`) y de la autoridad de competencia (`competition`); gasto en bomberos y gestión del riesgo (`fire`).
- Cociente salario mínimo / salario mediano: ILOSTAT (microdatos de la GEIH) da 0,89-0,92 en 2010-2019, 1,00 en 2021 y 0,91 / 0,97 / 1,00 / 0,95 en 2022-2025, con cortes de serie en 2010 y 2022 (brecha 01; D3 `salario_minimo_sobre_mediana_asalariados_ilo`). Antes de 2010 sigue el proxy (mínimo anual / PIB por habitante), que no es un índice de Kaitz.
- Transferencias a hogares (`transfers`): solo pensiones del GNC en años sueltos (0,8 % del PIB en 1990, 3,1 % en 2003, 3,2-3,8 % en 2019-2025) y sin serie de los programas focalizados.
- Infraestructura (`infra`): solo la formación de capital del gobierno general, con tres bases (1975, 1994 y 2015) que no empalman.
- Ejecución presupuestal antes de 2000: sin serie homogénea (T03 P3; T13 P3). La brecha 06 halló puntos aislados (pagos sobre apropiación de inversión de ≈ 0,49 en los ochenta y 0,48 en 1999, frente a 0,548 en 2000 y 0,712 en 2007-2017) coherentes con una tendencia creciente; la serie está en papel (Informe Financiero de la Contraloría).

**Elasticidades que faltan (hoy entran con intervalo ancho).** Inflación frente a la base monetaria (1970, 1974); inversión privada frente a la tarifa de renta y a la inestabilidad tributaria (2006, 2018, 2026, TX-5); predial frente a la actualización catastral (2018); violencia frente al gasto en justicia y seguridad (1986, 1998); efecto de un fondo de ahorro de bonanzas sobre el crecimiento (TX-2; la brecha 08 trae piezas, no el efecto); traducción de la gerencia por mérito a `fuga` y `ejecucion` (TX-4); multiplicador del gasto de inversión pública en Colombia (la brecha 08 da 0,3 / 1,1 / 2,5 para la región y 0,12-1,2 para el gasto total colombiano; falta abrir FISCO); acervo de capital público / PIB de Colombia (supuesto de 0,4-0,7); efecto agregado identificado del conflicto (brecha 03).

**Choques del 5-dic.** Ninguno de los 79 contrafactuales mueve M7 ni M8; la brecha 05 propone cinco (al final de la sección 4), todos «techo» o «sin magnitud», y la codificación de las causas externas con `subtipo` y `clase`.

**Pruebas antes de publicar cifras.** La prueba de Δ con la rebaja de 2012 (patrón reservado 11) valida directamente CF-2010-3, CF-1994-4 y TX-6; la de la regla fiscal de 2011 y las reformas de 2012 y 2016 validan las familias de recaudo y de ahorro. La revisión por una persona del 10 % de los efectos (arquitectura §2.3, M0) debe incluir las anclas que usan los «efecto» de este documento.

## Fuentes

**Del repositorio (citadas por archivo y sección en cada contrafactual).**

1. `investigacion/ENCARGO.md` (palancas, mecanismos, taxonomía de causas y reglas de evidencia).
2. `docs/ARQUITECTURA-MOTOR.md`: §1, §2.1 (reglas de diseño), §2.2 (escalera de evidencia), §2.3 (módulos M0-M10, M9 desde 2010, etiquetas «efecto» y «techo»), §2.7 (choques en tres clases), §3 (lo que no podrá responder), §4.1 (patrones de calibración y reservados; procedencia), §5.1 (lo que piden los contrafactuales; decisión D8).
3. `src/config.js` (claves de `LEVERS`, `TOGGLES`, `DEFAULT_POLICY` y `P`).
4. `docs/MODELO.md` §12 (transferencias y pobreza), vía T11.
5. Fichas de plan, versión verificada: `investigacion/pnd/1970-las-cuatro-estrategias.md`, `1974-para-cerrar-la-brecha.md`, `1978-plan-de-integracion-nacional.md`, `1982-cambio-con-equidad.md`, `1986-plan-de-economia-social.md`, `1990-la-revolucion-pacifica.md`, `1994-el-salto-social.md`, `1998-cambio-para-construir-la-paz.md`, `2002-hacia-un-estado-comunitario.md`, `2006-estado-comunitario-desarrollo-para-todos.md`, `2010-prosperidad-para-todos.md`, `2014-todos-por-un-nuevo-pais.md`, `2018-pacto-por-colombia-pacto-por-la-equidad.md`, `2022-colombia-potencia-mundial-de-la-vida.md`, `2026-gobierno-2026-2030.md` (secciones 2-5, 8, 11-13 y «Verificación»).
6. Fichas temáticas: `investigacion/temas/T01` (marco de juego), `T02` (instituciones; capacidad en red), `T03` (la plata pública: P1-P3, P5-P9, P11-P12 y «Resumen por plan»), `T04` (funcionarios: P2, P4, P5, P10, P14, P15), `T05` (cumplimiento: P3 y mecanismos T05-01 a T05-12), `T06` (gobernabilidad: P3, P5, P8, P12, P13), `T07` (choques: P1-P3, P10-P12), `T08` (comparación: P3-P9), `T09` (confianza), `T10` (medidas: P2-P5, P8), `T11` (distribución: elasticidades de pobreza), `T12` (conflicto: M-01 a M-10), `T13` (del plan a la obra: P3, P5, P6, P11), `T14` (territorio: mecanismos M01-M12).
7. Datos: `datos/wdi_wgi.json` (D1; series `gob_*` y anuales), `datos/pwt_maddison.json` (D2; `CONTAB_COL_GOBIERNO_*`), `datos/colombia_historico.json` (D3; series `*_por_gobierno` y anuales), `datos/choques_exogenos.json` (D4; `GOB_*`, promedio de los 48 meses de cada gobierno), `datos/politica_gobernabilidad.json` (D5; coaliciones, reformas tributarias, emergencias, ministros de Hacienda). Los promedios por periodo de las series anuales usan los años S+1 a E (la misma regla de D1 y D3).

**Series descargadas para esta síntesis (API del Banco Mundial, consultada el 5-dic-2026).** `MS.MIL.XPND.GD.ZS` (gasto militar, SIPRI), `SE.XPD.TOTL.GD.ZS` (gasto público en educación), `SH.XPD.GHED.GD.ZS` (gasto público en salud), `TM.TAX.MRCH.SM.AR.ZS` y `TM.TAX.MRCH.WM.AR.ZS` (arancel aplicado, simple y ponderado), `DT.TDS.DECT.EX.ZS` (servicio de la deuda externa / exportaciones), `NY.GDP.PCAP.CN` (PIB por habitante en pesos corrientes, para el proxy del salario mínimo). URL: `https://api.worldbank.org/v2/country/COL/indicator/<ID>?format=json&per_page=200`.

**Fuentes originales que fijan magnitudes (citadas a través de las fichas).**

- Junguito, R. y Rincón, H. (2004). «La política fiscal en el siglo XX en Colombia». Borradores de Economía 318, Banco de la República (Anexo 3: carga, gasto, balance y deuda del GNC desde 1970).
- Kugler, A. y Kugler, M. (2009). «Labor market effects of payroll taxes in developing countries: evidence from Colombia». NBER WP 13855 (Tabla 3). Ancla de M6.
- Mondragón-Vélez, C., Peña, X. y Wills, D. (2010). «Labor market rigidities and informality in Colombia». Economía 11(1) (Tablas 1, 2, 4 y A3). Asociación observacional.
- Cárdenas, M. (2001). «Economic growth in Colombia: a reversal of fortune?». CID Working Paper 83, Harvard (p. 14). Era el ancla del canal violencia → PTF; desde la brecha 03 es solo una cota descriptiva (la regresión no está en la versión publicada de 2007).
- Eslava, M., Haltiwanger, J., Kugler, A. y Kugler, M. (2013). «Trade and market selection: evidence from manufacturing plants in Colombia». Review of Economic Dynamics 16(1) (Tabla 7). Canal de M2.
- Acemoglu, D., García-Jimeno, C. y Robinson, J. (2015). «State capacity and economic development: a network approach». NBER WP 19813 (Tablas 3 y 5). Ancla.
- Mejía, D. y Restrepo, P. Modelo de la economía de la producción y el tráfico de cocaína (CEDE 2008; versión de revista de 2016). Ancla de M4.
- Muñoz, P. y Otero, C. (2025). American Economic Review 115(11): estudio de la selección competitiva de directores de hospitales públicos en Chile (vía T04 [18]). Peldaño 3.
- Fergusson, L., Harker, A., Molina, C. y Yamín, J. (2023). Documento de trabajo sobre alineación política y estudiantes fantasma, Tabla 3, p. 37 (vía T04 [12]). Peldaño 2.
- Andrian, L. y otros (2024), efectos de El Niño en el crecimiento y la inflación, vía CEPAL (2026), Cuadro 2 (vía T07 P11). Peldaño 2.
- Hernández, G. (2013). Revista CEPAL 110 (pp. 123-124): términos de intercambio y crecimiento. Peldaño 2.
- Echavarría, J. J., González, A., López, E. y Rodríguez, N. (2012). Borrador de Economía 728, Banco de la República (Cuadro 1): peso de los choques externos.
- Echeverry, J. C., Salazar, N. y Navas, V. (2001); Vargas (2003) y Rubio (1995), vía Riascos y Vargas (2011): costo del conflicto (vía T08 [7] y [8]).
- DNP (2016), dividendo económico de la paz; Betancur, Libos y Ortiz (2020), vía Martín y Rivera (2025, CEPAL) (vía T08 [9] y [10]).
- Bom, P. y Ligthart, J. (2014). *Journal of Economic Surveys* 28(5): 889-916: elasticidad del producto al capital público de 0,083 (corto plazo), 0,106 (promedio) y 0,122 (largo plazo); releída en el resumen por la brecha 08.
- CARF, Comité Autónomo de la Regla Fiscal: informes de 2021-2026 (vía fichas 2018, 2022 y 2026, y T03).
- MinHacienda: Marco Fiscal de Mediano Plazo 2019 (elasticidad petrolera del GNC; inflexibilidad de la inversión de 66 %), y Portal de Transparencia Económica (ejecución, rezago y pérdidas de apropiación del PGN, vía T03 y T13).
- JEP, Auto 033 de 2021 (macrocaso 03; universo provisional), vía ficha 2006.
- Banco Mundial: WDI, WGI y Pink Sheet; FRED (fondos federales, IPC de EE. UU.); NOAA (ONI); Penn World Table 11.0 (vía D1, D2 y D4).
- Notas de brecha de la integración del 5-dic-2026: `investigacion/brechas/01-canal-hacia-la-distribucion.md` (CEQ WP 31, 92 y 107; ILOSTAT; WIID 08SEP2026; Astorga 2024; Pachón 2021), `03-ancla-identificada-del-conflicto.md` (Rozo 2018 y su fe de erratas de 2026; Cárdenas 2001 y 2007; Camacho y Rodríguez 2013; Pshisva y Suárez 2010; De Roux y Martínez 2021; Fajardo-Steinhäuser 2024), `04-rasero-comun-de-causas-y-metas.md` (línea base 2022-2026), `05-separacion-de-choques-exogenos.md` (NOAA ONI v6; Fernández, González y Rodríguez 2015; Fernández, Schmitt-Grohé y Uribe 2017; Gruss 2014; Melo León y otros 2020), `06-series-del-estado-por-dentro.md` (PTE 2000-2018), `07-calibracion-de-los-ejes-de-escenario.md` (PresCab, WhoGov 4.0, Freudenreich 2016) y `08-canales-fiscales-de-m2.md` (Bom y Ligthart 2014; Calderón, Moral-Benito y Servén 2015; Izquierdo y otros 2019; Ardanaz y otros 2025; Restrepo y Rincón 2006; Lozano y Rodríguez 2009; Restrepo-Ángel y otros 2020; Sugawara 2014; Frankel, Végh y Vuletin 2013; Fernández-Villaverde y otros 2015; Delgado-Rojas y Rincón-Castro 2017).
- Normas citadas en los cambios: Constitución de 1991 (arts. 125, 341, 346, 356-357 y 371-373); Leyes 46 de 1971, 4 y 5 de 1973, 23 de 1974, 49 de 1975, 20 de 1979, 14 de 1983, 12 y 75 de 1986, 49 de 1990, 6 de 1992, 60 y 100 de 1993, 223 de 1995, 488 de 1998, 508 de 1999, 617 y 633 de 2000, 788 de 2002, 863 de 2003, 909 de 2004, 1111 de 2006, 1473 de 2011, 1530 y 1607 de 2012, 1739 de 2014, 1819 de 2016, 1943 de 2018, 2010 de 2019, 2155 de 2021, 2277 de 2022; Actos Legislativos 01 de 2001 y 03 de 2024 (vía D5 y las fichas).
