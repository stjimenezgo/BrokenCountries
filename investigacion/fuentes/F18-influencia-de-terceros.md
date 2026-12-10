# F18 · Influencia de terceros (choque externo)

> Etiqueta «choque-F18» · 5-dic-2026 · rama contrafactuales-pnd · Catálogo: `datos/catalogo/F18.json` (48 entradas) · Confianza general: media (las magnitudes de estudios están leídas en el texto; las de prensa, no)

Alcance: lo que otros países, organismos y actores externos hacen que mueve a Colombia entre 1970 y 2026, y las fuentes con las que el motor puede reproducirlo. Tecnología y movimientos sociales locales están en otras notas; aquí solo entran cuando el tercero los trae (plataformas globales, iglesias con redes fuera del país).

Convención de las etiquetas de evidencia: **[T]** cifra leída en el texto del documento; **[R]** cifra de un resumen o de prensa, sin releer el texto; **[P]** cálculo propio sobre una serie descargada; **[?]** pendiente.

## 1. Qué existe y la columna vertebral

Hay buena evidencia sobre tres cosas: la ayuda de EE.UU. y sus efectos (hay estudios con identificación causal), el comercio bilateral (series oficiales largas) y el shock migratorio venezolano. Hay evidencia delgada sobre garantes, calificadoras, OCDE, China, carteles extranjeros, iglesias y plataformas: existen fechas y relatos, casi no hay efectos estimados. De 1970 a 1990 solo se encontró comercio bilateral (COW), apoyo externo a guerrillas (UCDP) y relatos de ayuda; no hay serie anual de ayuda de EE.UU. abierta para esos años.

**Columna vertebral (seis fuentes):**

| # | Fuente (id del catálogo) | Uso | Qué trae |
|---|---|---|---|
| 1 | `ucdp-esd-apoyo-externo` + `pax-peace-agreements-database` | validación, calibración | Quién apoyó a quién (1975-2017) y qué terceros firmaron como garantes (240 textos colombianos, 1990-2025). Descargados y leídos |
| 2 | `crs-r48287-colombia-relaciones` + `foreignassistance-gov-datos` + `wb-wdi-series-externas-colombia` | entrada, calibración | Ayuda de EE.UU. por cuenta (FY2020-FY2025), AOD neta 1960-2023, gasto militar, remesas, IED. La serie larga de ayuda de EE.UU. sigue pendiente (el portal responde con una página mínima sin descarga probada y su enlace /cd/colombia da 404) |
| 3 | `wits-comercio-bilateral-colombia` + `cow-trade-4-0` | entrada, calibración | Comercio con Venezuela, EE.UU. y China: 1870-2014 (COW) y 1991-2023 (WITS). Descargados |
| 4 | `dube-naidu-2015-ayuda-militar`, `mejia-restrepo-2008-plan-colombia`, `mejia-restrepo-rozo-2017-aspersion` | parámetro | Efecto de la ayuda de EE.UU. sobre violencia paramilitar y costo de reducir cocaína |
| 5 | `wb-projects-api-colombia` + `idb-projects-dataset` + `fmi-acuerdos-colombia` | entrada, calibración | Préstamos de la banca multilateral por año (308 proyectos del Banco Mundial, 1.519 operaciones del BID) y acuerdos del FMI |
| 6 | `wb-wdi-series-externas-colombia` (SM.POP) + `migracion-colombia-venezolanos` | entrada, calibración | Existencias y flujos de migrantes (2015-2024) y permisos |

Otras fuentes útiles que quedan en el catálogo: `unodc-simci-coca-colombia` (valida el mercado ilegal), `edmonds-poli-shirk-extradicion` (serie de extradiciones), `godad-ayuda-geocodificada` (ayuda por municipio desde 1973; sin abrir), `calificaciones-soberanas-colombia-eventos`.

## 2. Por qué canal entra el choque en cada motor

El motor recibe un vector de choques de terceros (ayuda de EE.UU., estado de certificación, apertura comercial con Venezuela y EE.UU., stock de migrantes, financiamiento multilateral, escalón de calificación, demanda externa de cocaína, presencia de garantes, penetración de plataformas) y cada motor lo lee por un canal distinto.

