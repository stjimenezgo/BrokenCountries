# F13 — Estudios con parámetros (módulo `parametros`)

Etiqueta: «fuente-F13». Fecha: 5-dic-2026. Catálogo: `datos/catalogo/F13.json` (40 entradas). Descargas y muestras: `trabajo-local/fuentes/fuente-F13/` (nada dentro del repo).

Al empezar, `datos/` solo tenía la carpeta `catalogo/` vacía: la fase 1 no había dejado notas `datos/*.md`, así que no hay nada previo que referenciar ni que evitar repetir.

**Límite de esta corrida.** El presupuesto de búsquedas web del turno se agotó a mitad del trabajo (compartido por todos los agentes). Lo que quedó sin buscar está en «Qué falta» y no es una conclusión de que no exista. Todo lo que aparece abajo con valor numérico salió de un texto que se descargó y se leyó, o del resumen oficial que se indica.

## 1. Qué existe

- **Paquetes de replicación con datos municipales (2).** Ambos de Acemoglu en MIT, descargados y listados:
  - Acemoglu, García-Jimeno y Robinson (2015), 35 archivos y 2 carpetas: matriz de adyacencia de 1.019 municipios, 26 variables de presencia estatal medidas en 1995, pobreza, cobertura de servicios, matrícula, ataques de FARC y ELN 1988-2004 y de paramilitares 1998-2004, homicidios 1990-2004, e instrumentos históricos de 1560, 1843 y 1918.
  - Acemoglu, Robinson y Santos (2013), 120 archivos y 3 carpetas: votación municipal de Senado, Cámara y Presidencia 1991-2006, presencia y ataques armados por municipio, arrestos y votaciones nominales.
- **Estudios con elasticidades legibles (26 entradas con valores extraídos, 92 parámetros en el catálogo).** Cubren conflicto y commodities, coca, ayuda de EE.UU., parafiscales, salario mínimo, descentralización, capital público, confianza, programas sociales, retornos de la educación, paz y desminado, y restitución.
- **Una serie propia derivada** (cálculo mío, no estudio): elasticidades pobreza-ingreso por tramo comparable, con la API del Banco Mundial (PIP).
- **Marcos de difusión** (Bass, Granovetter, Centola): solo estructura; los valores medios de p y q quedan pendientes.
- **Lo que solo se alcanzó a ver de lejos (17 entradas con `solo_pagina` tras la verificación del 5-dic; las otras 23 son `accesible`):** resumen leído, PDF bloqueado o de pago. Sus cifras no están en el catálogo salvo que vengan del resumen oficial.

## 2. Columna vertebral del módulo (6 fuentes o bloques)

1. **Dube y Vargas (2013), commodities y conflicto.** Alimenta el motor `ilegal` y `territorio` con el choque externo: el precio del café baja el costo de oportunidad de la violencia y el del petróleo sube la rapacidad.
2. **Acemoglu, García-Jimeno y Robinson (2015), capacidad estatal en red, con paquete.** Da el coeficiente de complementariedad entre municipios vecinos, la presencia estatal medible y la relación con pobreza y servicios.
3. **Acemoglu, Robinson y Santos (2013), paramilitares y votos, con paquete.** Es el parámetro del acople «armados -> elecciones -> gobernabilidad», útil para `politica` y `alianzas`.
4. **Bloque de parafiscales, salario mínimo e informalidad.** Kugler y Kugler (2009), Bernal y otros (2017), Fernández y Villar (2017), Kugler, Kugler y Herrera (2017), Morales y Medina (2016), Becerra y Morales (2025) y Mondragón-Vélez y otros (2010). Calibran las palancas `payrollTax` y `minWage` del motor actual.
5. **Mejía y Restrepo (Plan Colombia) y Dube y Naidu (ayuda militar de EE.UU.).** Son el vínculo `externo` -> `ilegal` y armados: efecto de la ayuda sobre ataques y sobre la oferta de cocaína.
6. **Prem y coautores (paz, deserción, deforestación y desminado) con Riascos y Vargas (conflicto y crecimiento).** Dan las magnitudes de lo que cambia cuando el conflicto baja, y el rango de lo que cuesta cuando sube.

## 3. Tabla de fuentes

