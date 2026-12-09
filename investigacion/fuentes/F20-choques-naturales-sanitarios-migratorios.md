# F20 · Choques naturales, sanitarios y migratorios

> Etiqueta `choque-F20` · rama `contrafactuales-pnd` · 5-dic-2026. Catálogo: `datos/catalogo/F20.json` (61 entradas). Contexto: `investigacion/fuentes/ENCARGO-FUENTES.md` (agregado del 5-dic sobre choques externos) y `docs/DIAGNOSTICO-MOTOR.md`.
> Descargas y muestras: solo en el directorio de trabajo; nada de datos crudos entra al repo. Las cifras «cálculo propio» se hicieron sobre archivos bajados el 5-dic-2026 y salen de scripts fuera del repo.

## 0. Resumen en diez líneas

- **Qué entra:** cuatro familias de choque: el clima de El Niño y La Niña (ONI), los desastres súbitos (sismos, lahares, avalanchas), las epidemias (COVID-19, dengue, zika, fiebre amarilla) y la migración (venezolana hacia adentro; colombiana hacia afuera, con retorno).
- **Lo mejor que hay en abierto:** el ONI de NOAA (1950-2026), los eventos de la UNGRD por municipio (2019-2025, API), los casos de COVID del INS (6,39 millones de filas), el SIVIGILA agregado (2017-2024), la presencia de venezolanos de Migración Colombia (2024) y las valoraciones de daños de la CEPAL (1999 y 2010-2011), el ERN-2004 y el CONPES 3131.
- **Lo que no se pudo bajar:** DesInventar (la página de descarga de Colombia devolvió «System Error» el 5-dic-2026). Hay resúmenes anuales en HDX, pero sin municipio.
- **Dos hechos nuevos que el modelo debe poder reproducir fuera de muestra:** el terremoto del 10-ago-2026 (M 7,4; 335 muertos; reconstrucción de 54 billones de pesos según el Ministerio de Vivienda en prensa) y El Niño de 2026, aún abierto (ONI +2,73 en SON, el valor más alto del archivo desde 1950, por encima del +2,59 de 2015-16).
- **Lección de diseño 1:** la magnitud no predice el daño. Popayán 1983 (M 5,5): 287 muertos. Murindó 1992 (M 7,2): 26. Eje Cafetero 1999 (M 6,1): 1.185. Hace falta una función de daño con exposición, vulnerabilidad y profundidad.
- **Lección de diseño 2:** los eventos «pequeños» pesan tanto como los grandes. Según el ERN-2004, cada diez años los eventos menores producen un impacto similar al de un desastre grande (1,5 % del PIB por década, 1981-2000).
- **Lección de diseño 3:** casi todo desastre mayor deja una institución nueva (Armero: sistema de desastres de 1988; Eje Cafetero: FOREC; La Niña: Fondo Adaptación; COVID: FOME). El motor del Estado debe tener una «ventana institucional».
- **Lección de diseño 4:** el mismo choque mueve a la política en direcciones opuestas según el tiempo. La COVID subió la aprobación presidencial de 23 % a 52 % (feb-abr 2020; verificado) y, según la prensa, volvió a 41 % en junio (no verificado). La migración venezolana restó votos al partido de gobierno y los sumó a la derecha (Rozo y Vargas 2021).
- **Hueco principal:** hay muy poco en religión, medios y alianzas, y nada de protesta (series). Se dice dónde en la sección 6.
- **Verificación:** hecha el 5-dic-2026 por `verif-F20` (sección final): casi todas las cifras coinciden con las fuentes; se corrigieron 20 puntos y se marcó lo que no existe en la fuente citada.

## 1. Qué existe y la columna vertebral

### 1.1 Mapa de lo que existe

| Familia | Qué hay (abierto o verificable) | Cobertura | Calidad |
|---|---|---|---|
| Clima (ENSO) | ONI (NOAA); polígonos de inundación del IDEAM por episodio de La Niña; estudios de efectos económicos (CEPAL 2026, Cuadro 2) | 1950-2026; 1988, 2000, 2011, 2012 | alta (índice), media (efectos) |
| Desastres súbitos | DesInventar (1914-2018, no bajable hoy); resúmenes HDX; UNGRD abierto por municipio; ERN-2004 con cinco desastres cuantificados; CEPAL 1999 y 2012; USGS ComCat | 1914-2026 | alta en grandes, media en pequeños |
| Epidemias | COVID del INS (caso a caso); OxCGRT (rigor); Rt de Abbott et al. (2021); SIVIGILA (2017-2019, 2021, 2022-2024); informe de evento dengue 2023; fiebre amarilla 2026 | 2017-2026 abierto; 2010-2016 solo informes | media |
| Migración hacia adentro | Migración Colombia (julio-agosto de 2024); pre-registros del ETPV; censo 2018 (venezolanos y retornados); WDI (migración neta, stock); paquete de replicación de Bahar, Ibáñez y Rozo | 2013-2026 | media |
| Migración hacia afuera | DANE-UNFPA (flujos y stocks de colombianos en el exterior 1990-2019); WDI (remesas desde 1970) | 1970-2025 | media |
| Efectos del choque | Estudios de efecto (Peñaloza-Pacheco; Lombardo et al.; Rozo-Vargas; Caruso et al.; Ibáñez et al.; Wright; UNIDIR; Dube-Vargas) | 2013-2024 | media |

### 1.2 Columna vertebral (seis fuentes)

| # | Fuente (id en el catálogo) | Para qué sirve | Uso |
|---|---|---|---|
| 1 | `noaa-oni-enso`: ONI trimestral 1950-2026 | Mueve el régimen climático (Niña, neutral, Niño) y su intensidad | entrada, validación |
| 2 | `ungrd-emergencias-2019-2022`, `-2023-2024`, `-2025` + `hdx-desinventar-colombia` | Tipos de evento y daños por municipio y año; muestran la firma de cada fase de ENSO | calibración, validación |
| 3 | `cepal-bid-2012-ola-invernal`, `cepal-1999-eje-cafetero`, `ern-colombia-2004-desastres`, `conpes-3131-forec` | Daño en % del PIB, reconstrucción, fuentes fiscales y respuesta institucional de cinco desastres y La Niña 2010-2011 | parámetro, calibración |
| 4 | `ins-covid-casos-positivos` + `oxcgrt-covid-politicas` + `dane-pib-2020`, `dane-geih-dic-2020`, `dane-pobreza-monetaria-2020` | Olas, letalidad y rigor de las medidas frente a PIB, empleo y pobreza | entrada, calibración |
| 5 | `ins-sivigila-2022-2024`, `ins-sivigila-2017-2021`, `ins-informe-evento-dengue-2023` | Ciclo del dengue (cada tres años) y su relación con El Niño | validación |
| 6 | `migracion-colombia-informe-venezolanos-2024`, `migracion-colombia-etpv-preregistro`, `dane-cnpv2018-migrantes-retornados-venezuela`, `wdi-migracion-remesas-colombia`, `bahar-ibanez-rozo-2021-amnistia-pep` | Cuánta gente, dónde, con qué estatus y a qué ritmo; reparto territorial con el instrumento de «enclave» | calibración, entrada |

Si solo hubiera tiempo para tres: 1, 3 y 6.

### 1.3 Episodios de El Niño y La Niña, 1970-2026 (cálculo propio con el ONI de NOAA)

Episodio: cinco o más trimestres móviles seguidos con ONI ≥ +0,5 (El Niño) o ≤ −0,5 (La Niña). Pico = trimestre de mayor valor absoluto.

