# H2 · Hueco «política · alianzas»: coaliciones y gabinetes por partido, cuotas y aprobación después de 2018

> Etiqueta «hueco-2» · 5-dic-2026 · rama contrafactuales-pnd · Catálogo: `datos/catalogo/H2.json` (12 fichas) · Descargas y cálculos: `trabajo-local/fuentes/hueco-2/` (fuera del repositorio) · Confianza: alta en lo descargado y recalculado; media en lo que cada fuente mide (ver «Qué falta»).

Módulo: `politica` y `alianzas` (M5: favorabilidad de T06 y aprobación; M8: clase coalición; M3: las cuotas, hoy un supuesto). El hueco venía de `docs/FUENTES-MOTOR.md`, que daba por inexistentes tres cosas: una base de coaliciones y gabinetes por partido desde 1970 («hay que codificarlos a mano»), una medida de las cuotas o «mermelada» y la aprobación presidencial después de 2018 (la ficha `ead-aprobacion-presidencial-colombia-1994-2018`, de F07, es la versión 2.0 del EAD).

Convención de etiquetas: **[T]** cifra leída en el archivo o en el texto; **[P]** cálculo propio sobre lo descargado; **[?]** pendiente o sin verificar.

## 1. Resumen

- **Coaliciones y gabinetes por partido: no hay que codificar a mano.** Hay cuatro fuentes abiertas que se complementan: PresCab (cada nombramiento con fecha de entrada y salida y partido, 1958-2018), WhoGov 4.0 (foto de julio de cada año, 1966-2025), Freudenreich (cuota de curules de 12 gabinetes colombianos, 1978-2010) y el panel de Bittencourt (cuota ministerial y cuota de curules por partido y año, 1978-2018). PresCab y WhoGov coinciden en la cuota liberal con correlación de 0,877 en 49 años [P].
- **WhoGov no exige el formulario.** El Nuffield College lo pide (nombre, institución, correo, país, uso), pero la Universidad de Oslo sirve la versión 4.0 por enlace directo y sin sesión, en csv, rds y xlsx [T]. Edwin no tiene que llenar nada.
- **La primera medida de las cuotas ya se puede calcular, la «mermelada» no.** Cuota ministerial frente a cuota de curules sale de PresCab con las curules de CEDE (F07) o del panel de Bittencourt, y ya cambia el supuesto de cuatro filas de T06 (sección 2.2). Pero no hay ninguna fuente abierta, de las que pude encontrar, que atribuya proyectos o recursos a un congresista. El conjunto de proyectos del DNP (531.991) no trae patrocinador. La pérdida de eficiencia de las cuotas en M3 sigue siendo un supuesto con rango.
- **La aprobación llega a 2021T4 (trimestral) y a diciembre de 2021 (mensual).** El EAD 3.0 trae Colombia en 113 trimestres (1993T4-2021T4), 337 meses y 29 años [T]. La ecuación de M5 puede probarse en 2015-2021 con los paros de 2019 y 2021 y la COVID; el tramo sin validar baja a 2022-2026. Para 2021 y 2023 hay además dos puntos de LAPOP (ítem m1).
- **Corrección al patrón 29: el mínimo de 2021 es 25,7 % (mayo, mensual sin suavizar), no 18 %.** En ninguna serie del EAD (mensual, trimestral, suavizada o no) baja de 21,7 % [T]. El mínimo trimestral de toda la serie es 26,0 % (2021T2). El 18 % no sale de aquí y queda sin fuente.
- **Tres avisos para quien use esto.** (1) «Sin partido» pesa 52 %-76 % de los ministros en 2003-2010 y desde 2018 [P]: el gabinete no sirve para medir la coalición legislativa en esos años. (2) El panel de Bittencourt tiene los tamaños de cámara inflados (332 en 1999-2002 frente a 161 legales). (3) Las declaraciones de gobierno, independencia u oposición ante el CNE (Ley 1909), que serían la coalición formal desde 2018, no se pudieron abrir.

## 2. Qué existe, pregunta por pregunta

### 2.1 Coaliciones y gabinetes por partido