Nombre | unidad y cobertura | acceso | uso | calidad. «Solo resumen o página» significa que la página abre pero el PDF no se pudo leer en esta corrida. Detalle, URL y parámetros de cada una en el catálogo.

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| Commodity Price Shocks and Civil Conflict: Evidence from Colombia | municipio-anual; 1988-2005 | abierto | parametro, validacion | alta |
| Rural Windfall or a New Resource Curse? Coca, Income, and Civil Conflict in Colombia | departamento-anual; 1992-1999 | abierto | parametro, validacion | alta |
| State Capacity and Economic Development: A Network Approach (paquete de replicación) | municipio-transversal (red de 1.019 municipios); 1560-2008 | abierto | parametro, calibracion, validacion | alta |
| The Monopoly of Violence: Evidence from Colombia (datos y código de replicación) | municipio-elección; 1991-2006 | abierto | parametro, calibracion, validacion | alta |
| The War on Illegal Drug Production and Trafficking: An Economic Evaluation of Plan Colombia | nacional-anual; 2000-2006 | abierto | parametro, calibracion | media |
| Bases, Bullets and Ballots: the Effect of U.S. Military Aid on Political Conflict in Colombia | municipio-anual; 1988-2005 | abierto | parametro, validacion | alta |
| Sunlight Disinfects? Free Media in Weak Democracies | municipio-elección; sin periodo verificado | abierto (solo resumen o página) | parametro | media |
| Violence and growth in Colombia: A review of the quantitative literature | nacional-anual; 1950-2005 | abierto | parametro, validacion | media |
| Economic growth in Colombia: a reversal of 'fortune'? | nacional-anual; 1950-2000 | abierto (solo resumen o página) | parametro, calibracion, validacion | media |
| The Human Capital Peace Dividend (cese al fuego de las FARC y deserción escolar) | municipio-anual; desde 2011 | abierto | parametro, validacion | alta |
| End-of-conflict deforestation: Evidence from Colombia's peace agreement | municipio-anual; sin periodo verificado | abierto | parametro, validacion | alta |
| Landmines: the Local Effects of Demining | municipio-anual; 2004-2019 | abierto | parametro, validacion | media |
| Returning to a land of opportunity? Effects of land restitution in Colombia | hogar; sin periodo verificado | abierto | parametro, validacion | media |
| La restitución de tierras y la estabilización socioeconómica de los hogares desplazados en Colombia: ¿cómo vamos? | hogar; sin periodo verificado | abierto (solo resumen o página) | parametro | media |
| Labor Market Effects of Payroll Taxes in Developing Countries: Evidence from Colombia | empresa-anual (planta); 1982-1996 | abierto | parametro | alta |
| Do Payroll Tax Breaks Stimulate Formality? Evidence from Colombia's Reform | individuo-hogar y empresa; sin periodo verificado | abierto | parametro, validacion | media |
| Switching from payroll taxes to corporate income taxes: firms' employment and wages after the 2012 Colombian tax reform | empresa-mensual; sin periodo verificado | abierto | parametro, validacion | alta |
| The Impact of Lowering the Payroll Tax on Informality in Colombia | individuo-trimestral (trece áreas metropolitanas); sin periodo verificado | abierto | parametro, calibracion, validacion | alta |
| Assessing the Effect of Payroll Taxes on Formal Employment: The Case of the 2012 Tax Reform in Colombia | empresa; sin periodo verificado | abierto (solo resumen o página) | parametro, validacion | media |
| Labor Demand Responses to Payroll Taxes in an Economy with Wage Rigidity: Evidence from Colombia | empresa; desde 2011 | abierto (solo resumen o página) | parametro | media |
| Labor Market Rigidities and Informality in Colombia | individuo-ciudad-año; 1984-2006 | abierto | parametro, calibracion | media |
| Minimum Wages in Colombia: Holding the Middle with a Bite on the Poor | hogar; sin periodo verificado | abierto (solo resumen o página) | parametro | media |
| Decentralization's effects on educational outcomes in Bolivia and Colombia | municipio-anual; 1994-2004 | abierto | parametro, validacion | media |
| What have we learned from three decades of research on the productivity of public capital? | estudio (metaanálisis); 1983-2008 | pago (solo página) | parametro | alta |
| Inherited Trust and Growth | país; 1935-2000 | abierto | parametro | media |
| Does Social Capital Have an Economic Payoff? A Cross-Country Investigation | país; sin periodo verificado | pago (solo página) | parametro | media |
| How effective are conditional cash transfers? Evidence from Colombia (IFS Briefing Note 54) | hogar; 2002-2003 | abierto | parametro, calibracion | alta |
| Children's Schooling and Work in the Presence of a Conditional Cash Transfer Program in Rural Colombia | hogar; sin periodo verificado | abierto | parametro, validacion | alta |
| Returns to Investment in Education: A Decennial Review of the Global Literature | país; 1965-2014 | abierto | parametro, calibracion | alta |
| Poverty and Inequality Platform | nacional-anual (algunos años); 1980-2024 | abierto | calibracion, validacion, parametro | media |
| Growth, Inequality and Poverty: Looking Beyond Averages | país; sin periodo verificado | pago (solo página) | parametro | media |
| Growth is Good for the Poor | país; sin periodo verificado | pago (solo página) | parametro | media |
| Private Participation in Infrastructure (PPI) Database, Banco Mundial | proyecto (portal) y nacional-anual por sector (API WDI); 1992-2024 | abierto | entrada, calibracion | media |
| Give me your tired and your poor: Impact of a large-scale amnesty program for undocumented refugees | individuo-hogar; sin periodo verificado | pago (solo página) | parametro | media |
| A New Product Growth for Model Consumer Durables (modelo de Bass) | estudio (modelo); 1969-1969 | pago (solo página) | parametro | alta |
| A Meta-Analysis of Applications of Diffusion Models | estudio (metaanálisis); sin periodo verificado | pago (solo página) | parametro | alta |
| Social Contagion and Income Heterogeneity in New Product Diffusion: A Meta-Analytic Test | estudio (metaanálisis); sin periodo verificado | pago (solo página) | parametro | alta |
| Threshold Models of Collective Behavior | estudio (modelo); 1978-1978 | pago (solo página) | estructura | alta |
| Complex Contagions and the Weakness of Long Ties | estudio (modelo); 2007-2007 | pago (solo página) | estructura | alta |
| The Spread of Behavior in an Online Social Network Experiment | individuo (experimento); 2010-2010 | pago (solo página) | parametro, estructura | alta |

