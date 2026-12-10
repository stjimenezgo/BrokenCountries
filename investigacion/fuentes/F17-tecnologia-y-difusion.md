# F17 · Choque «tecnología y difusión»: fuentes y parámetros

> Etiqueta: choque-F17 · Rama: contrafactuales-pnd · 5-dic-2026 · Catálogo: `datos/catalogo/F17.json` (53 entradas, 205 parámetros, 191 con valor numérico)
> Qué cubre este choque: celular, internet, redes sociales, pagos digitales, factura electrónica, semillas y técnicas agrícolas, técnicas petroleras, rendimiento de la coca, drones, automatización e IA, energías renovables.

## 1. Qué existe y la columna vertebral

Hay buena información para **medir la difusión** (series nacionales desde 1960 y paneles municipales desde 2015) y para **datar los saltos** (eventos con fecha y magnitud). Hay poca información causal **en Colombia** sobre qué le hace cada tecnología a la política, la violencia o el recaudo: casi todos los efectos medidos vienen de África, de muestras globales o de Perú. Esa diferencia manda en todo lo que sigue: la difusión se puede calibrar con datos propios; la reacción de los motores, en su mayoría, solo por analogía y con rangos amplios.

Las seis fuentes que más alimentan:

| # | Fuente | Para qué sirve | Entrada del catálogo |
|---|---|---|---|
| 1 | **WDI/UIT** (celular, internet, banda ancha, telefonía fija, 1960-2024) más las curvas de Bass ajustadas aquí | Mover y calibrar la difusión nacional; validar fuera de muestra | `wb-wdi-tic-colombia` |
| 2 | **Paneles de MinTIC en datos.gov.co**: internet fijo por municipio (2017-2023 por proveedor y tecnología; 2023-2026 con penetración), cobertura móvil 2G-5G por centro poblado (2015-2023), abonados | Difusión municipal; cobertura como variable explicativa del efecto sobre territorio, política y sociedad | `mintic-internet-fijo-municipio`, `mintic-internet-fijo-tecnologia-segmento`, `mintic-cobertura-movil`, `mintic-telefonia-movil-abonados` |
| 3 | **CHAT** (Comin y Hobijn) y **FAOSTAT** (arroz, cereales, café) | Los saltos históricos 1970-2001 que ningún otro panel cubre: tractores, fertilizante, TV, telefonía, revolución verde, roya | `chat-comin-hobijn`, `owid-fao-arroz-cereales-colombia`, `owid-fao-cafe-colombia` |
| 4 | **UNMAS 2026** (drones armados) y **UNODC/SIMCI 2023 y 2024** (rendimiento de la coca) | Choque tecnológico de los armados y de la economía ilegal | `unmas-colombia-drones-2026`, `unodc-simci-coca-2023`, `unodc-simci-coca-2024` |
| 5 | **Estudios del efecto**: Guriev et al. (3G y confianza), Manacorda y Tesei (móviles y protesta), Fergusson y Molina (Facebook y protesta), Bellon et al. (factura electrónica), IPA/BID (Ingreso Solidario) | Elasticidades para mover los motores de opinión, política, sociedad y fiscal | ver sección 2 |
| 6 | **Global Findex** (2011-2024) y **DIAN** (facturadores) | Pagos digitales y factura electrónica: calibración de los motores fiscal y económico | `worldbank-findex-colombia`, `dian-factura-electronica-2024` |

Lo que sale de esta ronda y no estaba en ninguna fuente: **parámetros de Bass para Colombia estimados aquí** sobre series de la UIT (sección 3). Son estimaciones propias, no publicadas.

## 2. Por qué canal entra el choque en cada motor

Convención: **fuerte** = efecto medido, con magnitud, en Colombia; **media** = magnitud medida fuera de Colombia o en Colombia sin identificación causal; **débil** = solo mecanismo o cifras descriptivas; **sin dato** = no se halló fuente.

### Economía
- **Productividad agrícola por semilla y técnica** (media-fuerte). El rendimiento del arroz pasa de 1,94 t/ha en 1966 a 4,26 en 1974 (+120 %, ln = 0,79) y luego se estanca: es un salto de cambio técnico con meseta, que una tasa fija de crecimiento no puede reproducir. Es un salto **del arroz**, no del agro entero: el índice de productividad total de factores del USDA ERS para Colombia sube solo 7,6 % entre 1966 y 1974 (60,8 a 65,5; el producto, 25,7 %). El rendimiento de los cereales va de 1,28 (1961) a 2,38 (1975) y 4,42 t/ha (2024). Fuente: FAOSTAT vía OWID. El café sube de 483 mil t (1976) a 782 mil t (1981) (+62 % en FAO), antes de la variedad Colombia (1982); pero 1976 es un año valle (la FNC registra 6,66 millones de sacos y la FAO 8,05), y desde 1977 el aumento es de +22 % (FAO) a +26 % (FNC).
- **Pérdida biológica que anula la técnica** (media). La roya de 2008-2011 baja la producción de café en 31 % en promedio durante los años de epidemia frente a 2007 (Avelino et al., 2015; la FNC en año calendario da -29 %: 12,62 millones de sacos en 2007 y 9,00 de promedio 2008-2011); en FAO la caída 2008 a 2009 es de 32 % (689 mil a 469 mil t, igual a la FNC: 11,48 a 7,81 millones de sacos) y el rendimiento pasa de 0,94 a 0,61 t/ha. El índice agrícola del USDA ERS corrobora el choque por otra vía: la productividad total cae de 105,0 (2008) a 88,0 (2011), -16 %. Solo el 35 % del área tenía variedades resistentes en 2010 y hoy es 87 % (World Coffee Research). Se puede modelar como pérdida = ℓ·(1 − r), con r la fracción resistente. Con r = 0,35 y pérdida de 0,31, ℓ ≈ 0,48: es un valor **derivado aquí, no estimado**.
- **Fricciones de información y precios** (media, fuera de Colombia). Los móviles reducen la dispersión de precios de granos entre 10 y 16 % en Níger (Aker, 2010); en Kerala la reducción fue mayor (Jensen, 2007). Sin estudio colombiano.
- **Automatización e IA** (media). Fedesarrollo y BID: 58 % de los trabajadores colombianos con alta probabilidad de ser afectados a mediano plazo (54 % Bolivia, 61 % Ecuador, 65 % Perú), según la nota de Valora Analitik; el PDF no se pudo abrir. OIT y Banco Mundial (WP 121): en América Latina el 26-38 % de los empleos está expuesto a IA generativa, el 2-5 % tiene potencial de automatización total y el 8-14 % de aumento de productividad; en Colombia el empleo con alto potencial de automatización es 5,5 % entre las mujeres, 1,6 % entre los hombres, 3,9 % urbano y 0,8 % rural (Figura 12). Las dos cifras miden cosas distintas: usar 58 % como techo de exposición y 2-5 % como piso de sustitución completa.
- **Energía** (media). La subasta del 22-oct-2019 adjudicó 1.298 MW (5 eólicos y 3 solares) a $95,65 por kWh, unos $50 por debajo de los contratos bilaterales, con meta oficial de pasar de menos de 50 MW a más de 2.200 MW en 2022. Lo adjudicado no es lo instalado.