| Fuente (id del catálogo) | Cobertura | Resolución | Qué da | Límite principal |
|---|---|---|---|---|
| `h2-prescab-colombia-gabinetes-1958-2018` | 1958-2018, 16 gobiernos, 598 filas | nombramiento con fechas | ministro, cartera, partido, entrada y salida | termina en agosto-diciembre de 2018; 7 %-76 % de los ministro-días «sin partido» según el gobierno |
| `h2-whogov-4-0-gabinetes-1966-2025` | 1966-2025, 60 años de Colombia | foto de julio | todo el gabinete con partido, cartera, prestigio, `partyfacts_id`, `n_party` | no ve lo que pasa entre dos julios; 21 %-62 % «independientes» |
| `h2-freudenreich-2016-formacion-de-gabinetes-presidenciales` | 1978-2010, 12 gabinetes de Colombia | gabinete | cuota de curules de la coalición, `numpar`, ENPP; 91.820 alternativas de coalición para estimar | no trae partidos por nombre; 2014 y 2018 no están |
| `h2-bittencourt-2025-gabinetes-y-parlamentos-america-latina` | 1978-2018 (sin 1991) | partido-año | cuota ministerial y curules de ambas cámaras por partido | tamaños inflados; un gabinete por año; hay que limpiarlo |
| `h2-dpi-2023-database-of-political-institutions` | 1975-2023 | país-año | escaños del gobierno por partido (hasta tres más «otros») en la Cámara | su «gobierno» no son los partidos con ministro; fila de 2023 con error |
| `h2-party-facts-2023` | 41 partidos de Colombia | partido | llave común (la usa WhoGov) | solo identificadores |

- **PresCab es la columna del periodo 1958-2018.** El archivo cubre cada cartera casi sin huecos: ocho gobiernos suman exactamente 13 carteras por 4 años = 52,0 ministro-años y dos suman 51,8 [P]. Sus fechas vienen como número de serie de Excel (21404 = 7-ago-1958) y el archivo está mal empaquetado (falta `xl/drawings/drawing1.xml`), así que openpyxl falla y hay que leer el XML.
- **WhoGov cubre lo que PresCab no: 2019-2025.** En Colombia el partido está codificado para 99 % de las filas (nota de la 4.0), pero porque «independiente» cuenta como partido. Por periodos, los ministros independientes son 21 % (1966-1990), 25 % (1991-2002), 62 % (2003-2010), 31 % (2011-2018) y 52 % (2019-2025) [P].
- **Acuerdo entre las dos fuentes, 1970-2018 [P].** Correlación de la cuota liberal: 0,877. Ministros conservadores: igual conteo en 25 de 49 años y diferencia de uno o menos en 44. Liberales: igual en 5 y diferencia de uno o menos en 32. WhoGov codifica más «independientes» (33 % frente a 23 %): una parte de ellos PresCab sí la asigna a un partido. Por eso, para 1958-2018, PresCab.
- **Entradas y salidas fechadas, el insumo de la prueba en el tiempo de M8.** Entre fotos de julio hay 33 eventos de partidos (sin independientes) en 2013-2025: 19 entradas y 14 salidas, 5 en 2019, 9 en 2023, 4 en 2024 y 6 en 2025; ninguno en 2013, 2014 ni 2022 [P]. PresCab da las fechas exactas hasta 2018 y solo registra tres cambios del conjunto de partidos con ministro entre 2013 y 2018 (entra Alianza Verde hacia el 30-abr-2016, sale hacia el 11-mar-2017 y el gabinete de Duque cambia casi todo en agosto de 2018; fechas del muestreo quincenal) [P]. Estos eventos no son «familias» (la regla de M8 pide familias), pero dejan de ser cero.

### 2.2 Las cuotas: qué se mide y qué no

**Cuota ministerial por gobierno (porcentaje de ministro-días, PresCab) [P].** Serie derivada en `fuentes/hueco-2/prescab/COL_cuota_ministerial_por_gobierno.csv`.