| Motor | Canal y mecanismo | Evidencia (cifra, fuente) | Fuerza |
|---|---|---|---|
| `economia` | (a) Comercio: socio que se cierra (Venezuela) o se abre (China, TLC). (b) Preferencias: ATPA (1991) y ATPDEA (2002) hasta el 15-may-2012; TLC desde esa fecha. (c) Migración como shock de oferta laboral | Exportaciones a Venezuela: 6,09 miles de millones de USD (2008) → 1,42 (2010) → 0,20 (2019), −97 % [P, WITS]. Importaciones desde China: 0,36 (2000) → 18,70 (2022) [P]. Importaciones bajo ATPA desde Colombia: 9,5 miles de millones (2010) → 5,5 (2012) [T, CRS RS22548]. TLC: +580 % en importaciones bajo cuotas desde EE.UU. [T, Rojas Contreras 2022]; el comercio total «no ha sido tan dinámico» como las proyecciones. Migración: salario informal urbano −10 puntos por cada punto de migrantes [T, resumen de Caruso y otros] frente a −0,4 % en el salario por hora [T, resumen de Peñaloza-Pacheco] | Alta en series, media en efectos |
| `fiscal` | (a) FMI: acuerdo de 1999 y Línea de Crédito Flexible. (b) Bancos multilaterales: préstamos de política como puente. (c) Calificadoras: escalones y mandatos de prestamistas. (d) OCDE como ancla de reformas | SAF del 20-dic-1999: 1.957 millones de DEG, unos 2,7 miles de millones de USD [T, comunicado 99/63 del FMI]. LCF desde el 11-may-2009; 17.200 millones de USD disponibles tras sep-2020; cancelada el 1-oct-2025 [T para el cierre]. Banco Mundial: préstamos de política de 1.150 millones (2008) y 2.050 (2021) [P]. BID: aprobaciones totales de 1.043 millones (1999) y 1.847 (2021) [P], que incluyen cooperaciones técnicas y operaciones sin garantía soberana; sus préstamos de política (Policy-Based Financing) suman 0 (1999), 500 (2009), 850 (2020) y 1.118 (2021) [P]. S&P pierde el grado de inversión el 19-may-2021; escalones posteriores hasta BB- (8-abr-2026) [R; Fitch a BB el 16-dic-2025 y S&P a BB- el 8-abr-2026 leídos en prensa, T] | Alta en fechas, baja en efecto sobre el diferencial (sin estudio de eventos) |
| `estado` | (a) Ayuda que financia fuerzas y programas; recortes. (b) Condicionalidad (certificación, OCDE, FMI). (c) Extradición como instrumento. (d) Justicia internacional (CPI) | Ayuda desembolsada por EE.UU. 2000-2005: 3.800 millones de USD, frente a 6.900 de Colombia [T, Mejía y Restrepo]. FY2023: 453,1 millones [T, CRS]. Extradiciones a EE.UU.: pico de 207-208 casos en 2008 [T]. Colombia perdió cerca del 70 % de sus fondos humanitarios tras el cierre de USAID en 2025 [R, Al Jazeera]. CPI: examen abierto en junio de 2004 y cerrado el 28-oct-2021 [T] | Alta |
| `territorio` | (a) Apoyo externo a armados (Cuba, Nicaragua, EE.UU.). (b) Ayuda militar que llega a municipios con bases. (c) Refugio y control de frontera con Venezuela | UCDP ESD: Cuba apoya a las FARC de 1975 a 1984; EE.UU. y Cuba en la díada FARC de 1991 a 2012 [T]. Dube y Naidu: coeficiente 0,15 de ln(ayuda) × base sobre ataques paramilitares; 1 % más de ayuda → +0,0015 ataques por municipio con base (1,5 % de la media de 0,103); sin efecto sobre guerrillas; con variable instrumental el coeficiente es 0,315 (e.e. 0,121) [T]. El ELN es el «actor armado dominante» de la frontera, con 6.000 a 8.000 combatientes [T, EUAA, julio de 2026]; la frase «casi toda la frontera de 2.219 km» es de Al Jazeera 2026 [R, no leída] | Alta (EE.UU.), media (Venezuela: cualitativa) |
| `ilegal` | (a) Demanda externa y compradores extranjeros. (b) Presión de EE.UU.: aspersión, interdicción, certificación. (c) Anuncios de política mal diseñados | Elasticidad de la cocaína que llega a consumidores: 0,007 % respecto a recursos contra la producción y 0,296 % contra el tráfico [T, Mejía y Restrepo]. Aspersión: 0,02 a 0,065 ha menos por ha asperjada; 15,4 ha asperjadas por ha reducida; 462.000 USD por kg [T, versión de trabajo]; la versión publicada da 0,022 a 0,03 [T, resumen de RePEc]. Coca: 163.000 ha (2000) → 48.000 (2013) → récord en 2017 → 253.000 (2023) [T/R]. El anuncio de sustitución del 16-may-2014 desató el auge [T, Mejía, Prem y Vargas]. Caída de la oferta colombiana explica 10-14 % de la violencia en México 2006-2009 [R] | Alta |
| `tierra` | (a) Sustitución de cultivos y desarrollo alternativo (PNIS). (b) Verificación externa de la reforma rural | 77 municipios elegibles al PNIS en 2017, 56 con programa a mediados de 2019 [T]. La resolución 2798 (31-oct-2025) prorrogó la Misión de la ONU un año; que haya quitado el seguimiento de la reforma rural integral NO se confirmó (la afirmación era de prensa) [?]. Ayuda geocodificada: AIMS de AidData (665 proyectos, 1994-2014) y GODAD (1973-2020, sin abrir) | Baja |
| `politica` | (a) Respaldo o castigo de EE.UU. a gobiernos y candidatos. (b) Migración y voto. (c) Justicia internacional | Visa del presidente retirada el 11-jul-1996 y descertificaciones de 1996 y 1997 [T, Spokesman-Review y NSArchive]. Visa y sanciones de la OFAC al presidente y su familia en 2025 [R]. Segunda vuelta del 21-jun-2026 con candidato respaldado por Trump: 49,66 % frente a 48,70 % [R; contrastado en Wikipedia: 12.960.166 frente a 12.708.312 votos]. Rozo y Vargas estudian el efecto electoral de 1,3 millones de refugiados venezolanos; el coeficiente está pendiente [?] | Media |
| `sociedad` | (a) ONG y cooperación extranjera (financian organizaciones, víctimas, derechos humanos). (b) Migrantes como nuevo actor | AOD de 727 millones de USD en 2024 [T, APC]; la cifra de 1.032 millones por año en 2018-2021 NO aparece en los informes de APC leídos. Existencias de migrantes: 145.504 (2015) → 1.932.807 (2020) → 3.063.518 (2024) [T, Banco Mundial]. 2,81 millones de venezolanos según Migración Colombia (31-ago-2024), 1,93 millones con permiso [T] | Media |
| `medios` | Plataformas y medios globales como canal de noticias | Redes sociales para noticias: 61 % (2024), 72 % (2022); Facebook 48 %, TikTok 22 %; confianza en las noticias 34 % [T, Reuters Institute]. Internet 75,7 %, 36,7 millones de identidades en redes [T, DataReportal]. No hay estimación causal sobre elecciones o confianza | Baja (descriptiva) |
| `religion` | Redes pentecostales y evangélicas con vínculos fuera del país; conversión desde el catolicismo | Casi tres cuartas partes de los protestantes colombianos fueron criados como católicos [T, Pew 2014]. En el plebiscito de 2016, iglesias pentecostales difundieron el marco de «ideología de género»; la prensa estima 1-2 millones de votos evangélicos por el No, sin cifra precisa [R] | Baja: no hay medición del papel de redes extranjeras |
| `opinion` | Cambio de actitudes por exposición a medios globales, migración y relación con EE.UU. | Latinobarómetro y LAPOP no se descargaron: no hay serie de opinión sobre EE.UU., China o Venezuela [?]. Confianza en noticias: ver `medios` | Sin dato |
| `alianzas` | Terceros como garantes, mediadores y proveedores de apoyo a armados | Garantes del acuerdo de 2016: Cuba y Noruega; acompañantes: Venezuela y Chile. Mesa con el ELN de 2022: Cuba, Noruega y Venezuela [T, PA-X]. Carteles mexicanos buscan socios locales desde cerca de 2010 [R, Brookings; InSight Crime]: hipótesis, sin fallos judiciales verificados aquí | Alta (garantes), baja (carteles) |

Regla de alianzas: este documento no afirma complicidad de ningún gobierno ni de personas con actores armados o criminales. Solo registra presencia documentada por HRW y la Agencia de Asilo de la UE, y hechos de cooperación pública con fecha.

## 3. Modelo de propagación

Los choques de terceros no se difunden como las tecnologías. Se encontraron cuatro formas, cada una con su evidencia.

**Forma A. Pulso con memoria** (ayuda de EE.UU., sanciones, certificación, préstamos, escalones de calificación):

    S_t = ρ · S_{t-1} + e_t
    Δx_{m,t} = β_{j→m} · S_{t-ℓ}