## 4. Parámetros listos para ligar a las palancas y mecanismos del motor

Todos con su tabla o sección en el catálogo. «Diferencial» quiere decir que el estudio compara municipios o grupos expuestos con no expuestos; no es un nivel nacional.

| Mecanismo o palanca | Parámetro | Valor | Fuente |
|---|---|---|---|
| `conflicto` por commodities | Caída del precio del café de 0,68 log puntos (1997-2003) | Guerrilla +4 %, paramilitares +6 a 7 %, enfrentamientos +7 a 8 %, bajas +6 % en el municipio cafetero medio | Dube y Vargas, Tabla II (borrador 2008) |
| `conflicto` por salarios | Elasticidad del salario agrícola al precio del café | 0,18 diferencial | Dube y Vargas, Tabla V |
| `conflicto` por rapacidad | Alza del precio del petróleo de 1,37 log puntos (1998-2005) | Ataques paramilitares +13 % en productores y +27 % en municipios con oleoducto | Dube y Vargas, Tabla IV |
| `ilegal` -> ingreso rural | Efecto de la coca en el ingreso por autoempleo rural | 0,29 log puntos | Angrist y Kugler, Tabla 6 |
| `ilegal` -> violencia | Muertes violentas en departamentos cocaleros hacia 1995-1997 | De 0,1 a 0,4 log puntos según columna y zona (cerca de 0,2 sin productores medianos) | Angrist y Kugler, Tablas 7 y 8 |
| `externo` -> armados | 1 % más de ayuda de EE.UU. | Ataques paramilitares +3 % y del gobierno +2,6 % en municipios con base; antinarcóticos -7 % | Dube y Naidu, Tablas I y V |
| `ilegal` -> oferta de cocaína | Elasticidad de la cocaína que llega al consumidor frente a la ayuda | 0,007 % (erradicación) y 0,296 % (interdicción) por cada 1 % | Mejía y Restrepo, documento CEDE |
| `capacidadTerritorial` | Elasticidad de las agencias estatales propias frente a las de los vecinos | 0,02 | Acemoglu y otros, Tabla 3 |
| `capacidadTerritorial` -> pobreza | Llevar todos los municipios bajo la mediana hasta la mediana | Pobreza -3 puntos sin respuesta de la red y -11 puntos con ella | Acemoglu y otros, Tabla 5 |
| `gobernabilidad` y alianzas | Presencia paramilitar alta | Terceros partidos +16 puntos en el Senado (2002 y 2006); ganador presidencial +10,9 puntos en 2006 (+4,6 en 2002) | Acemoglu y otros (2013), Tablas 3 y 4 |
| `payrollTax` -> salarios | Traslado a salarios por cada 10 % más de aportes | -1,4 % a -2,3 % | Kugler y Kugler |
| `payrollTax` -> empleo | Empleo formal por cada 10 % más de aportes | -4 % a -5 % (Kugler); cerca de una cuarta parte de eso en Bernal; elasticidad de demanda -0,53 a -0,87 (Becerra) | Los tres estudios |
| `payrollTax` -> informalidad | 10 puntos más de costos no salariales | +5 a 8 puntos en el sector informal; la reforma de 2012 bajó la informalidad de los afectados 4,8 puntos | Mondragón y otros; Fernández y Villar |
| `minWage` | Cociente salario mínimo/mediano sobre informalidad | 0,117 en la muestra total; 0,257 en baja educación | Mondragón y otros, Tablas 1 y 2 |
| `infra` -> productividad | Elasticidad del producto frente al capital público | 0,083 corto plazo y 0,122 largo plazo (central); 0,106 promedio | Bom y Ligthart |
| `education` -> productividad | Retorno privado de un año de escolaridad | 9 % mundial, 11,0 % América Latina, cerca de 10 % en Colombia | Psacharopoulos y Patrinos |
| `transfers` -> hogares | Familias en Acción | Asistencia de 12 a 17 años +10,1 puntos (rural) y +5,2 (urbano); consumo +19,5 % rural y +9,3 % urbano | Attanasio y otros (2005) |
| `confianza` -> producto | PIB per cápita si se heredara la confianza sueca | México +59 %, Rusia +69 %, Italia +17 %, Reino Unido +6 % | Algan y Cahuc, Figura 5 |
| `conflicto` -> crecimiento | Crecimiento perdido por conflicto u homicidios | De 0,3 a 2 puntos por año según el estudio | Riascos y Vargas (reseña) |
| paz -> capital humano | Cese al fuego de las FARC | Deserción -0,84 puntos en municipios muy expuestos (19 % de la base) | Prem y otros, Tabla 3 |
| paz -> `territorio` | Cese al fuego de las FARC | Deforestación +0,12 puntos (0,23 desviaciones estándar), menor donde hay más Estado | Prem y otros, Tabla 2 |
| paz -> `economia` | Desminado humanitario | Luces nocturnas +7 % con el desminado medio; PIB +0,7 % anual | Prem, Purroy y Vargas |
| pobreza <- crecimiento (cálculo propio) | Elasticidad de la tasa de pobreza al ingreso medio, línea de 3,00 dólares/día | -3,99 (2002-05), -3,03 (2008-11), -1,63 (2012-24); con línea de 8,30: cerca de -1 | PIP, cálculo propio |