| Gobierno | Liberal | Conservador | La U | Cambio Radical | Centro Democrático | Otros | Sin partido |
|---|---|---|---|---|---|---|---|
| Pastrana B. 1970-74 | 42,5 | 49,8 | — | — | — | — | 7,7 |
| López 1974-78 | 48,0 | 44,3 | — | — | — | — | 7,7 |
| Turbay 1978-82 | 57,6 | 34,8 | — | — | — | — | 7,7 |
| Betancur 1982-86 | 35,0 | 47,7 | — | — | — | — | 17,3 |
| Barco 1986-90 | 69,5 | 0,1 | — | — | — | 4,2 | 26,2 |
| Gaviria 1990-94 | 61,4 | 24,3 | — | — | — | 4,1 | 10,2 |
| Samper 1994-98 | 71,3 | 19,4 | — | — | — | 2,3 | 7,1 |
| Pastrana A. 1998-02 | 31,8 | 44,9 | — | — | — | — | 23,3 |
| Uribe I 2002-06 | 1,1 | 21,0 | — | — | — | 2,4 | 75,5 |
| Uribe II 2006-10 | 1,9 | 16,7 | 17,2 | — | — | — | 64,1 |
| Santos I 2010-14 | 37,7 | 25,8 | 22,7 | 6,6 | — | — | 7,2 |
| Santos II 2014-18 | 40,9 | 11,3 | 21,6 | 11,4 | — | 1,3 | 13,4 |
| Duque (ago-dic 2018) | — | 12,5 | — | — | 12,5 | — | 75,0 |

La tabla muestra lo que el motor necesita saber de la historia: el reparto casi paritario del Frente Nacional y su erosión (Betancur y Barco), el gabinete de mayoría liberal de 1986 a 1998, y la caída del reparto por partidos con Uribe (75 % y 64 % sin partido) y con Duque. Con ese perfil, una «cuota» medida en ministerios dice poco sobre la coalición de 2002-2010 y desde 2018.

**La razón de Gamson, ejemplo de Santos I [P].** Con las curules del Senado de 2010 que ya trae T06 (La U 28, Conservador 22, Liberal 17, Cambio Radical 8; PIN 9 no tuvo ministro) y la cuota de ministro-días entre los cuatro partidos con ministro, la razón cuota ministerial entre cuota de curules es 1,79 (Liberal), 0,95 (Conservador), 0,66 (La U) y 0,67 (Cambio Radical). El Liberal quedó sobrerrepresentado y el partido del presidente subrepresentado. Es la primera cifra que le da forma al supuesto de cuotas de M3; no mide la eficiencia que se pierde.

**Cuatro filas de T06 que esta medida cambia o matiza [P].**

| Gobierno | Qué dice T06 | Qué dicen los gabinetes |
|---|---|---|
| Betancur 1982-86 | «Liberales y Nuevo Liberalismo no son de gobierno» | Liberales: 35,0 % de los ministro-días (Conservador 47,7 %) |
| Pastrana A. 1998-2002 | Liberales (47,1 % del Senado) «no de gobierno»; coalición real sin dato | Liberales: 31,8 % de los ministro-días, 12 nombramientos; Conservador 44,9 % |
| Santos I 2010-14 | Cinco partidos, 82,4 % del Senado, «supuesto» | Con ministro hay cuatro: 75 de 102 curules = 73,5 %; PIN no tuvo cartera |
| Duque 2018-22 | CD 17,6 %; techo de 58,3 % con CD, Conservador, La U y Cambio Radical, «sin verificar» | Partidos con ministro: CD y Conservador en ago-dic de 2018 (33 de 108 = 30,6 %); CD y Cambio Radical en julio de 2019 (32,4 %); más La U en 2020 (45,4 %); los cuatro en 2021 y 2022 (58,3 %) |

Con la regla de T06 (alta si s ≥ 0,50; media entre 0,35 y 0,50; baja si es menor), Duque pasaría de «baja» al posesionarse (30,6 %) a «alta» en 2021. Esto no reemplaza a T06: T06 mide a los partidos que apoyan al gobierno y un partido puede apoyar sin ministerio. Pero cambia el estado de la prueba: el supuesto de 58,3 % solo se cumple en los gabinetes desde 2021.

**Contraste con Freudenreich y con el panel de Bittencourt [P].** En diez cortes de 1978 a 2010, la cuota de curules de la coalición de Freudenreich y la del panel de Bittencourt difieren 0,10 o menos en cuatro (1978, 1982, 1992 y 1994) y entre 0,30 y 0,49 en cinco (1986, 1990, 2002, 2006, 2010). La causa es el desfase: el panel usa las curules de la legislatura vigente a 1 de enero y el gabinete de más duración del año (en 1986 trae 99 % liberal-conservador de la legislatura anterior, frente a 50,2 % de Freudenreich). Por eso se recomienda rehacer las curules con CEDE y dejar el panel para contrastar.