### Fiscal
- **Factura electrónica** (débil en Colombia, media por analogía). DIAN: 1.143.000 facturadores en marzo de 2024 (181.000 nuevos en un año) y 2.327 millones de facturas en 2023 (820 millones en 2020, 1.556 en 2021 y 1.907 en 2022), pero la propia DIAN dice que el aumento de facturas no se ve en el recaudo de enero de 2024. En Perú, la obligación aumentó las ventas gravables reportadas 7,4 % en el primer año y la adopción efectiva más de 12 % (Bellon et al., 2022), con efecto concentrado en pequeñas empresas y sin traslado uno a uno al IVA. **No hay estudio causal colombiano** del efecto sobre el IVA.
- **Pagos digitales y transferencias** (media-fuerte). Ingreso Solidario (4-abr-2020, 160.000 pesos al mes): 3.084.987 hogares en abril de 2021 y 5,6 billones de pesos; ser elegible subió 14 puntos la probabilidad de abrir una cuenta (+50 % relativo), con regresión discontinua sobre 3.563 hogares. Sin desincentivo laboral. Findex: cuenta de dinero móvil de 4,7 % (2017) a 21,8 % (2021) y 39,2 % (2024); salario recibido en cuenta de 47 % (2014) a 68 % (2024). Bre-B (6-oct-2025) abre otro escalón: más de 36 millones de usuarios con llave al año (dato de resumen de búsqueda, **no verificado**: el sitio del Banco de la República sirve un desafío anti-bot).

### Estado
- **Capacidad de entrega** (media). Ingreso Solidario se montó en menos de un mes con Banca de las Oportunidades, Asomóvil y MinTIC (cruce de bases y campaña de SMS para abrir cuentas digitales): la tecnología de pago acorta la cadena entre el decreto y el hogar. Cada peso que pasa por cuenta digital deja rastro, lo que baja la fuga posible en esa cadena; no hay estimación de cuánto.
- **Costo de proteger** (media). La amenaza de drones obliga a gasto nuevo: el proyecto «Escudo Anti Drones» se estima en USD 1.690 millones (invitación a 117 empresas de 27 países, marzo de 2026), mientras el registro de drones civiles pasó de 55 (2022) a 7.291 (2025) y el de pilotos de 12 a 4.497.
- **Contratación electrónica** (sin dato). SECOP II está en datos abiertos (5,75 millones de filas) pero no se halló estudio colombiano con magnitud.

### Territorio
- **Cobertura móvil y violencia** (sin dato en Colombia). Pierskalla y Hollenbach hallan que la cobertura celular aumenta la violencia organizada en África; Shapiro y Weidmann hallan lo contrario en Irak. El signo es ambiguo y depende de quién coordina mejor, el armado o el civil que denuncia. El panel de MinTIC por centro poblado (2015-2023) permite estimarlo para Colombia: es la primera tarea pendiente.
- **Drones como tecnología de control** (media). Ataques efectivos con drones armados: 61 (2024) a 333 (2025), +445 %; 63 % en Nariño, Cauca y Valle del Cauca; primer uso ofensivo documentado en 2019 (Tumaco, 600 g) y de vigilancia desde 2018. Las víctimas de las fuerzas militares por toda hostilidad pasan de 464 (2023) a 938 (2025), +102 %: es una correlación y no se debe leer como efecto del dron solo. La Defensoría reportó presencia de grupos armados en el 71 % de los municipios (dic. 2024). El contraste de cifras es grande: el ministro habló de 8.395 «ataques» en 2025 ante el Senado (27-ene-2026), de los cuales 333 efectivos (4 %), con 20 muertos y 297 heridos.

### Ilegal
- **Rendimiento de la coca** (fuerte, con cautela). Hoja fresca de 6,4 a 8,5 t/ha/año (+33 %) entre 2022 y 2023 y cocaína potencial por hectárea cosechada de 7,8 a 10,7 kg (+37 %), con área de 230.000 a 253.000 ha (+10 %) y producción potencial de 1.738 a 2.664 t (+53 %). El propio informe advierte que los factores de conversión datan de 2003-2004, así que el salto es de hoja, no de laboratorio. Los lotes concentrados rinden 8,7 t/ha/año frente a 7,6 en los dispersos. El informe de 2024 (publicado en junio de 2026, solo por prensa): 261.386 ha (+3,5 %).
- **Minería ilegal de oro** (media). La explotación ilícita de oro de aluvión crece de 59.255 ha (2018) a 69.198 ha (2020), +16,8 %, con detección por imágenes. No hay series posteriores en este panel.

