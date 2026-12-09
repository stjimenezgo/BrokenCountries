# F19 · Choque «movimientos e ideas»

> Etiqueta `choque-F19` · 5-dic-2026 · Catálogo: `datos/catalogo/F19.json` (61 entradas tras la verificación: 41 accesibles, 19 solo con página y 1 con registro). Los identificadores entre paréntesis son los del catálogo.

## 1. Qué existe y la columna vertebral

**Resumen.** Colombia tiene una medición excepcional de la protesta (el CINEP, desde 1975), buenos datos de votos y consultas, tres encuestas de valores con series largas y una literatura internacional de difusión con parámetros. Lo que no existe es un parámetro **estimado con datos colombianos** para cuánto se contagia una idea o una movilización. Todo lo de §3 es, o un ancla internacional, o un ajuste propio e indicativo.

**Columna vertebral (6 fuentes).**

| # | Fuente | Para qué sirve | Uso |
|---|---|---|---|
| 1 | CINEP, Base de Datos de Luchas Sociales 1975-2019, con el libro *Cuando la copa se rebosa* y el informe de 2013 (`f19-cinep-bdls-luchas-sociales`, `cinep-copa-se-rebosa-2019`, `cinep-informe-luchas-2013`) | Intensidad, motivos, actores y repertorio de la protesta por quinquenio; 1.027 luchas en 2013, el máximo anual. La serie **anual** 1948-2016 de esas luchas está en el paquete de replicación de Díaz Pabón (`diaz-pabon-protesta-conflicto-replicacion`, DATACOL) | calibración y validación |
| 2 | Votos y consultas: histórico de consultas populares (`registraduria-historico-consultas-populares`), Senado y Cámara 2018 por mesa (`datos-gov-co-senado-2018-mesas`, `datos-gov-co-camara-2018-mesas`), plebiscito por municipio (`hdx-plebiscito-2016-municipal`), CEDE 1958-2023 (`cede-resultados-electorales-colombia-1958-2023`) y Lijphart 1974-1990 (`lijphart-camara-colombia-1974-1990`) | Cómo se traduce una idea en voto o en veto local, y votos de partidos nuevos por municipio | calibración y validación |
| 3 | Valores y confianza: WVS (`wvs-colombia-olas-1998-2012`), LAPOP (`f19-lapop-americasbarometer`), DANE ECP (`f19-dane-ecp-cultura-politica`), Latinobarómetro (`latinobarometro-colombia`) | Cambio de actitudes por cohorte y caída de la confianza tras 2019-2021 | calibración y parámetro |
| 4 | Tecnología: Banco Mundial WDI de internet y celular (`worldbank-wdi-internet-celulares-colombia`) | Entrada del choque tecnológico y ajuste de Bass | entrada y parámetro |
| 5 | Difusión con parámetros: González-Bailón 2011 (umbrales de protesta), Centola 2010 y 2018, Enikolopov 2020, Manacorda-Tesei 2020, Bass 1969 y Sultan-Farley-Lehmann 1990 | Forma y tamaño de los mecanismos de contagio | parámetro y estructura |
| 6 | Sentencias y balances de eventos: SU-095/2018, C-055/2022, SU-214/2016, T-361/2017 y las cifras de 2019-2021 | Respuesta institucional y magnitud de los choques | estructura y validación |

**Hallazgos de la búsqueda (cifras calculadas por el autor a partir de los tableros del CINEP, `scripts-F19/cinep_motivos.py`).**

| Periodo | Luchas | Por año | Paro | Movilización | Ambientales | Pliegos laborales | Derechos | Tierra y vivienda |
|---|---|---|---|---|---|---|---|---|
| 1975-80 | 3.015 | 503 | 41 % | 27 % | 1,2 % | 11,5 % | 6,7 % | 16,0 % |
| 1981-85 | 2.382 | 476 | 38 % | 21 % | 1,7 % | 10,6 % | 6,6 % | 30,9 % |
| 1986-90 | 2.418 | 484 | 44 % | 19 % | 1,3 % | 7,7 % | 18,7 % | 25,9 % |
| 1991-95 | 1.808 | 362 | 43 % | 32 % | 1,7 % | 11,1 % | 18,0 % | 10,5 % |
| 1996-2000 | 2.480 | 496 | 38 % | 40 % | 1,8 % | 5,0 % | 23,7 % | 2,9 % |
| 2001-05 | 2.696 | 539 | 16 % | 56 % | 2,1 % | 2,2 % | 30,5 % | 3,0 % |
| 2006-10 | 3.839 | 768 | 11 % | 58 % | 3,7 % | 2,4 % | 22,7 % | 4,4 % |
| 2011-15 | 4.687 | 937 | 11 % | 55 % | 7,1 % | 2,3 % | 13,8 % | 6,0 % |
| 2016-19 | 2.775 | 694 | 13 % | 64 % | 6,9 % | 2,5 % | 14,1 % | 3,5 % |

Lectura:
- El ciclo de protesta tiene piso en 1991-95 y pico en 2011-15 (razón de 2,6). El libro del CINEP da 22.988 luchas en 1975-2015; la suma de los tableros da 23.325 (1,4 % más, versiones distintas).
- Las ideas cambian el **motivo** y el **repertorio** antes que el volumen: lo ambiental pasa de 1,2 % a 7 %, lo laboral de 11,5 % a 2 %, y el paro de 41 % a 11 % mientras la movilización pasa de 27 % a 55-64 %. Esa deriva es la señal observable del cambio de marcos.
- Una base internacional (Mass Mobilization, Clark y Regan) trae **141** eventos de Colombia en 1990-2020, menos del 1 % de lo que ve el CINEP (unas 18.800 luchas en 1990-2019). No sirve para Colombia.
- La serie **anual** de luchas (DATACOL, 69 años, 1948-2016) reproduce los tableros del CINEP con diferencias de 0 a 6 % por quinquenio; 1970-74: 177, 539, 196, 176 y 295; pico de 1975: 800 (Archila cita 797). Un AR(1) sobre el logaritmo da ρ ≈ 0,86 (error estándar 0,09) en 1976-2016: es indicativo y sobrestima la persistencia porque la serie crece (cálculo del verificador).
- Valores: «nunca se justifica la homosexualidad» cae de 62,6 % (1998) a 45,6 % (2005) y se queda en 45,5 % (2012); el aborto se mantiene (72,3 % y 73,8 %). No es una curva suave: son escalones. LAPOP 2023: aprueban el derecho a protestar 53 % de los jóvenes y 44 % de los mayores de 29; aprueban que feministas protesten 55 % y 42 %.
- Confianza: en la ECP, «mucha confianza» en las Fuerzas Militares cae de 37,1 % (2019) a 26,8 % (2021) y 24,9 % (2023).