| El Niño | Pico | La Niña | Pico |
|---|---|---|---|
| MJJ 1972 – FMA 1973 | +1,84 (OND 1972) | JJA 1970 – DJF 1972 | −1,36 (JFM 1971) |
| ASO 1976 – JFM 1977 | +0,84 | AMJ 1973 – MJJ 1974 | −2,04 (NDJ 1973) |
| SON 1977 – JFM 1978 | +0,84 | SON 1974 – FMA 1976 | −1,58 (NDJ 1975) |
| AMJ 1982 – MJJ 1983 | +2,14 (DJF 1983) | SON 1983 – JFM 1984 | −0,96 |
| ASO 1986 – DJF 1988 | +1,49 (ASO 1987) | SON 1984 – MJJ 1985 | −1,06 |
| MJJ 1991 – MJJ 1992 | +1,54 (DJF 1992) | AMJ 1988 – AMJ 1989 | −1,85 (NDJ 1988) |
| SON 1994 – JFM 1995 | +0,97 | JAS 1995 – FMA 1996 | −1,05 |
| AMJ 1997 – MAM 1998 | +2,37 (NDJ 1997) | JJA 1998 – MJJ 2000 | −1,53 (NDJ 1999) |
| JJA 2002 – JFM 2003 | +1,19 | SON 2000 – JFM 2001 | −0,78 |
| JAS 2004 – JFM 2005 | +0,71 | OND 2005 – FMA 2006 | −0,86 |
| ASO 2006 – DJF 2007 | +0,88 | JAS 2007 – MJJ 2008 | −1,76 (DJF 2008) |
| JJA 2009 – FMA 2010 | +1,50 (NDJ 2009) | OND 2008 – FMA 2009 | −0,89 |
| SON 2014 – AMJ 2016 | +2,59 (NDJ 2015) | MJJ 2010 – AMJ 2011 | −1,57 (OND 2010) |
| ASO 2018 – MJJ 2019 | +1,05 | JAS 2011 – JFM 2012 | −1,02 |
| SON 2019 – FMA 2020 | +0,75 | OND 2017 – FMA 2018 | −0,76 |
| MJJ 2023 – MAM 2024 | +1,99 (NDJ 2023) | ASO 2020 – MAM 2021 | −1,11 |
| **AMJ 2026 – SON 2026 (abierto)** | **+2,73 (SON 2026)** | ASO 2021 – DJF 2023 | −0,91 |

La fase 1 no dejó `datos/choques_exogenos.json` en este árbol, así que no se pudo comparar con lo que ya bajó. Este cálculo no depende de él.

## 2. Por qué canal entra el choque en cada motor

Los canales están ordenados por la fuerza de la evidencia. «Confianza» es alta si hay un estudio o dato oficial colombiano con magnitud; media si hay dato oficial sin identificar causa, o estudio extranjero; baja si solo hay prensa o analogía.

| Motor | Canal | Evidencia y magnitud | Conf. |
|---|---|---|---|
| **Economía** | Destrucción de capital y de producción | La Niña 2010-2011: daños de 11,2 billones de pesos (USD 6.052 millones); 5,7 % de la formación bruta de capital fijo; efecto de −0,12 pp en el crecimiento de 2010 y de −0,4 pp en el PIB potencial (`cepal-bid-2012-ola-invernal`). Eje Cafetero 1999: daños de 2,2 % del PIB, pero pérdida de producción de solo 0,19 % del PIB; la construcción compensa (`cepal-1999-eje-cafetero`) | alta |
| | Sequía y energía (El Niño) | Crecimiento −0,5 / −0,6 / −0,9 pp con El Niño moderado / fuerte / extremo; inflación +1,7 / +2,3 / +3,3 pp (Andrian et al. 2024, citado en `cepal-2026-informe-especial-3-nino`). Pérdida de 0,59 % del PIB en 2015 (Melo León et al. 2020). Alimentos +7,3 pp acumulados entre los meses 5 y 9 (Abril-Salcedo et al. 2020) | media |
| | Pandemia: aislamiento y demanda | PIB 2020: −6,8 % (cifra preliminar de feb-2021; hoy −7,2 %); desempleo enero-diciembre 15,9 % (mayo: 21,4 %); pobreza monetaria 42,5 % (+6,8 pp). Rigor medio 87 sobre 100 entre el 25-mar y el 31-ago-2020 (`oxcgrt-covid-politicas`) | alta |
| | Oferta laboral por migración | Por cada punto porcentual que sube la oferta laboral (fuerza de trabajo) por la llegada de venezolanos: salario por hora −0,4 % y empleo de baja calificación −0,1 pp (Peñaloza-Pacheco 2022); por cada punto de población departamental que es inmigrante: ingreso laboral −1 %, Gini +0,002, pobreza +0,5 pp (Lombardo et al. 2021). Caruso et al. dan −10 pp en salarios informales urbanos (solo del resumen). Rango amplio: −0,4 a −10 | media |
| | Remesas y emigración | Remesas de 0,36 % del PIB (1970) a 3,25 % (2003) y 2,87 % (2025); migración neta negativa de −98.057 (1976) a −41.123 (2015) y positiva desde 2016 (`wdi-migracion-remesas-colombia`) | alta (nivel), media (causa) |
| **Fiscal** | Gasto de emergencia y financiación | Eje Cafetero: 892.000 millones aprobados (0,6 % del PIB; efecto neto 0,4 % del PIB porque se reasignaron recursos existentes; el «un tercio» es derivado, el texto no da la fracción). FOREC: 1,6 billones de pesos, 61 % del presupuesto ordinario y 38 % de crédito externo (`conpes-3131-forec`). La Niña: adición al presupuesto de 2011 de 5,7 billones; sobretasa de 25 % al impuesto al patrimonio; venta de acciones de Ecopetrol; GMF; deuda de corto plazo de 1,7 billones | alta |
| | Reglas fiscales | Suspensión de la regla fiscal en 2020 y 2021 (Comité Consultivo, 15-jun-2020; segunda mano, sin leer la fuente primaria); FOME por el Decreto 444 de 2020 | media |
| | Pasivo contingente | Terremoto de 2026: 54 billones de pesos (Minvivienda, 24-oct-2026; subió desde 30; ≈3,4 % del PIB base del modelo, 1.600 billones). La «emergencia económica» no aparece en las dos notas citadas y no se verificó (`terremoto-2026-balance-prensa`). Reconstrucción por desastre / daño: 0,32 a 1,46 (ERN-2004) | media |
| **Estado** | Capacidad de ejecutar la reconstrucción | Inversión de reconstrucción sobre daño: Popayán 0,47; Armero 1,46; Atrato Medio 0,32; Tierradentro 0,86; Eje Cafetero 0,54 (mediana 0,54). Fondo Adaptación a marzo de 2015 (Contraloría, reseñada por La República el 21-may-2015): Canal del Dique con 9,8 % de lo asignado ejecutado (98.000 millones de 1 billón), La Mojana 10 % y 6.787 de 58.087 viviendas entregadas (11,7 %) (`contraloria-fondo-adaptacion-avance-obras`). El «13,4 % en 2016» de la versión anterior no está en la fuente citada y se retiró. FOREC: 31 gerencias zonales de ONG, reconstrucción en dos años y medio, con retrasos donde faltaba experiencia contractual | media |
| | Creación de institucionalidad | Sismo del Viejo Caldas (1979) → Comité Nacional de Emergencia (Decreto 2901 del 26-nov-1979); Armero (1985) → Ley 46 de 1988 y Decreto 919 de 1989; Eje Cafetero → FOREC (Decreto 197 del 30-ene-1999, cinco días después del sismo); La Niña → Fondo Adaptación (Decreto 4819 de 2010); Decreto-ley 4147 de 2011 (crea la UNGRD) y Ley 1523 de 2012 (Sistema Nacional; deroga la Ley 46 de 1988 y el Decreto-ley 919 de 1989) | alta |
| **Territorio** | Exposición municipal y quién provee el seguro | La Niña: movimientos en masa, inundaciones y crecientes súbitas son el 58 % de los eventos UNGRD de 2022 (13.665 eventos; 1.356 fallecidos). El Niño: incendios son el 70 % de los de 2024. Donde el grupo armado regula la vida civil, los hogares amortiguan mejor los choques de clima y migran menos (Ibáñez et al. 2019). En 11 de 32 departamentos grupos armados impusieron reglas contra la COVID (HRW 2020) | media |
| | Reparto de migrantes | Bogotá 21,0 %; Antioquia 13,8 %; Norte de Santander 11,7 %; Atlántico 7,1 % (jul-2024); 998 municipios con presencia. El instrumento de «enclave» (censos 1993 y 2005) explica el reparto (`bahar-ibanez-rozo-2021-amnistia-pep`) | alta |
| **Ilegal** | Rentas que cambian con el clima | Las disidencias aprovecharon la sequía de 2023-2024 para regular y cobrar la deforestación en la Amazonia; el Estado no cambió su enfoque (UNIDIR 2025, estudio de caso). El rendimiento de la coca se instrumenta con lluvia y temperatura; los choques de ingreso cambian la táctica rebelde (Wright 2017) | media |
| | Mercados paralizados | Coca: 143.000 ha en 2020 (−7 %) y 204.000 en 2021 (+43 %); las restricciones de la COVID golpearon el mercado de derivados y se recuperó a fin de 2020 (UNODC-SIMCI). Choque de ingreso a violencia: Dube y Vargas (2013) | media |
| **Tierra** | Despojo y desplazamiento por inundación | López-Uribe y Sánchez (2024): inundaciones en 1914-1946 generaron despojo campesino que alimentó guerrillas. No hay medición para 1970-2026 | baja |
| | Tierra para reubicar y para sembrar | 36.478 viviendas destruidas en 2026; 17.551 en el Eje Cafetero; los daños de La Niña son 61 % de acervo productivo. No hay base de transferencias de tierra tras los desastres | baja |
| **Política** | Efecto de agrupación breve | Aprobación del presidente: 23 % (feb-2020) → 52 % (abr) (Invamer, vía Colombia Reports; verificado); el 41 % de junio es de prensa y no se verificó | media |
| | Voto por la migración | La migración venezolana redujo el apoyo al partido de gobierno y subió el voto de derecha y la participación (Rozo y Vargas 2021; magnitud: pendiente). El desplazamiento interno no tuvo efecto | media |
| | Reforma institucional | Ver Estado. Los cinco grandes choques con documentación (1979, 1985, 1999, 2010-11 y 2020) dejaron una entidad, un fondo o un comité nuevo | alta |
| **Sociedad** | Pobreza y movilización | Pobreza 35,7 % (2019) → 42,5 % (2020); el paro nacional empezó el 28-abr-2021 contra la reforma tributaria; analistas lo atan a la pobreza de la pandemia (prensa y análisis, sin serie de protestas) | baja |
| | Participación en la reconstrucción | FOREC: 31 gerencias zonales de ONG con las comunidades (CONPES 3131) | media |
| **Medios** | Atribución y encuadre | La prensa vinculó al inicio, por error, la violencia de las protestas de 2019-2021 con la migración venezolana; al subir la violencia policial, cambió el foco (Ciesielski e Hormaza 2024) | media |
| **Religión** | Sin fuente verificada | Reseñas de búsqueda indican respuestas de iglesias protestantes y luteranas a la migración (informe de CWS; proyecto de la IELCO en Arauca). No se abrieron los documentos | baja |
| **Opinión** | Actitudes frente a migrantes y confianza | Cerca de 4 de cada 5 colombianos dijeron en 2023 que los migrantes dañan al país; la mayoría apoya su acceso a salud y escuela (Latinobarómetro vía MPI; de segunda mano) | baja |
| | Confianza en el Estado tras la emergencia | La nota citada de Invamer no habla de confianza: solo da 70 % de aprobación de la gestión de la crisis (la atribución a «mayor confianza» no se halló) | baja |
| **Alianzas** | Estado, ONG y comunidad | FOREC es el caso documentado de alianza entre Estado, ONG y comunidades (31 gerencias zonales) | media |
| | Armados y comunidades | HRW (2020) documentó reglas impuestas por armados; Ibáñez et al. (2019) muestran el seguro que da la «rebelocracia». No hay hechos con fallo judicial ni informe oficial; no se afirma ningún pacto entre actores | baja |