### Tierra
- **Maquinaria, riego y fertilizante** (media, hasta 2001). CHAT: tractores de 18.241 (1961) a 33.757 (1986) y 21.000 (2001); fertilizante de 71.000 (1961) a 640.400 (2001), multiplicado por 9. **Formalización y catastro con tecnología**: sin dato.

### Política
- **Internet móvil y confianza en el gobierno** (media, global). Guriev et al. (QJE 2021; 116 países, 2008-2017). Por unidad de cobertura 3G (de cero a plena): el acceso a internet sube 8,0 puntos (primera etapa del borrador de 2019), la confianza en el gobierno nacional baja 6,3 puntos (media 51 %; 9,1 en zonas rurales) y la creencia de que el gobierno no es corrupto baja 3,6. Con la expansión media de 2008-2017 (0,39 de cobertura) son −2,5 puntos de confianza y +1,4 de percepción de corrupción: **esa es la escala para mover un modelo con una trayectoria real de cobertura**. El efecto aparece solo con internet sin censura: −10 puntos por unidad de cobertura con internet libre y cerca de 0 con internet censurado (Tabla V de la versión de oct. de 2020). En Europa, el voto populista sube 8,6 puntos (derecha) y 6,7 (izquierda) por unidad de cobertura, 4,6 y 3,6 con la expansión media de una década (el borrador de 2019 daba 6,9 y 5,9: está reemplazado). **Regla de uso**: aplicar la forma reducida (−6,3 por cambio de 0 a 1 en cobertura 3G; −10 con internet libre) y no la razón IV (−0,78 puntos por punto de acceso, solo en el borrador), porque en Colombia el acceso a internet pasó de 25,6 % (2008) a 62,3 % (2017) y la razón IV daría −29 puntos, absurdo frente a lo observable.
- **Facebook y protesta** (media). Fergusson y Molina (CEDE): efecto positivo y de buen tamaño de la llegada de Facebook (por idioma) sobre las protestas, en un panel de países de cerca de 15 años; sin magnitud extraída. Sin efecto sobre cambio de régimen, democratización o gobernanza; moviliza también a ciudadanos contra la oposición en zonas menos democráticas; y reduce el conflicto interno (la visibilidad disuade la violencia, según el resumen): contrasta con el signo positivo de la cobertura celular sobre la violencia en África.

### Sociedad
- **Coordinación de la protesta** (media, fuera de Colombia). Los móviles movilizan la protesta solo en recesiones (Manacorda y Tesei, Econometrica 2020; África, 1998-2012). Es un término cruzado: cobertura × mal ciclo económico. La condición de «medios tradicionales controlados» no figura en el resumen de ese estudio; sí aparece, para el 3G y la confianza, en Guriev et al.
- **Caso colombiano de red**: el grupo de Facebook contra las FARC (creado a comienzos de enero de 2008, con Óscar Morales entre sus organizadores) reunió más de 10.000 miembros en menos de tres días y unos 250.000 pocos días después (cifra de las fuentes del propio grupo, vía Wikipedia) y llevó a la marcha del 4-feb-2008. Las referencias de Rosato (2014) y Giraldo Luque (2009) no se pudieron abrir (verificación anti-bot): quedan pendientes. No se cita cifra de asistentes porque varía mucho entre fuentes.
- **Desinformación en el paro de 2021** (débil): DFRLab, sin medida de efecto.

### Medios
- **Audiencias** (media). Enero de 2024: 39,5 millones de usuarios de internet (75,7 %), 36,7 millones de identidades en redes (70,3 %) y 36,7 millones de audiencia publicitaria de Facebook; el 92,9 % de los internautas usa al menos una red (DataReportal). Findex 2024: el 80,8 % de los internautas usó redes en tres meses. Pendiente extraer la serie del Reuters Institute (redes como fuente de noticias).

### Religión
- **Sin dato.** No se halló fuente que mida el efecto de la tecnología sobre la afiliación o las iglesias en Colombia (por ejemplo, el alcance de las iglesias en redes). Queda como hueco declarado.

### Opinión
- Entra por dos vías: el efecto del acceso sobre confianza y percepción de corrupción (arriba) y el **contagio** de la propia idea. Para esto último, el metaanálisis de Van den Bulte y Stremersch (293 observaciones, 52 bienes, 28 países) da una elasticidad de q/p al Gini de 12,6 (t = 3,9) sin estándares en competencia, y efectos de la cultura (individualismo −0,109; masculinidad +0,277; distancia al poder +0,100): más desigualdad y más jerarquía, más contagio relativo a la influencia externa. Colombia es un país de alta desigualdad (el Gini debe tomarse del módulo de otro agente), así que el prior de q/p debe ser alto; los ajustes de la sección 3 lo confirman (q/p entre 40 y 400). **Cuidado al extrapolar**: el Gini de la muestra va de 0,31 a 0,61 con media de 0,36; con un Gini de Colombia cerca de 0,5 la fórmula multiplicaría q/p por más de 100, y con estándares en competencia el efecto del Gini cambia de signo (−2,7 a −3,5). Usarlo como dirección, no como punto.