## 2. Por qué canal entra el choque en cada motor

Convención: **variable que mueve** → evidencia. Las ecuaciones están en §3.

| Motor | Cómo entra el choque | Evidencia (con fuente) |
|---|---|---|
| economía | La movilización destruye producción por bloqueos y cambia la inversión en sectores disputados (minería, petróleo) | Anif: los paros de 2013 costaron COP 1,8 billones, 0,4 % del PIB (en `cinep-informe-luchas-2013`). Fedesarrollo: el paro de mayo de 2021 costó COP 4,8 a 6,1 billones, del orden de 0,5-0,6 % del PIB anual (`lafm-fedesarrollo-costo-paro-2021`; el porcentaje es cálculo propio sobre un PIB de unos COP 1.000 billones, porque la nota no lo da; la nota de La República de 10,2 billones = 1,02 % no se reverificó). Manacorda-Tesei: el celular solo moviliza en recesiones. **No se halló** un estudio econométrico del efecto de las consultas sobre la inversión minera; solo prensa sin método |
| fiscal | Veto de la calle sobre proyectos de impuestos o de gasto | La reforma tributaria se retiró 4 días después de empezar el paro (28-abr → 2-may-2021) y el ministro renunció el 3-may (`cnn-retiro-reforma-tributaria-2021`). La reforma de la Ley 30 se anunció retirada (con condiciones) el 9-nov-2011 y la Comisión Sexta de la Cámara aprobó el retiro el 16-nov-2011, tras más de un mes de paro universitario (Vanguardia; Wikipedia). Pendiente: efecto en la calificación (no se verificó) |
| estado | Pérdida de legitimidad y de confianza; respuesta jurídica que recentraliza | Confianza en Fuerzas Militares: 37,1 → 26,8 → 24,9 % (ECP). La SU-095/2018 pasó la decisión sobre el subsuelo a la Nación y cerró las consultas como veto local. En 2011-15 el blanco principal de la protesta fue el ejecutivo municipal (1.279 luchas) antes que el nacional (783): el choque se descarga sobre la capacidad territorial |
| territorio | La protesta civil cambia el costo de los armados en un municipio | Moreno León (2021): 4.106 protestas contra actores armados en 714 de 1.120 municipios, 19,9 % de todas las manifestaciones de 1988-2010; Moreno León (2017) liga esa protesta con la violencia. En el CINEP 2011-15 los grupos armados fueron el adversario de 236 luchas (5 %) |
| ilegal | Las economías ilegales disparan movilización campesina que negocia con el Estado | Marchas cocaleras de 1996 contra la fumigación (entre 50.000 y más de 200.000 personas según la fuente) y bloqueo del Catatumbo de 52 días en 2013 (CINEP 2014), con 4 muertos en los desbloqueos |
| tierra | La tierra pasa de ser el motivo dominante a uno secundario | ANUC: 645 episodios de tomas en 1971 (`lasillavacia-tomas-de-tierra-zamosc-1971`); tierra y vivienda es el 30,9 % de las luchas en 1981-85 y el 2,9 % en 1996-2000 (CINEP) |
| política | Ideas y movimientos se vuelven votos, partidos y consultas | Senado 2018: Alianza Verde 1,30 millones, Polo 0,71, Lista de la Decencia (ASI, UP, MAIS) 0,51, MIRA 0,49, Colombia Justa Libres 0,45, FARC 0,055 (suma por partido de `datos-gov-co-senado-2018-mesas`). Pacto Histórico: 2.692.999 votos al Senado en 2022 y 19 curules en el preconteo (el escrutinio nacional da 2.880.254 y 20 curules, según Wikipedia). Consulta anticorrupción: 11.674.951 votos (32,06 %) frente a un umbral de 33 %. Plebiscito: participación de 37,43 %. **No se halló** un estudio colombiano que mida el efecto de la protesta sobre el voto |
| sociedad | Reclutamiento y ciclo de protesta | CINEP: ver tabla de §1. Convocantes LGBTI: 0 hasta 1990, 3 en 1996-2000, 20 en 2011-15 |
| medios | La tecnología baja el costo de coordinar y acelera el contagio | La marcha del 4-feb-2008 contra las FARC nació de un grupo de Facebook (grupo creado el 4-ene-2008; más de 10.000 miembros en menos de 3 días según Wikipedia y unos 250.000 en pocos días según Semana; asistencia estimada entre cientos de miles y 12 millones, sin conteo oficial). Internet pasa de 2,2 % (2000) a 36,5 % (2010) y 77,3 % (2023). El corpus del paro de 2021 tiene 1.215.646 tuits (`said-hung-2023-twitter-paro-2021`). Enikolopov: +10 % de penetración de VK → +4,6 % de probabilidad de protesta y +19 % de manifestantes |
| religión | Un marco moral convierte una agenda de género en voto de iglesia | Beltrán y Creely (2018): «ideología de género» como rótulo de las insatisfacciones sociales y convergencia entre la derecha y los evangélicos en el No. Cartillas escolares de agosto de 2016 como detonante (El Tiempo). Votos de MIRA y Colombia Justa Libres en 2018 (arriba). Centola 2010: los grupos agrupados (iglesias, barrios) difunden más (54 % frente a 38 %) |
| opinión | Cambio de actitudes por cohorte y por evento; sorpresa de las encuestas | WVS, LAPOP y ECP (§1). Plebiscito: las ocho encuestas previas daban 54-72 % al Sí y salió 49,78 % (`plebiscito-2016-resultados-nacionales`) |
| alianzas | Los movimientos se juntan con partidos, centrales y, en 2016, con iglesias | El paro de 1977 lo convocaron la CSTC y la CGT, con la adhesión de las demás centrales y de organizaciones del campo y la ciudad (Archila 2016). Lista de la Decencia: coalición ASI-UP-MAIS (512.572 votos en 2018). Matanock y García-Sánchez (2017): el plebiscito amplificó las divisiones de las élites |
| externo | Ideas, plataformas y ayuda que llegan de fuera | Moreno León (2021): la ayuda extranjera canalizada por ONG es una de las tres condiciones de la protesta contra armados. Beltrán y Creely: el rótulo «género» se liga a la modernidad, el colonialismo y la industria del desarrollo. Said-Hung: usuarios de varios países se coordinan en torno a #SOSColombia |