con ρ el decaimiento y ℓ el rezago. No se halló una estimación de ρ para ningún choque de tercero: debe calibrarse contra las series de la ayuda (CRS, WDI) y de los préstamos (Banco Mundial, BID).

**Forma B. Umbral con exención** (certificación, condicionalidad OCDE y FMI):

    sanción_t = 1[estado_t = «failed demonstrably»] · (1 − w)
    w = P(exención | incumplimiento)

Frecuencia observada de w para Colombia: **4 de 4** determinaciones con incumplimiento (1996, 1997, 2025, 2026) llevaron exención de interés nacional [T para 2025 y 2026; para 1996-1997, el Archivo de Seguridad Nacional dice que Clinton eximió las restricciones a condición de un acuerdo de monitoreo del uso final, sin fechar cada exención], y la ayuda antinarcóticos (INCLE) está exenta por ley [T, CRS IN12610]. La exención no equivale a costo cero: en 1996-1997 se cortaron varios tipos de ayuda militar en donación y se aplicaron sanciones obligatorias (Archivo de Seguridad Nacional; GAO, no leído), aunque se aprobaron 40,5 millones de USD de emergencia [R]; en 2025 el costo vino de sanciones personales y recortes por otras vías. Es una muestra mínima: el motor debe separar el costo de la ayuda (pequeño si hay exención) del costo de señal (visas, sanciones, calificación, financiamiento).

**Forma C. Flujo con pico y decaimiento** (migración forzada):

    flujo_t = F_pico · exp(−λ · (t − t_pico))   para t > t_pico
    stock_t = stock_{t-1} + flujo_t

Con la migración neta de la ONU/Banco Mundial: pico de 495.524 en 2018; 141.643 en 2024; **λ ≈ 0,21 por año, vida media de unos 3,3 años** [P]. Un ajuste de Bass al flujo 2016-2024 da p = 0,12, q = 0,38, M = 2,3 millones y un error de 93.000 personas por año frente a un flujo medio de 259.000: es malo, porque el flujo estuvo gobernado por política (cierre de frontera en 2019, pandemia, permiso de protección temporal) y no por contagio. Conclusión: no usar Bass para flujos forzados.

**Forma D. Contagio** (redes criminales, denominaciones religiosas, plataformas): sí aplica la forma de Bass:

    dN/dt = (p + q · N/M) · (M − N)

Valor de referencia de la literatura: p ≈ 0,03 y q ≈ 0,38, de la metaanálisis de Sultan, Farley y Lehmann (1990), leído solo en una fuente secundaria [R]. No hay serie colombiana de adopción con la que estimarlo en este catálogo.

### Ecuaciones por motor, con parámetros