### Alianzas
- **Transferencia de tecnología entre armados** (media): UNMAS describe que las disidencias reclutaron a antiguos expertos en explosivos tras el Acuerdo de 2016 y que se han registrado drones con explosivos en seis países de la región desde 2017 (Brasil, Colombia, Ecuador, México, Perú y Venezuela). La nota de El Espectador no da porcentajes por grupo (el ministro atribuyó los ataques sobre todo al ELN y a estructuras disidentes, Mordisco y Calarcá), así que la atribución por grupo no se usa sin fuente oficial.
- **Alianza público-privada de entrega**: Ingreso Solidario con Asomóvil (Claro, Tigo-Une, Movistar) y MinTIC para abrir billeteras. Evidencia descriptiva.

## 3. Modelo de difusión y sus parámetros

### 3.1. Forma

Bass con covariables (Bass, 1969; versión generalizada), por tecnología k y municipio i, en tiempo continuo (se discretiza por trimestre):

```
dA_ki/dt = [ p_k + q_k · (Σ_j w_ij · A_kj) ] · ( m_ki − A_ki ) · g_ki(t)

A_ki(t)   adopción (fracción o por 100 hab.)
p_k       influencia externa (innovación)
q_k       contagio entre vecinos j, con pesos espaciales w_ij que suman 1
m_ki      techo de adopción: m_k · logit⁻¹( a + b·ln ingreso_i + c·urbano_i + d·cobertura_i )
g_ki(t)   1 + β·(política o precio): pulsos de subasta de espectro, subsidio, ley
```

Solución cerrada sin covariables: F(t) = (1 − e^{−(p+q)t}) / (1 + (q/p)·e^{−(p+q)t}); punto de inflexión en t* = ln(q/p)/(p+q).

El techo **debe** depender de covariables: con m fijo, el ajuste hasta 2008 falla fuera de muestra (error de 13 puntos para el celular y de 4 a 4,6 para internet y banda ancha; ver tabla). Eso es lo que se espera cuando entran nuevos usos (datos, fibra) que suben el techo.

### 3.2. Estimaciones propias para Colombia (mínimos cuadrados no lineales; WDI/UIT)

Método: se ajusta m·F(t − t0) por mínimos cuadrados con rejilla sobre (p, q) y refinamiento local, con m despejado por mínimos cuadrados ordinarios en cada punto; t0 es el año anterior al primer dato positivo. El script (`bass2.py`) quedó en la carpeta de trabajo, fuera del repo; se reproduce con las series de `wb-wdi-tic-colombia`.

| Serie | Ventana | p | q | m | RMSE | Entrenado hasta | Error fuera de muestra |
|---|---|---|---|---|---|---|---|
| Celular, suscripciones por 100 hab. | 1994-2019 | 0,0011 | 0,456 | 123,9 | 5,9 | 2008: p 0,0002, q 0,674, m 109,8 | 13,2 puntos (2009-2019) |
| Celular | 1994-2024 | 0,0055 | 0,249 | 152,2 | 10,7 | | el rebrote 2021-2024 deforma el ajuste |
| Usuarios de internet (%) | 1994-2024 | 0,0025 | 0,258 | 77,2 | 2,1 | 2012: p 0,0014, q 0,321, m 72,4 | 4,2 puntos (2013-2024) |
| Usuarios de internet (%) | 1994-2019 | 0,0015 | 0,324 | 67,1 | 1,0 | | |
| Banda ancha fija por 100 hab. | 2000-2024 | 0,0066 | 0,271 | 17,5 | 0,53 | 2012: p 0,0025, q 0,526, m 10,3 | 4,6 puntos |

Lectura:
- **p es pequeña** (de 0,001 a 0,007) y **q grande** (0,25 a 0,46): q/p entre 40 y 400. La difusión es sobre todo contagio. Punto de máxima adopción: celular, 2006; internet, 2010; banda ancha, 2012.
- **La telefonía fija 1960-2002 no sigue una curva de Bass** (p tiende a 0, m diverge): su crecimiento fue de oferta regulada. No usar Bass para tecnologías cuyo ritmo lo fija un monopolio o un plan de inversión.
- **El techo del celular (124 por 100) supera 100** porque hay varias SIM por persona; los datos de 2021-2024 (146 a 174) incluyen otros usos, por verificar.
- Gamboa y Otero (2009) ajustaron un logístico al celular colombiano y esperaban saturación en 2013; la serie pasa de 99 a 109 por 100 entre 2010 y 2013 y sigue creciendo.

### 3.3. Priors de la literatura (para tecnologías sin serie)

| Fuente | Tecnología y país | Parámetros |
|---|---|---|
| Palacios Fenech (2013), Mansfield (p = 0), hogares, Euromonitor | Celular, Colombia | q = 0,38 y N = 109 (otro panel: q = 0,32 y N = 103); promedio de nueve países: q = 0,42 y N = 98,8; el modelo de Bass «dio resultados poco fiables» con parámetros no significativos o negativos |
| Gewehr et al. (2019), Bass, UIT 1990-2014 | Celular: Brasil, China, Sudáfrica, India, Rusia | p de 0 a 0,0026; q de 0,26 a 0,79; m de 76 a 175 %. Brasil: p 0,0011, q 0,303, m 167 |
| Ídem | Internet: Brasil | p 0,0012, q 0,337, m 58; China 0,0003 / 0,403 / 56; India 0,0002 / 0,268 / 62 |
| Van den Bulte y Stremersch (2004), metaanálisis | 52 bienes, 28 países | elasticidad de q/p al Gini: 12,6; individualismo −0,109; masculinidad +0,277 |

Los valores de Colombia estimados aquí caen dentro del rango de Brasil, China y Sudáfrica.

### 3.4. De la adopción a los motores

Cada motor recibe un estado de adopción Â_k(t) (nacional o municipal) y lo traduce en un cambio de parámetro con un coeficiente de la sección 2:

```
θ_j(t) = θ_j0 · exp( Σ_k η_jk · [A_k(t) − A_k(0)] )         (efecto continuo por difusión)
θ_j(t) = θ_j(t−) + Δ_jk · 1{t = t_evento}                    (salto: variedad nueva, subasta, ley)
```

Coeficientes con fuente (rangos, no puntos):

| Parámetro del motor | Tecnología | Coeficiente | Fuente | Calidad |
|---|---|---|---|---|
| Productividad agrícola (arroz) | Semillas semienanas | Δ ln rendimiento = +0,79 en 8 años, luego meseta (solo el arroz: la productividad total del agro sube 7,6 %) | FAOSTAT 1966-1974; USDA ERS | media |
| Pérdida de cosecha de café | Roya, r = fracción resistente | pérdida = ℓ·(1 − r), ℓ ≈ 0,48 | derivado aquí con Avelino et al. y WCR | débil |
| Rendimiento de hoja de coca | Cambio técnico | +33 % en un año (2022 a 2023) | UNODC | media |
| Base tributaria declarada | Factura electrónica | +7,4 % (obligación) a +12 % (adopción) en el primer año; traslado al IVA menor que uno | Bellon et al., Perú | media, analogía |
| Titularidad de cuenta | Transferencia con pago digital | +14 puntos, +50 % relativo | IPA/BID | alta |
| Confianza en el gobierno | Cobertura 3G (0 a 1) | −6,3 puntos (media 51 %); −10 con internet sin censura y cerca de 0 con internet censurado; −2,5 con la expansión media de 2008-2017 | Guriev et al. | media, global |
| Voto populista | Cobertura 3G (0 a 1) | +8,6 (derecha) y +6,7 (izquierda) por unidad de cobertura en Europa (versión de oct. de 2020; el borrador de 2019 daba +6,9 y +5,9) | Guriev et al. | media, otra región |
| Dispersión de precios agrícolas | Telefonía móvil | −10 a −16 % | Aker, Níger | media, otra región |
| Costo de control territorial del Estado | Drones de los armados | sin coeficiente; objetivo de calibración: 61 a 333 ataques efectivos y 464 a 938 bajas | UNMAS | débil |
| Desplazamiento laboral | Automatización e IA | rango de 2-5 % (sustitución total) a 58 % (alta probabilidad) | OIT-BM; Fedesarrollo-BID | media |

Dos reglas para quien construya los motores:
1. **Efectos de cobertura, no de uso.** Los estudios causales usan expansión de cobertura (3G, antenas, salida de Facebook por idioma) como variación exógena. Lo que se debe mover en el modelo es la cobertura; el uso es una consecuencia endógena.
2. **Términos cruzados.** El efecto de los móviles sobre la protesta depende del ciclo económico y de la censura de los medios tradicionales; el de internet sobre la confianza depende de que no haya censura. Un coeficiente fijo sobrestima en épocas buenas y subestima en crisis.

## 4. Eventos históricos 1970-2026

Cada evento sirve para validar o mover el modelo (entrada o validación). «Magnitud» es lo medido en la fuente. Lo marcado con (*) viene de resumen de búsqueda o de prensa y no de un documento abierto.