## 3. Modelo de difusión y parámetros

Cuatro artificios que se acoplan. Todos están definidos para un municipio *m* y un tema *k* (paz, aborto, ambiente, corrupción, orden).

**3.1 Ideas: Bass con techo móvil y relevo de cohortes.**

```
dA/dt = ( p + q · A / M ) · ( M − A )  +  c · ΔCohorte
p = p0 + β_med · Digital_t + β_ev · Evento_t        (medios y eventos)
q = q0 · Agrupamiento_m                             (iglesias, barrios, universidades)
M = M0 + γ · Norma_t                                (una sentencia o ley mueve el techo)
```

- A es la fracción que adopta la idea. En Bass (1969) p es la influencia externa, q la imitación y M el techo.
- Ancla genérica: p = 0,03 y q = 0,38 (meta-análisis de 213 aplicaciones de 15 artículos; valor tomado de fuentes secundarias. Wikipedia atribuye esos promedios a Mahajan, Muller y Bass, 1995, y otro texto secundario a Sultan et al.; la atribución no se pudo confirmar en el artículo de 1990).
- Ajuste propio a los usuarios de internet de Colombia 1994-2024 (Banco Mundial): **p ≈ 0,004; q ≈ 0,24; M ≈ 78 %** (error de 2,1 puntos; pico hacia 2011; el 79,3 % observado en 2024 ya supera el techo de 78 %, así que M queda subestimado). La innovación externa es mucho menor que la genérica porque la oferta limitaba la adopción; q es menor que 0,38. Es indicativo y sin intervalos.
- Para actitudes, WVS muestra escalones y no una curva: A = 37,4 % en 1998, 54,4 % en 2005 y 54,5 % en 2012 («se justifica al menos algo» la homosexualidad). Por eso M se mueve con eventos y las cohortes entran aparte: la brecha de LAPOP 2023 entre jóvenes y mayores es de 9 a 13 puntos.

**3.2 Movilización: umbral de Granovetter con contagio complejo.**

```
i participa  ⇔  f_i,t ≥ θ_i − φ·Agravio_t − ψ·Digital_t·Agravio_t − ω·Oportunidad_t
Pr(protesta en m, t) = σ( β0 + β1·Agravio + β2·Digital + β3·Agravio·Digital + β4·Oportunidad + β5·Pr_{m,t−1} )
```

- f_i,t es la fracción de contactos de *i* ya activos. Granovetter (1978) muestra que la cascada depende de toda la distribución de umbrales y no del promedio.
- **θ**: en 87.569 usuarios y 581.750 mensajes del 15M español, la distribución es aproximadamente uniforme entre 0 y 1, con picos en 0 y en 0,5 (González-Bailón 2011). Es la única estimación empírica de umbrales de protesta hallada.
- **Contagio complejo**: se necesita más de un contacto; no cruza lazos largos y débiles (Centola y Macy 2007). Centola 2010: adopción de 54 % en redes agrupadas frente a 38 % en redes de lazos largos, y cuatro veces más rápida.
- **ψ·Digital·Agravio**: Manacorda-Tesei (2020) halla que el celular moviliza solo en recesiones, que es exactamente el término de interacción. Enikolopov (2020): un aumento de 10 % en la penetración de la red social sube 4,6 % la probabilidad de protesta y 19 % el número de manifestantes (elasticidades de 0,46 y 1,9).
- Watts (2002): hay cascadas globales raras en dos regímenes (limitado por la conectividad y limitado por la estabilidad local); el umbral típico y el grado medio son los dos parámetros a calibrar, sin valor colombiano.

**3.3 Ciclo de protesta y oportunidad política (Tarrow).**

```
I_t = ρ · I_{t−1} + a · Oportunidad_t + b · Agravio_t − c · Represión_t + ε_t
Oportunidad_t = f( v2csprtcpt, v2cscnsult, v2csreprss, fragmentación del Congreso, élites divididas )
```

- I_t es la intensidad (luchas por año). Con los quinquenios del CINEP el piso es 362 por año (1991-95) y el pico 937 (2011-15). **ρ no se puede estimar con quinquenios**, pero la serie anual 1948-2016 del paquete de Díaz Pabón sí lo permite: un AR(1) sobre el logaritmo de las luchas da ρ ≈ 0,86 (error estándar 0,09; 1976-2016), sin controles y sobrestimado por la tendencia (cálculo del verificador). Falta la serie evento a evento.
- Oportunidad se construye con los indicadores de sociedad civil de V-Dem v15 (`vdem-sociedad-civil-v15`) y el marco de Meyer y Minkoff (2004).
- Referencia de umbral internacional: la regla del 3,5 % de Chenoweth (tendencia, no ley; sin campañas colombianas no violentas posteriores a 1958 en NAVCO). El 21-nov-2019 las autoridades contaron unas 207.000 personas, **0,4 %** de la población: Colombia nunca llegó cerca.
- Masa crítica de una minoría comprometida: 25 % (Centola et al. 2018, laboratorio).

**3.4 Opinión con confianza acotada.**

```
si |x_i − x_j| < d :   x_i ← x_i + μ · ( x_j − x_i )          (Deffuant)
x_i ← promedio{ x_j : |x_i − x_j| ≤ ε }                        (Hegselmann-Krause)
```

- Genera polarización cuando *d* o ε son pequeños: sirve para el plebiscito (marcos «paz» y «género» en ejes distintos que se acoplan) y para la polarización de 2021. **Los valores de d, μ y ε no están estimados para Colombia: pendiente** (Chacoma y Zanette 2015 ajustan con experimentos; no se extrajeron valores).

**3.5 Del movimiento a la política pública.**

```
Pr(reforma retirada o cambiada) = σ( α + κ · ln(S_t / S*) + λ · DivisiónÉlites_t − ν · Represión_t )
```