**Lo que no hay: la «mermelada» propiamente dicha.** [?] No encontré, con las herramientas de esta sesión, una base abierta que asigne cupos indicativos, auxilios o proyectos a congresistas. Lo más cercano es el conjunto del DNP en datos.gov.co (`h2-dnp-proyectos-datos-basicos-datosgov`, 531.991 proyectos con valor, entidad ejecutora, sector y tipo, incluido «Sgr» y «Territorial»): sirve para medir cuánto llega a cada entidad territorial y cruzarlo con el partido del alcalde, gobernador o bancada (CEDE, F07), una medida indirecta y no causal. La búsqueda en datos.gov.co de «cupos indicativos» y «auxilios parlamentarios» dio cero conjuntos. El capítulo de Mejía y Botero (2018), «Bait and Switch? Portfolio Allocation in Colombia (1958-2014)», es, según los metadatos de Dataverse, la publicación asociada a PresCab y trata el reparto de carteras; no lo pude abrir.

### 2.3 La aprobación después de 2018

- **EAD 3.0 (archivos del 28-nov-2023; libro de códigos de 2025).** Colombia: 113 trimestres, 337 meses, 29 años [T]. Para la aprobación, el libro da 282 series de entrada y 988 marginales; para la desaprobación, 27 y 895 [T]. De 337 meses, 67 no tienen ninguna encuesta (20 %): el algoritmo (WCALC de Stimson) interpola [P]. «113» es el número de países del archivo anual; el trimestral tiene 70 y el mensual 36 (libro de códigos).
- **Meses de los tres choques (sin suavizar) [P].**

| Mes | Aprobación | Encuestas ese mes | Evento |
|---|---|---|---|
| 2019m10 | 34,58 | 3 | antes del paro de 21-nov-2019 |
| 2019m11 | 27,80 | 2 | paro |
| 2019m12 | 31,68 | 5 | |
| 2020m3 | 29,00 | 2 | antes de la cuarentena |
| 2020m4 | 47,31 | 2 | salto de la COVID (+18,3) |
| 2020m5 | 48,50 | 2 | |
| 2021m3 | 39,46 | 2 | antes del paro de 28-abr-2021 |
| 2021m4 | 30,86 | 4 | |
| 2021m5 | 25,72 | 4 | mínimo de 2019-2021 (-13,7 desde marzo) |
| 2021m6 | 27,84 | 5 | |

- **Nivel por gobierno, media trimestral sin suavizar [P].** Uribe II 63,6; Uribe I 62,3; Santos I 53,6; Samper 45,9; Duque (2018T3-2021T4) 36,1; Santos II 35,0; Pastrana 33,1. El mínimo de cada uno: Duque 26,0 (2021T2), Santos II 28,4 (2018T1), Santos I 35,0 (2013T3), Pastrana 28,6 (2002T2).
- **Persistencia.** AR(1) trimestral sin suavizar de 0,943 en 1993T4-2021T4 [P] (la ficha F07 daba 0,94 con la versión 2.0). En 2015-2021 baja a 0,35 trimestral y 0,67 mensual: la ventana tiene poca varianza (26 %-45 %) y el coeficiente no es estable. No es una razón para cambiar la ecuación, pero sí para no fijar la persistencia con esa ventana.
- **Rango de la ecuación actual (12 %-78 %).** La serie observada va de 21,7 % a 74,8 % mensual sin suavizar y de 26,0 % a 71,1 % trimestral: el piso de 12 % nunca se observa [P].
- **Los niveles del EAD no son los de Invamer.** Mezcla muchas casas (incluido el Gallup World Poll). La ficha F20 da 23 % de Invamer en febrero de 2020 [?, F20]; el EAD da 34,1 % ese mes. Si el patrón 29 usa Invamer, no se compara directamente con esta serie.
- **Después de 2021.** Solo hay dos puntos abiertos, del Barómetro de las Américas (ítem m1: «¿cómo calificaría el trabajo del ejecutivo?», escala de cinco niveles) [P]:

| Ronda | Campo | n | Muy bueno o bueno | Regular | Malo o muy malo |
|---|---|---|---|---|---|
| 2021 (Duque) | 19-mar a 26-may | 1.436 | 25,1 % | 30,3 % | 44,7 % |
| 2023 (Petro) | 16-may a 12-jul | 1.473 | 24,6 % | 39,0 % | 36,4 % |

  La escala con «regular» no es comparable con la aprobación del EAD, pero ancla el nivel: entre quienes dan una opinión (sin «regular»), aprobaba 35,9 % en 2021 y 40,4 % en 2023 [P]. Invamer interrumpió su serie en agosto de 2025 y no tiene cifras descargables (F07). El tracker global de Morning Consult es de pago y no se pudo ver si incluye a Colombia.