## 5. Cómo se usaría cada fuente clave

**Dube y Vargas (2013).** Parámetro y validación.
- Parámetro: en el motor `territorio`, la violencia municipal reacciona a `Δln(precio del café) x intensidad cafetera` (con signo negativo) y a `Δln(precio del petróleo) x exposición petrolera` (positivo). Los valores implícitos (aritmética de este agente sobre la Tabla II) son unos 0,06 % de ataques de guerrilla y entre 0,09 y 0,20 % de ataques paramilitares por cada 1 % de precio del café, según la especificación; en el panel conjunto los autores dan que 10 % menos en el café sube 2 % los ataques paramilitares y que 10 % más en el petróleo los sube 2 % en municipios con oleoducto y 1 % en los productores.
- Validación: el motor debe reproducir el repunte de violencia de 1997-2003 en regiones cafeteras sin ayuda externa.
- Cuidado: los coeficientes son diferenciales por exposición inicial; hay que escalar con la superficie cafetera y la producción petrolera de cada región del modelo.

**Acemoglu, García-Jimeno y Robinson (2015) y su paquete.** Estructura, calibración y validación.
- Estructura: la capacidad estatal de cada municipio responde a la de los vecinos con complementariedad estratégica (elasticidad 0,02) y el multiplicador de red es de 4 a 10 veces el efecto directo (en la Tabla 5, panel Ib, la fracción directa va de 10 % a 26 %).
- Calibración: el paquete permite medir un índice de presencia estatal por municipio (26 variables, medidas en 1995) y fijar el estado inicial del módulo `estado` en una malla municipal.
- Validación: pobreza y servicios por municipio contra la presencia estatal simulada.
- Cuidado: es un corte transversal con instrumentos coloniales; no sirve para trayectorias en el tiempo, solo para el nivel y los coeficientes.

**Acemoglu, Robinson y Santos (2013) y su paquete.** Parámetro, calibración y validación.
- Parámetro: el voto de terceros sube unos 16 puntos con presencia paramilitar alta tras 2001; el candidato presidencial del lado afín gana unos 11 puntos extra en esas zonas en 2006 (en 2002 son 4,6, frente a la base de 1998).
- Calibración: el paquete trae la votación municipal 1991-2006 para fijar la base de los actores `politica` y `alianzas`.
- Validación: el efecto se mantiene en 2006 (16,18 puntos), las guerrillas no mueven el voto del Senado de forma robusta y en la presidencial el signo cambia (Tabla 4: -2,4 y -3,4 en 2002; +3,9 y +7,9 en 2006), y las listas con más votos en zonas paramilitares son las que luego tienen más congresistas arrestados (Tabla 5 del artículo); el modelo no debe producir un efecto guerrillero igual.
- Cuidado: el estudio no acusa a personas, y el estatus de los senadores (investigado, preso, absuelto, condenado) viene de Indepaz y prensa a mayo de 2009, no de fallos: antes de citar casos hay que cruzarlo con fallos de la Corte Suprema o informes de la Fiscalía, con el estado del proceso.

**Bloque de parafiscales.** Parámetro y validación.
- Parámetro: la palanca `payrollTax` entra al empleo formal y a la informalidad con tres rangos de sensibilidad (Bernal bajo, Kugler y Kugler medio, Becerra y Morales alto); el traslado a salarios es de 14 % a 23 %.
- Validación: la reforma de 2012 debe bajar la informalidad de los afectados entre 4 y 5 puntos y subir el empleo formal entre 3 y 5 %; los estudios difieren, así que el motor debe reproducir el rango, no un punto.
- Cuidado: la tabla de cada estudio es de empresas formales o de trabajadores afectados; el motor es agregado y debe recalibrar con la proporción afectada (43 % de los trabajadores en trece áreas, según Fernández y Villar).

**Mejía y Restrepo, y Dube y Naidu.** Parámetro y calibración.
- Mejía y Restrepo es un modelo estructural; la versión publicada (JEBO 2016) da costos por kilo muy distintos al documento CEDE: 940.000 frente a 175.000 dólares con erradicación y con interdicción, no 163.000 y 3.700. Usar la publicada para los niveles; el signo (erradicar cuesta mucho más por kilo que interdecir) es común a las dos versiones.
- Dube y Naidu agregan que más ayuda militar sube la violencia paramilitar en los municipios con base: el motor `externo` debe poder subir esa violencia cuando sube la ayuda.

**Prem y coautores, y Riascos y Vargas.** Validación.
- Prem y coautores dan tres respuestas a la paz: menos deserción, más deforestación donde no llega el Estado, más actividad con desminado post-conflicto. Valida el motor `territorio` cuando el grupo armado sale.
- Riascos y Vargas dan el rango de conflicto -> crecimiento (0,3 a 2 puntos de crecimiento por año) para contrastar la trayectoria agregada.

## 6. Formas funcionales que sugieren las fuentes (propuestas de este agente, no extraídas de los estudios)