| Id | Ecuación o artificio | Parámetros y fuente | Estado |
|---|---|---|---|
| E1 | Violencia de aliados irregulares: `ataques_par_{i,t} = base_i · 0,15 · ln(A_t) + …` | β = 0,15; media de la variable 0,103; ayuda +92 % anual de promedio entre 1988 y 2005 (Dube y Naidu, cuadro I) | [T] |
| E2 | Mercado ilegal ante gasto de EE.UU.: `Δln(cocaína en consumo) = −0,007 · Δln(G_prod) − 0,296 · Δln(G_tráf)` | Mejía y Restrepo (2008) dan 0,007 % y 0,296 %; el texto lo precisa: «1 % más de recursos baja 0,007 % (unos 50 kg) o 0,296 % (1.075 kg) la cocaína que llega a consumidores». Costo marginal: 163.000 USD por kg por producción frente a 3.700 por interdicción | [T] |
| E3 | Aspersión: `Δcoca_ha = −κ · ha_asperjadas`, κ entre 0,02 y 0,065 | 15,4 ha por ha reducida; 462.000 USD por kg (versión de trabajo; la publicada da 0,022-0,03) | [T] / publicada [T, resumen de RePEc] |
| E4 | Anuncio de política con anticipación: `coca_{i,t+1} = coca_{i,t} · (1 + θ · A_t · Idoneidad_i · Armados_i)` | θ por estimar (cuadro principal de Mejía, Prem y Vargas 2023); trayectoria de validación: 80.000 ha (2004) → 48.000 (2013) → récord en 2017 | θ [?] |
| E5 | Socio comercial que se cierra: `X_t = X_{t-1} · exp(−λ · cierre_t)` | Venezuela: λ = 0,73 por año (2008-2010), 0,59 (2014-2016), 0,38 (2016-2019) [P, WITS] | [P] |
| E6 | Migración y salarios: `Δw_inf = −β_w · cuota_migrantes` | β_w entre 0,4 % y 10 puntos por punto de cuota: usar el rango, no un punto (Caruso y otros frente a otros estudios; las unidades difieren: puntos del salario informal urbano frente a % del salario por hora) | [T, resúmenes] |
| E7 | Regularización: efecto nulo en empleo de nativos y mejora de consumo, ingreso y salud de los migrantes | Estudios con resultados cualitativos en el resumen; sin coeficientes transcritos | [R] |
| E8 | Puente multilateral: `puente_t = DPL_t + LCF_t` activado cuando el diferencial supera un umbral | DPL del Banco Mundial 1.150 millones (2008), 2.050 (2021); LCF hasta 17.200 millones (2020); desactivada el 1-oct-2025 | Series [P]; umbral [?] |
| E9 | Escalón de calificación: `mandato_prestamistas_t = f(escalón_t)`, con precipicio en BBB-/BB+ | Fechas: 19-may-2021 (S&P), 1-jul-2021 (Fitch), jun-2025 (Moody's y S&P), 16-dic-2025 (Fitch), 8-abr-2026 (S&P) | Efecto [?] |
| E10 | Ayuda externa: `A_t` como entrada (FY2020-FY2025 y AOD) y recorte exógeno en 2025 | AOD neta 1.885 millones (2022) → 1.031 (2023), −45 % [P]; fondos humanitarios −70 % por el cierre de USAID [R] | [P]/[R] |
| E11 | Garantes: `P(acuerdo sostenido_t) = logit(α + γ · n_garantes_t)` | n_garantes: 2 garantes y 2 acompañantes (2016); 3 garantes (2022) [T, PA-X]. γ [?] | γ [?] |
| E12 | Plataformas: penetración como variable que escala la difusión de mensajes (forma D) | Internet 75,7 %; redes para noticias 61 % (2024) | Sin efecto causal |

**Artificio de reproducción histórica.** El motor debe poder reproducir, con el calendario de eventos de la sección 4 como único choque exógeno, cinco patrones que no se le dan: (1) la caída de la coca de 163.000 a 80.000 ha entre 2000 y 2004 y el auge desde 2014; (2) el pico de extradiciones de 2008; (3) el colapso del comercio con Venezuela; (4) el salto del stock de migrantes de 145.000 a 1,9 millones; (5) los picos de préstamos de política en 2008 y 2021.

## 4. Eventos 1970-2026

Fuente: id del catálogo, o enlace cuando no hay entrada. «Flag» indica el estado de la verificación del hecho: **V** = leído en un documento o dato descargado; **R** = reportado por prensa o resumen; **P** = pendiente.

| Fecha | Evento | Magnitud | Canal y motores | Fuente | Flag |
|---|---|---|---|---|---|
| 1975-1984 | Cuba apoya a las FARC | 10 años codificados | alianzas, territorio | `ucdp-esd-apoyo-externo` | V |
| 1978-1988 | Apoyo externo al M-19 (Cuba, Nicaragua, otros) | Cuba y Nicaragua juntos en 1979 y 1982-1984; solo Nicaragua en 1981; sin fila en 1980 ni en 1987 | alianzas, territorio | `ucdp-esd-apoyo-externo` | V |
| 1979 | Tratado bilateral de extradición con EE.UU. (vigente hasta 1991) | — | estado, ilegal | `edmonds-poli-shirk-extradicion` | V |
| 23-mar-1981 | Colombia rompe relaciones con Cuba por el apoyo al M-19; consulares el 19-jul-1991 y diplomáticas en nov-1993 | — | alianzas, territorio | Cancillería (403) y Papers Past (devuelve un desafío anti-robots a curl): [Papers Past](https://paperspast.natlib.govt.nz/newspapers/CHP19810325.2.66.8); la ruptura del 23-mar-1981 por «la complicidad de La Habana con la guerrilla» consta en Wikipedia (Relaciones Colombia-Cuba); los restablecimientos de 1991 y 1993 no se contrastaron | V (ruptura), R (restablecimientos) |
| 1986 | EE.UU. empieza las designaciones anuales de países mayores productores y de tránsito | — | estado, política | `crs-in12610-descertificacion-2025` | V |
| 1989-1990 | Ofensiva de EE.UU. contra el narcotráfico andino: asesinato de Galán (ago-1989), iniciativa andina y cumbre de Cartagena (15-feb-1990) | Gasto de EE.UU. en los Andes de menos de 100 millones de USD (1989) a 476 (1991, previsión) [leído en CSM]; programa de cinco años cercano a 2.000 millones [no está en las páginas leídas] | estado, ilegal, territorio | [CS Monitor](https://csmonitor.com/1990/0215/osumm.html), [Cartagena](https://www.presidency.ucsb.edu/documents/the-presidents-news-conference-following-the-drug-summit-cartagena-colombia), [NSArchive](https://nsarchive2.gwu.edu/NSAEBB/NSAEBB69/part1b.html) (Galán asesinado el 18-ago-1989; 65 millones de USD de drawdown inmediato) | V (fechas y 476), P (2.000 millones) |
| 7-jul-1991 | Nueva Constitución (promulgada en la Gaceta Constitucional 114; PA-X la fecha el 1-jul-1991) prohíbe extraditar nacionales (hasta 1997) | — | estado, ilegal | `pax-peace-agreements-database`, `edmonds-poli-shirk-extradicion` | V |
| 4-dic-1991 | ATPA: preferencias andinas por diez años | Importaciones bajo ATPA: 9,5 miles de millones (2010) | economía, ilegal | `crs-rs22548-atpa-atpdea` | V |
| 1-mar-1996 y 28-feb-1997 | Descertificaciones con exención de interés nacional | Ayuda de emergencia de 40,5 millones de USD aprobada igual (sept-1996, NSArchive) | política, estado | `descertificacion-1996-1997-fuentes` | V (hechos), R (fechas de Portafolio, no leído) |
| 11-jul-1996 | EE.UU. retira la visa al presidente | — | política | `descertificacion-1996-1997-fuentes` | V (jueves 11-jul-1996, Spokesman-Review) |
| 16-dic-1997 | Acto Legislativo 01 de 1997 restablece la extradición de nacionales (no aplica a hechos anteriores) | Desde 2002 sube hasta 207-208 casos en 2008 | estado, ilegal | [Acto Legislativo 01/1997](https://jurinfo.jep.gov.co/Normograma/Compilacion/docs/acto_legislativo_01_1997.htm) | V |
| 1998-2002 | Proceso del Caguán; en 2001 se crea la comisión facilitadora y el Grupo de Países Amigos | — | alianzas, territorio | `pax-peace-agreements-database` (9-mar-2001) | V |
| sep-1999 | Se anuncia Plan Colombia: meta de reducir a la mitad la producción de drogas en seis años | — | estado, ilegal | `mejia-restrepo-2008-plan-colombia` | V |
| 20-dic-1999 | El FMI aprueba un SAF de tres años | 1.957 millones de DEG (unos 2,7 miles de millones de USD) | fiscal | `fmi-acuerdos-colombia` | V |
| 13-jul-2000 | EE.UU. aprueba el paquete de Plan Colombia (P.L. 106-246) | Cerca de 1.300 millones de USD | estado, territorio, ilegal | [Audiencia del Congreso 2000](https://www.govinfo.gov/content/pkg/CHRG-106hhrg69868/pdf/CHRG-106hhrg69868.pdf) | R |
| 2000-2005 | Gasto de Plan Colombia | EE.UU. desembolsó 3.800 millones; Colombia 6.900 | estado | `mejia-restrepo-2008-plan-colombia` | V |
| 2002 (después de 2001) | EE.UU. autoriza usar la ayuda para contrainsurgencia | Efecto sobre violencia paramilitar: ver E1 | territorio | `dube-naidu-2015-ayuda-militar` | V |
| 6-ago-2002 | ATPDEA amplía las preferencias hasta 2006 (luego prórrogas) | — | economía | `crs-rs22548-atpa-atpdea` | V |
| jun-2004 | La CPI abre el examen preliminar | 17 años de examen | estado, política | `cpi-examen-preliminar-colombia` | V |
| 1-mar-2008 | Ataque a un campamento de las FARC en Angostura (Ecuador): crisis diplomática con Ecuador y Venezuela | Ecuador rompió relaciones y solo las restableció plenamente tras la reunión Santos-Correa del 26-nov-2010 (decisión de nombrar embajadores) | territorio, externo | [El Espectador](https://www.elespectador.com/judicial/operacion-fenix-y-muerte-de-raul-reyes-impactos-en-colombia-y-ecuador-article/) | V |
| 2008 | Pico de extradiciones a EE.UU. | 207 (Ministerio de Justicia) o 208 (USMS) casos | estado, ilegal | `edmonds-poli-shirk-extradicion` | V |
| 2008-2010 | Colapso de exportaciones a Venezuela | −77 % (6,09 → 1,42 miles de millones de USD) | economía | `wits-comercio-bilateral-colombia` | V |
| 11-may-2009 | Primera Línea de Crédito Flexible | Acceso posterior: 11.500 millones de USD (2016), 17.200 (2020), 8.100 (2024) | fiscal | `fmi-acuerdos-colombia` | R |
| 10-ago-2010 | Declaración de principios Colombia-Venezuela | Reanuda relaciones | economía, alianzas | `pax-peace-agreements-database` | V |
| 12-oct-2011 y 15-may-2012 | EE.UU. aprueba el TLC; entra en vigor; Colombia sale de ATPA | Importaciones bajo ATPA: 9,5 → 5,5 miles de millones (2010-2012) | economía | `crs-rs22548-atpa-atpdea`, `tlc-ee-uu-colombia-ustr-crs` | V |
| 26-ago-2012 | Acuerdo general que abre la mesa de La Habana; garantes Cuba y Noruega; acompañantes Venezuela y Chile (la fila de PA-X de esta fecha trae el campo de terceros vacío: los garantes constan en los acuerdos de 2016) | — | alianzas | `pax-peace-agreements-database` | V (fecha), P (garantes de 2012 en PA-X) |
| 29-may-2013 | La OCDE abre la adhesión | 23 comités revisaron a Colombia | fiscal, estado | `ocde-adhesion-colombia` | R |
| 16-may-2014 | Anuncio de incentivos por sustitución voluntaria (comunicado conjunto n.º 36 de La Habana) | Coca: 48.000 ha (2013) → récord en 2017 | ilegal, tierra | `prem-vargas-mejia-2023-anuncio-coca` | V |
| 29-may-2015 y 1-oct-2015 | Se suspende la aspersión aérea con glifosato (Resolución 0006 del Consejo Nacional de Estupefacientes del 29-may; orden de la ANLA el 1-oct; la fecha del 14-may, de prensa, no se halló en los documentos leídos) | — | ilegal | [ANLA](https://www.anla.gov.co/01_anla/index.php/noticias/670-la-anla-ordena-suspension-de-las-actividades-del-programa-de-erradicacion-de-cultivos-ilicitos-mediante-la-aspersion-aerea-con-glifosato) | V |
| ago-2015 | Venezuela cierra los puentes principales y declara estado de excepción por 60 días en municipios del estado Táchira (cinco o seis según la fuente; el texto de AP en Al Jazeera dice «seis estados», lo que es un error) | Unos 1.000 colombianos deportados | economía, sociedad | [Al Jazeera](https://www.aljazeera.com/news/2015/8/27/venezuela-and-colombia-hold-talks-over-border-dispute) | R |
| 4-feb-2016 | EE.UU. anuncia «Paz Colombia» | Más de 450 millones de USD propuestos; 391 en el presupuesto FY2017 | estado, territorio | [Casa Blanca](https://obamawhitehouse.archives.gov/the-press-office/2016/02/05/remarks-president-obama-and-president-santos-colombia-plan-colombia) | V |
| 23-jun y 24-nov-2016 | Acuerdos de cese y acuerdo final con Cuba y Noruega como garantes | — | alianzas | `pax-peace-agreements-database` | V |
| 2016-2020 | Éxodo venezolano: migración neta de 495.524 (2018) | Stock de migrantes: 145.504 (2015) → 1.932.807 (2020) | sociedad, economía | `wb-wdi-series-externas-colombia` | V |
| ene-2019 | Atentado a una escuela de policía y fin del diálogo con el ELN; Cuba, Noruega y Venezuela garantes | 22 cadetes muertos (cifra de Al Jazeera, no contrastada con otra fuente) | alianzas, territorio | [Inquirer](https://newsinfo.inquirer.net/1696190/colombia-eln-rebels-start-peace-talks-hoping-to-end-six-decades-of-war), [Al Jazeera](https://www.aljazeera.com/news/2022/10/4/colombia-and-eln-rebels-agree-to-restart-peace-talks-next-month) | R |
| 23-feb-2019 | Venezuela rompe relaciones con Colombia (Wikipedia: «On February 23, 2019, Maduro cut off diplomatic ties»); la fecha del cierre de la frontera no se confirmó | Exportaciones a Venezuela: 0,20 miles de millones (−97 % frente a 2008) | economía, territorio | `wits-comercio-bilateral-colombia` | V (cifra y ruptura), P (cierre de frontera) |
| 28-abr-2020 | Colombia, miembro 37 de la OCDE | — | fiscal, estado | `ocde-adhesion-colombia` | R |
| sep-2020 | El FMI aumenta la LCF | 12.267 millones de DEG (unos 17.200 millones de USD) | fiscal | `fmi-acuerdos-colombia` | R |
| 19-may-2021 y 1-jul-2021 | S&P y Fitch quitan el grado de inversión | S&P de BBB- a BB+ | fiscal, política | `calificaciones-soberanas-colombia-eventos` | R |
| 28-oct-2021 | La CPI cierra el examen con un acuerdo de cooperación | — | estado, política | `cpi-examen-preliminar-colombia` | V |
| fines de nov. e inicios de dic-2021 | EE.UU. retira a las FARC de la lista de organizaciones terroristas y designa a la Segunda Marquetalia y FARC-EP | — | territorio, alianzas | [CRS R43813](https://www.everycrsreport.com/reports/R43813.html) | V |
| sep-oct-2022 | Reapertura de la frontera al comercio | — | economía | [The World](https://theworld.org/stories/2022/10/03/colombia-and-venezuela-reopen-border-after-years-closure) | R |
| 21-nov-2022 | Se reinstala la mesa con el ELN en Caracas | Garantes: Cuba, Noruega, Venezuela; observadores Chile y España | alianzas | [Al Jazeera](https://www.aljazeera.com/news/2022/11/22/colombian-government-and-rebel-group-eln-resume-peace-talks) | R |
| 2023 | Coca y cocaína en récord; la AOD cae | 253.000 ha (+10 %), 2.664 t (+53 %); AOD 1.885 → 1.031 millones (−45 %) | ilegal, estado | `unodc-simci-coca-colombia`, `wb-wdi-series-externas-colombia` | V |
| 26-ene-2025 | EE.UU. amenaza con un arancel de 25 % por vuelos de deportados; se pausa el mismo día | 25 % | política, economía | `eventos-ee-uu-venezuela-2025-2026` | R |
| 14-may-2025 | Colombia se une a la Franja y la Ruta | China: 15,6 % del comercio total en 2024 | economía, política | [MercoPress](https://en.mercopress.com/2025/08/16/belt-and-road-initiative-colombia-and-china-sign-key-trade-deal), `crs-r48287-colombia-relaciones` | R |
| 26-jun-2025 | Moody's baja a Baa3 y S&P a BB | — | fiscal | `calificaciones-soberanas-colombia-eventos` | R |
| 15-sep-2025 | EE.UU. declara que Colombia «failed demonstrably» con exención | Primera vez en casi 30 años | política, estado | `crs-in12610-descertificacion-2025` | V |
| fin de sep-2025 | EE.UU. revoca la visa al presidente | — | política | `eventos-ee-uu-venezuela-2025-2026` | R |
| 1-oct-2025 | Colombia cancela la LCF | 6.133,5 millones de DEG | fiscal | `fmi-acuerdos-colombia` | V |
| oct-2025 | Sanciones de la OFAC al presidente, a su familia y a un ministro | Recorte de ayuda de unos 18 millones de USD [R] | política, estado | `eventos-ee-uu-venezuela-2025-2026` | R |
| 31-oct-2025 | Res. 2798: la Misión de la ONU se prorroga un año (que se haya quitado el seguimiento de la reforma rural NO se confirmó) | 13 votos a favor, ninguno en contra y 2 abstenciones (Rusia y EE.UU.; por síntesis de búsqueda) | alianzas, tierra | `onu-mision-verificacion-colombia` | R |
| 16-dic-2025 | Fitch baja a BB | — | fiscal | `calificaciones-soberanas-colombia-eventos` | V (Diario Financiero: «el martes») |
| 2025 | Cierre de USAID | Colombia pierde cerca del 70 % de sus fondos humanitarios [R] | estado, sociedad | `apc-colombia-aod-informes` | R |
| 3-ene-2026 | EE.UU. captura a Maduro (fecha contrastada en Wikipedia); Colombia refuerza la frontera | Hasta 30.000 soldados citados (no contrastado); refugiados esperados | territorio, sociedad | `eventos-ee-uu-venezuela-2025-2026` | V (fecha), R (soldados) |
| 8-abr-2026 | S&P baja a BB- | Segunda rebaja en menos de un año y perspectiva de negativa a estable; «nivel más bajo desde 1993» no está en la página leída de Vanguardia | fiscal | `calificaciones-soberanas-colombia-eventos` | V |
| 21-jun-2026 | Gana la segunda vuelta un candidato respaldado por Trump | 49,66 % frente a 48,70 % (12.960.166 y 12.708.312 votos; participación 63,6 %, Wikipedia) | política | `eventos-ee-uu-venezuela-2025-2026` | V |
| 28-ago-2026 | El gobierno de De la Espriella deroga la Resolución 6 de 2015 del Consejo Nacional de Estupefacientes, que suspendía la aspersión aérea con glifosato; no significa que las fumigaciones vuelvan de inmediato | — | ilegal, política | [El Colombiano](https://www.elcolombiano.com/inicio/gobierno-abelardo-de-la-espriella-norma-fumigacion-aerea-glifosato-BC40427996) | V |
| 16-sep-2026 | Nueva determinación: Colombia sigue en «failed demonstrably» con exención; Venezuela sale de esa lista | 52 millones de USD de FMF redirigidos a la región | política, estado | `eventos-ee-uu-venezuela-2025-2026` | V (Rio Times) |
| oct-2026 | Res. 2833 prorroga la misión hasta el 31-oct-2027 y la limita a la verificación central | Unánime (síntesis de búsqueda del comunicado de la ONU y del Security Council Report; fecha exacta de adopción no leída) | alianzas | `onu-mision-verificacion-colombia` | R |

## 5. Qué falta

1. **Serie anual de ayuda de EE.UU. por tipo, 1970-1999 y 2000-2019.** ForeignAssistance.gov responde con una página mínima sin descarga probada (su enlace /cd/colombia da 404), openICPSR respondía 403 y el Explorer de USAID ya no responde. Sin ella, `A_t` solo está completo para FY2020-FY2025 (CRS) y para la AOD neta del Banco Mundial.
2. **Datos municipales de la ayuda.** GODAD (1973-2020, nivel ADM2) y los archivos de AidData no se abrieron. Es la mejor opción para 1973-1990.
3. **Paquete de réplica de Dube y Naidu**: el directorio del NBER solo trae un anexo en PDF y un readme (el texto del documento de trabajo sí está en nber.org/system/files/working_papers/w20213/w20213.pdf).
4. **Certificación completa** (1987-2024): solo se fechan 1996, 1997, 2025 y 2026. Faltan los textos de las determinaciones.
5. **Aspersión por año** (hectáreas asperjadas): no se ubicó una serie.
6. **Efecto del cierre de frontera con Venezuela y de la caída del comercio**: no se halló estudio con identificación; solo series.
7. **Extradiciones**: la serie 1997-2021 está en una figura; falta el informe del Ministerio de Justicia.
8. **Calificadoras y FMI**: sin estudio de eventos sobre el diferencial; no se leyó la caja 1 del documento 2224 del Banco de España (la descarga dio error 400).
9. **China**: no se filtró Colombia en el GCDF 3.0 de AidData; la base de préstamos chinos de la Universidad de Boston e Inter-American Dialogue quedó archivada y su enlace da 404; AEI da 403. Lo que sí hay: comercio (WITS) y el metro de Bogotá.
10. **OCDE**: no se leyó ningún documento de la OCDE (error de certificado y 403); no hay estimación del efecto.
11. **GTD**: start.umd.edu rechazó el certificado desde este equipo; cobertura 1970-2020 solo por extracto.
12. **Garantes**: no hay estimación de su efecto sobre la probabilidad de acuerdo; la variable existe (PA-X) pero falta codificarla.
13. **Carteles extranjeros, redes religiosas, ONG y plataformas**: relatos, sin medición de efectos. Latinobarómetro y LAPOP no se descargaron.
14. **Misión de la ONU**: la resolución 2261 de 2016, la 2798 de 2025 y la 2833 de 2026 no se leyeron en su texto; no hay estudio de su efecto sobre violencia.
15. **Comercio bilateral por producto, 1962-1990**: el Harvard Atlas (SITC, doi:10.7910/DVN/H8SFD2) trae archivos país-país-producto por década desde 1962 (631 MB para 1970-1979 y 714 MB para 1980-1989); no se descargaron.

## 6. Cómo se hizo y límites

- Cada URL del catálogo se probó con curl (80 enlaces; el verificador repitió la prueba con GET sobre 98 URL: ver «Verificación»). Con HEAD varios responden mal (la API de proyectos del Banco Mundial y la de Finances One dan 404, el volcado del BID 403 y la API de WITS 405, pero todos sirven con GET). Donde curl falló, la ficha se leyó con WebFetch (GAO y FMI) y se marcó `solo_pagina` o `pendiente`.
- Se descargaron y leyeron muestras: UCDP ESD, PA-X, COW, WITS (6 series), 9 indicadores del Banco Mundial, API de proyectos del Banco Mundial (308), BID (28.204 filas), AidData AIMS, CRS R48287, Dube y Naidu, Mejía y Restrepo, Mejía-Restrepo-Rozo, Mejía-Prem-Vargas, Rojas Contreras y Edmonds-Poli y Shirk. Los PDF se leyeron con un extractor de texto propio; el cuadro I de Dube y Naidu se contrastó con el texto, no con la tabla.
- Los cálculos propios están marcados [P]: decaimiento de la migración (0,21), caída de exportaciones a Venezuela (0,73; 0,59; 0,37), caída de la AOD (−45 %) y ajuste de Bass.
- Fechas de prensa y comunicados de las agencias de calificación no se contrastaron con documentos oficiales.
- Muestras descargadas, solo en la carpeta de descargas del agente; nada en el repositorio salvo esta nota y el catálogo.

## Verificación

Verificador adversarial «verif-F18» · 5-dic-2026 · descargas en `trabajo-local/choques/verif-F18/` (nada en el repositorio salvo esta nota y el catálogo). Resultado general: la nota resiste; ninguna fuente de datos ni de estudio resultó inexistente. Se corrigieron cifras, fechas y enlaces (en la nota y en `F18.json`) y varias afirmaciones siguen sin contrastar (sección 4).

### 1. Enlaces (98 URL únicas: 80 del catálogo y 18 solo en el texto)

Se probó cada URL con GET (cabecera y descarga parcial o completa), no solo con HEAD. El HEAD da falsos negativos: la API de proyectos del Banco Mundial y la de Finances One dan 404, el volcado del BID 403 y la API de WITS 405, y todas sirven con GET; en sentido contrario, Papers Past da 200 a HEAD y un desafío anti-robots a GET.

- **84 de 98 entregan contenido real.** De los 80 del catálogo, 69.
- **14 no sirven lo que dicen:**
  - `foreignassistance.gov/cd/colombia`: **404** (enlace roto; era el `url` de la ficha). La raíz y `/data` responden 200 con una página mínima sin descarga visible.
  - 403 a curl: `gao.gov/products/gao-09-71`, `t4.oecd.org` (PDF), `imf.org` (el comunicado sí se lee con WebFetch), y, solo en el texto, `presidency.ucsb.edu` y `newsinfo.inquirer.net`.
  - Error de certificado: `search.oecd.org` y `start.umd.edu/gtd`.
  - Desafío anti-robots con HTTP 200: `press.un.org/en/2025/sc16209`, la página del FCL del Banco de la República, el comunicado de la CPI (la página `icc-cpi.int/colombia` sí abre) y, solo en el texto, Papers Past.
  - `openknowledge.worldbank.org/bitstreams/.../download` devuelve una página HTML de 2,4 KB, no el PDF (ficha `ibanez-bahar-rozo-regularizacion`).
  - La página `dataverse.harvard.edu/dataverse/atlas` responde 202 sin cuerpo (la API de Dataverse sí funciona).
- Los «403» de Kroc y de ForeignAssistance.gov que decía la nota no se reproducen con GET: Kroc responde 200 (85 KB).

### 2. Muestras de las cinco fuentes de datos principales

| Fuente | Qué se descargó y se leyó | Variables, años y unidad | Veredicto |
|---|---|---|---|
| `ucdp-esd-apoyo-externo` | xlsx de 672 KB: 2.272 filas, 84 de Colombia | Las 19 variables listadas existen; díada-año, 1975-2017. Cuba-FARC 1975-1984 (10 años), FARC con Cuba y EE.UU. 1991-2012 (15 años codificados), ELN con EE.UU. solo (9 años), 2013 con Venezuela: todo coincide | Correcto, salvo el M-19: Cuba y Nicaragua juntos solo en 1979 y 1982-1984 (1981 solo Nicaragua; sin fila en 1980 ni 1987). Corregido |
| `pax-peace-agreements-database` | CSV de 3,6 MB: 2.257 filas, 240 de Colombia | `Con`, `PP`, `Agt`, `Dat`, `ThrdPart`… existen; acuerdo-texto, 1990-03-09 a 2025-12-05. Garantes de 2016 (Cuba, Noruega; acompañantes Venezuela, Chile) y de 2022 (Cuba, Noruega, Venezuela) coinciden | Correcto. Trampa: `ThrdPart` está **vacío** en el Acuerdo General de 2012-08-26, y no hay fila del 21-nov-2022 |
| `wits-comercio-bilateral-colombia` | 6 series JSON (VEN, CHN, USA; XPRT y MPRT) | Miles de USD, anual, 1991-2023. Exportaciones a Venezuela: 6,09 (2008), 1,42 (2010), 2,56 (2012), 1,06 (2015), 0,20 (2019), 0,67 (2023) miles de millones; China 0,36 a 18,70; EE.UU. 6,63 a 14,11 | Correcto. λ de 2016-2019 es 0,38, no 0,37 (corregido); 0,73 y 0,59 coinciden |
| `wb-wdi-series-externas-colombia` | 6 indicadores re-descargados | AOD (1960-2023), existencias de migrantes (8 observaciones, 1990-2024), migración neta (pico 495.524 en 2018), IED, gasto militar, remesas: todos coinciden. λ = 0,209 y vida media 3,3 años recalculados | Correcto, salvo «multiplica por 21 en cinco años»: es ×13,3 entre 2015 y 2020 y ×21 hasta 2024 (corregido) |
| `wb-projects-api-colombia`, `idb-projects-dataset`, `cow-trade-4-0` | API de 308 proyectos; CSV de 17,5 MB (1.519 filas de Colombia); zip de 12,4 MB | BM: totales y DPL por año coinciden (52 proyectos sin fecha). BID: 37.675 millones y 8 totales anuales coinciden. COW: flow1 = importaciones de A desde B, millones de USD corrientes, 1870-2014; valores de 1970 y 1990 coinciden | Correcto, con dos precisiones: los totales del BID **no son préstamos de política** (solo 0, 500, 850 y 1.118 millones en 1999, 2009, 2020 y 2021 lo son) y `countrycode_exact` sí funciona con GET |

También se abrieron: AIMS de AidData (665 proyectos geocodificados, 2.981 ubicaciones, 638 transacciones de 1994 a 2013 por 849 millones), la API del Harvard Atlas (archivos por década desde 1962, útil para 1970-1990), la página del GCDF 3.0 (20.985 proyectos, 2000-2021) y el PDF de Migración Colombia (2.811.570 al 31-ago-2024).

### 3. Parámetros de los estudios, contra el texto

- **Confirmados en el texto:** Dube y Naidu (0,150 con e.e. 0,060; media 0,103; ayuda +92 % anual 1988-2005; sin efecto en guerrillas; se añade el VI 0,315). Mejía y Restrepo (3.800 y 6.900 millones; 163.000 y 3.700 USD por kg; 14,4 %). Mejía, Restrepo y Rozo (0,02-0,065; 15,4 ha; 462.000 USD por kg). Mejía, Prem y Vargas (163.000, 80.000, 48.000, 77 y 56 municipios; anuncio del 16-may-2014). Rojas Contreras (580 %). Edmonds-Poli y Shirk (207 y 208 en 2008; 2.789 extradiciones). CRS R48287 (cuadro 1, 453,1 millones), CRS RS22548 (9,5 y 5,5 miles de millones), CRS IN12610. Pew, Reuters Institute y DataReportal.
- **Resueltos:** la unidad de las elasticidades de Mejía y Restrepo sí está en el texto («1 % más de recursos baja 0,007 % o 0,296 % la cocaína que llega a consumidores»). La versión publicada de Mejía, Restrepo y Rozo da 0,022-0,03 (resumen de RePEc). Caruso y otros (−10 puntos, resumen) y Peñaloza-Pacheco (−0,4 %, resumen) están en los resúmenes, no en el texto completo.
- **Precisión:** el 580 % de Rojas Contreras vale solo para bienes bajo contingentes arancelarios, medido en kilos.
- **Ajuste de Bass del flujo migratorio:** recalculado, da p = 0,12, q = 0,38, M = 2,33 millones y error de 92.600 personas por año (la nota decía q = 0,40; corregido).
- **No confirmado:** en los informes de APC no aparecen «1.032 millones por año en 2018-2021» ni «609 en 2015-2017» (el resumen dice −1 % en 2024 y el cuerpo −15,1 %).

### 4. Eventos contra una segunda fuente

- **Confirmados (fecha y magnitud):** el 23-mar-1981 (Wikipedia), Galán (18-ago-1989), cumbre de Cartagena (15-feb-1990) y 476 millones de 1991 (CSM), la visa del 11-jul-1996 (Spokesman-Review), el drawdown de 40,5 millones (NSArchive), el Acto Legislativo 01 del 16-dic-1997 (JEP), Plan Colombia de 1.300 millones, el SAF del 20-dic-1999, ATPA y ATPDEA (CRS), la CPI (ICC), la ruptura con Venezuela del 23-feb-2019, la mesa con el ELN del 21-nov-2022 con garantes y observadores (Al Jazeera), la declaración de «failed demonstrably» del 15-sep-2025 y la del 16-sep-2026 (CRS, Rio Times), la cancelación de la LCF el 1-oct-2025 (FMI), Fitch el 16-dic-2025 y S&P el 8-abr-2026 (prensa), la segunda vuelta del 21-jun-2026, la captura de Maduro el 3-ene-2026 y la derogatoria de la Resolución 6 de 2015.
- **Corregidos:**
  - SAF de 1999: unos 2,7 miles de millones de USD (no 2,44).
  - La Constitución se promulgó el 7-jul-1991 (PA-X usa 1-jul).
  - La suspensión del glifosato consta en la Resolución 0006 del 29-may-2015 (no se halló el 14-may).
  - El estado de excepción de 2015 fue en municipios de Táchira (el texto de AP dice «seis estados»).
  - Ecuador restableció plenamente las relaciones el 26-nov-2010.
  - La derogatoria del glifosato fue el 28-ago-2026.
  - La resolución 2798 no consta que haya quitado la reforma rural (votos 13 a favor y 2 abstenciones de Rusia y EE.UU.).
  - El anuncio del 2014 fue el 16-may.
  - Los garantes de 2012 no salen del campo de PA-X.
- **Sin contrastar:** las fechas de las descertificaciones del 1-mar-1996 y 28-feb-1997 (Portafolio), la exención de 1996, el 11-may-2009 y los accesos de la LCF de 2016-2022, las fechas de la OCDE (29-may-2013 y 28-abr-2020), el «programa de cinco años cercano a 2.000 millones» de 1989-1990, el cierre de la frontera de 2019, 22 cadetes en 2019, 30.000 soldados y la caída del 70 % de fondos humanitarios.

### 5. Fichas del catálogo corregidas

`ucdp-esd-apoyo-externo`, `cow-trade-4-0`, `harvard-atlas-comercio-sitc` (cobertura 1962-2024 y unidad), `wb-wdi-series-externas-colombia`, `wb-projects-api-colombia`, `idb-projects-dataset`, `foreignassistance-gov-datos` (url), `fmi-acuerdos-colombia`, `onu-mision-verificacion-colombia`, `calificaciones-soberanas-colombia-eventos`, `crs-in12610-descertificacion-2025`, `apc-colombia-aod-informes`, `kroc-pam-colombia`, `prem-vargas-mejia-2023-anuncio-coca`, `mejia-restrepo-2008-plan-colombia`, `mejia-restrepo-rozo-2017-aspersion`, `dube-naidu-2015-ayuda-militar`, `caruso-et-al-2021-migracion-salarios` y otras 12 fichas con la unidad `evento-georreferenciado` mal aplicada a documentos, préstamos y comunicados, que pasó a `evento`, `operación`, `proyecto`, `informe` o `estudio de caso` (quedan con esa unidad solo AIMS y GTD).

### 6. Límites y estado del JSON

- La búsqueda web se agotó durante la verificación: las fechas de OCDE, calificadoras, FMI de 2009 y la votación de la resolución 2833 quedan por prensa o por síntesis de búsqueda.
- No se leyó ningún texto de OCDE, GAO, START ni Portafolio.
- `datos/catalogo/F18.json` parsea (48 entradas, esquema del encargo completo, sin caracteres de reemplazo). Estados: 30 accesible, 16 solo_pagina, 2 pendiente, 0 no_encontrado.