- Casos con retiro: reforma de la Ley 30 (anunciada el 9-nov-2011, aprobada su retirada el 16-nov) y reforma tributaria (2-may-2021, a los 4 días). Caso con respuesta contraria: SU-095/2018, que centralizó la decisión del subsuelo. Con dos casos no hay estimación; Amenta et al. (2010) es la guía cualitativa. **κ, λ y ν: pendientes.**

**3.6 Tabla de parámetros y su estatus.**

| Parámetro | Valor | Estatus |
|---|---|---|
| p, q genéricos de Bass | 0,03; 0,38 | ancla internacional, fuente secundaria |
| p, q, M de internet en Colombia | 0,004; 0,24; 78 % | ajuste propio, indicativo |
| Umbral de movilización θ | uniforme (0,1) con picos en 0 y 0,5 | estimado en España 2011, no en Colombia |
| Adopción en red agrupada frente a aleatoria | 54 % frente a 38 % | experimento, MIT News sobre Science 2010 |
| Masa crítica | 25 % | laboratorio, Science 2018 |
| Regla de Chenoweth | 3,5 % | tendencia internacional; el máximo colombiano fue 0,4 % |
| Elasticidad de la protesta a la red social | +4,6 % (probabilidad) y +19 % (manifestantes) por +10 % de penetración | Rusia 2011 |
| Brecha de cohorte en la aprobación de la protesta | 9 puntos (53 % frente a 44 %) | LAPOP 2023, Colombia |
| Cambio de actitud, homosexualidad | −17 puntos en 1998-2005 y 0 en 2005-2012 | WVS, muestra sin ponderar |
| Participación frente a umbral de la consulta | Cajamarca 38,6 % (umbral 33,3 %); anticorrupción 32,06 % (umbral 33 %); plebiscito 37,43 % | Registraduría y fuente secundaria |
| Persistencia ρ del ciclo de protesta | ≈ 0,86 (error estándar 0,09) | AR(1) sobre la serie anual del CINEP 1976-2016 (paquete Díaz Pabón); indicativo, sesgado al alza por la tendencia |
| d, μ, ε, κ, λ, ν, φ, ψ, ω | sin valor | **pendiente de estimar con datos colombianos** |

## 4. Eventos de movimientos e ideas, 1970-2026