| Fecha | Evento | Magnitud | Canal | Fuente |
|---|---|---|---|---|
| 1966-1974 | Revolución verde en el arroz | Rendimiento de 1,94 a 4,26 t/ha (+120 %); luego meseta de 4 a 5 | economía, tierra | FAOSTAT vía OWID |
| 1961-1986 | Mecanización y fertilización | Tractores 18.241 a 33.757; fertilizante 71.000 a 437.529; luego tractores caen a 21.000 en 2001 | economía, tierra | CHAT |
| 1976-1981 | Auge cafetero con mayor rendimiento | Producción de 483 mil a 782 mil t (+62 %) con base en 1976, año valle; desde 1977 el aumento es de +22 % (FAO) a +26 % (FNC); causa no separada | economía | FAOSTAT; FNC |
| 1982 | Variedad Colombia, resistente a la roya (*) | Rendimiento 0,71 (1982) a 0,81-0,86 t/ha (1983-84); atribución no probada | economía, tierra | Perfect Daily Grind (2017); FAOSTAT |
| 1994 | Primer servicio celular | 0,25 por 100 hab. (1994); Ley 37 de 1993 (*) | economía, medios | WDI/UIT; estudio de Fedesarrollo para MinTIC |
| 1994-2005 | Despegue del celular | De 0,25 a 51,9 por 100 hab.; +27 puntos solo en 2005 (25,0 a 51,9) | economía, medios, opinión | WDI/UIT |
| 2004-2008 | Llegada de internet | Usuarios de 9,1 % (2004) a 25,6 % (2008) | medios, opinión | WDI/UIT |
| 2005 | Variedad Castillo (*) | Liberada tras 23 años de investigación; la página de WCR no lo confirma | economía, tierra | Mongabay (2025) |
| 2008-01/02 | Facebook: «Un millón de voces contra las FARC» | Más de 10.000 miembros en menos de 3 días y unos 250.000 pocos días después (fuentes del propio grupo); marcha del 4-feb-2008 | sociedad, política, medios | Wikipedia; Rosato (2014) y Giraldo Luque (2009) sin abrir |
| 2008-2011 | Epidemia de roya | −31 % de producción en promedio de los años de epidemia frente a 2007 (FNC en año calendario: −29 %); FAO y FNC: 11,48 a 7,81 millones de sacos entre 2008 y 2009 (−32 %); resistentes 35 % del área en 2010; productividad total del agro −16 % entre 2008 y 2011 | economía, tierra, externo | Avelino et al. (2015); FAOSTAT; FNC; WCR; USDA ERS |
| 2010 | Plan Vive Digital (*) | Banda ancha fija de 5,9 por 100 hab. (2010) a 10,8 (2014); fecha del plan sin segunda fuente abierta | economía, estado | MinTIC; WDI |
| 2013-06-26 | Subasta de espectro 4G | Espectro a cinco empresas (Claro, Movistar, UT Tigo-ETB, Avantel y DirecTV); recaudo de $770.535 millones; «dos operadores nuevos» no se confirma | economía, estado | MinTIC |
| 2012-2017 | Internet generalizado | Usuarios de 49,0 % (2012) a 62,3 % (2017); redes en 2024: 70,3 % de la población | medios, opinión, política | WDI; DataReportal |
| 2018 | Primer uso de drones de vigilancia por armados, Tumaco | Vigilancia de cultivos de coca | territorio, ilegal | UNMAS (2026) |
| 2019 | Primer uso ofensivo de drones, Tumaco | Carga de 600 g | territorio, alianzas | UNMAS (2026) |
| 2019-10-22 | Primera subasta de renovables no convencionales | 1.298 MW (8 proyectos), $95,65 por kWh | economía, fiscal | UPME, comunicado 05-2019 |
| 2020-04-04 | Ingreso Solidario con pago digital | 3.084.987 hogares y 5,6 billones de pesos a abril de 2021; +14 puntos en apertura de cuentas | fiscal, estado | IPA/BID |
| 2020-06-15 a 2020-11 | Obligación escalonada de factura electrónica (Res. DIAN 000042, 5-may-2020) | 122.000 empresas ya facturaban; 1.143.000 en marzo de 2024 | fiscal, economía | La República (2020); DIAN (2024) |
| 2021 | Paro nacional y desinformación en redes | Café: la FNC registra 12,58 millones de sacos (−9 % frente a 2020; la FAO trae 9,34, −33 %, y no es coherente); productividad total del agro −3,4 %; causa no separada del clima y los bloqueos | sociedad, medios, economía | FNC; USDA ERS; DFRLab |
| 2022-07 (nota del 8-jul) y 2022-09-13 | Consejo de Estado sobre fracking (niega la nulidad de las normas técnicas; no decide sobre los pilotos) y petición de Ecopetrol de suspender 90 días los contratos de Kalé y Platero | Inversión del piloto Kalé: USD 76 millones; el total de USD 130 millones no se confirma; la fecha 7-jul del fallo no se confirma | economía, política | Bloomberg Línea; El Heraldo |
| 2023 a 2024 | Reservas de petróleo y recobro mejorado | 1P de 2.020 a 2.035 millones de barriles; R/P 7,2 años; incorporación por EOR +200 % | economía, fiscal | ANH, IRR 2024 |
| 2022 a 2023 | Salto del rendimiento de la coca | Hoja +33 %; cocaína por ha +37 %; potencial 1.738 a 2.664 t (+53 %) | ilegal | UNODC (2024) |
| 2018 a 2020 | Minería ilícita de oro de aluvión | 59.255 a 69.198 ha (+16,8 %) | ilegal, territorio | MinEnergía, EVOA |
| 2024-03 | Estimación de riesgo de automatización | 58 % con alta probabilidad en Colombia (*) | economía, sociedad | Fedesarrollo-BID vía Valora Analitik |
| 2024-07-31 | Exposición a IA generativa | 26-38 % de empleos expuestos en ALC | economía, sociedad | OIT-Banco Mundial WP 121 |
| 2025-02-14 | CONPES 4144, política de IA | 106 acciones hasta 2030 y 479.273 millones de pesos (texto del CONPES) | estado | DNP; normograma de MinTIC |
| 2024 a 2025 | Drones armados | Ataques efectivos 61 a 333 (+445 %); bajas 464 (2023) a 938 (2025) | territorio, alianzas, estado | UNMAS (2026) |
| 2025-10-06 | Bre-B, pagos inmediatos interoperados | Más de 36 millones de usuarios con llave al año (*, no verificado: el sitio del Banco exige verificación anti-bot); fecha tampoco verificada | economía, fiscal | Banco de la República |
| 2026-03 | «Escudo Anti Drones» | USD 1.690 millones estimados; 117 empresas invitadas | estado, territorio | UNMAS (2026) |
| 2026-06 | Informe UNODC de 2024 (*) | 261.386 ha (+3,5 %), suma del panel municipal SIMCI; Forbes redondea a 261.000 | ilegal | Forbes Colombia; datos.gov.co |

Dos anotaciones: (1) los eventos de 1970 a 1993 de este choque son agrícolas o de infraestructura (arroz, café, tractores, fertilizante, TV y telefonía fija). El primer evento de telecomunicaciones móviles es de 1994. (2) No hay evento de religión, tierra (técnica) ni medios previo a 1994 con fuente.

## 5. Qué falta

Por prioridad para los motores:

1. **Efecto de la cobertura móvil sobre violencia, protesta y confianza en Colombia.** No existe estudio. El panel `mintic-cobertura-movil` (centro poblado, 2015-2023) más el panel de conflicto de otro agente permite una diferencia en diferencias; el instrumento natural es la actividad de rayos, como en Manacorda y Tesei.
2. **Efecto causal de la factura electrónica sobre el IVA en Colombia.** Solo hay cifras de adopción y el comunicado de la DIAN. Buscar series de brecha del IVA y recaudo por grupos de obligados.
3. **Series largas de la coca.** Rendimiento de hoja y área 2001-2021 de los informes anuales de la UNODC, para estimar la distribución del choque de rendimiento (hoy solo hay un salto, de 2022 a 2023). El informe de 2024 solo se vio por prensa.
4. **Datos oficiales de drones.** Una serie de Mindefensa con definiciones constantes: la diferencia entre 333 efectivos y 8.395 «ataques» no se explica con las fuentes abiertas; y la cifra de 2026 (358 de enero a noviembre, según una nota) usa otra metodología.
5. **Petróleo.** Serie larga de reservas, factor de recobro por campo y resultado de los pilotos de fracking; hoy hay producción por campo desde 2014 y un solo corte de reservas (2023-2024).
6. **Energía instalada.** MW solares y eólicos instalados por año (XM, UPME); lo que hay es lo adjudicado y los proyectos planeados.
7. **Café, fuente primaria.** La hoja de producción mensual (desde 1956) y de área (desde 2007, por edad y tecnificación) de la FNC ya está en el catálogo (`fnc-estadisticas-cafeteras`) y reemplaza a la FAO para el café. Siguen sin abrirse los documentos de la FNC sobre el 30 % de resistentes en 2008 y la renovación de 2011 (117.000 ha, 83 % con resistentes, roya de 44 % a 11 %): figuran solo como resúmenes de búsqueda. La serie de «variedad resistente» por año no está en esa hoja.
8. **Religión y tecnología**, **tierra y tecnología** (catastro multipropósito, registro digital) y **redes y polarización en Colombia** (plebiscito de 2016, elecciones de 2018 y 2022): no se halló fuente verificable.
9. **Municipal antes de 2015.** La difusión de internet y celular por municipio de 1994 a 2014 no se encontró en abierto; MinTIC empieza en 2015-2017. Para 1970-1990 solo hay CHAT, a escala nacional.
10. **Parámetros de la cultura de Colombia** (Hofstede) para la metarregresión de Van den Bulte y Stremersch, y la elasticidad de Fergusson y Molina (PDF no obtenido).
11. **Documentos que el servidor niega a clientes automáticos** (403): el estudio BID-Fedesarrollo de automatización, la nota técnica BID de Ingreso Solidario, la UIT (DataHub) y el DOI de Bass (1969). Abrirlos en navegador. Con **verificación anti-bot** (HTTP 200 que en realidad es un desafío): Banco de la República (Bre-B y reporte de pagos), Biblat (Rosato) y el repositorio de la UAB (Giraldo Luque).
12. **Bass con covariables.** Los ajustes de esta nota son nacionales y con techo fijo. Falta estimarlos por municipio con el panel de MinTIC (2017-2023 en internet fijo) para identificar b, c y d de la fórmula de m.

## Verificación

Verificador adversarial `verif-F17`, 5-dic-2026. Descargas en `trabajo-local/choques/verif-F17/`; scripts en `.../choques/scripts-verif-F17/` (fuera del repo). El JSON parsea y sus 53 entradas cumplen el formato del encargo. Estado final: 37 accesibles, 11 solo página, 5 pendientes, 0 no encontradas.

**1. Enlaces.** Se probaron las 69 URL del catálogo (53 de `url` y 16 de `url_datos`). 66 responden 200 y 3 responden 403 al cliente automático (UIT DataHub, el DOI de Bass en INFORMS y el PDF del BID sobre automatización). De los 200, **cuatro son desafíos anti-bot y no la fuente**: las dos páginas del Banco de la República (`validate.perfdrive.com`), Biblat y el repositorio de la UAB (Anubis). Esas cuatro pasaron a `pendiente`. Ninguna fuente resultó inventada. Tres enlaces estaban mal descritos y se corrigieron: las URL de OWID con `country=~COL` a secas devolvían los 200 países (ahora `tab=chart&csvType=filtered&country=~COL`); `mintic-subasta-4g-2013.url_datos` era la noticia de la subasta del 20-dic-2019 y no la de 2013; y `unodc-simci-coca-2024` citaba a Forbes por una cifra (261.386) que Forbes redondea a 261.000.

**2. Muestras de las cinco fuentes de datos principales** (variables, años y unidad releídos):
- **WDI/UIT:** cinco series de la API (celular 1960-2024, primer dato positivo en 1994 con 0,25; internet 1990-2024; banda ancha 2000-2024; telefonía fija; servidores seguros). Todos los valores citados coinciden. Se reestimó Bass con otro optimizador y reproduce p, q y m dentro del redondeo (celular 1994-2019: 0,0012 / 0,449 / 124,2, RMSE 5,89; fuera de muestra 13,5). Corregido: la columna de unidades mezclaba «por año» y «por 100 hab.» entre p, q y m.
- **CHAT:** CSV de 6,4 MB, 259 filas de Colombia, rangos por variable iguales a los del catálogo. Corregido: el primer dato positivo del celular es 1994 (86.709) y no 1995; fertilizante son toneladas métricas (coincide con WDI: 71.000 en 1961, 437.529 en 1986) e irrigación son miles de ha (coincide con USDA ERS).
- **Global Findex:** ocho series de la API, cinco olas 2011-2024; coinciden todas las cifras.
- **MinTIC en datos.gov.co** (cuatro paneles): conteos exactos (12.335; 2.795.052; 407.281; 346) y años por trimestre. Corregido: el campo de 4G se llama `cobertuta_4g` (error de la fuente), los indicadores son S/N y la unidad es centro poblado por proveedor; 2015 solo trae el T4 y 2023 llega al T3; todo viene como texto con coma decimal; la licencia es CC BY-SA 4.0 y no «Datos abiertos».
- **FAOSTAT vía OWID** (café, arroz, cereales): los 13 valores de café y los de arroz y cereales coinciden. Dato nuevo contra la FNC (hoja de producción mensual, ya incluida en el catálogo): coinciden (dentro de 0,1 millones de sacos) en 40 de 64 años, entre ellos casi todo 1988-2014, 2017-2020 y 2022-2024, y difieren en 2015-2016 y en la mayoría de los años anteriores a 1988; **el 2021 de la FAO (560 mil t, −33 %) es atípico**: la FNC registra 12,58 millones de sacos (−9 %). El +62 % del café de 1976 a 1981 depende de 1976, año valle; desde 1977 es de +22 a +26 %.