## 3. El modelo de difusión y los artefactos, con sus parámetros

Todo está pensado para un reloj anual (el de `docs/ARQUITECTURA-MOTOR.md`) con una versión trimestral cuando hace falta. Cada bloque dice qué fuente da cada parámetro y cuáles son supuestos.

### 3.1 Régimen ENSO (entrada exógena)

Estado anual `e_t ∈ {Niña, neutral, Niño}` por el signo del ONI de OND (±0,5). Cadena de Markov (1970-2025, 56 años; cálculo propio sobre `noaa-oni-enso`):

| de \ a | Niña | neutral | Niño |
|---|---|---|---|
| Niña | 0,476 | 0,238 | 0,286 |
| neutral | 0,133 | 0,267 | 0,600 |
| Niño | 0,474 | 0,316 | 0,211 |

Frecuencias: Niña 39 %, neutral 27 %, Niño 34 %. Con solo 15 años neutrales, los intervalos son anchos: tratar la matriz como a priori. Tras un año de El Niño viene La Niña casi la mitad de las veces. Versión trimestral (trimestres no solapados, 1970-2026, n=228): permanencia de 0,689 (Niña), 0,664 (neutral) y 0,679 (Niño); rachas medias de 3,2, 3,0 y 3,0 trimestres.

Intensidad: pico `x ~ N(+1,42; 0,61)` en El Niño y `N(−1,24; 0,41)` en La Niña (episodios completos 1970-2024; 7 de 16 Niños con pico ≥ +1,5 y 6 de 17 Niñas con pico ≤ −1,5). Con el pico de 2026 (+2,73) el valor extremo está fuera de la muestra: probar la cola.

Respuestas (funciones de impacto) por fase:

```
Δ crecimiento_t  = −0,5 | −0,6 | −0,9 pp   (Niño moderado | fuerte | extremo; extremo = +2,25 °C en Niño 3.4)
Δ inflación_t    = +1,7 | +2,3 | +3,3 pp
Δ alimentos      = +7,3 pp acumulados entre los meses 5 y 9 (no lineal: solo eventos fuertes)
Niña: Δ crecimiento = −0,12 pp (2010-11); stock de capital −0,56 %; PIB potencial −0,4 pp (revierte con la reconstrucción)
tipo de evento   : Niña → movimientos en masa, inundaciones, crecientes súbitas (58 % de los eventos UNGRD en 2022)
                   Niño → incendios (55 % en 2019, 70 % en 2024)
dengue_t         ≈ a + b · ONI(SON–NDJ del año t−1) + ciclo de 3 años   (r = 0,62, n = 13, exploratorio)
```

Convención habitual de intensidad (no verificada aquí): débil 0,5-0,9; moderado 1,0-1,4; fuerte 1,5-1,9; muy fuerte ≥ 2,0. Los umbrales usados por Andrian et al. (2024) hay que leerlos en el original (pendiente). CEPAL (2026, nota 2) define el evento extremo como +2,25 °C en el índice Niño 3.4: lo superan 1997-98 (+2,37), 2015-16 (+2,59) y 2026 (+2,73) (cálculo con el ONI).