| Fecha | Evento | Magnitud | Canal | Fuente |
|---|---|---|---|---|
| 1971 | Tomas de tierras de la ANUC (la respuesta fue el Pacto de Chicoral de enero de 1972, que cita el mismo artículo de La Silla Vacía; el dato de 645 es de Zamosc, de segunda mano) | 645 episodios en 1971 | tierra, política | `lasillavacia-tomas-de-tierra-zamosc-1971` |
| 1975-1980 | Línea base: sindicatos y estudiantes | 3.015 luchas (503 al año); paro = 41 % del repertorio | sociedad | `f19-cinep-bdls-luchas-sociales` |
| 14-sep-1977 | Paro cívico nacional (CSTC y CGT, con adhesión de las demás centrales) | 19 muertos y casi 3.500 detenidos según Archila (2016); 10 muertos y toque de queda en Bogotá según El Tiempo | sociedad, estado, política | Archila 2016 (`archila-2016-paro-civico-1977`); El Tiempo |
| 1981-1990 | Tierra y vivienda, y luego derechos | tierra y vivienda 30,9 % en 1981-85; derechos 18,7 % en 1986-90 | tierra, opinión | CINEP |
| 11-mar-1990 | Séptima papeleta (estudiantes) | 2.235.493 votos a favor (95 %) según Wikipedia, de unos 7,6 millones de votantes (55,5 % de 13,8 millones de inscritos; cálculo del verificador); conteo no oficial de los estudiantes | política, opinión | Noticias RCN; Wikipedia |
| jul-sep 1996 | Marchas cocaleras en Guaviare, Putumayo, Caquetá y Baja Bota | entre 50.000 y más de 200.000 personas según la fuente | ilegal, territorio, estado | Semana; CES Coimbra |
| 26-oct-1997 | Mandato Ciudadano por la Paz | 9,8 millones de votos según Wikipedia (9.813.996; 91,5 % por el Sí) y «más de diez millones» según los promotores y la Ley 418 de 1997 (citada en una búsqueda); voto simbólico | opinión, sociedad | ESAP (repositorio CDIM); Wikipedia |
| 4-feb-2008 | Marcha contra las FARC convocada por Facebook | cientos de miles (IPS) a 12 millones (El Colombiano); sin conteo oficial | medios, opinión | IPS; El Colombiano; Wikipedia |
| 25-feb-2011 | Marcha por el agua y Santurbán en Bucaramanga contra el proyecto Angostura (Greystar) | más de 40.000 personas según Rebelión (15-mar-2012; la cifra de 30.000 de Semana no se halló); Greystar intentó retirar su solicitud en marzo y el Ministerio de Ambiente la negó con la Resolución 1015 de 2011 (31-may-2011), unos tres meses después y no «días después» | economía, estado | Rebelión; London Mining Network (24-mar-2011); T-361/2017 |
| 9-nov-2011 → 16-nov-2011 | Movimiento estudiantil (MANE): retiro de la reforma de la Ley 30 | Santos anunció el retiro condicionado el 9-nov (marcha nacional del 10-nov); el 11-nov aceptó las demandas estudiantiles y respaldó el retiro en el Congreso; la Comisión Sexta de la Cámara lo aprobó el 16-nov (11 votos a favor según Wikipedia; 18 según Vanguardia); paro universitario de poco más de un mes desde el 12-oct; asistencia a las marchas sin verificar | estado, sociedad | Vanguardia; Wikipedia |
| 2013 | Paro cafetero, paro minero (unos 80 municipios), paro agrario (desde el 19 de agosto) y bloqueo del Catatumbo (52 días) | 1.027 luchas, el máximo anual desde 1975; costo COP 1,8 billones (0,4 % del PIB) | tierra, economía, ilegal | `cinep-informe-luchas-2013` |
| 28-jul-2013 y 15-dic-2013 | Consultas de Piedras (minería) y Tauramena (petróleo) | Piedras: 3.007 votos, cerca de 99 % contra según la prensa (la tabla de la Registraduría rotula los 2.971 como «Sí»); Tauramena: No 4.428 y Sí 151, pasó el umbral por 154 votos | política, economía | `registraduria-historico-consultas-populares` |
| 28-abr-2016 | Matrimonio entre personas del mismo sexo (SU-214/2016; fecha confirmada en la sentencia) | sin cifra | opinión, religión | `corte-su214-2016-matrimonio-igualitario` |
| ago-2016 | Reacción por las cartillas escolares y la «ideología de género» | sin magnitud verificada | religión, opinión, medios | El Tiempo; Beltrán y Creely |
| 2-oct-2016 | Plebiscito por la paz | escrutinio: No 50,22 % (6.438.552), Sí 49,78 % (6.382.901); preconteo: No 6.431.376 (50,21 %); participación de 37,43 %; 8 encuestas con el Sí en 54-72 % | política, religión, alianzas | `plebiscito-2016-resultados-nacionales`; `hdx-plebiscito-2016-municipal` |
| feb-2017 a oct-2018 | Consultas mineras: Cabrera (26-feb-2017), Cajamarca (26-mar), Cumaral (4-jun), Pijao y Arbeláez (9-jul), Jesús María (17-sep), Sucre (1-oct) y Fusagasugá (21-oct-2018, diez días después de la SU-095) | Cajamarca: No 6.165 y Sí 76, participación de 38,6 %; Cumaral: No 7.475 y Sí 194; Cabrera: No 1.465 y Sí 23; Fusagasugá: No 39.175 y Sí 202; en las 10 consultas de 2013-2018 ganó el rechazo | política, economía, estado | Registraduría (`registraduria-historico-consultas-populares`); Dietz 2018 |
| 11-mar-2018 | Senado: partidos nuevos y de identidad | Verde 1,30 M; Polo 0,71 M; MIRA 0,49 M; Colombia Justa Libres 0,45 M | política, religión | `datos-gov-co-senado-2018-mesas` |
| 26-ago-2018 | Consulta anticorrupción | 11.674.951 votos (32,06 %), umbral de 33 %; 99,0-99,6 % por el Sí en cada una de las 7 preguntas | política, opinión | `consulta-anticorrupcion-2018-resultados` (secundaria) |
| 2018 | SU-095: las consultas no vetan el subsuelo | sin cifra | estado | `corte-su095-2018-consultas-subsuelo` |
| 21-nov-2019 | Paro nacional (21N) | 207.000 personas según la Policía el 21-nov (0,4 % de la población; 125 marchas); Fecode habló de 1,5 millones solo en Bogotá, sin verificar | sociedad, política, medios | `larepublica-21n-2019-cifras` |
| 9-sep-2020 | Protestas por la muerte de Javier Ordóñez | 9 muertos en Bogotá según El Espectador (no reverificado); 13 civiles muertos y más de 400 heridos en dos días según CNN, citada en Wikipedia; los primeros balances daban 5 a 8 muertos | estado, territorio | El Espectador |
| 28-abr-2021 → | Paro nacional | 11.299 eventos en 809 municipios hasta el 31-may (Ministerio de Defensa); 17 muertos (Fiscalía y Defensoría) y 13 más en investigación a 31-may; Wikipedia recoge 26 como cifra del Gobierno y 75 como estimación de ONG (la cifra de 47 no se pudo verificar); costo COP 4,8-6,1 billones en mayo (el total de 11.299 eventos es la suma de los tipos, no una cifra del artículo) | todos | `infobae-balance-mindefensa-paro-2021`; `lafm-fedesarrollo-costo-paro-2021` |
| 2-may-2021 | Retiro de la reforma tributaria; el ministro renuncia el 3-may | 4 días de latencia | fiscal, política | `cnn-retiro-reforma-tributaria-2021` |
| 2019-2023 | Caída de la confianza institucional | Fuerzas Militares: 37,1 → 26,8 → 24,9 % | estado, opinión | `f19-dane-ecp-cultura-politica` |
| 21-feb-2022 | Causa Justa: aborto despenalizado hasta la semana 24 (C-055/2022) | decisión de 5 votos contra 4 (cuatro salvamentos de voto en la sentencia, fecha confirmada en su texto) | opinión, religión, estado | `corte-c055-2022-causa-justa` |
| 13-mar-2022 y 19-jun-2022 | Pacto Histórico y elección de Petro | Senado: 2.692.999 votos y 19 curules en el preconteo (cifra de RCN, no reverificada); el escrutinio nacional (20-jul-2022) da 2.880.254 votos (16,95 %) y 20 curules según Wikipedia; presidente: 11.281.013 contra 10.580.412 (preconteo) y 11.292.758 (50,42 %) contra 10.604.656 (47,35 %) en el escrutinio; participación de 58,17 % | política, alianzas | RCN; Semana |
| 14-may-2025 | El Senado niega la consulta popular laboral | 49 votos en contra (confirmado en Wikipedia en español); los 47 a favor no se reverificaron | política, sociedad | Senado de la República; Wikipedia |
| 31-may y 21-jun-2026 | Elecciones presidenciales 2026 | segunda vuelta del 21-jun: De la Espriella 12.960.166 votos (escrutinio; el preconteo dio 12.959.542) frente a 12.708.312 de Cepeda, diferencia de 251.854; unos 26,3 millones de votos y participación de 63,6 % (Edelman: 63,59 %, la mayor en una segunda vuelta desde que existe el mecanismo; no se confirmó que sea la mayor de toda elección presidencial) | política | Noticias RCN; Blu Radio; Edelman |

## 5. Qué falta