También se contrastaron con consultas a la API: oro de aluvión (59.255, 64.727 y 69.198 ha), proyectos FNCER, producción de crudo (53.237 filas), SECOP II (5.754.936 filas) y la suma del panel de coca (261.386 ha en 2024). Corregido: FNCER llega a 2024 y no a 2030 (tres proyectos con fecha ficticia 2999).

**3. Parámetros de los estudios contra el texto.** Confirmados con el PDF o la página: IPA/BID (3.084.987 hogares, 14 puntos, 3.563 encuestas), OIT-Banco Mundial WP 121, UNMAS (todas las cifras de drones), UNODC 2023, UPME, ANH, Palacios Fenech (q 0,38 y N 108,96; adopción 1997), Gewehr et al. (los 30 valores de p, q y m), Van den Bulte y Stremersch (12,593, t 3,90 y demás), Bellon et al. (7,4 y 5,5 en el primer año; «más de 12» por variables instrumentales), Aker (10 a 16 %), Gamboa y Otero (logístico, saturación en 2013), Avelino (−31 %, promedio de los años de epidemia), WCR (35 y 87 %). Correcciones de fondo:
- **Guriev et al.:** hay dos versiones. El coeficiente de confianza (−0,063) es el mismo, pero la cifra de cabecera de la versión de oct. de 2020 es −2,5 puntos para la expansión media de 2008-2017, no −6. Los coeficientes de voto populista cambiaron (8,6 y 6,7 por unidad de cobertura; el borrador de 2019 daba 6,9 y 5,9). La razón de IV es −0,78 y no −0,75. Se agregó el término cruzado con la censura (−10 puntos con internet libre; +0,105 de interacción).
- **CONPES 4144:** son 106 acciones y 479.273 millones de pesos (texto del CONPES), no «más de 100» y 479.000.
- **Fracking:** la inversión de USD 76 millones es solo del piloto Kalé; los USD 53 millones de Platero y el total de USD 130 millones no están en las notas abiertas; la fecha 7-jul del fallo no se confirma.
- **Drones:** la nota de El Espectador no contiene la atribución «88 % a disidencias y 11 % al ELN»; se eliminó. Sí confirma 8.395, 333 (4 %), 20 muertos y 297 heridos.
- **Manacorda y Tesei:** el resumen dice «solo en recesiones»; la condición de medios tradicionales controlados no está en él. **Fergusson y Molina** son de 2021 (no 2018) y también hallan que Facebook reduce el conflicto interno.

**4. Eventos contra una segunda fuente.** Con segunda fuente independiente: celular de 1994 (WDI/UIT 0,25 por 100 hab. y CHAT 86.709 suscriptores), roya de 2008-2011 (FNC en año calendario, productividad total del USDA ERS y el resumen de Avelino), café de 1976-1981 y de 2021 (FNC frente a FAO), coca de 2022-2023 (el informe de la UNODC y la suma del panel municipal: 230.028 y 252.572 ha) y el grupo de Facebook de 2008 (Wikipedia frente a lo que decía el catálogo). Con una sola fuente primaria leída, que confirma fecha y magnitud pero no tiene contraste: Ingreso Solidario (IPA; el salto de cuentas móviles de Findex es coherente), obligación de la factura electrónica (La República, con la Res. 000042) y facturadores (DIAN), subasta de renovables de 2019 (UPME), subasta 4G de **26-jun-2013** (MinTIC: recaudo de $770.535 millones y cinco adjudicatarios; «dos operadores nuevos» no se confirma), CONPES 4144, reservas de petróleo (ANH) y drones de 2025 (UNMAS y El Espectador coinciden en 333, pero ambos parten del ministro). Correcciones: el café de 2021 y la base de 1976 (arriba); **el salto del arroz de 1966-1974 no mueve el agro agregado** (USDA ERS: productividad total +7,6 %); el grupo de Facebook se creó «a principios de enero» y no el 4-ene (Wikipedia: más de 10.000 miembros en menos de 3 días y unos 250.000 poco después). Los rendimientos de arroz y cereales (FAO) y los tractores y el fertilizante de CHAT (también de origen FAO) comparten fuente: WDI y USDA ERS confirman las cifras de fertilizante e irrigación, pero no la causa de los saltos.

**5. Lo que sigue sin verificar y no debe usarse como calibración:** Bre-B (fecha del 6-oct-2025 y más de 36 millones de usuarios con llave; sitio con anti-bot); Rosato (2014) y Giraldo Luque (2009), incluida la inicial del primer autor; Ley 37 de 1993; la variedad Colombia de 1982 y la Castillo de 2005 (WCR no menciona esta última); la fecha del Plan Vive Digital; el 58 % de automatización de BID-Fedesarrollo (PDF con 403; solo la nota de prensa); Shapiro y Weidmann sobre Irak; los valores de Hofstede para Colombia; el +20 % de IVA de pymes citado por VoxDev; UIT DataHub (403). No se halló ninguna fuente inexistente.

**Datos agregados por el verificador** (en el catálogo): serie anual de facturas 2020-2023 (DIAN), cifras de plataformas y confianza 2025 (Reuters DNR), hoja de producción y área de la FNC y el índice de productividad agrícola del USDA ERS 1961-2023.