### 3.2 Desastres súbitos: llegada, tamaño, daño y respuesta

**Llegada.** Poisson. Eventos con 250 o más muertos en 1970-2026 (cálculo propio): Tumaco-Nariño 1979 (452), Popayán 1983 (287), Armero 1985 (23.500-28.000), Páez-Tierradentro 1994 (≈1.100 entre muertos y desaparecidos), Eje Cafetero 1999 (1.185), Mocoa 2017 (290 según el Decreto 601; 336 según otras fuentes) y el sismo de 2026 (335). Son 7 en 56,9 años: **λ ≈ 0,123 al año** (IC 95 % exacto de Poisson 0,05-0,25), unos 0,031 por trimestre. El verificador reprodujo la tasa, pero la lista puede estar incompleta: el HDX (DesInventar) tiene años con picos de muertos que ninguno de los siete eventos explica (1974: 767; 1987: 729), que apuntan a otros desastres locales grandes (por ejemplo, el deslizamiento de Villatina, Medellín, 1987: no verificado aquí). Con un octavo evento λ subiría a ≈ 0,14. Con 1.000 o más: 3 eventos, **λ ≈ 0,053** (IC 0,011-0,154). Por magnitud (USGS, «Colombia» en el lugar): M ≥ 6,0 a 0,79 por año; M ≥ 6,5 a 0,32; M ≥ 7,0 a 0,09 (`usgs-comcat-colombia`).

**Daño.** No se usa la magnitud sola.

```
daño_i = Σ_j  exposición_ij · vulnerabilidad_ij · f(intensidad_ij)      (j = municipio)
```

Los puntos de control para calibrar `f` (todos con su fuente en la nota y el catálogo):

| Evento | Magnitud / tipo | Muertos | Daño (USD, año del evento) | % del PIB | Inversión de reconstrucción / daño |
|---|---|---|---|---|---|
| Popayán, 31-mar-1983 | M 5,5 (mb) | 287 | 377,8 M | 0,98 | 0,47 |
| Armero, 13-nov-1985 | lahar del Nevado del Ruiz | 23.500-28.000 | 246,0 M | 0,70 | 1,46 |
| Atrato Medio, oct-1992 | M 7,2 | 26 (Wikipedia: 10) | 45,2 M | 0,09 (ERN, Tabla 1.32) | 0,32 |
| Tierradentro, 6-jun-1994 | M 6,8 y avalancha | ≈1.100 | 150,1 M | 0,18 | 0,86 |
| Eje Cafetero, 25-ene-1999 | M 6,1 | 1.185 | 1.589-1.857 M | 2,2 | 0,54 |
| Chocó, 10-ago-2026 | M 7,4, profundidad 103-116 km | 335 | n. d. | ≈3,4 (54 billones sobre 1.600) | n. d. |

Nota del verificador: la Tabla 1.67 del ERN imprime «13,6 %» para Tierradentro, pero 129,6/150,1 = 86 % (13,6 % es la brecha). Los muertos varían por fuente (Popayán 267-287, Atrato Medio 10-26, Tumaco 300-600, Armero 22.540-28.000): usar rangos.

**Respuesta fiscal e institucional.**

```
gasto_emergencia_t = ρ · daño_t        con ρ ∈ {0,32; 0,47; 0,54; 0,86; 1,46}  (mediana 0,54)
déficit_neto       = (1 − s) · gasto_emergencia,   s = fracción reasignada (≈ 1/3 en 1999)
P(nueva entidad o fondo | emergencia mayor) ≈ 1   (5 de 5 con documentación; plazo de 3 días a 3 años)
ejecución_obra     = ρ_ejec(capacidad territorial)   (a mar-2015: Canal del Dique 9,8 %, La Mojana 10 %, vivienda 11,7 %)
```

La ventana institucional no depende solo de las muertes. Tras el sismo del Viejo Caldas (23-nov-1979) el Decreto 2901 del 26-nov-1979 creó el Comité Nacional de Emergencia en tres días, sin programa formal de reconstrucción; el ERN-2004 anota que ni ese sismo ni el maremoto de Tumaco y El Charco (452 muertos) generaron la reacción ni la movilización que sí generó Popayán en 1983 (287 muertos, capital departamental). Para el motor político, la probabilidad de una reforma grande debe depender de la visibilidad urbana del daño, no solo del número de muertos.

Los eventos menores se modelan aparte: pérdidas de cultivos y viviendas de 0,60 % del PIB en 1971-1980, 1,47 % en 1981-1990 y 1,52 % en 1991-2000 (USD 2.227 millones acumulados, 2,3 % del PIB; ERN-2004). Número de fichas (DesInventar-HDX): 5.651, 5.115, 6.456, 9.224 y 25.102 por décadas desde 1970 (la última es 2010-2018); el salto es de reporte, no de amenaza.

### 3.3 Epidemias

**COVID-19 (SEIR con rigor de las medidas).**

```
β(t)  = β0 · (1 − κ · R(t)/100)            R(t) = índice de rigor (OxCGRT, 0-100)
dS = −β(t) S I / N ;  dE = β S I/N − σ E ;  dI = σ E − γ I ;  dR = γ I
σ = 1/5,1 día⁻¹   (Lauer et al. 2020: incubación mediana de 5,1 días)
R0 inicial ≈ 2,2 (Li et al. 2020, Wuhan; supuesto de partida; γ se calibra al intervalo serial elegido). Ojo: Li et al. dan un intervalo serial medio de 7,5 días (IC 5,3-19); los 5,2 días del supuesto de abajo son su incubación, no su intervalo serial, y con un intervalo más largo el R efectivo sale más alto
```

Lo que se mide en Colombia (cálculo propio sobre `ins-covid-casos-positivos`, `oxcgrt-covid-politicas` y `abbott-2021-rt-colombia`):

| Indicador | Valor |
|---|---|
| Casos notificados (hasta 2024) | 6.390.971, ≈13 % de la población |
| Fallecidos con fecha | 184.393; letalidad sobre notificados 2,89 % |
| Olas (casos notificados por mes) | ago-2020: 275.237; ene-2021: 412.135; jun-2021: 850.538 (pico); ene-2022: 703.063 |
| Crecimiento diario en el aislamiento | 0,0738 (16-mar a 5-abr-2020) y 0,0549 (10-abr a 10-may-2020): R efectivo ≈ 1,46 y 1,32 con tiempo de generación gamma de media 5,2 y desviación 1,72 días (supuesto). Cota alta: crecen también las pruebas |
| Rt mediano en 2021 (Abbott) | 1,10 (mar), 1,11 (abr), 1,07 (may), 1,02 (jun) |
| Rigor medio | 87,2 del 25-mar al 31-ago-2020 (160 días ≥ 80); 66,3 de sep a dic-2020; 74,0 en el primer semestre de 2021; 27,8 en 2022 |

Orden de magnitud de `κ`: con R0 = 2,2, R efectivo ≈ 1,3 y rigor 87, sale `κ ≈ 0,47`. Es un punto de partida a calibrar contra las olas, no una estimación. Costo macro descriptivo: −6,8 % del PIB con rigor medio anual de 63,2, o −0,11 pp por punto de rigor (cota alta; mezcla el choque global).