1. **Microdatos del CINEP evento a evento.** Solo hay tableros por quinquenio, que sirven para composición pero no para el contagio entre municipios; la serie nacional anual existe en el paquete de Díaz Pabón (1948-2016) y sirve para ρ. Pedir los microdatos a `sig@cinep.org.co`.
2. **Protesta 2017-2026.** El CINEP termina en 2019 en la web y la serie anual de Díaz Pabón en 2016 (para 1970-74 trae valores: 177, 539, 196, 176 y 295, de origen poco documentado); ACLED solo cubre desde 2018 y exige cuenta gratuita (no se descargó muestra).
3. **Datos del repositorio de resultados electorales del CEDE (1958-2023).** Existe el documento, pero el catálogo del CEDE (datoscede.uniandes.edu.co, 47 bases) no lo lista; solo está «Partidos Políticos en Colombia» (1958-2022) y los externos lo piden por correo; sin él faltan los votos municipales de partidos nuevos en 1970-2017. Lijphart solo da departamentos de 1974-1990.
4. **Consultas populares 2018-2025 y resultados por municipio de la consulta anticorrupción.** La copia archivada del histórico termina en 2018; los sitios de la Registraduría y el CNE bloquean a clientes automáticos.
5. **Microdatos de valores sin descargar:** WVS ola 7 (2018), LAPOP por ronda, Latinobarómetro y ECP 2008-2023. Con ellos se estimaría el cambio de actitud por cohorte y región; hoy solo hay frecuencias sin ponderar y cifras de informes.
6. **Series de redes sociales de 2019 y 2021.** Los estudios existen (1.215.646 tuits en el de 2021) pero no se halló dato abierto; Google Trends solo por la web o con la API en alfa.
7. **Parámetros colombianos de difusión:** θ, d, μ, ε y los coeficientes de interacción del §3 no están estimados (ρ solo tiene la estimación indicativa de §3.3). Esta nota solo trae anclas internacionales, un ajuste propio de Bass a internet y un AR(1) del verificador.
8. **Efecto causal del movimiento sobre la política y la economía:** no se halló estudio colombiano que mida el efecto de la protesta sobre el voto, ni de las consultas sobre la inversión minera. Los casos de §4 sirven para validar, no para estimar.
9. **Década de 1970-1990:** además del CINEP desde 1975, solo hay el dato de 1971 (ANUC), el paro de 1977 y votos nacionales o departamentales. No hay valores ni confianza municipal antes de 1996.
10. **Cifras discrepantes que no se resolvieron:** asistentes del 21N (207.000 de las autoridades frente a cifras de los organizadores), muertos del paro de 2021 (17 a 75 según la fuente y la fecha) y de 1977 (10 según El Tiempo, 19 según Archila), asistentes del 4-feb-2008 (de cientos de miles a 12 millones).

## Verificación

Verificador adversarial `verif-F19`, 5-dic-2026. Descargas en `trabajo-local/choques/verif-F19/`; scripts en `.../choques/scripts-verif-F19/`. Solo se tocaron `datos/catalogo/F19.json` y esta nota.

**Resumen.** Ninguna de las 61 fuentes resultó inexistente. Se probaron 78 URL, se bajaron muestras de 12 fuentes de datos y se contrastaron los parámetros de los estudios y 22 eventos o grupos de eventos. Se hicieron 25 correcciones de fondo (§5); 9 puntos quedan sin poder confirmarse (§6). El catálogo quedó en 41 entradas «accesible», 19 «solo_pagina» y 1 «requiere_registro»; el JSON parsea y pasa el validador de esquema sin problemas.

### 1. Enlaces (78 URL: 61 principales y 17 de datos)

| Resultado | Cuántas | Detalle |
|---|---|---|
| 200 | 56 | páginas y APIs (datos.gov.co, Banco Mundial, CINEP, PDBA, Wikipedia, cortes, Wayback, V-Dem) |
| 202 (reto del cortafuegos) | 4 | páginas de HDX y de Harvard Dataverse; sus APIs sí responden 200 |
| 403 a HEAD, 200 o 206 a GET | 4 | las 3 URL firmadas de S3 de Dataverse (Lijphart, NAVCO, Mass Mobilization) y Annual Reviews |
| 403 también a GET | 11 | editoriales con paywall o Cloudflare (Science, UChicago, PNAS, INFORMS, MDPI, MIT Direct, OUP, Wiley, World Scientific); los DOI se confirmaron con Crossref |
| 403 de la Registraduría | 1 | el sitio oficial devuelve una página de verificación a clientes automáticos; la copia de Wayback sí baja (200, 259.242 bytes) |
| 404 | 1 | `binghamton.edu/massmobilization/`: se cambió a `massmobilization.github.io` (200) |
| Redirección rota | 1 | el DOI de Said-Hung redirige a `https://127.0.0.1/...` (el editor lo registró mal) y la revista responde 403 |

### 2. Muestras de las fuentes de datos más importantes

| Fuente | Qué se bajó | Variables, años y unidad confirmados | Veredicto |
|---|---|---|---|
| CINEP, Base de Luchas Sociales | los 9 tableros por periodo, otra vez | 1975-2019; tableros nacionales por quinquenio. Los 6 gráficos (ámbitos, convocantes, participantes, motivos, adversarios, modalidades) suman lo mismo en cada periodo (3.015; 2.382; 2.418; 1.808; 2.480; 2.696; 3.839; 4.687; 2.775); los porcentajes de la nota se recalcularon y coinciden | correcta; 2.075 de 4.687 convocantes de 2011-15 son «Sin información» |
| Resultados electorales 2018, Senado (y Cámara) | API Socrata: conteos, suma por partido, campos | 5.191.659 y 4.135.369 filas; unidad mesa; campos `ncircunscripcion, ndepto, nmpio, zz, pp, npuesto, mesa, partido, candidato, votos`; los 12 totales por partido coinciden al voto; total 17.403.218 | correcta; las filas sin partido son blancos, nulos y no marcados (no «votos preferentes») |
| Paquete de Díaz Pabón (DATACOL y xlsx de variables) | `DATACOL.tab`, `APPENDEDDATA.tab`, `DATA AND VARIABLES.xlsx` | Colombia 1948-2016, nacional-anual, 69 filas × 49 columnas; `socialprotests` es la serie del CINEP (suma por quinquenio entre 94 % y 100 % de los tableros) | **hallazgo nuevo**: es la serie anual que la nota daba por faltante; cobertura y unidad estaban «por determinar» |
| Histórico de consultas populares (Registraduría, copia de Wayback) | PDF de 8 páginas, leído en modo sin formato | 10 consultas mineras o petroleras de 2013 a 2018, con potencial, umbral, votación, abstención, sí, no, nulos y no marcados; en cada fila sí + no + nulos + no marcados = votación | cifras de la nota correctas; **Fusagasugá fue el 21-oct-2018, no en 2017**; la tabla rotula mal el sentido de Piedras |
| Plebiscito 2016 por municipio (HDX) | `resultados_plebiscito.xls` leído con un lector BIFF propio | 1.123 municipios; columnas `Departamento, Nombre_Municipio, Codigo_Municipio, Porcentaje Si, Porcentaje No, Votación, Abstención` | **corregida**: son porcentajes, no votos Sí/No |
| Banco Mundial WDI | las dos series de la API | internet 1990-2024 y celulares 1960-2024; los 16 valores citados coinciden; el ajuste de Bass se rehízo con rejilla más ancha: mismo resultado (RMSE 2,11; p 0,004; q 0,24; m 78 %) | correcta; el 79,3 % de 2024 ya supera m = 78 % |
| Lijphart, Cámara 1974-1990 | CSV de 60.798 bytes | 1.584 filas de datos, 26 distritos, 5 elecciones; unidad distrito | correcta (la «1.585» contaba el encabezado) |
| Mass Mobilization | tab de 15,6 MB | 17.145 eventos de 166 países, 1990-2020; 141 de Colombia; las 5 demandas contadas coinciden | correcta; URL principal reparada |
| NAVCO | lista de la versión 1.3 | 622 campañas 1899-2019; 3 de Colombia; **no trae participación pico** | la nota sobreentendía versiones 1.3 a 3.0 y un parámetro de 3,5 % que el archivo no contiene |
| V-Dem v15 | libro de códigos de 3,5 MB | las 9 variables existen; contemporáneo 1900-2024, histórico 1789-1920 | correcta |
| DANE ECP 2023 | boletín técnico | Fuerzas Militares 26,8 % (2021) y 24,9 % (2023); red de confianza 51,8 % y 56,0 % | correcta; el 37,1 % de 2019 sale de una tabla mezclada |
| LAPOP Colombia 2023 | PDF de 11 MB | gráficos 1.6 (53/18 y 44/33), 1.7 (71 y 61) y 1.8 (55 y 42) | correcta |