## 3. La columna vertebral (seis fuentes)

| # | Fuente (id) | Uso | Qué aporta |
|---|---|---|---|
| 1 | `h2-ead-3-0-aprobacion-presidencial-colombia-1993-2021` | calibración, validación | La serie de aprobación, mensual y trimestral, con los paros de 2019 y 2021 y la COVID |
| 2 | `h2-prescab-colombia-gabinetes-1958-2018` | calibración, validación, estructura | Quién estuvo en cada cartera, de qué partido y entre qué fechas: el gabinete exacto de cada día |
| 3 | `h2-whogov-4-0-gabinetes-1966-2025` | calibración, validación | El mismo gabinete en foto de julio hasta 2025 y los eventos de entrada y salida de partidos |
| 4 | `h2-freudenreich-2016-formacion-de-gabinetes-presidenciales` | parámetro, validación | Los parámetros de un modelo de elección de coalición y 12 cuotas de curules de gabinetes colombianos |
| 5 | `h2-dpi-2023-database-of-political-institutions` y las curules de CEDE (F07) | calibración | Curules por partido para convertir ministerios en cuotas |
| 6 | `h2-party-facts-2023` | estructura | Llave `partyfacts_id` para unir WhoGov con CEDE y V-Party |

## 4. Cómo usar cada fuente: la ecuación o el artificio que alimenta

| Pieza del motor | Ecuación o artificio | Fuente | Uso |
|---|---|---|---|
| M5, favorabilidad de T06 | `s_g = Σ_{p∈C_g} curules_Senado(p) / total`, con `C_g` = los partidos con ministro en los primeros 90 días del gobierno `g` (propuesta de este agente; los 90 días son un parámetro de sensibilidad). Regla de T06: alta si `s ≥ 0,50`; media si `0,35 ≤ s < 0,50`; baja si `s < 0,35`; un nivel menos si el margen de la segunda vuelta es menor de 2 puntos. Se publica cuánto cambia la celda al mover los 90 días y los umbrales | PresCab (1958-2018), WhoGov (2019-2025), curules de CEDE; contraste con Freudenreich | entrada y calibración de la celda |
| M3, cuotas («mermelada») | Razón de Gamson `γ_p = (ministerios_p / Σ_{q∈C} ministerios_q) / (curules_p / Σ_{q∈C} curules_q)` y desproporción `DP = ½ Σ abs(m_p − s_p)`, con ministerios medidos en ministro-días. El supuesto de M3 (la pérdida de eficiencia de la ejecución con cuotas) se queda como supuesto con rango; lo que esta fuente fija es cuánto se reparte | PresCab, panel de Bittencourt (contraste) | calibración del reparto, no de la eficiencia |
| M5, aprobación | `A_t = 0,45 + 0,33·tanh(x_t)` (la actual); se prueba en 2015-2021 con la correlación (≥ 0,5, patrón 29), la caída en los meses de paro (-6,8 en nov-2019, -13,7 de marzo a mayo de 2021) y el salto de la COVID (+18,3) | EAD 3.0 (mensual para los choques; trimestral para la correlación) | validación; tramo sin validar 2022-2026 |
| M5, aprobación 2022-2026 | Un ancla de nivel con la escala del ítem m1, nunca una serie | LAPOP 2021 y 2023 | calibración del nivel |
| M8, clase coalición | Elección de la coalición como logit condicional (McFadden): `P(C) = exp(x_C·β) / Σ_k exp(x_k·β)`. Con la especificación del modelo 3 del artículo de Freudenreich (107 gabinetes sin mayoría de un solo partido, 13 democracias) [^1]: `pecpar` +3,62 (ee 0,46) y `pecext` +2,99 (ee 0,49), los compromisos preelectorales; `numpar` -1,32 (ee 0,15), el número de partidos de la coalición; `uppermin` -1,56 (ee 0,40), minoría en la cámara alta; `secfin` -1,69 (ee 0,46); `medianparty` +0,92 (ee 0,34); `compcan` -0,61 (ee 0,33), coaliciones con partidos de competidores presidenciales | Freudenreich (estimar), PresCab y WhoGov (entradas y salidas), DPI | parámetro (previo) y validación |
| M8, prueba en el tiempo 2013-2025 | Contar entradas y salidas de partidos del gabinete por año (33 en 2013-2025) y probar si el modelo las reproduce mejor que los tres modelos nulos | WhoGov, PresCab | validación; no cumple por sí sola la regla de ≥ 8 familias |