**Dengue.** Ciclo de unos tres años (2010, 2013, 2016, 2019; el máximo reciente fue 2024). Incidencia nacional por 100.000 (`ins-informe-evento-dengue-2023`): 664,2 (2010), 127,9 (2011), 221,7 (2012), 474,5 (2013), 343,3 (2015), 356,1 (2016), 90,6 (2017), 68,8 (2018), 465,9 (2019), 223,5 (2020), 143,3 (2021), 188,9 (2022), 387,2 (2023). El SIVIGILA abierto da 309.627 casos en 2024 (la cifra más alta de la serie 2017-2024). Modelar como `I_t = I_base · exp(θ · ONI_{t−1}) · inmunidad_t`, con inmunidad que se agota en la epidemia y se recompone en unos tres años. El rezago con El Niño es consistente con un resumen de congreso de 2019 (correlaciones de 0,3 a 0,8 con rezagos de 1 a 14 meses), que no se abrió.

**Fiebre amarilla.** 2025: brote en Tolima (115 casos confirmados en 2025; 183 entre 2024 y 2026p) con emergencia sanitaria declarada el 10-abr-2025 según prensa; 58 casos confirmados en el país en 2026 hasta el periodo VIII. Letalidad de 2026p: 46,55 % (27 de 58, INS); en el país hubo 23 casos en 2024, 125 en 2025 y 58 en 2026p (INS). La emergencia sanitaria del 10-abr-2025 sigue siendo de prensa (sin verificar).

### 3.4 Migración

**Stock y flujo.**

```
M_t = M_{t−1} + A_t − S_t                       (llegadas y salidas)
A_t = π_t · (1 + η · M_{t−1}/M̄) · (1 − c_t)      π: empuje (crisis de Venezuela, exógeno); η: red de paisanos; c: cierre de la frontera
```

- Migración neta (WDI; estimada por ONU): +104.373 (2016), +431.072 (2017), **+495.524 (2018)**, +396.826 (2019), +227.130 (2020), +199.070 (2021), +183.180 (2022), +154.521 (2023), +141.643 (2024). Tras 2020, el flujo cae a un ritmo medio de 0,89 al año (cálculo propio).
- Stock de inmigrantes (ONU): 145.504 (2015), 1.932.807 (2020), 3.063.518 (2024). Sumar la migración neta de 2016-2020 a 2015 da 1,80 millones (−7 % frente al stock de 2020); con 2021-2024 da 2,48 millones (−19 % frente a 2024; el 2,61 de la versión anterior incluía 2025).
- Migración Colombia: 2.808.905 migrantes de Venezuela presentes al 31-jul-2024; 2.278.850 en el ETPV; 1.932.074 con PPT.
- Cierres de la frontera: 19-ago-2015 (más de 10.000 colombianos expulsados; 1.950 deportados y 22.342 retornados por su cuenta a octubre de 2015, según un informe de la ONU citado en búsqueda; otra fuente: al menos 23.738 retornados o deportados al 15-sep-2015 según OCHA, citado en Wikipedia) y la reapertura del 26-sep-2022 (confirmada en Wikipedia, «2022 in Colombia») tras 2.595 días de cierre vehicular (cuenta exacta desde el 19-ago-2015). Peñaloza-Pacheco ubica en 2016 la intensificación del flujo cuando se reabrieron los pasos tras casi un año de cierre.
- Regularización: el ETPV tiene 2.464.358 pre-registros; 29,7 % cayó en el primer mes (731.015) y 87,3 % al cierre de abril de 2022. Es una difusión por plazo, no por contagio social: **no se ajusta con un modelo de Bass**.

**Reparto territorial.** `llegadas_{m,t} = A_t · enclave_m`, con `enclave_m` = parte del stock venezolano de los censos de 1993 y 2005 (variables `early_ven93` y `early_ven05` del paquete de Bahar, Ibáñez y Rozo; el do-file las nombra pero no define su construcción: la lectura como stock de 1993 y 2005 no se pudo comprobar), y converge a la distribución observada (Bogotá 21,0 %, Antioquia 13,8 %, Norte de Santander 11,7 %, Atlántico 7,1 % en 2024; censo de 2018: Bogotá 223.712, Atlántico 110.229, Antioquia 105.987, Norte de Santander 97.378). El censo cuenta 1.742.927 venezolanos ingresados en los siete años previos según Migración Colombia (citado por el DANE; con subregistro).

**Efectos por cada punto porcentual que sube la presencia migrante** (`s_d`; en Peñaloza-Pacheco es la fuerza laboral, en Lombardo et al. la población departamental):

```
Δ ln salario_hora         = −0,004 · s_d          (Peñaloza-Pacheco 2022; más en informales y baja calificación)
Δ ln ingreso laboral p.c. = −0,01  · s_d          (Lombardo et al. 2021)
Δ Gini = +0,002 · s_d ;  Δ pobreza = +0,5 pp · s_d ;  Δ pobreza extrema = +0,2 pp · s_d
Δ empleo baja calificación = −0,1 pp · s_d
Caruso et al. (2021): −10 pp en salario informal urbano por punto (rango alto; pendiente de leer)
Voto: − partido de gobierno, + derecha, + participación (Rozo y Vargas 2021; magnitud pendiente)
```

El peso nacional de venezolanos pasó de 0,07 % (2015) a 3,6 % (2019) según el estudio de Peñaloza-Pacheco; con 2,81 millones en 2024 y unos 52 millones de habitantes ronda 5,4 % (cálculo aproximado). Los coeficientes son locales (departamento), y en un modelo nacional deben tomarse como efectos sobre la cola baja y el sector informal.

**Hacia afuera.** Colombianos en el exterior (stock ONU): 1,01 millones (1990), 1,44 (2000), 2,53 (2010), 2,87 (2019). Remesas: 0,36 % del PIB en 1970, 1,61 % en 2000, 3,25 % en 2003, 2,56 % en 2020 y 2,87 % en 2025 (USD 13.129 millones).

### 3.5 Dónde se conectan los bloques (qué mueve a qué)

```
ENSO ──► capital agrícola, energía, inflación ──► economía, fiscal
     └─► tipo de evento (incendio / inundación) ──► territorio, ilegal (rentas de deforestación), tierra
     └─► dengue ──► Estado (carga sanitaria)
Desastre súbito ──► daño ──► gasto de emergencia ──► fiscal ──► ejecución (Estado) ──► reconstrucción
                          └─► institución nueva (ventana) ──► Estado, política
Epidemia ──► rigor ──► economía, pobreza ──► sociedad (movilización) ──► política (apoyo breve + desgaste)
Migración ──► oferta laboral informal ──► economía, desigualdad ──► opinión, política (voto), medios (encuadre)
```

## 4. Eventos históricos 1970-2026

Fecha, magnitud, canal y fuente. «Sin dato» significa que no se halló una fuente verificable con cifra.