- Violencia: `Δln V_i = −βc·Δln p_café·café_i + βp·Δln p_petróleo·petróleo_i + γ·Δln ayuda_EEUU·base_i`.
- Capacidad estatal en red: `S_i = α_i + γ·Σ_j w_ij·S_j + δ·X_i`, con γ de complementariedad y efecto de red mayor que el directo.
- Parafiscales: salario formal `w = w0·(1 − φ·τ)` con φ entre 0,14 y 0,23; empleo `ΔlnL = ε·Δln(costo laboral)` con ε entre -0,1 y -0,9 según el estudio.
- Informalidad: `inf = a + b·(costos no salariales) + c·(mínimo/mediano)·(1 − educación)`, con b entre 0,45 y 0,84.
- Pobreza: `ln H = a − ε·ln y` con ε entre -4 y -1 según la línea.
- Votos con presencia armada: `v_i = base + θ·armado_i·1[post-2001]`, θ cerca de 0,16.
- Difusión de tecnologías: `dF/dt = (p + q·F)·(1 − F)` (Bass), y para protesta o ideas un umbral de Granovetter o contagio complejo de Centola; los valores p, q y la distribución de umbrales quedan pendientes.

## 7. Qué falta

Hallazgos de la búsqueda que no se pudo completar por el límite de búsquedas web:
- **Fuga, corrupción y ejecución del gasto (`fuga`, `ejecucion`).** No se encontró ningún estudio colombiano con una tasa; es el hueco más grave de este módulo. Candidatos a buscar: informes de la Contraloría y del DNP sobre ejecución del SGP y del SGR, y trabajos de contratación pública.
- **Factura electrónica y fiscalización.** No se ubicó ninguna evaluación en Colombia.
- **Elasticidad pobreza-crecimiento en Colombia.** Solo el cálculo propio con PIP; faltan los trabajos de la CEPAL y del DNP.
- **Retornos educativos con datos colombianos.** Solo el dato de Tenjo y otros (2015) citado por el Banco Mundial; falta el estudio.
- **Efectos de largo plazo de Familias en Acción:** solo hay evaluaciones de 2002-2003.
- **Plan Colombia, fumigación y salud** (Camacho y Mejía) y los trabajos de Mejía, Restrepo y Rozo: no se buscaron.
- **Restitución de tierras.** Dos estudios (porcentajes y cualitativo); falta una estimación de efectos con magnitud de ingreso o producción.
- **PPI.** Se interpretó como Private Participation in Infrastructure. La verificación halló series nacionales por sector en la API del Banco Mundial (energía 1993-2024, transporte 1992-2024, agua 12 años); el detalle por proyecto sigue sin bajarse. Faltan estudios sobre renegociaciones y sobrecostos de concesiones.
- **Medios y corrupción.** Fergusson, Vargas y Vela sin coeficientes (PDF no accesible); no se revisaron otros trabajos de Fergusson.
- **Ahorro de bonanzas, justicia y tierra.** Sin estudios; son mecanismos del `ENCARGO.md` sin parámetro.
- **Choques externos del agregado del 5-dic.** Migración venezolana (solo Bahar y otros, sin valores), El Niño y La Niña, terremotos, covid, factura electrónica y avances técnicos: sin estudios con magnitud.
- **1970-1990 municipal.** Sigue casi vacío: la violencia por municipio empieza en 1988 y los votos en 1991.
- **Paquetes de replicación no encontrados:** Dube y Vargas (revista), Angrist y Kugler, Dube y Naidu (el apéndice de NBER, data.nber.org/data-appendix/w20213, solo trae un PDF de apéndice y un readme, sin datos), Prem y otros (ICPSR, sin enlace) y Fergusson y otros.
- **BanRep.** Sus PDF y repositorio devuelven un captcha a las descargas automáticas (Radware); hay que bajarlos con navegador: Arango y Pachón (Borradores 280), Morales y Medina (971), Becerra y Morales (1297) y Cárdenas (2007).

## 8. Advertencias de calidad

- **Borrador frente a versión publicada.** Las cifras de Dube y Vargas son del borrador de nov-2008 y las de Mejía y Restrepo del documento CEDE; la versión de revista cambia al menos los costos por kilo.
- **Rango entre estudios del mismo evento.** Sobre la reforma de 2012 hay +4,3 % (Bernal), de +3,4 % a +3,7 % (Antón, citado por Fernández y Villar) y unos 600.000 empleos de largo plazo (Morales y Medina; el resumen en inglés dice «más de 600k» y el español «casi 600 mil»); es incertidumbre estructural del parámetro y el motor debe llevarla.
- **Efectos diferenciales.** Casi todo lo del bloque conflicto es «municipio expuesto frente a no expuesto»; no son elasticidades nacionales.
- **Cálculo propio de PIP.** Usa los extremos de cada tramo comparable y no separa distribución de crecimiento; es una orientación.
- **Cifras tomadas de segunda mano** y marcadas así: Cárdenas (2007) por la reseña de Riascos y Vargas; participación de las drogas y la extorsión en los ingresos de las FARC y el ELN (85 % y 65 %, Rangel 2002 citado en la nota 7 de Angrist y Kugler).

## Verificación