### 3. Parámetros de los estudios contrastados con el texto

| Parámetro | Resultado |
|---|---|
| González-Bailón 2011: 87.569 usuarios, 581.750 mensajes, umbrales casi uniformes con máximos en 0 y 0,5, cascada de 35.000 | confirmado en el artículo |
| Moreno León 2021: 4.106 protestas, 714 de 1.120 municipios, 19,9 % | confirmado en el apéndice; el artículo de 2017 es LAPS 59(4), no 59(1) |
| Enikolopov 2020: +10 % de VK → +4,6 % de probabilidad y +19 % de manifestantes | confirmado en el resumen (Crossref) |
| Manacorda y Tesei 2020: el celular moviliza solo en recesiones | confirmado en el resumen |
| Centola 2010: 54 % frente a 38 %, cuatro veces más rápido | confirmado en la nota del MIT (1.528 personas, seis ensayos); no en el artículo |
| Centola et al. 2018: masa crítica de 25 % | confirmado en el resumen |
| Chenoweth: regla de 3,5 %, 53 % frente a 26 %, contraejemplos | confirmados en Wikipedia («3.5% rule»): Bahréin (más de 6 %) y Brunéi; son fuente secundaria |
| Chenoweth y Belgioioso 2019 | la nota «de memoria» se corrigió con el resumen: impulso p = m·v, panel africano 1990-2014; sin coeficientes |
| Sultan, Farley y Lehmann 1990: p = 0,03 y q = 0,38 | 213 aplicaciones de 15 artículos confirmado; **los valores no se confirmaron en el artículo** y Wikipedia los atribuye a Mahajan, Muller y Bass (1995) |
| Granovetter 1978: ejemplo de umbrales 0-99 | no confirmado en el texto |
| Deffuant 2000, Hegselmann y Krause 2002, Bass 1969 | metadatos confirmados por Crossref o JASSS; las reglas no se contrastaron con el texto |
| Anif 2013: COP 1,8 billones, 0,4 % del PIB | confirmado en el informe del CINEP (nota 3) |
| Fedesarrollo 2021: COP 4,8-6,1 billones | confirmado en La FM; el 0,5-0,6 % del PIB es cálculo propio |
| WVS: «nunca justificable» la homosexualidad | ola 5 (45,6 %) confirmada en el IHSN; olas 3 y 6 no se reverificaron |

### 4. Fechas y magnitudes de los eventos contra una segunda fuente