| Fecha | Evento | Magnitud | Canal | Fuente |
|---|---|---|---|---|
| 1970-72 | La Niña | ONI −1,36 | clima | NOAA; sin dato de impacto |
| 1972-73 | El Niño | ONI +1,84 | clima | NOAA; sin dato de impacto |
| 1973-76 | La Niña doble | ONI −2,04 y −1,58 | clima | NOAA; sin dato de impacto |
| 1979-11-23 | Sismo del Viejo Caldas (El Cairo, Valle) | M 6,4; profundidad 108 km; 27 muertos | sismo | USGS; ERN-2004: 485 viviendas destruidas; pérdidas de USD 27,9 M (Manizales el más afectado) |
| 1979-12-12 | Maremoto de Tumaco y El Charco (Nariño) | M 7,7 (Ms, USGS; la literatura da Mw ≈ 8,1-8,2); 452 muertos, 95 desaparecidos (otras fuentes: 300-600) | sismo, tsunami | ERN-2004: 3.081 casas destruidas. Sin cifra de pérdidas en USD; el ERN anota que ni este ni el anterior generaron la reacción ni la movilización que sí generó Popayán en 1983 |
| 1982-83 | El Niño | ONI +2,14 | clima | NOAA; sin dato de impacto |
| 1983-03-31 | Terremoto de Popayán | M 5,5 (mb; Wikipedia: Mw 5,6); 287 muertos (Wikipedia: 267) | sismo | ERN-2004: daño USD 377,8 M (0,98 % del PIB) |
| 1985-11-13 | Armero (Nevado del Ruiz) | 23.500-28.000 muertos (Wikipedia: 22.540-23.000 o más) | lahar | ERN-2004; USGS. Origen de la Ley 46 de 1988 |
| 1986-88 | El Niño | ONI +1,49 | clima | NOAA; sin dato de impacto |
| 1988 | La Niña | ONI −1,85 | clima | NOAA; IDEAM: 18.728 polígonos de inundación |
| 1991-92 | El Niño y racionamiento eléctrico (desde el 2-mar-1992) | ONI +1,54 | clima, energía | NOAA; prensa. El informe de la Contraloría de 1992 no se halló |
| 1992-10-17/18 | Sismos del Atrato Medio | M 7,2; 26 muertos (ERN; Wikipedia: 10) | sismo | ERN-2004: daño USD 45,2 M (0,09 % del PIB) |
| 1994-06-06 | Terremoto y avalancha de Tierradentro (Páez) | M 6,8; ≈1.100 muertos | sismo | ERN-2004: daño USD 150,1 M (0,18 % del PIB) |
| 1997-98 | El Niño | ONI +2,37 | clima | NOAA; CEPAL: USD 564 M (0,57 % del PIB), vía prensa (no verificado) |
| 1998-2000 | La Niña larga | ONI −1,53; 24 trimestres | clima | NOAA; IDEAM 2000; sin dato de impacto |
| 1999-01-25 | Terremoto del Eje Cafetero | M 6,1; 1.185 muertos | sismo | CEPAL 1999; CONPES 3131: USD 1.589-1.857 M (2,2 % del PIB) |
| 2007-08 | La Niña | ONI −1,76 | clima | NOAA; sin dato de impacto |
| 2009-10 | El Niño y epidemia de dengue de 2010 | ONI +1,50; 664,2 casos por 100.000 | clima, salud | NOAA; INS |
| 2010-11 | La Niña y ola invernal | ONI −1,57; 3,22 millones en el RUD | clima | CEPAL-BID 2012: 11,2 billones de pesos |
| 2013 | Epidemia de dengue | 474,5 por 100.000 | salud | INS |
| 2014-16 | El Niño | ONI +2,59 | clima | NOAA; DNP vía Banco Mundial: 3,1 billones; Melo León: −0,6 pp |
| 2015-16 | Zika | ≈105.000 casos sospechosos (9-ago-2015 a 12-nov-2016) | salud | CDC, MMWR 65(49) (verificado) |
| 2015-05-18 | Avalancha de Salgar (Antioquia) | daños de 0,5 billones; 83-104 muertos (Wikipedia) | avalancha | Banco Mundial 2022 (que la rotula «Atlántico» por error) |
| 2015-08-19 | Cierre de la frontera y expulsión de colombianos | >10.000 expulsados; 22.342 retornados a oct-2015 | migración | prensa y informe ONU vía búsqueda |
| 2016-18 | Éxodo venezolano | migración neta +104.373 (2016), +431.072 (2017), +495.524 (2018) | migración | WDI; Peñaloza-Pacheco |
| 2016 y 2019 | Epidemias de dengue | 356,1 y 465,9 por 100.000 | salud | INS |
| 2017-03-31/04-01 (noche del 31-mar a madrugada del 1-abr) | Avalancha de Mocoa | 290-336 muertos (Wikipedia: 336, 329 identificados); 1,2 billones invertidos | avalancha | Decreto 601 de 2017; CONPES 3904 vía Banco Mundial |
| 2018-04 a 08 | Censo RAMV (abr-jun) y PEP-RAMV (desde agosto) | 442.462 inscritos; 63,8 % recibió PEP (≈281.000); las dos primeras rondas de PEP (2017 y feb-2018) fueron solo 182.000 | migración | Lombardo et al. 2021, que cita a Bahar et al. |
| 2020-03-06 | Primer caso confirmado de COVID-19 (anunciado el 6-mar; el caso 1 del INS se notificó el 2-mar); aislamiento obligatorio desde las 00:00 del 25-mar | 6.390.971 casos; 184.393 muertes; PIB −6,8 %; desempleo 15,9 %; pobreza 42,5 % | pandemia | INS; DANE; OxCGRT |
| 2020-11-16 | Huracán Iota (categoría 4) en San Andrés y Providencia | 1,3 billones invertidos | huracán | Banco Mundial 2022 (UNGRD) |
| 2020-23 | La Niña triple | ONI −1,11 y −0,91; 2022: 13.665 eventos y 1.356 fallecidos | clima | NOAA; UNGRD |
| 2021-04-28 | Paro nacional | pobreza 42,5 % de fondo | sociedad | prensa y análisis (sin serie) |
| 2021-05 a 2023-06 | Pre-registro del ETPV | 2.464.358 | migración | Migración Colombia (API) |
| 2022-09-26 | Reapertura vehicular de la frontera | 2.595 días de cierre | migración | R4V y prensa (vía búsqueda) |
| 2023-24 | El Niño | ONI +1,99; 7.368 incendios (70 % de los eventos de 2024); 309.627 casos de dengue en 2024 | clima, salud | NOAA; UNGRD; SIVIGILA; UNIDIR |
| 2024-07 | Presencia de venezolanos | 2.808.905 | migración | Migración Colombia |
| 2025-04 | Fiebre amarilla en Tolima | 115 casos confirmados en Tolima en 2025 | salud | INS; emergencia sanitaria declarada el 10-abr según prensa (sin verificar) |
| 2026-08-10 | Terremoto de Chocó | M 7,4; 335 muertos y 243.409 viviendas afectadas (UNGRD, corte 9-oct); 54 billones de reconstrucción (Minvivienda, 24-oct) | sismo | OPS SITREP 1; UNGRD vía Vanguardia (prensa) |
| 2026 (en curso) | El Niño | ONI +2,73 (SON 2026) | clima | NOAA; Anif: −0,64 pp al PIB agropecuario, inflación de 6,6 % hasta 7,3 % (prensa) |

## 5. Para qué sirve cada fuente

| Uso | Fuentes |
|---|---|
| **Entrada** (mueven el modelo) | `noaa-oni-enso`; `usgs-comcat-colombia`; `oxcgrt-covid-politicas`; `wdi-migracion-remesas-colombia` (flujo de migración); `migracion-colombia-etpv-preregistro` |
| **Calibración** (lo que debe reproducir) | `cepal-bid-2012-ola-invernal`; `cepal-1999-eje-cafetero`; `ern-colombia-2004-desastres`; `conpes-3131-forec`; `ungrd-emergencias-*`; `ins-covid-casos-positivos`; `dane-*-2020`; `migracion-colombia-informe-venezolanos-2024`; `dane-cnpv2018-migrantes-retornados-venezuela` |
| **Validación** (fuera de muestra) | Terremoto y El Niño de 2026 (`terremoto-2026-balance-prensa`, `paho-sitrep1-terremoto-2026`, `anif-nino-2026-prensa`); `abbott-2021-rt-colombia`; `ins-sivigila-*`; `ins-informe-evento-dengue-2023`; `hdx-desinventar-colombia` |
| **Parámetro** (elasticidades de estudios) | `cepal-2026-informe-especial-3-nino`; `penaloza-pacheco-2022-mercado-laboral`; `lombardo-2021-cedlas-290-exodo-distribucion`; `rozo-vargas-2021-votos-migrantes`; `caruso-2021-venezuela-spillovers`; `dube-vargas-2013-commodity-conflict`; `lauer-2020-incubacion-covid`; `li-2020-wuhan-r0` |
| **Estructura** (cómo funciona) | `ley-1523-2012-gestion-riesgo`; `conpes-3131-forec`; `bm-2022-nota-riesgo-desastres`; `unidir-2025-farc-nino-amazonia` |