Verificador: «verif-F13», 5-dic-2026. Descargas y muestras en `trabajo-local/fuentes/verif-F13/` (nada dentro del repo). Respaldos de lo anterior a la verificación en la misma carpeta (`F13.json.bak`, `F13.md.bak`).

**Qué se hizo.**
- Las 65 URL del catálogo (`url` y `url_datos` de las 40 entradas) se probaron con `curl -sIL` y, si el HEAD falló, con un GET parcial. Ninguna está muerta. 51 dieron 200 en HEAD; 8 dan 403 también en GET porque la editorial (OUP, Wiley, INFORMS, U. de Chicago, Science) bloquea a curl; 6 dan 404 en HEAD pero abren con GET (EconPapers y la API y el sitio de PIP). Cuatro enlaces de BanRep (el DOI de Cárdenas y los `url_datos` de Morales y Medina, Becerra y Morales, y Arango y Pachón) responden 200 con `text/html`, pero es una página de captcha Radware y no el PDF; por eso esas entradas siguen en `solo_pagina`.
- Fuentes de datos abiertas y leídas: el ZIP de Acemoglu, García-Jimeno y Robinson (`.mat` con scipy), el ZIP de Acemoglu, Robinson y Santos (`.dta` con pandas), la API de PIP (CSV, y la elasticidad recalculada), la API WDI del PPI, y los PDF de Dube y Vargas, Dube y Naidu y Mejía y Restrepo, entre otros.
- Los 21 PDF descargados (19 estudios, más el artículo de Acemoglu, Robinson y Santos y el documento NBER de Acemoglu y otros) se convirtieron con pdftotext y se cotejaron los 92 parámetros con su tabla o página; los 7 resúmenes de las entradas sin PDF se leyeron con WebFetch. Los 28 DOI del catálogo se cotejaron con Crossref: todos existen y coinciden con la cita; se hallaron y agregaron otros 4 (Kugler y Kugler, Dube y Naidu, Bernal y otros, Prem y otros 2020).
- Alianzas: F13 no tiene base de alianzas ni entradas con personas y delitos; el paquete de Acemoglu, Robinson y Santos trae marcas de investigado, preso, absuelto y condenado para 100 senadores, pero el catálogo no las copia ni nombra a nadie. Pero su nota decía que esos hechos vienen de la Corte y la Fiscalía, y el artículo dice que vienen de Indepaz y de prensa a 21-may-2009: se corrigió la nota y se advirtió que hay que cruzarlos con fallos o informes oficiales antes de usarlos. No hubo entradas que quitar.
- No se usó búsqueda web: el presupuesto de búsquedas del turno estaba agotado. Todo salió de curl, WebFetch de URL ya conocidas y la API de Crossref.

**Resultado.** 40 entradas: 23 `accesible` y 17 `solo_pagina` (antes 22 y 18; el PPI subió). Ninguna `no_encontrado`, así que la columna vertebral se mantiene. De los 92 parámetros originales (93 con el de 2002 agregado), 82 coinciden tal cual; 1 valor corregido (AGJR, servicios públicos: 10 a 20,4); 6 con contexto, año o atribución corregidos (ARS: año de la presidencial y efecto de la guerrilla; Angrist y Kugler: efecto urbano, rango de muertes y 85 %/65 % con extorsión; Morales y Medina: 600k) y 3 con aclaración de texto frente a coeficiente de tabla (Dube y Naidu). Además se corrigieron datos de las fuentes de datos (1.019 municipios, presencia estatal de 1995, número de archivos, fuentes de encuesta de PIP) y se agregaron 4 DOI a las citas.

**Límites de esta verificación.** No se cotejó la versión AER de Acemoglu y otros (solo el documento NBER) ni la versión de revista de Dube y Vargas (solo el borrador de 2008); 17 entradas solo tienen metadatos o resumen. Quedan sin confirmar con el texto Cárdenas, Fergusson y otros, Maldonado y otros, Morales y Medina, Becerra y Morales, Arango y Pachón, Bom y Ligthart, y los estudios de difusión.