[^1]: [?] No se leyó la Tabla 1 del artículo ni la definición exacta de `pecpar`, `pecext` y `secfin`; las cifras son una reestimación propia (logit condicional por máxima verosimilitud, sin Stata) con el mismo código y las mismas filas: 107 grupos, log-verosimilitud -303,98 en el modelo 3. El número de gabinetes coincide con el que da la descripción del conjunto.

Dos advertencias sobre el logit condicional. Los parámetros son de 13 democracias de América Latina, no de Colombia, y los gabinetes de Colombia son 12 de los 146. Y los coeficientes positivos y grandes de los compromisos preelectorales apuntan a que la coalición se decide antes de la elección (lo dice el resumen del artículo), lo que choca con el supuesto de M8 de que el gobierno arma la coalición con cuotas después de elegido. Esa tensión es una pregunta de modelado, no un hallazgo, y debe quedar abierta.

## 5. Qué falta

1. **La coalición legislativa desde 2018.** El gabinete deja 52 %-76 % de «sin partido» y no ve a los partidos que apoyan sin ministerio. Lo que falta son las declaraciones del CNE (Ley 1909, art. 6: dentro del mes siguiente al inicio del gobierno; los partidos que inscribieron al elegido quedan como de gobierno por defecto). La página del CNE no las muestra (dos carpetas de SharePoint sin abrir). Alternativa: votaciones nominales del Senado en datos.gov.co (F07).
2. **PresCab no pasa de 2018.** Para agosto de 2018 a 2025 solo hay fotos de julio (WhoGov). Extenderlo con las fechas de los decretos de nombramiento es un trabajo corto (unas 19 carteras en 7 años) y daría la serie diaria completa.
3. **La mermelada con atribución a congresistas.** Sin fuente abierta hallada. Pendiente de buscar (la cuota de búsquedas del turno estaba agotada): informes de la Contraloría y de la Procuraduría, estudios académicos sobre distribución de inversión y presupuesto regionalizado, y el capítulo de Mejía y Botero (2018).
4. **Curules limpias por partido.** El panel de Bittencourt tiene tamaños de cámara inflados. Usar CEDE (F07) para la Cámara y el Senado de cada elección.
5. **Aprobación 2022-2026 en serie.** No hay serie abierta. Dos puntos de LAPOP (2021 y 2023); Invamer interrumpida; Morning Consult de pago; Latinobarómetro (F19) sin extraer.
6. **Aprobación antes de 1993** y el «18 %» del patrón 29: sin fuente.
7. **Libro de códigos de PresCab.** La ficha de Dataverse es «BASIC»; no encontré las variables del proyecto completo ni el significado exacto de «no party» (partido desconocido o ministro sin partido).
8. **Cuota de curules de Freudenreich: ¿qué cámara?** El código no lo dice; hay que leer el artículo.

## 6. Para corregir en otros archivos (no los toco aquí)

- `docs/FUENTES-MOTOR.md`: las coaliciones y los gabinetes por partido ya tienen fuente (PresCab, WhoGov, Freudenreich); WhoGov no necesita formulario; la aprobación llega a 2021 con el EAD 3.0.
- `docs/ARQUITECTURA-MOTOR.md`, patrón 29: cambiar «mínimo de 18 % en el paro de 2021» por 25,7 % (mayo de 2021, mensual sin suavizar) o 26,0 % (2021T2, trimestral); la ventana de prueba pasa a 2015-2021 y el tramo sin validar a 2022-2026; aclarar si la serie es Invamer o EAD, porque los niveles no coinciden.
- `investigacion/temas/T06-economia-politica-y-gobernabilidad.md`: las cuatro filas de la sección 2.2 (Betancur, Pastrana A., Santos I, Duque).
- `investigacion/fuentes/F07-politica-y-elecciones.md`, «Qué falta», puntos 3 y 4: quedan parcialmente resueltos por esta nota.

## Verificación