## 6. Qué falta

1. **DesInventar municipal.** No se pudo descargar (error del servidor de UNDRR el 5-dic-2026; el enlace oficial de Colombia, download_base.jsp?countrycode=col, da 404 y main.jsp 404/500). Hay que pedirlo a la UNGRD/OSSO o a UNDRR; sin él no hay serie municipal de eventos antes de 2018 (los conjuntos abiertos de la UNGRD empiezan en 2018-2019). Los resúmenes de HDX son nacionales y los «afectados» no sirven como serie.
2. **Impacto de cada episodio de El Niño y La Niña anterior a 1997.** Solo 1997-1998 y 2015-2016 tienen estudios consolidados (según prensa); no se halló estudio con cifras para 1972-73, 1982-83, 1986-88, 1991-92 ni para las Niñas de 1973-76, 1988, 1998-2000 y 2007-09. El racionamiento eléctrico de 1992 necesita su informe primario (Contraloría 1992) y series de XM/UPME.
3. **Los umbrales de Andrian et al. (2024) y los textos de Abril-Salcedo, Dube-Vargas, Poveda, Caruso y Delgado-Prieto.** Los editores bloquean las descargas automáticas; sus cifras se tomaron de CEPAL (2026) o de resúmenes.
4. **COVID.** Falta el exceso de mortalidad (DANE, estadísticas vitales), la vacunación, la movilidad y un R0 de Colombia publicado. 2020 está subregistrado por falta de pruebas. El déficit fiscal de 2020 y los decretos del FOME necesitan fuente primaria.
5. **Dengue y arbovirosis antes de 2017.** Solo hay informes de evento por año; los microdatos del SIVIGILA se piden al INS. Falta la serie municipal 2007-2016.
6. **Migración.** No se descargó una serie anual 2015-2023 de venezolanos en Colombia (los informes mensuales de Migración Colombia existen; solo se bajó el de 2024). No hay magnitudes de Rozo y Vargas ni de Caruso et al. Nada verificado sobre migración y reclutamiento por grupos armados, delincuencia o recaudo municipal. El 1970-1990 de la emigración colombiana (Venezuela, EE. UU.) solo existe como migración neta modelada.
7. **Religión.** Ninguna fuente verificada sobre la respuesta de las iglesias a desastres, pandemia o migración (solo reseñas de búsqueda).
8. **Medios.** Sin datos sobre cobertura de Armero, de La Niña 2010-2011 o de desinformación en la COVID. Solo un estudio de prensa sobre migración (Ciesielski e Hormaza 2024).
9. **Sociedad.** Sin serie de protestas (CINEP «Luchas sociales», ACLED): el sitio del CINEP cerró la conexión y no se probó ACLED.
10. **Opinión.** Latinobarómetro y LAPOP: bases no descargadas; la cifra de actitudes hacia migrantes es de segunda mano. Falta confianza institucional antes y después de un desastre.
11. **Alianzas.** Solo FOREC (documentado) y la conducta de armados frente a la COVID (HRW). Sin hechos con fallo judicial ni informe oficial sobre pactos tras un choque.
12. **Terremoto de 2026.** Falta el boletín de la UNGRD, el decreto de emergencia económica y el costo oficial. Las cifras vienen de prensa que cita a la UNGRD y al Ministerio de Vivienda. El conjunto abierto de la UNGRD de 2025 no trae 2026 (verificado) y no se halló evidencia de una emergencia económica declarada.
13. **Pistas sin verificar:** las diapositivas de Gallego, Vargas, Wright y Becerra («Catastrophes, aid and civil conflict: floods in Colombia», 2016) devolvieron la portada de la universidad; el informe de CWS sobre iglesias y migración venezolana; el paquete de replicación de Rozo y Vargas.

## Verificación

Verificador adversarial `verif-F20`, 5-dic-2026. Descargas y scripts fuera del repo (`trabajo-local/choques/verif-F20/`). Catálogo corregido: `datos/catalogo/F20.json` (61 entradas, parsea).

### 1. Enlaces
- **92 URL distintas** (61 `url` y 31 `url_datos`). **78** respondieron 2xx o 3xx a la primera. De las **14** restantes, **8** abren con otra forma de pedirlas: los tres PDF de la CEPAL (HEAD 403, GET 206), el archivo de Abbott (URL firmada de S3), el PDF del WIDER (200 con User-Agent de navegador), el SGC (200, pero es una aplicación de JavaScript sin contenido en el HTML), el CDC y R4V (403 a curl, abren con WebFetch).
- **5 son páginas de editoriales que dan 403 a las máquinas**, pero los DOI existen y coinciden en Crossref: Andrian et al. (BID), Poveda, Abril-Salcedo (Wiley), Dube-Vargas y Caruso (OUP).
- **1 está roto: DesInventar Colombia.** El enlace oficial (`download_base.jsp?countrycode=col`) da 404 y `main.jsp?countrycode=col` 404; `profiletab.jsp` 500. Ningún dato de Colombia se pudo bajar.
- **No existe o no es público:** el conjunto UNGRD de 2018 (`ngh9-6gd7`) responde «debe iniciar sesión».

### 2. Muestras de las 5 fuentes más importantes (más 7 de apoyo)

| Fuente | Qué se bajó | Variables, años y unidad confirmados | Resultado |
|---|---|---|---|
| ONI de NOAA | `oni.ascii.txt`, 923 líneas | SEAS, YR, TOTAL, ANOM (°C); DJF 1950 a SON 2026; trimestre móvil global | Los 17 + 17 episodios, las dos cadenas de Markov y los picos medios de la sección 1.3 y 3.1 coinciden. Única diferencia: son 22 años de La Niña (no 21) |
| UNGRD (3 conjuntos Socrata) | 25.857 + 16.036 + 6.506 filas | fecha, departamento, municipio, evento, fallecidos, personas, viviendas...; 2019-2025; evento-municipio | Eventos, fallecidos y personas por año coinciden; 58 % de 2022 y 70 % de 2024 confirmados. **Municipios mal contados** (ver 5.2). El conjunto 2025 no trae 2026 |
| INS COVID (`gt2j-8ykr`) | conteos y agregados por API | una fila por caso, fechas como texto; 2020-03-02 a 2024-01 | 6.390.971 casos, 184.393 con fecha de muerte y los cuatro picos mensuales coinciden; los crecimientos 0,0738 y 0,0549 y los R efectivos 1,46 y 1,32 se reproducen exactamente |
| WDI (6 indicadores) | JSON del API | remesas % PIB y USD 1970-2025; migración neta 1960-2025; stock de inmigrantes solo 8 puntos (1990-2024) | Todos los valores citados coinciden |
| USGS ComCat | CSV de 142 filas | time, latitude, longitude, depth, mag, magType, place; 1970-07-31 a 2026-10-12 | 45/18/5 sismos con «Colombia» en el lugar para M ≥ 6, 6,5 y 7; tasas y IC de Poisson reproducidos |
| De apoyo | HDX (xlsx de 16 KB), OxCGRT (CSV de 43,8 MB), SIVIGILA (4 conjuntos), ETPV (26 meses), Abbott (4.175 filas), IDEAM (4 conteos), paquete de Mendeley (do-file) | | Todo coincide: sumas por década del HDX, rigor 87,2/66,3/74,0/63,2/27,8, dengue 2017-2024, 87,3 % del ETPV a abril de 2022, Rt 1,10/1,11/1,07/1,02 |