| Fuente | Estado | Cómo | Nota |
|---|---|---|---|
| Dube y Vargas (2013), commodities y conflicto | accesible | PDF del borrador 2008: 200 application/pdf, leído; DOI -> OUP 403 (bloquea curl), Crossref OK | Sin cambios: los 13 parámetros confirmados en texto o tablas. Es el borrador de 2008, no la versión de la revista. |
| Angrist y Kugler (2008), coca e ingreso | accesible | NBER w11219: página 200, PDF 200 (614 KB), leído; Crossref OK | CORREGIDO: el efecto urbano es 0,16 (0,13 es la diferencia rural-urbana); muertes violentas = 0,10 a 0,40 según columna (cerca de 0,2 sin productores medianos); el 85 % y 65 % de FARC y ELN es de drogas y extorsión. |
| Acemoglu, García-Jimeno y Robinson (2015), paquete | accesible | ZIP 200 (15,9 MB) abierto; .mat leído con scipy (1.019 x 1.019); diccionario PDF y NBER w19813 leídos | CORREGIDO: 1.019 municipios (no ~970); 35 archivos y 2 carpetas (no 37); presencia estatal de 1995 (no 2000-2003); paramilitares desde 1998; servicios públicos en equilibrio general +20,4 según la Tabla 5 (la introducción dice 10); nota al pie 23 en NBER. La versión AER no se cotejó. |
| Acemoglu, Robinson y Santos (2013), paquete | accesible | ZIP 200 (25 MB) abierto; .dta leídos con pandas; PDF del artículo (MIT) leído; Crossref OK | CORREGIDO: 120 archivos y 3 carpetas (no 123); el 10,86 de la presidencial es 2006 (2002 = 4,55, agregado); el efecto de la guerrilla no es «nulo»: no robusto en el Senado y de signo cambiante en la presidencial; la nota sobre hechos judiciales se corrigió (el estatus de senadores es de Indepaz y prensa, no de fallos). 16,59, 16,18 y 25 % confirmados. |
| Mejía y Restrepo, Plan Colombia (CEDE 2008-19 y JEBO 2016) | accesible | url: HEAD 404, GET 206 (EconPapers); PDF CEDE: HEAD text/html, GET application/pdf (918 KB), leído; JEBO por WebFetch | Sin cambios: 0,007 %, 0,296 %, 163.000 y 3.700 USD/kg, 0,64, -19,5 % y 1,5 % del PIB confirmados; 940.000 y 175.000 USD/kg de la versión JEBO confirmados en su resumen. |
| Dube y Naidu (2015), ayuda militar de EE.UU. | accesible | NBER w20213: página 200, PDF 200 (513 KB), leído; apéndice NBER 200 sin datos; Crossref OK | Aclarado: 3 %, 2,6 % y -7 % son cifras del texto; los coeficientes de tabla son 0,315, 0,297 y -1,372. El apéndice NBER solo trae un PDF y un readme (no hay datos de replicación). DOI de la revista agregado. |
| Fergusson, Vargas y Vela, «Sunlight Disinfects?» | solo_pagina | EconPapers: HEAD 404, GET 206; resumen leído por WebFetch | Sin cambios: resumen coincide; sin parámetros (PDF no hallado). |
| Riascos y Vargas (2011), violencia y crecimiento | accesible | PDF 200 (99 KB) leído en modo raw; DOI -> epsjournal 200; Crossref OK | Sin cambios: 5 de 5 parámetros confirmados (Rubio, Vargas, Cárdenas, Querubín, Parra). |
| Cárdenas (2007), reversal of fortune | solo_pagina | DOI 200 text/html pero es captcha Radware de BanRep; Crossref OK | Sin cambios de valor: 5 a 3 % y PTF +1,01/-0,95 % confirmados solo de segunda mano en Riascos y Vargas. |
| Prem, Vargas y Namen, dividendo de paz en capital humano | accesible | HiCN WP 310: 200 application/pdf (1,3 MB), leído; url EconPapers HEAD 404, GET 206; Crossref OK | Sin cambios: -0,19 (Tabla 3 col. 1) y -0,84 (col. 4, 19 % de la base). |
| Prem, Saavedra y Vargas, deforestación y paz | accesible | HiCN WP 288: 200 application/pdf (925 KB), leído; Crossref OK | Sin cambios en el valor (0,12 pp = 0,23 DE, Tabla 2 col. 1). Agregado el DOI de la versión publicada. |
| Prem, Purroy y Vargas, desminado | accesible | TSE WP 22-1305: 200 application/pdf (2,3 MB), leído | Sin cambios: 0,25 (Tabla 5 col. 3), +7 % (col. 6), 5,1 % acumulado y 0,7 % anual, 17 % menos luces. |
| Crowther y Klymak (2022), restitución de tierras | accesible | PDF de Oxford ORA: 200 (9,7 MB), leído | Sin cambios: 9 %, 26 % (27 % en resultados), 15,2 % y 7,8 % confirmados. |
| Maldonado, Romero y León-Jurado (2020), restitución y estabilización | solo_pagina | IDEAS 200; resumen leído por WebFetch | Sin cambios: 880 hogares, 7 departamentos; sin magnitudes en el resumen. |
| Kugler y Kugler (2009), parafiscales y manufactura | accesible | NBER w13855: página 200, PDF 200 (229 KB), leído | Sin cambios: -1,4 a -2,3 % y -4 a -5 % por cada 10 %; 14-23 % de traslado. DOI de la revista agregado. |
| Kugler, Kugler y Herrera (2017), reforma de 2012 y formalidad | accesible | NBER w23308: página 200, PDF 200 (825 KB), leído | Sin cambios: 8,5, 12,4, 3,5 pp y 13,5 % de rebaja confirmados. |
| Bernal y otros (2017), parafiscales por renta | accesible | PDF de LSE: 200 (277 KB), leído; Crossref OK | Sin cambios: +4,3 %, +2,7 %, 145.000 empleos y «un cuarto» de Kugler y Kugler. DOI de la revista agregado. |
| Fernández y Villar (2017), parafiscales e informalidad | accesible | PDF de LSE: 200 (216 KB), leído; Crossref OK | Sin cambios: -4,8 pp, -2,1 pp (43 % tratados), 29,5 a 16,0 %, Antón 3,4-3,7 %. |
| Morales y Medina (2016), reforma de 2012 y empleo | solo_pagina | EconPapers HEAD 404, GET 206; resumen por WebFetch; PDF tras captcha Radware | Matizado: el resumen en inglés dice «más de 600k» y el español «casi 600 mil»; 213.000 de corto plazo confirmado. |
| Becerra y Morales (2025), demanda laboral formal | solo_pagina | IDEAS 200; resumen por WebFetch; PDF tras captcha Radware | Sin cambios: -0,53 a -0,87 y 40 % con salario mínimo. |
| Mondragón-Vélez, Peña y Wills (2010), rigideces e informalidad | accesible | PDF de LSE: 200 (539 KB), leído; Crossref OK | Sin cambios: Tablas 1 y 2 (0,843, 0,448, 0,117, -0,007, 0,257, 0,175, -0,268, -0,352) y «5 a 8 puntos». |
| Arango y Pachón (2004), salario mínimo | solo_pagina | IDEAS 200; resumen por WebFetch; PDF tras captcha Radware | Sin cambios: solo hallazgos cualitativos, sin cifras. |
| Faguet y Sánchez (2008), descentralización y educación | accesible | PDF de LSE: 200 (458 KB), leído; Crossref OK | Sin cambios: 0,097, IV 0,498 y 0,687, -0,087; precisado que las regresiones usan 1994-2001. |
| Bom y Ligthart (2014), capital público | solo_pagina | IDEAS 200; resumen por WebFetch; doi.org -> Wiley 403 (bloquea curl); Crossref OK | Sin cambios: 578 estimaciones, 0,083, 0,122 y 0,106 confirmados en el resumen. |
| Algan y Cahuc (2010), confianza heredada | accesible | PDF del autor: 200 (237 KB), leído; Crossref OK | Sin cambios: 23.930,95 (Tabla VI col. 5) y los contrafactuales de la Figura 5. |
| Knack y Keefer (1997), capital social | solo_pagina | doi.org -> OUP 403 (bloquea curl); Crossref OK | Solo metadatos; texto no leído. |
| Attanasio y otros (2005), Familias en Acción (IFS) | accesible | PDF de UCL: 200 (93 KB), leído | Sin cambios: Tablas 1 y 2 (10,1, 5,2, 19,5 % y 9,3 %). |
| Attanasio y otros (2010), escuela y trabajo | accesible | PDF de City: 200 (213 KB), leído; Crossref OK | Sin cambios: +5 a +7 pp, +1 a +3 pp y -10 a -13 pp. |
| Psacharopoulos y Patrinos (2018), retornos de la educación | accesible | PDF del Banco Mundial: 200 (848 KB), leído; Crossref OK | Sin cambios: 9 %, 11,0 %, 10 % y 11,3 % (2014). |
| Banco Mundial, Poverty and Inequality Platform (API) | accesible | API: HEAD 404, GET 200 text/csv (30 filas); consulta con línea 8,30 también; cálculo propio con python -I | CORREGIDO: la fuente es ENH, ECH y GEIH; faltan también 1993-1995 y 1997-1998. Las seis elasticidades se reprodujeron (-3,99, -3,03, -1,63; -0,94, -1,03, -0,91) y se etiquetaron como elasticidad de arco. |
| Ravallion (2001), crecimiento, desigualdad y pobreza | solo_pagina | doi.org -> Elsevier 200; Crossref OK | Solo metadatos; texto no leído. |
| Dollar y Kraay (2002), crecimiento y pobres | solo_pagina | doi.org -> Springer 200; Crossref OK | Solo metadatos; texto no leído. |
| Banco Mundial, PPI (participación privada en infraestructura) | accesible | portal 200 text/html; API WDI IE.PPI.ENGY/TRAN/WATR.CD consultada para Colombia | MEJORADO: sube de solo_pagina a accesible; hay series nacionales por sector (energía 1993-2024, transporte 1992-2024, agua 12 años); sin serie de telecomunicaciones; el detalle por proyecto no se bajó. |
| Bahar, Ibáñez y Rozo (2021), regularización de venezolanos | solo_pagina | doi.org -> Elsevier 200; Crossref OK | Solo metadatos; texto no leído. |
| Bass (1969), difusión de productos | solo_pagina | doi.org -> INFORMS 403 (bloquea curl); Crossref OK | Solo metadatos; p y q siguen pendientes. |
| Sultan, Farley y Lehmann (1990), metaanálisis de Bass | solo_pagina | doi.org -> JSTOR 200; Crossref OK | Solo metadatos; valores medios de p y q siguen pendientes. |
| Van den Bulte y Stremersch (2004), q y p | solo_pagina | doi.org -> INFORMS 403 (bloquea curl); Crossref OK | Solo metadatos; texto no leído. |
| Granovetter (1978), umbrales | solo_pagina | doi.org -> U. de Chicago 403 (bloquea curl); Crossref OK | Solo metadatos; es un modelo, sin parámetros empíricos. |
| Centola y Macy (2007), contagio complejo | solo_pagina | doi.org -> U. de Chicago 403 (bloquea curl); Crossref OK | Solo metadatos; es un modelo, sin parámetros empíricos. |
| Centola (2010), experimento en redes | solo_pagina | doi.org -> Science 403 (bloquea curl); Crossref OK | Solo metadatos; sin parámetros extraídos. |