| Evento | Cifra del borrador | Segunda fuente | Resultado |
|---|---|---|---|
| Paro cívico del 14-sep-1977 | 10 muertos | Archila 2016: 19 muertos y casi 3.500 detenidos | **corregido** |
| Séptima papeleta (11-mar-1990) | más de 2 millones | Wikipedia: 2.235.493 (95 %) | confirmado |
| Marchas cocaleras de 1996 | 50.000 a más de 200.000 | Coimbra (más de 200.000), Cambio (más de 100.000), Semana (más de 50.000) | confirmado el rango |
| Mandato por la Paz (26-oct-1997) | más de 10 millones | Wikipedia: 9.813.996 (91,5 % Sí) | **ajustado a 9,8 millones o más de 10, según la fuente** |
| Marcha del 4-feb-2008 | 10.000 miembros en 3 días; hasta 12 millones | Semana: 250.000 usuarios; sin conteo oficial | confirmado, con matiz |
| Marcha de Santurbán | marzo de 2011; más de 30.000; ministerio rechazó «días después» | Rebelión: 25-feb-2011, más de 40.000; Resolución 1015 (31-may-2011) en la T-361 | **corregido** |
| Retiro de la Ley 30 | 9-nov-2011 | Wikipedia y Vanguardia: anuncio condicionado el 9, aprobado el retiro el 16-nov | **corregido** |
| Consultas de 2013 | Piedras 28-jul y Tauramena 15-dic | texto de la Registraduría sin formato; prensa | fechas confirmadas; en Piedras ganó el No con 2.971 (la tabla rotula «Sí») |
| Consultas de 2017 | Pijao, Arbeláez, Jesús María, Sucre y Fusagasugá en jul-oct de 2017 | Registraduría | **corregido**: siete en 2017 y Fusagasugá el 21-oct-2018 |
| SU-095 y SU-214 | 2018 y 28-abr-2016 | texto de las sentencias | 11-oct-2018 y 28-abr-2016 confirmadas |
| C-055/2022 | 21-feb, 5 contra 4 | texto: 21-feb-2022 y 4 salvamentos de voto | confirmado |
| Plebiscito (2-oct-2016) | No 6.438.552 (50,22 %), participación de 37,43 % | Wikipedia (escrutinio) y CNN (37,43 %; preconteo No 6.431.376) | confirmado; se distinguió preconteo de escrutinio |
| Consulta anticorrupción | 11.674.951 (32,06 %) | Wikipedia | confirmado; faltaron 465.391 votos |
| 21N de 2019 | 207.000 a 208.000 | La República: 207.000 (Policía) | confirmado el 207.000; el 208.000 es techo del titular |
| Javier Ordóñez (9-sep-2020) | 9 muertos en Bogotá | CNN vía Wikipedia: 13 civiles en dos días | consistente; no se reverificó el 9 |
| Paro de 2021 | 11.299 eventos, 809 municipios, 17 muertos «a 24-may» | Infobae (31-may) y Wikipedia | eventos y municipios confirmados (11.299 es una suma); 17 es a 31-may con 13 más en investigación; 26 y 75 en Wikipedia |
| Reforma tributaria | retiro el 2-may-2021, renuncia el 3-may | Wikipedia (2021 Colombian protests; Alberto Carrasquilla) | confirmado |
| Pacto Histórico (13-mar-2022) | 2.692.999 y 19 curules «(escrutinio)» | Wikipedia (escrutinio): 2.880.254 y 20 | **corregido**: la cifra del borrador es de preconteo |
| Segunda vuelta de 2022 | 11.281.013 y 10.580.412 | Wikipedia (escrutinio): 11.292.758 y 10.604.656; 58,17 % | confirmado el preconteo; se añadió el escrutinio |
| Consulta laboral (14-may-2025) | 49 contra 47 | Wikipedia en español: 49 en contra | 49 confirmado; 47 sin verificar |
| Segunda vuelta de 2026 | 12.960.166; 64 % | Noticias RCN y Blu Radio: 12.960.166 (escrutinio); Edelman: 63,59 % | confirmado; «la mayor» solo en segunda vuelta |
| ANUC, 645 tomas en 1971 | 645 | La Silla Vacía (Zamosc), re-leído | confirmado de segunda mano; Chicoral está en el mismo artículo |

### 5. Correcciones hechas

1. Mass Mobilization: URL reparada, licencia CC0 y «unas 20.000 luchas» pasa a 18.800.
2. Plebiscito HDX: variables son porcentajes; 1.123 filas.
3. Díaz Pabón: cobertura 1948-2016, unidad nacional-anual, 8 archivos (sin do-file en la lista), CC0; se agregó la serie anual y un AR(1) indicativo (ρ ≈ 0,86).
4. Archila 1977: 19 muertos y casi 3.500 detenidos; convocan CSTC y CGT; URL a la página de la revista; se agregaron 797, 540 y 359 luchas.
5. Registraduría: Fusagasugá es de 2018; se agregaron Pijao, Arbeláez, Jesús María, Sucre y Fusagasugá; Piedras aclarado.
6. Santurbán: fecha, cifra y respuesta del Ministerio (Resolución 1015 de 2011).
7. Ley 30: anuncio del 9-nov y retiro aprobado el 16-nov.
8. Mandato por la Paz: 9,8 millones o más de 10; séptima papeleta con su cifra.
9. Pacto Histórico y segunda vuelta de 2022: preconteo frente a escrutinio.
10. Plebiscito: preconteo y escrutinio por separado.
11. 21N: 207.000 el 21-nov; 208.000 es techo del titular.
12. Paro de 2021: 17 muertos a 31-may y 13 más en investigación; 11.299 es una suma; porcentaje del PIB, cálculo propio.
13. CINEP SIG: se retiró «más de 700 mil registros» (no está en la página); Datapaz es base bajo suscripción.
14. La Silla Vacía: Chicoral está en el mismo artículo.
15. Said-Hung: año 2023 (no 2022), id nuevo `said-hung-2023-twitter-paro-2021`, estado «solo_pagina» y DOI roto señalado.
16. La FM y La República: pasan a «accesible» (se abrieron las páginas).
17. NAVCO: es la lista 1.3, sin participación pico; 53 % y 26 % con su definición de éxito; contraejemplos atribuidos.
18. Moreno León 2017: LAPS 59(4), 3-25; se agregaron las tres condiciones.
19. Flache 2017: 7 autores.
20. Chenoweth y Belgioioso: mecanismo corregido con el resumen.
21. Latinobarómetro: cobertura hasta 2026 e informe de religión.
22. CEDE: el catálogo público no lista el repositorio electoral.
23. Senado 2018: filas sin partido = blancos 1.172.398 + nulos 1.128.082 + no marcados 850.151.
24. Dietz: «siete consultas, cinco en 2017» coincide con un corte de mediados de 2017 (inferencia).
25. Datos de licencia: CC0 1.0 en Díaz Pabón, Lijphart, Mass Mobilization y NAVCO (Dataverse).

### 6. No existe o no se pudo confirmar

- «Más de 700 mil registros» del archivo de prensa del CINEP: no existe en la página (retirado).
- La cifra de «más de 30.000» de Semana en Santurbán: no se halló; solo hay 40.000 de una nota de un medio alternativo, sin conteo independiente.
- Los 33 muertos de 1977 (columna de Coljuristas): enlace caído; los 47 muertos de 2021: sin fuente.
- Pacto Histórico 2.692.999 y 19 curules: no se pudo reverificar (se agotó el presupuesto de búsquedas web de la sesión); los 47 votos a favor de 2025: sin verificar.
- p = 0,03 y q = 0,38 como cifras de Sultan et al., y el ejemplo de Granovetter: sin texto primario.
- WVS olas 3 y 6, índice de progresismo de LAPOP 2018, piloto de la ECP 2007 en 14 municipios: no se reverificaron.
- Versión 2025 del PDF de consultas: no se pudo bajar; el repositorio electoral del CEDE (128 bases) no figura en el catálogo público de 47 bases.
- Said-Hung 2023: ni el DOI ni la página de la revista abren; solo se verificó el resumen por Crossref.
- Textos completos no leídos: Dietz, Beltrán y Creely, Matanock y García-Sánchez, Granovetter, Centola y Macy, Watts, Larson, Meyer y Minkoff, Amenta, Tarrow.