**Método.** Fecha: 5-dic-2026. Cada URL del catálogo (24 distintas, entre `url`, `url_datos` y las del texto) se probó con `curl -sIL` y, si el servidor rechazó el HEAD, con un GET de rango. Las fuentes de datos clave se descargaron en la carpeta de descargas y se leyeron con `python -I`: se recalcularon todas las cifras de esta nota. **La cuota de búsquedas web del turno estaba agotada**: no se usó WebSearch. El descubrimiento se hizo con las API de los propios repositorios (búsqueda de Harvard Dataverse, catálogo de datos.gov.co, CKAN de data.iadb.org, API de OSF) y con URL conocidas. Por eso la sección 5 lista lo no encontrado, no lo inexistente.

| Fuente | Resultado | Prueba |
|---|---|---|
| EAD 3.0, trimestral, mensual y anual | accesible | `osf.io/download/u2t7z/`, `ub8rx/`, `t7d82/` y `dczj9/` dan 200; descargados 898.433, 1.406.921, 304.944 y 236.356 bytes; md5 del trimestral = ETag (11637e9d…); Colombia: 113, 337 y 29 filas |
| Libro de códigos del EAD 3.0 | accesible | PDF de 8 páginas leído; fila de Colombia (282/988 y 27/895) |
| WhoGov 4.0 (Nuffield y Oslo) | accesible, sin formulario | páginas 200; csv individual 81.988.672 bytes (272.402 filas, 32 columnas) y país-año 3.720.647 (9.495 filas, 177 países) por enlace directo; rds y xlsx 200; codebook, nota de la 4.0 y apéndice leídos; **el csv de 82 MB se borró** (pasa de los 50 MB) tras extraer Colombia (1.163 filas) |
| PresCab Colombia | accesible | API de Dataverse (CC0 1.0, versión 2); xlsx de 35.581 bytes; 598 filas, 16 gobiernos, sin fechas faltantes |
| Bittencourt 2025 | accesible | API de Dataverse (CC0 1.0); xls de 1.156.608 bytes (md5 e89597ff…); Colombia 1.669 filas, 1978-2018 |
| Freudenreich 2016 | accesible | API de Dataverse (CC0 1.0); tab de 14.372.060 bytes; 146 gabinetes; modelos 1 y 3 reestimados (107 grupos, converge) |
| DPI 2023 | accesible | CKAN del BID (CC BY 4.0); csv de 5.626.170 bytes (md5 867383b1…); Colombia 49 años |
| Party Facts 2023 | accesible | API de Dataverse (CC0 1.0); core-parties de 1.639.902 bytes; 14 identificadores de WhoGov cotejados |
| LAPOP 2021 y 2023 (ítem m1) | accesible | descargas sin sesión (1.706.769 y 1.171.761 bytes); etiquetas de m1 y fechas de campo leídas |
| DNP, proyectos básicos | accesible | metadatos y dos filas; conteo de 531.991 |
| CNE, estatuto de la oposición | solo página | HEAD 403, GET 200; sin declaraciones; SharePoint sin abrir |
| Mejía y Botero 2018 | pendiente | cita tomada de los metadatos de Dataverse; capítulo sin abrir |
| Morning Consult | solo página | 200; sin Colombia y sin CSV abierto |

**Observaciones del método.**

1. Los DOI de Dataverse (`doi.org/10.7910/DVN/…`) responden 202 a curl (página con desafío); se verificaron por la API (`/api/datasets/:persistentId/`), que da título, autores, licencia y lista de archivos. El HEAD sobre `api/access/datafile/…` da 403 y el GET da 200 o 206.
2. Dos cifras de las instrucciones se confirmaron: el mínimo de 2021 sin suavizar es 25,72 % en mayo (4 encuestas) y Colombia tiene 113 trimestres y 337 meses.
3. Dos cifras o supuestos se corrigieron: los «113 países» (F07) son los del archivo anual, no los del trimestral (70) ni los del mensual (36); el formulario de WhoGov no es obligatorio.
4. Se descartó un posible desajuste del año 2022 en WhoGov (el líder de la fila de 2022 es Duque, igual que su gabinete de julio).
5. De las 12 fichas: 9 accesibles, 2 solo página (CNE, de acceso por solicitud, y Morning Consult, de pago) y 1 pendiente (Mejía y Botero). Los parámetros de Freudenreich son reestimaciones propias y no se contrastaron con la Tabla 1 del artículo.