### 3. Parámetros de estudios confirmados con el texto
- **Leídos y confirmados:** ERN 2004 (daños, % del PIB, inversiones, muertos, eventos menores), CEPAL 1999, CONPES 3131, CEPAL-BID 2012, nota del Banco Mundial 2022, CEPAL 2026 (Cuadro 2), Peñaloza-Pacheco (−0,4 % y −0,1 pp por punto de oferta laboral), Lombardo et al. (−1 %, +0,002, +0,5 pp, +0,2 pp), UNIDIR 2025, Wright 2017, Ibáñez et al. 2019, informe de dengue 2023 (13 incidencias; la correlación de 0,62 con n = 13 se reproduce), informe de fiebre amarilla 2026, Migración Colombia 2024, DANE (PIB, GEIH de dic. y mayo, pobreza, censo 2018, migraciones exteriores), Lauer 2020 (5,1 d) y Li 2020 (R0 2,2; intervalo serial 7,5 d).
- **Solo el resumen** (artículo bloqueado por el editor): Abril-Salcedo (730 puntos básicos entre los meses 5 y 9: confirmado), Caruso (−10 pp: confirmado), Poveda, Dube-Vargas, López-Uribe, Delgado-Prieto.
- **No se pudo leer ni el resumen con magnitudes:** Andrian et al. (solo vía CEPAL 2026), Rozo y Vargas (sin magnitudes), Latinobarómetro y MPI (403).

### 4. Fechas y magnitudes contra una segunda fuente
Coinciden: 6-mar-2020 (primer caso), 28-abr-2021 (paro), 19-ago-2015 (cierre), 26-sep-2022 (reapertura; 2.595 días es la cuenta exacta), 16-nov-2020 (Iota, categoría 4), 25-ene-1999, 31-mar-1983, 6-jun-1994, 10-ago-2026 (USGS, SGC, OPS y prensa), Salgar 18-may-2015, aislamiento desde el 25-mar-2020. Cifras que **difieren** entre fuentes (se anotaron rangos): Tumaco 1979 (Ms 7,7 en USGS; Mw ≈ 8,2 en la literatura; 300-600 muertos), Popayán (267-287), Armero (22.540-28.000), Atrato Medio (10-26 muertos; daños de USD 45 M frente a más de 100 M), Eje Cafetero (1.185 oficial; 1.900 en Wikipedia), Mocoa (fecha 31-mar/1-abr; 329-336 muertos), Salgar (83-104). Usar rangos en la calibración.

### 5. Correcciones hechas
1. **ONI:** son 22 años de La Niña, no 21 (JSON).
2. **Municipios de la UNGRD:** el catálogo contaba solo el nombre del municipio (818/851/853/859; 869/972; 879); lo correcto, por departamento y municipio, es 874/916/926/923; 935/1.048; 955 (JSON).
3. **UNGRD 2025:** no cubre «hasta 2026»; termina el 31-dic-2025 y no incluye el terremoto (JSON).
4. **HDX:** son tres archivos (no tres hojas); el Temporal tiene una hoja (JSON).
5. **Canal del Dique «13,4 % en 2016»:** no está en la nota citada (que es del 21-may-2015); se reemplazó por lo que sí dice (9,8 %, La Mojana 10 %, vivienda 11,7 %) en el JSON y en esta nota.
6. **Terremoto 2026:** el desglose «24,5 en edificaciones y 5,5 en infraestructura», la estimación de BTG Pactual y la «emergencia económica» no están en las notas de Vanguardia; se retiraron o marcaron. Sí están: 335 muertos, 243.409 viviendas, 54 billones (de 30), 19-19,7 en vivienda.
7. **PEP «cerca de 500.000»:** era falso. El RAMV inscribió 442.462 (abr-jun 2018) y 63,8 % recibió PEP; las dos primeras rondas fueron 182.000.
8. **Invamer:** el 41 % de junio y la atribución a «mayor confianza» no están en la nota citada; solo se verificó 23 % → 52 % y 70 % de aprobación de la gestión.
9. **UNODC:** el catálogo decía que el informe no atribuía el salto de 2021 a la pandemia; el resumen ejecutivo sí la cita entre los factores. «−7 %» y la erradicación quedan sin verificar. Se agregaron los rendimientos de la coca (4,7 → 6,4 t/ha; 5,6 → 7,9 kg/ha), útiles para el choque tecnológico.
10. **Ley 1523 de 2012:** no crea la UNGRD (la creó el Decreto-ley 4147 de 2011).
11. **Peñaloza-Pacheco:** el −0,4 % es por punto de la fuerza laboral, no de la población (la nota mezclaba las dos bases de Lombardo y Peñaloza).
12. **Migración acumulada:** la suma 2021-2024 es 2,48 millones (−19 %), no 2,61 (−15 %, incluía 2025).
13. **Fiebre amarilla:** la letalidad es 46,55 % (27 de 58) según el INS, no «cerca de 45 % en prensa».
14. **HRW:** la fecha es 15-jul-2020 (la URL con 14 redirige).
15. **Ibáñez et al. 2019:** el PDF sí se descarga (con User-Agent de navegador); panel 2010-2016, sin causalidad reclamada.
16. **Ciesielski y Hormaza:** autora Carolina (no «I. C.»); artículo accesible.
17. **CONPES 3131:** el texto dice 31 gerencias; el Anexo 2 numera 44 filas; las cifras 28, 32 y 43 no se verificaron.
18. **CEPAL-BID:** la distribución de daños estaba mal redactada (vivienda es 38 % del total dentro de hábitat 44 %).
19. **OxCGRT:** el máximo de 90,74 va del 27-abr al 5-may-2020; **ERN:** Atrato Medio sí tiene % del PIB (0,092); la Tabla 1.67 trae una errata (13,6 % por 86 %); **Banco Mundial:** rotula Salgar como «Atlántico» (error de la fuente).
20. **Supuesto del SEIR:** el tiempo de generación de 5,2 días coincide con la incubación de Li, no con su intervalo serial (7,5 d); y la «lista de ≥ 250 muertos» puede omitir eventos (picos del HDX en 1974 y 1987).

### 6. Lo que sigue sin verificar o no existe
- **No existe en la fuente citada:** Canal del Dique 13,4 % de 2016; 24,5/5,5; BTG Pactual; emergencia económica de 2026; Invamer 41 % de junio; confianza en el Gobierno atribuida por Invamer; «−7 %» y erradicación de la UNODC; indagaciones de la Procuraduría y la Contraloría sobre el Fondo Adaptación.
- **Sin verificar (segunda fuente no hallada):** 1997-98 CEPAL USD 564 M; racionamiento eléctrico del 2-mar-1992; regla fiscal suspendida el 15-jun-2020; emergencia sanitaria de fiebre amarilla del 10-abr-2025; Latinobarómetro «cuatro de cada cinco»; magnitudes de Rozo y Vargas; el uso de `early_ven93` y `early_ven05` como stock censal; intervalos de Andrian et al.
- **Pendiente de buscadores:** el deslizamiento de Villatina (1987) y el pico de 1974 del HDX, que podrían entrar en la lista de grandes desastres.
- **Límite de la verificación:** no se pudo hacer más búsqueda web (se agotó el cupo de la sesión); las segundas fuentes de eventos son Wikipedia y los propios estudios, no fuentes primarias.
