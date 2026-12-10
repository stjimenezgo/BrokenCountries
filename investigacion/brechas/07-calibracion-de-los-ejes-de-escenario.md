# Brecha 07 · Calibración de los ejes de escenario: coaliciones con una sola regla, conteo legislativo, gobernabilidad sin circularidad, confianza y aprobación 2022-2026

> Etiqueta «hueco-7» · 5-dic-2026 · rama `contrafactuales-pnd` · Descargas: `trabajo-local/inv/hueco-7/` · Scripts de cálculo (fuera del repositorio): `.../inv/hueco-7-scripts/` · Confianza general: **media** (alta en los recálculos propios sobre archivos descargados; baja en todo lo que depende de una sola fuente o de una fuente que no se pudo abrir).

Convención de etiquetas: **[T]** cifra leída en el archivo o en el texto de la fuente; **[P]** cálculo propio sobre datos descargados (se dice con qué); **[?]** pendiente, no abierto o sin verificar. Los gobiernos se nombran por su periodo, como pide el encargo; las cifras de partidos son de curules, no de personas.

**Límite de proceso.** La cuota de búsquedas web de la sesión estaba agotada desde el primer intento; no se hizo ninguna búsqueda. Todo viene de descargas directas (APIs de datos abiertos, repositorios y páginas con dirección conocida) y de los archivos que ya dejaron los agentes H2 y D5. Por eso no se abrieron Saiegh (2011), Carroll y Pachón (2016) ni Torgler (2005); lo que se sabe de ellos viene de fuentes secundarias y va marcado.

## 1. Resumen

1. **La favorabilidad de 1998-2002 depende de la regla, y con una sola regla deja de ser «baja».** Con el partido propio como piso (regla de D5 y de la síntesis 04) 1998 queda en 14,7 % del Senado (baja). Con los partidos que tuvieron ministro en los primeros 90 días (PresCab) sube a 61,8 % (alta): 48 curules liberales y 15 conservadoras de 102 [P]. Freudenreich (2016) codifica esa coalición en 70,8 % de la Cámara [T]. El único análogo histórico de favorabilidad baja (1998-2002) desaparece con cualquiera de las dos reglas de coalición.
2. **Con la misma regla en los 15 gobiernos, 6 cambian de nivel respecto de la síntesis 04** (1982, 1998, 2006, 2014, 2018 y 2026; 2002 sigue en «media», que es el juicio de T06, pero pasa a «baja» con un umbral de ministro-días de 10 % o una ventana de 365 días). Los de favorabilidad baja pasan a ser 2018-2022 (con gobernabilidad media) y 2026-2030 (sin dato), y 2002-2006 en la variante (con gobernabilidad alta). La frase «ningún gobierno tuvo favorabilidad baja con gobernabilidad media o alta» (síntesis 04, resumen 2) solo vale con la regla del partido propio.
3. **El gabinete mide mal la coalición cuando el presidente nombra independientes** (2002-2010 y desde 2018). En cuatro gobiernos el nivel depende de la regla o del extremo que se escoja (2002, 2006, 2018 y 2026); en los otros 11 las variantes coinciden. Se propone publicar el rango y correr la celda en ambos extremos.
4. **2018: 0,583 es el techo que se alcanza en 2021, no la coalición de inicio.** Los partidos con ministro suman 30,6 % del Senado al posesionarse (CD y Conservador, 33 de 108), 32,4 % en julio de 2019, 45,4 % en julio de 2020 y 58,3 % en julio de 2021 y 2022 [P, WhoGov 4.0]. **2026: 0,612 incluye a los partidos de apoyo legislativo**; los siete partidos de gobierno de la ficha suman a lo sumo 38 de 103 (36,9 %) [P].
5. **Conteo legislativo (por primera vez con n grande).** Los proyectos del Ejecutivo (sin tratados) que llegaron a un estado final se aprobaron en 68,7 % (2010-2014, 68 de 99), 66,7 % (2014-2018, 54 de 81), 66,3 % (2018-2022, 57 de 86) y 52,5 % (2022-2026, 32 de 61) [P, registro de la Cámara]. El registro del Senado da 64,1 % para 2018-2022 (59 de 92) y Cárdenas, Junguito y Pachón dan 66,8 % para el Ejecutivo en la Cámara de 1982 a 2003 (n = 268) [T]. Las anclas de 0,80 / 0,55 / 0,30 de T06 no se reproducen: el gobierno con favorabilidad baja al posesionarse (2018-2022) aprobó 66 % de sus proyectos.
6. **El patrón de «cae con los años» (H05) es de un solo gobierno.** En 2022-2026 la tasa baja de 79 % a 56 %, 40 % y 21 % en las cuatro legislaturas, y sigue la coalición (r = 0,94, pendiente de 1,35 puntos de éxito por punto de coalición, n = 4). En 2010-2018 la tasa de los años 1 a 3 sube de 67-70 % a 79-81 % y cae a 44-46 % en el año 4, y en 2018-2022 oscila entre 52 % y 82 % y el año 4 es el más alto (80 %); el efecto de «último año» de −16,6 puntos ya lo habían medido Cárdenas, Junguito y Pachón [P, T]. La deriva de coalición por año va de −0,15 (2022-2026) a +0,09 (2018-2022).
7. **La gobernabilidad con solo insumos (Congreso, cortes y territorio) cambia 3 de 14 gobiernos** (1986-1990 de baja a media, 1990-1994 de media a alta, 2006-2010 de alta a media). La circularidad existe, pero el riesgo mayor está en la simulación: 8 de las 14 medidas de H02 actúan sobre la ejecución (G2) o sobre la violencia (G3), que son parte de la definición de G.
8. **Confianza: hay una asociación colombiana con la conducta, pero no con la moral declarada, y el signo cambia con el nivel de agregación.** Con microdatos abiertos de la Encuesta de Cultura Ciudadana (6 olas 2009-2019, 13.358 personas, 9 ciudades) un punto de desviación estándar más de confianza institucional se asocia con 4,4 puntos menos de aceptar una compra sin factura (error 1,1) y 3,6 puntos menos de decir que casi nunca actúa conforme a la ley (error 1,0) [P]. Con controles de estilo de respuesta, la mitad de lo segundo se va; lo de «pagar por deber ciudadano» queda en cero. Entre ciudades y olas la correlación es de signo contrario (+0,64) y en Medellín entre 2009 y 2019 la confianza cayó 7 puntos y la aceptación de comprar sin factura cayó 13. Prior para `M6.mu` × `φ^M`: −1,0 logit de incumplir por unidad de confianza institucional (rango de 0 a −2,4).
9. **Canal moral acotado desde fuera:** en un metaanálisis de ensayos de campo, los avisos de moral tributaria suman 1,4 puntos de cumplimiento sobre el recordatorio (que da 2,7) y los de disuasión suman 3,2 [T]. El experimento de la DIAN (Ortega y Scartascini) compara medios de entrega, no mensajes morales frente a disuasorios.
10. **Aprobación 2022-2026: no hay serie, pero hay un puente y una forma.** Con Latinobarómetro y LAPOP puenteados a la escala del EAD (r = 0,88 y 0,92 en 14-16 años de traslape) el nivel de 2023 es de 32 a 44 % y el de 2024 de 26 a 36 %. Los puntos sueltos de cinco casas dan una U si se leen juntos: 56 % al inicio (Invamer, ago-2022), 26-33 % en 2023, 29 % en jun-2025 y 40-55 % en 2026, según la casa; el rebote final no lo muestra una misma casa, salvo el +5,7 puntos de CNC de enero a febrero de 2026. Si es real, M5 debe poder reproducirlo.

## 2. Favorabilidad con una sola regla

### 2.1 Las tres reglas

| Regla | Definición | Fuente de los partidos | Fuente de las curules |
|---|---|---|---|
| R1 · propio | curules del partido del presidente sobre el total del Senado al posesionarse | D5 `partido_presidente_senado` | Nohlen (2005) vía Wikipedia, D5 |
| R2 · gabinete | curules de los partidos con al menos un ministro y al menos 5 % de los ministro-días en los 90 primeros días | PresCab (1970-2018) [1]; WhoGov 4.0, julio de cada año (2019-2022) [2]; ficha del gobierno 2026 para los partidos «de gobierno» | las de R1 (Wikipedia: páginas de cada elección; ES 2026) |
| R3 · techo | R2 más los partidos que D5, T06 o H2 documentan como coalición o apoyo; en 2022, los partidos declarados «de gobierno» ante el CNE según la ficha de Wikipedia ES | D5 `coalicion_gobierno_detalle`, T06 P2, H2, Wikipedia ES | ídem |

Niveles con la regla de T06 P3 y de la síntesis 04 (alta si s ≥ 0,50; media si 0,35 ≤ s < 0,50; baja si s < 0,35; un nivel menos si el margen de la segunda vuelta es menor de 2 puntos). El margen solo se aplica a 1970 (elección disputada) y a 2026 (0,96 puntos), como en la síntesis.

### 2.2 Los 15 gobiernos [P]

Porcentajes del Senado al posesionarse; entre paréntesis, curules sobre el total.

| Periodo | R1 propio | R2 gabinete (90 días) | R3 techo | Nivel R1 / R2 / R3 | Síntesis 04 | Estado |
|---|---|---|---|---|---|---|
| 1970-1974 | sin dato | 67,8 % (80/118; bloque del Frente Nacional sin la ANAPO, D5) | 67,8 % | -/ media / media (alta −1 por elección disputada) | media | robusta |
| 1974-1978 | 58,9 % (66/112) | 92,0 % (103/112; PL + PC) | 92,0 % | alta / alta / alta | alta | robusta |
| 1978-1982 | 55,4 % (62/112) | 99,1 % (111/112) | 99,1 % | alta / alta / alta | alta | robusta |
| 1982-1986 | 43,0 % (49/114) | 91,2 % (104/114; PL + PC; con NL 98,2 %) | 98,2 % | media / **alta** / alta | media | robusta en R2 y R3 |
| 1986-1990 | 50,9 % (58/114) | 50,9 % (58/114; solo PL) | 88,6 % (+PC, un ministro con 2 % de los ministro-días) | alta / alta / alta | alta | robusta |
| 1990-1994 | 57,9 % (66/114) | 91,2 % (104/114; PL + PC) | 91,2 % | alta / alta / alta | alta | robusta |
| 1994-1998 | 54,9 % (56/102) | 74,5 % (76/102; PL + PC) | 74,5 % | alta / alta / alta | alta | robusta |
| 1998-2002 | 14,7 % (15/102) | **61,8 %** (63/102; PL 48 + PC 15) | 68,6 % (+MNC 7) | baja / **alta** / alta | baja | robusta en R2 y R3 |
| 2002-2006 | 0 % (sin bancada) | **41,2 %** (42/102; PC 13 + PL 29; el ministro liberal pesa 7,7 % de los ministro-días en 90 días); variante: 12,7 % (solo PC) con umbral de 10 % o ventana de 365 días | 41,2 % (Freudenreich: 50,9 % de la Cámara) | baja / media / media | media (juicio de T06) | **no robusta** (baja en la variante) |
| 2006-2010 | 19,6 % (20/102) | **37,3 %** (38/102; PU + PC; CR no tuvo ministro) | 52,0 % (53/102; PU + PC + CR, D5; ampliada ≈ 68 %, sin verificar) | baja / **media** / alta | alta | **no robusta** |
| 2010-2014 | 27,5 % (28/102) | 73,5 % (75/102; PU, PC, PL, CR) | 82,4 % (84/102; +PIN) | baja / alta / alta | alta | robusta |
| 2014-2018 | 20,6 % (21/102) | 63,7 % (65/102; PU, PC, PL, CR) | 63,7 % (D5 sin PC: 46,1 %) | baja / **alta** / alta | media | robusta salvo si se excluye al PC |
| 2018-2022 | 17,6 % (19/108) | **30,6 %** (33/108; CD + PC) | 58,3 % (63/108; CD, PC, PU, CR; llega en 2021) | baja / **baja** / alta | alta | **no robusta** |
| 2022-2026 | 18,5 % (20/108) | 54,6 % (59/108; Pacto, PL, PC, PU: composición de D5 y de la ficha ES; no hay gabinete de agosto de 2022 en PresCab ni WhoGov) | 71,3 % (77/108; declarados «de gobierno»: +AV 13, Comunes 5) | baja / alta / alta | alta | robusta al inicio |
| 2026-2030 | 3,9 % (4/103) | **36,9 %** (≤ 38/103; CD 17, PC 10, CR-ALMA ≤ 7, MSN 4) | 61,2 % (63/103; +La U, PL, PDC) | baja / media −1 = **baja** / alta −1 = media | media (alta −1) | **no robusta** |

Fuentes de la tabla: curules por partido, Wikipedia (Nohlen 2005) para 1974-2002, D5 `coalicion_gobierno_detalle` para 2006-2022 y la página ES de las elecciones de 2026 para ese año [3][4][5]; partidos con ministro, PresCab (clave `partyMin`, fechas de entrada y salida) y WhoGov (archivo `COL_within`, solo filas con `minister = 1`) [1][2]. El 2026 no tiene gabinete en PresCab ni WhoGov: los siete partidos son los de la ficha del gobierno (DP, MSN, Creemos, CD, PC, CR, CJL); Defensores de la Patria y Creemos no aparecen con curules en el Senado y la coalición Cambio Radical-ALMA (7 curules) incluye también a Liga y ALMA, de modo que 38 es un máximo. Los 63 de la ficha son «con alianzas»: 38 más La U (8), Liberal (13) y, por diferencia, 4 del PDC dentro de la coalición Alianza por Colombia (11) [P, ES-2026].

**Conteo por nivel.** Síntesis 04: 9 altas, 5 medias, 1 baja. R2: 10 altas, 3 medias (1970, 2002, 2006), 2 bajas (2018 y 2026). R3: 12 altas, 3 medias (1970, 2002, 2026), 0 bajas. Cambios de nivel frente a la síntesis: 6 con R2 y 3 con R3 (1982, 1998 y 2014). Con R3 ningún gobierno de la historia tiene favorabilidad baja; con R1 son baja los 8 gobiernos desde 1998 (el partido del presidente nunca pasa de 27,5 % del Senado desde entonces), de modo que la regla del partido propio solo discrimina hasta 1998.

### 2.3 Qué tan sensible es a los parámetros [P]

| Parámetro que se mueve | Qué cambia |
|---|---|
| Ventana del gabinete: 90, 180 o 365 días | Ningún nivel, salvo 2002-2006 (el ministro liberal pesa 7,7 % de los ministro-días en 90 días y menos de 5 % en 365: 41,2 % → 12,7 %) |
| Umbral de ministro-días: 0 %, 5 % o 10 % | 1986-1990 (50,9 % → 88,6 % si cuenta el único ministro conservador); 2010-2014 (73,5 % → 65,7 % sin CR); 2002-2006 (media ↔ baja con 10 %). Ninguno cambia de nivel salvo 2002-2006 |
| Regla de familia (R1, R2, R3) | Entre R1 y R2 cambian 7 gobiernos (1982, 1998, 2002, 2006, 2010, 2014 y 2022); entre R2 y R3, 3 (2006, 2018 y 2026). Es la elección que más pesa |
| Variante del texto de T06 (margen de la segunda vuelta) | Solo 1970 y 2026 |

### 2.4 Contraste con dos fuentes independientes [T][P]

- **Freudenreich (2016), curules de la coalición del gabinete en la Cámara** (archivo de replicación `clogit.tab`, 12 gabinetes colombianos, columna `seatscoal` de la alternativa elegida; el denominador es la Cámara: 1998 = 114/161 = 0,7081, 2010 = 137/164) [6]: 0,975 (1978), 0,935 (1982), 0,503 (1986), 0,910 (1990), 0,785 (1994), 0,708 (1998), 0,509 (2002), 0,599 (2006), 0,835 (2010). Con R2 (Senado) la correlación es de 0,93 y el nivel coincide en 7 de 9 (difiere en 2002 y 2006); con R3 la coincidencia es de 8 de 9 (difiere 1986). Los dos gobiernos en que R2 y Freudenreich difieren son los de gabinete de independientes: Freudenreich los cuenta con más partidos (4 en 2002; 7 en 2006).
- **Cárdenas, Junguito y Pachón (2006), Tabla 4**, gabinete del día de la posesión por tendencia [7]: 1998, 38 % liberales (19 + 19) y 51 % conservadores de 16 ministros, frente a 31,2 % y 56,2 % en PresCab (un ministro de diferencia); 1994, 74 % liberales (67 + 7) frente a 73,3 %; 2002, 77 % de «otros grupos liberales» y 8 % de la línea oficial liberal, frente a 61,5 % «sin partido» en PresCab. Esa diferencia de codificación en 2002 es la que mueve el nivel: son liberales de origen que gobiernan sin el partido.

### 2.5 Lo que cambia en las celdas de la síntesis 04 [P]

Con la gobernabilidad original (mediana de G1-G5):

| | F previa (síntesis 04) | F con R2 | F con R3 |
|---|---|---|---|
| F alta · G alta | 2006-10, 2010-14 | 2010-14 | 2006-10, 2010-14 |
| F alta · G media | 1978-82, 1990-94, 2018-22 | 1978-82, 1982-86, 1990-94, 2014-18 | 1978-82, 1982-86, 1990-94, 2014-18, 2018-22 |
| F alta · G baja | 1974-78, 1986-90, 1994-98, 2022-26 | 1974-78, 1986-90, 1994-98, **1998-02**, 2022-26 | ídem R2 |
| F media · G alta | 2002-06 | 2002-06, 2006-10 | 2002-06 |
| F media · G media | 1970-74, 1982-86, 2014-18 | 1970-74 | 1970-74 |
| F media · G baja | - | - | - |
| F baja · G alta | - | - (**2002-06** en la variante de 2002) | - |
| F baja · G media | - | **2018-22** | - |
| F baja · G baja | **1998-02** | - | - |
| Celdas F×G con análogo | 6 de 9 | 6 de 9 (7 con la variante) | 5 de 9 |

Con confianza medida (1994-2026) y los dos niveles de la malla (C baja y C alta), las celdas de 18 con análogo pasan de 5 a 3 con R2 (4 con la variante de 2002) y a 4 con R3. Con R2 son: F alta·G baja·C baja (1998-02 y 2022-26, que antes ocupaban dos celdas), F baja·G media·C baja (2018-22) y F media·G alta·C alta (2002-06 y 2006-10). La celda **F baja · G baja · C baja, la única que tenía análogo de favorabilidad baja, queda vacía** con R2 y con R3. Con R1, la favorabilidad baja es la condición de los 8 gobiernos desde 1998 (con gobernabilidad alta, media y baja): la celda baja·baja·baja tendría dos análogos (1998-02 y 2022-26), pero la regla ya no distingue entre ellos y el resto.

### 2.6 Filas propuestas para D5 (no se modificaron los archivos)

`coalicion_gabinete_senado_inicio` (R2, % del Senado) y `coalicion_gabinete_partidos_inicio` (lista de partidos) con los 15 valores de la tabla 2.2; `coalicion_freudenreich_camara_inicio` (0,975; 0,935; 0,503; 0,910; 0,785; 0,708; 0,509; 0,599; 0,835 para 1978-2010); y, para 2018-2022, la serie anual de partidos con ministro en julio: 30,6 % (ago-2018, PresCab), 32,4 % (2019), 45,4 % (2020), 58,3 % (2021 y 2022) (WhoGov, filas con `minister = 1`; recalculada aquí y coincide con H2). Para 2022 se añade el conjunto de partidos que la ficha de Wikipedia ES da como declarados «de gobierno» ante el CNE (Pacto Histórico, Alianza Verde, Liberal, ASI, Comunes, La U, Conservador, Demócrata, Ecologista y Fuerza de la Paz) y los cambios posteriores (Cambio Radical independiente en 2022 y de oposición en mar-2023; Conservador independiente el 2-may-2023; La U el 16-may-2023; Liberal en ene-2025) [8].

## 3. Conteo legislativo y probabilidad de aprobar

### 3.1 Qué se encontró y qué no

| Fuente | Estado | Qué da |
|---|---|---|
| Registro de la Cámara de Representantes, `datos.gov.co` (id `kcxp-nxum`, CC BY-SA 4.0; 6.606 proyectos, legislaturas 2010-2011 a 2026-2027; estado al corte del archivo, ≈ sep-2026) [9] | **Descargado y calculado** | autor(es), tipo, origen (Cámara o Senado), comisión y estado de cada proyecto |
| Registro del Senado, `datos.gov.co` (id `feim-cysj`; 2.267 proyectos, legislaturas 2017-2018 a 2023-2024) [10] | **Descargado y calculado** | autor, comisión y estado; sin tipo de ley |
| Cárdenas, Junguito y Pachón (2006), Coyuntura Económica, y capítulo de 2008 en Stein y Tommasi [7] | **Leído (PDF de Fedesarrollo)** | 3.428 proyectos de la Cámara, 1982-2003, con regresión logit de la probabilidad de que un proyecto se vuelva ley |
| Congreso Visible (Uniandes) | Sitio abierto, **sin descarga masiva ni API publicada**; los filtros no se pudieron exportar | proyectos desde 1998 con autor y estado |
| Saiegh (2011), *Ruling by Statute* | **No abierto** | Cárdenas y otros citan a Saiegh (2003): éxito del Ejecutivo colombiano de 40,6 %, frente a 62 % en Argentina (nota 56 de [7]) |
| Carroll y Pachón (2016), en Alemán y Tsebelis (eds.) | **No abierto** (OUP) | sin cifras |
| Informes de gestión legislativa y gacetas | No buscados (sin cuota de búsquedas) | con ellos se podría medir el tiempo hasta aprobar; el campo `fecha_senado` del registro está vacío («No Aplica») en 97,7 % de los proyectos de origen Cámara |

### 3.2 Tasa de aprobación de los proyectos del Ejecutivo [P]

Definición: proyecto con «Ministro/a», «Presidente de la República» o «Gobierno Nacional» entre sus autores, sin las leyes que aprueban tratados; aprobado = estado «Ley», «Sanción presidencial», «Acto legislativo», «Trámite de objeciones» o «Revisión de la Corte»; no aprobado = «Archivado», «Retirado» o «Acumulado»; el resto («en curso») se excluye de la tasa, porque muchos estados de legislaturas antiguas no se actualizaron (hay proyectos de 2013-2014 todavía «en curso»).

| Gobierno | Proyectos del Ejecutivo | Aprobados | No aprobados | En curso | Tasa de cerrados | Solo origen Cámara |
|---|---|---|---|---|---|---|
| 2010-2014 | 111 | 68 | 31 | 12 | **68,7 %** | 42/68 = 61,8 % |
| 2014-2018 | 106 | 54 | 27 | 25 | **66,7 %** | 29/47 = 61,7 % |
| 2018-2022 | 96 | 57 | 29 | 10 | **66,3 %** | 36/57 = 63,2 % |
| 2022-2026 | 80 | 32 | 29 | 19 | **52,5 %** | 19/43 = 44,2 % |
| Todos los autores (total de proyectos del registro; tasa de cerrados) | 1.118 / 1.181 / 1.900 / 2.103 | | | | 33,9 % / 20,2 % / 19,9 % / 16,2 % | |

El origen Cámara es la cifra sin sesgo de supervivencia: un proyecto del Gobierno presentado en el Senado solo está en este registro si llegó a la Cámara (tasa de 72-84 % en esos casos). Por eso la columna de la derecha es la mejor.

**Reformas sustantivas** (clasificación propia por palabras clave en el título: reforma, tributaria, financiamiento, pensional, laboral, salud, justicia, regalías, participaciones, jurisdicción, tierras, código, equilibrio de poderes, fuero, partidos, JEP, electoral; excluye presupuesto, adiciones, plan de desarrollo y rutina; n = 96): aprobadas sobre cerradas **42,3 %** (11/26, 2010-2014), **54,5 %** (12/22, 2014-2018), **57,1 %** (8/14, 2018-2022) y **57,1 %** (8/14, 2022-2026). Es un recuento aproximado: algunos estados están desactualizados (la reforma laboral de 2025 figura bajo otro número).

**Segundo registro, el Senado (2017-2024)**: proyectos del Ejecutivo sin tratados, 85 aprobados y 52 archivados = 62,0 %; por gobierno, 51,7 % en 2017-2018 (15/29), 64,1 % en 2018-2022 (59/92) y 68,8 % en 2022-2023 (11/16). Todos los autores: 21-24 % [P].

**Cárdenas, Junguito y Pachón (2006), Cámara 1982-2003** [T, Tabla 7]: éxito del Ejecutivo en proyectos de alcance nacional 65,75 % antes de 1991 (n = 73), 67,18 % después (n = 195) y 66,79 % en total (n = 268); del Congreso, 12,88 % (n = 1.258). Con las leyes de tratados el Ejecutivo llega a 73,81 %.

### 3.3 Por año de gobierno y por coalición [P]

Tasa de cerrados, proyectos del Ejecutivo (todos los orígenes):

| Gobierno | Año 1 | Año 2 | Año 3 | Año 4 | Coalición R2 o T06 (año 1 → 4) |
|---|---|---|---|---|---|
| 2010-2014 | 24/36 = 67 % | 16/21 = 76 % | 21/26 = 81 % | 7/16 = 44 % | 0,735 constante |
| 2014-2018 | 14/20 = 70 % | 10/13 = 77 % | 19/24 = 79 % | 11/24 = 46 % | 0,637 constante |
| 2018-2022 | 13/25 = 52 % | 9/11 = 82 % | 19/30 = 63 % | 16/20 = 80 % | 0,306 → 0,324 → 0,454 → 0,583 |
| 2022-2026 | 15/19 = 79 % | 10/18 = 56 % | 4/10 = 40 % | 3/14 = 21 % | 0,63 → 0,40 → 0,27 → 0,27 (T06) |

- **Año 4.** En 2010-2018 la tasa cae 30 puntos en el último año; en 2018-2022 sube 18; en 2022-2026 cae 19 puntos del año 3 al 4 y 58 del año 1 al 4. El efecto «último año en el cargo» ya estaba en Cárdenas y otros: −0,79 en el logit (error 0,25) y −16,6 puntos de probabilidad en su modelo 3 (n = 1.789) [T].
- **Coalición y éxito.** Correlación entre la coalición del año y la tasa de éxito: 0,49 con las 16 legislaturas; 0,66 con los años 1 a 3 (n = 12). Dentro de 2022-2026, r = 0,94 y pendiente de 1,35 puntos de éxito por punto de coalición; dentro de 2018-2022, r = 0,42 y pendiente de 0,46 [P; n = 4 por gobierno: exploratorio].
- **Tributaria en el primer año.** Los 7 gobiernos desde 1998 sacaron una ley tributaria en diciembre del primer año (1998, 2002, 2006, 2010, 2014, 2018 y 2022; 1998 y 2002 con apoyo de decretos de emergencia o de conmoción), incluidos 2018 (favorabilidad baja con R2) y 1998 y 2002 (baja con R1). Las dos leyes de financiamiento que no se aprobaron (la de 2024, para el presupuesto de 2025, y la de 2025) son de las legislaturas 2024-2025 y 2025-2026 (años 3 y 4 de 2022-2026), con coalición de 19-48 % según T06 [D5, reformas_tributarias; registro de la Cámara].
- **Efectos en un modelo de 1982-2003** [T, Tabla 10, ecuación 3, n = 1.789, probabilidad base 26,8 %]: iniciativa del Ejecutivo +45,6 puntos; último año −16,6; alcance nacional −15,5; comisión constitucional −13,6; un patrocinador más +3,4 (indicador de reparto); un partido efectivo más −16,1. Este último, con un número efectivo de partidos de 2 a 3 en la muestra (Figura 9 del mismo texto), no se puede extrapolar a los 6-8 del Senado de 2002-2026 (T06 P2).

### 3.4 Qué dice de los parámetros de M5

| Parámetro (síntesis 04 / T06 P12) | Valor actual | Lo que muestra este conteo | Propuesta (bajo - central - alto) |
|---|---|---|---|
| `M5.p_aprobar_reforma_mayor` por nivel de F | 0,80 / 0,55 / 0,30 (n < 10) | Los proyectos del Ejecutivo se aprueban 52-69 % sin diferencia por la favorabilidad al posesionarse; las reformas sustantivas, 42-57 % | por proyecto: 0,52 - 0,66 - 0,69 (dato); por reforma sustantiva: 0,42 - 0,55 - 0,57 (n = 14-26 por gobierno; clasificación propia). La diferencia por nivel de F no se puede estimar: no hay gobierno de F baja con mala tasa |
| Pérdida de coalición por año | 0 / −0,05 / −0,15 (n = 1) | 2022-2026 pierde 0,15 por año; 2018-2022 gana 0,09 | −0,16 - 0 - +0,09 (n = 2 con dato) |
| Efecto del año 4 | no existe | −16,6 puntos (1982-2003); −30 puntos observados en 2010-2018 | −30 - −17 - +18 (n = 4) |
| Éxito frente a coalición | no existe | 1,35 y 0,46 puntos por punto (n = 4 por gobierno) | 0,46 - 0,9 - 1,35, solo como prior |
| Tiempo hasta aprobar | 0,25 / 1,3 / 2,3 años (un gobierno) | **No medible** con estos registros | sin cambio |

## 4. Gobernabilidad definida con insumos

### 4.1 Qué mide cada subdimensión

La síntesis 04 define G con la mediana de cinco subdimensiones: G1 Congreso y coalición, G2 ejecución del gasto (obligaciones sobre apropiación), G3 orden público (tendencia de homicidios, desplazamiento y secuestro), G4 cortes, G5 territorios y calle. G2 es la salida de M3 y G3 es la salida de M4: en el modo emergente la regla G1-G5 clasifica corridas con esas salidas, y en el condicionado las fija como parámetros. Se recalculó la mediana (el más bajo de los dos centrales cuando son pares) con la transcripción de las subdimensiones comparada con `datos/medidas_escenarios.json` (0 diferencias en 14 gobiernos) y reproduce la columna G de la síntesis en los 14 casos [P].

### 4.2 Resultado [P]

| Periodo | G de la síntesis | Solo insumos (G1, G4, G5) | Congreso y cortes (G1, G4) | Solo G1 (T06) | Solo salidas (G2, G3) |
|---|---|---|---|---|---|
| 1970-1974 | media | media | media | media | media |
| 1974-1978 | baja | baja | baja | media | baja |
| 1978-1982 | media | media | baja | media | baja |
| 1982-1986 | media | media | media | media | baja |
| 1986-1990 | baja | **media** | media | media | baja |
| 1990-1994 | media | **alta** | alta | alta | media |
| 1994-1998 | baja | baja | baja | baja | baja |
| 1998-2002 | baja | baja | baja | baja | baja |
| 2002-2006 | alta | alta | media | alta | baja |
| 2006-2010 | alta | **media** | baja | alta | alta |
| 2010-2014 | alta | alta | alta | alta | alta |
| 2014-2018 | media | media | media | media | alta |
| 2018-2022 | media | media | media | media | baja |
| 2022-2026 | baja | baja | baja | media | baja |
| **Cambian respecto de la síntesis** | - | **3 de 14** | 5 de 14 | 4 de 14 | 5 de 14 |

- La G de la síntesis coincide con la de insumos en 11 de 14 gobiernos y con la de salidas en 9 de 14. La correlación de rangos entre la G de insumos y la de salidas es de 0,48; entre G2 y G3, de 0,43; entre G4 y G5, de 0,06; entre G1 y G3, de 0,72.
- Con la G de insumos y R2, F alta·G alta pasa de 1 a 2 gobiernos (1990-94 y 2010-14), 2006-10 pasa de F media·G alta a F media·G media y F media·G alta queda con 2002-06; las celdas F baja·G media (2018-22) y F alta·G baja no cambian. Las celdas F×G con análogo siguen siendo 6 de 9, y las de 18 con confianza medida, 4.

### 4.3 Dónde está la circularidad de las 14 medidas «solo con gobernabilidad alta» (H02)

Clasificación propia (juicio) según el canal que describe la ficha de cada medida en `datos/medidas_escenarios.json`:

| Canal sobre el que actúa la medida | Medidas | ¿Entra en la G de la síntesis? | ¿Entra en la G de insumos? |
|---|---|---|---|
| Ejecución nacional (G2) | MED-08, MED-09, MED-11, MED-36 | sí | no |
| Orden público y conflicto (G3) | MED-28, MED-29, MED-32, MED-33 | sí | no |
| Territorio (G5) | MED-15, MED-16, MED-17 | sí | **sí** |
| Salud y educación | MED-24, MED-25, MED-26 | no | no |

Con la G de la síntesis, 11 de las 14 medidas empujan una subdimensión de su propia condición; con la de insumos, 3. La recomendación para el modo emergente es condicionar H02 por la G de insumos y publicar G2 y G3 como resultados. Para MED-15 a MED-17, que siguen expuestas, hay que correr también la variante «Congreso y cortes» (G1, G4).

## 5. Confianza y cumplimiento

### 5.1 Lo que se pudo leer de la literatura

| Estudio | Qué es | Qué dice | Estado |
|---|---|---|---|
| Daude, Gutiérrez y Melguizo (2013), *Hacienda Pública Española* 207: 9-40 (OCDE WP 315, 2012) [11] | probit con la ola de 2005 de la Encuesta Mundial de Valores, 55 países (incluye a Colombia; efectos fijos de país, sin coeficiente por país); variable: 1 si dice que evadir impuestos «nunca» se justifica (10 de 10) | confianza en el gobierno (escala de 4 pasos): +0,022 / +0,017 / +0,018 por paso (error 0,002; columnas 2, 5 y 6 de la Tabla 3; n = 43.982 en la 6); de «ninguna» a «mucha», +5,5 puntos; apoyo a la democracia +12 puntos. Advierten que la causalidad no está clara y que la magnitud depende de la región | **Leído completo** [T] |
| Torgler (2005), *Public Choice* 122: 133-157 [12] | moral tributaria en América Latina | según Daude y otros (Tabla 1): confianza en el sistema legal y en el gobierno suben la moral; el miedo a ser descubierto no es significativo | **No abierto** (editorial; las copias del repositorio de la ANU y de RERO no respondieron). Sin coeficientes |
| Cárdenas, Chong y Ñopo (2009), *Economía* 9(2): 45-88 [13] | experimentos de confianza, reciprocidad y cooperación en seis capitales de América Latina | resumen del documento del BID: la propensión a confiar y cooperar es similar a la de otras regiones; **las expectativas sobre lo que harán los otros** son el principal motor | **Solo resumen** (el BID bloquea la descarga) |
| Ortega y Scartascini (2015), IDB-WP-627 (publicado en JEBO 170: 286-300, 2020) [14] | experimento con más de 20.000 morosos de la DIAN | compara **carta, correo y visita** (medios de entrega); la visita personal es más eficaz si llega y el correo llega a más gente | Resumen leído; la versión publicada no. **No contiene brazo moral frente a disuasorio**: la pregunta del encargo no se puede contestar con este experimento |
| Castro y Scartascini (2015), *JEBO* 116: 65-82, y BID WP de 2013 [15] | experimento de campo con el impuesto predial en una municipalidad argentina | el mensaje más eficaz informó multas y consecuencias legales (+4 puntos de cumplimiento); los mensajes de equidad y justicia no tuvieron efecto medio | Resumen leído [T] |
| Antinyan y Asatryan, «Nudging for Tax Compliance» (SSRN, 2019-2024) [16] | metaanálisis de ensayos aleatorios | un recordatorio sube el cumplimiento 2,7 puntos sobre una base de ≈ 25 %; los mensajes de moral tributaria suman otros 1,4; los de disuasión, otros 3,2; señalan posible sesgo de reporte | Resumen leído (Crossref) [T] |

**Lectura.** De fuera de Colombia, el canal moral por mensaje vale entre 0 (Argentina, media) y 1,4 puntos de cumplimiento, y es más débil que el de disuasión (3,2 a 4 puntos). De dentro, la DIAN mide medios de entrega, no mensajes. La conclusión de T09 («no usar el ítem de Latinobarómetro como elasticidad») se mantiene; lo que se añade es el punto siguiente.

### 5.2 Microdatos colombianos que sí se pudieron abrir

La Encuesta de Cultura Ciudadana (Medellín y otras ciudades, 2009-2019) está en datos abiertos: seis archivos CSV (2009, 2011, 2013, 2015, 2017 y 2019) con diccionario, licencia CC BY-SA 4.0, publicados por la Alcaldía de Medellín en el portal MEData y enlazados desde `datos.gov.co` (ids `54wx-igzd`, `7cvw-j6kn`, `ngi9-x9ad`, `q7fw-ubwt`, `kmae-jakj` y `rybt-d5h3`) [17]. Cada archivo tiene 2.158 a 2.341 personas y 260 a 310 variables. Contienen ciudades distintas por ola: Medellín y Ciénaga de Oro (2009), Bogotá (2011), Buenaventura, Bogotá y Quibdó (2013), San Andrés, Villavicencio, Providencia y Piedecuesta (2015), una ciudad sin nombre en 2017 y Medellín (2019). El cuestionario trae los temas de las encuestas de cultura ciudadana (confianza, impuestos, ley, moral y cultura, reglas); **no se confirmó que sea la de Corpovisionarios ni se confirmaron la autoría original y el diseño muestral en los metadatos**, y no hay ponderador en 2017 y 2019.

Variables [P]: confianza generalizada (`conf_per_gral`: «en general se puede confiar en la gente»; 43,7 % de sí); confianza institucional = media de seis ítems de 4 pasos puestos entre 0 y 1 (Gobierno nacional, Congreso, Jueces, Policía, Alcaldía y Funcionarios públicos; media 0,333, desviación estándar 0,187); y cuatro resultados: aceptar comprar sin factura por un precio menor (`ctrib_psf`; 35,0 %), «casi nunca o nunca actúo conforme a la ley» (`lmc_ley`; 8,9 %), «pago los impuestos por deber ciudadano» (`ctrib_pimp_dc`; 87,2 %) y no aceptar el llamado de atención por comprar contrabando (`reg_p_fpir`; 12,1 %).

**Método.** Modelo lineal de probabilidad con efectos fijos de ola-ciudad (13 grupos), controles de sexo, estrato y educación, n = 13.099-13.348; errores agrupados por ola-ciudad (pocos grupos: tómense como una guía) y robustos HC1. Es asociación, no efecto: hay causalidad inversa, causas comunes y respuesta declarada.

| Resultado | Media | Confianza generalizada (sí frente a no), puntos | Confianza institucional, puntos por 1 DE | Con controles de Iglesia y estilo de respuesta* |
|---|---|---|---|---|
| Acepta comprar sin factura | 35,0 % | +1,7 (EE 0,8) | **−4,4** (EE 1,1) | **−4,8** (EE 0,9) |
| Casi nunca actúa conforme a la ley | 8,9 % | −3,0 (EE 1,0) | **−3,6** (EE 1,0) | −1,7 (EE 0,5) |
| No acepta el reproche por comprar contrabando | 12,1 % | −0,0 | −1,7 (EE 0,5) | −1,5 (EE 0,7) |
| Paga impuestos por deber ciudadano | 87,2 % | +0,2 | +2,0 (EE 0,4) | +0,5 (EE 0,4) |
| «Pago lo mínimo de impuestos» (de acuerdo) | 66,5 % | +2,0 | +2,6 (EE 0,8) | +3,2 (EE 1,9) |

\* Se añaden la confianza en la Iglesia y la media de otras nueve confianzas (medios, ONG, maestros, Ejército, sacerdotes…) como control de que la persona responde «confío» a todo.

**Replicación por ola** (efecto de 1 DE de confianza institucional, puntos, EE HC1 de ≈ 1 punto): aceptar comprar sin factura: −8,3 (2009), −7,3 (2011), −3,3 (2013), −6,2 (2015), −0,9 (2017), −1,2 (2019); casi nunca actúa conforme a la ley: −1,6, −8,4, −4,0, −2,7, −3,3, −1,5; paga por deber ciudadano: +1,6, +2,5, +1,2, +2,5, +3,1, +1,4. Los seis signos coinciden; la magnitud baja con el tiempo en la primera conducta.

**Lo que no cuadra.** (a) «Pago lo mínimo de impuestos» tiene el signo contrario al de la teoría, como el ítem de Latinobarómetro, y es ambiguo (puede leerse como «pago lo que me toca»). (b) Entre celdas ola-ciudad (12 con al menos 240 personas), la confianza institucional y la aceptación de comprar sin factura se correlacionan **+0,64** (con casi nunca actuar conforme a la ley, +0,46): el signo se invierte al subir de nivel. (c) En Medellín, de 2009 a 2019 la confianza institucional pasó de 0,399 a 0,327 (−0,072) y la aceptación de comprar sin factura de 41,1 % a 28,1 % (−13 puntos), mientras el deber ciudadano subió de 89,4 % a 93,3 %. Es la dirección contraria a una elasticidad positiva de la confianza sobre el cumplimiento, y es una sola ciudad en dos años.

### 5.3 Qué parámetros de M6 y de las hipótesis se desprenden

| Parámetro | Valor actual | Lo nuevo | Propuesta (bajo - central - alto) | Peldaño |
|---|---|---|---|---|
| `M6.mu` × `φ^M` (logit de incumplir por unidad de confianza institucional en [0, 1]) | libre | conversión de los coeficientes lineales a logit con la tasa base: aceptar sin factura −1,03 (−1,13 con controles); casi nunca conforme a la ley −2,37 (−1,12); reproche −0,85 (−0,75); deber +0,96 (+0,24) | **0 - −1,0 - −2,4**; el 0 es el extremo de la serie temporal de Medellín y de la correlación entre ciudades | 5: asociación observacional en una ciudad por ola; no se debe dar como efecto |
| `T05-12` sensibilidad de la tolerancia a la evasión a la confianza | −0,5 / −0,05 / +0,4 (Latinobarómetro 2023) | con ítems de conducta el signo es el esperado y de tamaño pequeño; con el ítem declarado, ruido | sin cambio en el ítem declarado; abrir un ítem de conducta (aceptar compra sin factura): −2,4 puntos por +0,1 de confianza institucional (−6,7 % del nivel) | 5 |
| `M6.lambda_i` | 0 (dato) / 0,03 / 0,10 (supuestos) | las series de Medellín (2009 → 2019) y Bogotá (2011 → 2013: 0,351 → 0,310) bajan, no se recuperan | sin cambio | 5 |
| `M2.kappa_T` | 0 / 0,007 / 0,035 | nada nuevo | sin cambio | 3 |
| Canal moral por mensaje (carta o aviso) | sin parámetro | metaanálisis: +1,4 puntos de cumplimiento frente a +3,2 de la disuasión | 0 - 1,4 - 1,4 puntos sobre una base de ≈ 25 % de cumplimiento; usar como tope del canal moral | 3 (otros países) |

**Lo que esto cambia en las hipótesis.** H03 («solo con confianza alta», 7 medidas) deja de ser «no hay elasticidad medida»: hay una asociación colombiana de conducta con un rango que incluye el cero. H13 mantiene su prueba de Kendall: el orden de las medidas que no pasan por cumplimiento voluntario no cambia con este parámetro.

## 6. Aprobación presidencial 2022-2026

### 6.1 Puntos disponibles [T]

| Fecha | Casa | Medida | Aprueba | Desaprueba | Fuente |
|---|---|---|---|---|---|
| ago-2022 (inicio) | Invamer | aprobación | 56 % | sin dato | [18] (la ficha de Wikipedia EN cita la misma nota con 48 %: **discrepancia sin resolver**) |
| may-2023 | Datexco (Opinómetro, W Radio); 700 llamadas | aprobación | 30 % | 61 % | [19] |
| jun-2023 | Datexco / otras casas (según Wikipedia EN) | aprobación | 26-33 % | 61 % | [20] (no se pudo abrir el artículo: **[?]**) |
| oct-2023 | Invamer | desaprobación | sin dato | 66 % (máximo) | [21] |
| dic-2023 | (según Wikipedia EN) | aprobación | 26 % | 66 % | [20] (**[?]**, no abierto) |
| ago-2024 | Invamer | desaprobación | sin dato | 66 % | [21] |
| abr-2025 | Invamer | desaprobación | sin dato | ≈ 57 % (64 − 7, inferido) | [21] |
| 7 a 16-jun-2025 | Invamer; 1.400 personas, 6 ciudades, error 2,62 % | aprobación | 29 % | 64 % | [21] (Wikipedia EN da 27 % y 67 %: **discrepancia sin resolver**) |
| ene-2026 | Centro Nacional de Consultoría para *Cambio* | imagen favorable | 48,8 % | sin dato | [22] |
| feb-2026 (publicada el 1-mar) | Centro Nacional de Consultoría para *Cambio* | imagen favorable / desfavorable | 54,5 % | 38,4 % | [22] |
| may-2026 | Celag Data | gestión | 54,8 % | 43,8 % | [23] |
| may-2026 | CB Global Data | imagen positiva / negativa | 40 % | 56,5 % | [23] (de segunda mano) |

Encuestas académicas (D5): Latinobarómetro, aprueba la gestión del gobierno: 46,0 % (2023) y 33,3 % (2024); LAPOP, «bueno o muy bueno» el trabajo del ejecutivo: 25,1 % (2021) y 24,6 % (2023), con la opción «regular» en medio. LAPOP 2025: **[?]** no se pudo abrir (la página de datos de Vanderbilt no lista rondas). Invamer no publicó la aprobación en agosto de 2025 por la ley de encuestas; otras casas siguieron publicando en 2026.

### 6.2 Puente a la escala del EAD (que usa el algoritmo de razones de díadas de Stimson) [P]

Un ajuste completo de díadas necesita las series de cada casa con fecha, y aquí solo hay un puñado de puntos sueltos por casa; no se intentó. En su lugar, se puentearon las dos series anuales de encuesta que se traslapan con el EAD 3.0 (D5):

| Serie | Años de traslape con el EAD | Relación (EAD = a + b × X) | r | Error residual | Valor de 2023 (X) → equivalente EAD | Valor de 2024 |
|---|---|---|---|---|---|---|
| Latinobarómetro, aprueba | 2002-2011, 2013, 2015-2018, 2020 (n = 16) | 16,68 + 0,586 X | 0,88 | 6,6 puntos | 46,0 → 43,6 (± 14,6); con la diferencia media de 2013-2021 (+7,5) → 38,5 | 33,3 → 36,2 (± 15,1); con la diferencia → 25,8 |
| LAPOP, bueno o muy bueno | 2004-2014, 2016, 2018, 2021 (n = 14) | 17,22 + 0,732 X | 0,92 | 5,5 puntos | 24,6 → 35,3 (± 12,8); con la diferencia media (−7,7) → 32,3 | sin dato |

El EAD llega a 30,5 % en 2021 (promedio anual de los trimestres). **Nivel de 2023 en la escala del EAD: 32-44 %** (central 38 %); **2024: 26-36 %**. Los puntos de Invamer o Datexco (26-33 % en 2023, 29 % en 2025) son más bajos que el EAD: H2 midió 23 % de Invamer en febrero de 2020 frente a 34,1 % del EAD en ese mes, una diferencia de 11 puntos con una sola díada, por lo que no se deben comparar directamente.

### 6.3 Recomendación para M5 y su validación

La serie de 2022-2026 queda como una banda, no como una serie: 2022T3 con 48-56 %; 2023 con 26-38 %; 2024 con 26-36 %; mediados de 2025 con 27-29 % en Invamer (probablemente más alto en la escala del EAD, por la díada de 2020); primer semestre de 2026 con 40-55 %, según la casa. La forma es de U si se leen juntas las casas: las lecturas de 2026 (40-55 %) quedan entre 11 y 26 puntos por encima de la de Invamer de junio de 2025 (29 %), pero son casas y medidas distintas (imagen y aprobación), y solo una casa muestra un cambio propio (CNC: +5,7 puntos de enero a febrero de 2026). El rebote es una hipótesis hasta que una misma casa lo muestre. Si es real, la prueba de M5 debe incluir si la ecuación `A_t = 0,45 + 0,33·tanh(x_t)` puede reproducirlo con los choques de campaña; si no, la ventana de validación se queda en 2015-2021 (H2) y el tramo 2022-2026 se declara sin validar.

## 7. Qué corrige o completa

| Archivo | Qué |
|---|---|
| `datos/politica_gobernabilidad.json` y `.md` (D5) | Llena las coaliciones de 1982, 1998 y 2002 con R2 (91,2 %, 61,8 % y 12,7 %-41,2 %); aclara que 0,583 de 2018 se alcanza en 2021 (inicio: 0,306) y que 0,612 de 2026 incluye apoyo legislativo (núcleo ≤ 0,369). Series nuevas de la sección 2.6 |
| `investigacion/sintesis/04-medidas-y-escenarios.md` | Resumen 2 y 3, tabla 2.1 y subsección 2.3 (1982, 1998, 2002, 2006, 2014, 2018, 2026), 2.4 («datos frágiles»), 2.5 (análogos), 1.1 (anclas 0,8 / 0,55 / 0,3), 1.2 (G con salidas), H02, H04, H05 (pérdida de coalición), H03 y H13 (confianza) |
| `investigacion/temas/T06-economia-politica-y-gobernabilidad.md` | P2 y P3 (1982: el art. 120 y 5 ministros liberales, 38,5 % de los ministro-días, frente a «no son de gobierno»; 1998: 5 ministros liberales, 31,2 %); P12 (probabilidades, pérdida de coalición, año 4); Pendiente 5 queda resuelto en parte |
| `investigacion/temas/T09-confianza-y-cooperacion.md` y `T05-saltarse-las-reglas.md` | T05-12 y P6.3: microdatos colombianos de la Encuesta de Cultura Ciudadana; el metaanálisis como tope del canal moral; el experimento de la DIAN no tiene brazo moral |
| `docs/ARQUITECTURA-MOTOR.md` y `docs/motores/M5` y `M6` | M5: parámetros de la sección 3.4, ventana de validación de la aprobación; M6: prior de `mu`; Q6: G con insumos |
| `investigacion/fuentes/H2-hueco.md` y `F07-politica-y-elecciones.md` | La aprobación de 2022-2026 deja de ser «solo dos puntos de LAPOP»; el registro de proyectos de la Cámara y del Senado ya está en datos abiertos |

## 8. Qué falta

1. **Declaraciones ante el CNE (Ley 1909)**, la coalición formal desde 2018: la página del CNE solo enlaza dos carpetas de SharePoint que no se abren. 2018 y 2026 quedan sin dato oficial.
2. **Carroll y Pachón (2016), Saiegh (2011) y Torgler (2005)**: sin acceso; hay que pedirlos o abrirlos desde una biblioteca. De Torgler solo se sabe lo que resume Daude y otros.
3. **Tiempo hasta aprobar** (fecha de sanción por proyecto): requiere gacetas o el sitio de Congreso Visible; el registro abierto no la trae.
4. **Corpovisionarios**: confirmar autoría, muestreo y ponderadores de la Encuesta de Cultura Ciudadana; con ponderadores y paneles de ciudad se puede separar el efecto de nivel y de tiempo.
5. **Aprobación**: series por casa con fecha (Invamer hasta ago-2025, Gallup, CNC, Guarumo, AtlasIntel, Celag, CB) y LAPOP 2025; con eso sí se puede ajustar el algoritmo de Stimson.
6. **Proyectos del Ejecutivo que nacen en el Senado y mueren allí**: el registro de la Cámara no los ve; el del Senado cubre solo 2017-2024 y no trae el tipo de ley.

## Fuentes

1. PresCab, `PresCab_BASIC_Colombia_18` (Harvard Dataverse): https://doi.org/10.7910/DVN/QPC6IV (estimación académica; archivo bajado por H2 a `fuentes/hueco-2/prescab/`).
2. WhoGov 4.0, archivo `COL_within` (Universidad de Oslo; Nuffield College): https://politicscentre.nuffield.ox.ac.uk/whogov-dataset/ (id H2: `h2-whogov-4-0-gabinetes-1966-2025`).
3. Wikipedia EN, páginas «<año> Colombian parliamentary election» y «1970/1974 Colombian general election» (curules del Senado de Nohlen, 2005, *Elections in the Americas*), bajadas como texto en `inv/hueco-7/wiki/`: https://en.wikipedia.org/wiki/1998_Colombian_parliamentary_election (y equivalentes). Fuente secundaria.
4. D5, `datos/politica_gobernabilidad.json`, series `coalicion_gobierno_detalle`, `partido_presidente_senado`, `reformas_tributarias_1970_2026`, `ead_aprobacion_presidencial_anual`, `lb_aprobacion_gobierno`, `lapop_aprobacion_trabajo_presidente`.
5. Wikipedia ES, «Elecciones legislativas de Colombia de 2026», «Gobierno de Abelardo de la Espriella», «Elecciones legislativas de Colombia de 2018 y 2022» (infobox de curules): https://es.wikipedia.org/wiki/Elecciones_legislativas_de_Colombia_de_2026 (fuente secundaria).
6. Freudenreich, J. (2016), «The Formation of Cabinet Coalitions in Presidential Systems», *Latin American Politics and Society* 58(4); archivos de replicación (`clogit.tab`, `do1.do`): https://doi.org/10.7910/DVN/TODMSS (estimación académica).
7. Cárdenas, M., Junguito, R. y Pachón, M. (2006), «Political Institutions and Policy Outcomes in Colombia: The Effects of the 1991 Constitution», *Coyuntura Económica* (Fedesarrollo); capítulo de 2008 en Stein, E. y Tommasi, M. (eds.), *Policymaking in Latin America*, BID: http://www.repository.fedesarrollo.org.co/bitstream/11445/950/2/Co_Eco_Junio_2006_Cardenas_Junguito_y_%20Pachon.pdf (leído completo; Tablas 4, 7, 9 y 10).
8. Wikipedia ES, «Gobierno de Gustavo Petro» (sección sobre el Estatuto de la Oposición): https://es.wikipedia.org/wiki/Gobierno_de_Gustavo_Petro (secundaria; la fuente oficial es el CNE, no accesible).
9. Cámara de Representantes, «Proyectos de Ley», `datos.gov.co`: https://www.datos.gov.co/d/kcxp-nxum (CC BY-SA 4.0; consulta API `resource/kcxp-nxum.json`).
10. Senado de la República, «Proyectos de ley del Senado de la República», `datos.gov.co`: https://www.datos.gov.co/d/feim-cysj.
11. Daude, C., Gutiérrez, H. y Melguizo, Á. (2013), «What Drives Tax Morale? A Focus on Emerging Economies», *Hacienda Pública Española / Review of Public Economics* 207: 9-40: https://www.ief.es/docs/destacados/publicaciones/revistas/hpe/207_Art1.pdf (leído completo; versión OCDE: https://doi.org/10.1787/5k8zk8m61kzq-en).
12. Torgler, B. (2005), «Tax morale in Latin America», *Public Choice* 122(1-2): 133-157: https://doi.org/10.1007/s11127-005-5790-4 (no abierto).
13. Cárdenas, J. C., Chong, A. y Ñopo, H. (2009), *Economía* 9(2): 45-88: https://doi.org/10.1353/eco.0.0027; versión BID: https://doi.org/10.18235/0010887 (solo resumen).
14. Ortega, D. y Scartascini, C. (2015), «Don't Blame the Messenger: A Field Experiment on Delivery Methods for Increasing Tax Compliance», IDB-WP-627: https://doi.org/10.18235/0000204 (solo resumen aquí; T05 lo leyó completo).
15. Castro, L. y Scartascini, C. (2015), «Tax compliance and enforcement in the pampas: evidence from a field experiment», *Journal of Economic Behavior & Organization* 116: 65-82: https://doi.org/10.1016/j.jebo.2015.04.002 (resumen del documento de trabajo del BID: https://doi.org/10.18235/0011524).
16. Antinyan, A. y Asatryan, Z., «Nudging for Tax Compliance: A Meta-Analysis», SSRN: https://doi.org/10.2139/ssrn.4912713 (resumen vía Crossref).
17. Encuesta de Cultura Ciudadana, 2009-2019, `datos.gov.co` / MEData (Alcaldía de Medellín): https://www.datos.gov.co/d/54wx-igzd, https://www.datos.gov.co/d/7cvw-j6kn, https://www.datos.gov.co/d/ngi9-x9ad, https://www.datos.gov.co/d/q7fw-ubwt, https://www.datos.gov.co/d/kmae-jakj, https://www.datos.gov.co/d/rybt-d5h3; CSV: `http://medata.app.medellin.gov.co/sites/default/files/distribution/1-009-05-000350/encuesta_cultura_2009.csv` y equivalentes (000351, 000352, 000353, 000348, 000270).
18. Colombia Reports (1-sep-2022), «Colombia relatively positive about new government: poll» (Invamer): https://colombiareports.com/colombia-relatively-positive-about-new-government-poll/
19. Latin America Reports (8-may-2023), «Gustavo Petro's approval rating drops to lowest point yet at 30%» (Datexco): https://www.latinamericareports.com/gustavo-petros-approval-rating-drops-to-lowest-point-yet-at-30/8075/
20. Wikipedia EN, «Gustavo Petro», sección «Approval ratings» (cita a El País, WSJ, FT y Bloomberg Línea; no abiertos): https://en.wikipedia.org/wiki/Gustavo_Petro
21. The City Paper Bogotá (17-jun-2025), «Petro's Disapproval Rises to 64% as Colombians Abandon Leftist Agenda» (Invamer): https://thecitypaperbogota.com/news/petros-disapproval-rises-to-64-as-colombians-abandon-leftist-agenda/
22. swissinfo.ch / EFE (1-mar-2026), «Imagen positiva de Petro sube al 54,5 % en recta final de su mandato…» (CNC para *Cambio*): https://www.swissinfo.ch/spa/imagen-positiva-de-petro-sube-al-54%2c5-%25-en-recta-final-de-su-mandato-y-pesa-en-elecciones/91019660
23. Infobae (18-may-2026), «Gustavo Petro sacó pecho por encuesta donde supera el 50 % de aprobación…» (Celag Data; menciona CB Global Data): https://www.infobae.com/colombia/2026/05/18/gustavo-petro-saco-pecho-por-encuesta-donde-supera-el-50-de-aprobacion-me-retiro-agradecido-y-reconocido/
24. Bittencourt (2025), panel de gabinetes y parlamentos en América Latina (Harvard Dataverse): https://doi.org/10.7910/DVN/ZUH4AT (usado solo para contrastar los ministros de 1998: 5 liberales y 9 conservadores).
25. Síntesis 04 y su par en datos: `investigacion/sintesis/04-medidas-y-escenarios.md`, `datos/medidas_escenarios.json`; T06, T09, T05; H2 (`investigacion/fuentes/H2-hueco.md`).

## Verificación

> Revisión propia (la misma sesión que escribió la nota) de las cinco cifras principales contra una segunda fuente. No sustituye al verificador independiente del flujo.

| # | Cifra | Segunda fuente | Resultado |
|---|---|---|---|
| 1 | **1998-2002: R2 = 61,8 % del Senado (PL 48 + PC 15 de 102), frente a 14,7 % del partido propio** | (a) Freudenreich: 0,7081 de la Cámara (114/161), 3 partidos; (b) panel de Bittencourt: 5 ministros liberales y 9 conservadores en 1998, igual a PresCab; (c) Cárdenas y otros, Tabla 4: 38 % de liberales en el gabinete inicial (6 de 16) frente a 31,2 % (5 de 16); (d) las curules 48 y 15 coinciden con D5 (47,1 % y 14,7 %, que su verificador cotejó con Nohlen) | **Confirmada en el nivel (alta con las tres fuentes).** Las diferencias (70,8 % frente a 61,8 %) son de cámara y de un ministro. No se verificó la curul contra la Registraduría |
| 2 | **2018-2022: R2 = 30,6 % al posesionarse (33/108) y 58,3 % en 2021-2022** | recálculo con WhoGov 4.0 (filas `minister = 1`, julio): 32,4 % (2019), 45,4 % (2020), 58,3 % (2021 y 2022), igual a H2; curules CD 19, PC 14, CR 16, PU 14 de la página ES de 2018 y D5 | **Confirmada.** El inicio (agosto de 2018) depende de PresCab (2 ministros CD, 2 PC en los 90 días) y no de WhoGov (que solo trae fotos de julio) |
| 3 | **Éxito de los proyectos del Ejecutivo: 66-69 % (2010-2022) y 52,5 % (2022-2026)** | registro del Senado: 64,1 % para 2018-2022 (59/92) y 68,8 % para 2022-2023 (11/16); Cárdenas y otros: 66,79 % (n = 268) para 1982-2003 | **Confirmada para 2018-2022** (diferencia de 2 puntos) y para el nivel de 1982-2003. Para 2022-2023 la Cámara da 79 % (15/19) y el Senado 68,8 % (11/16): 10 puntos de diferencia con muestra pequeña. Para 2014-2018 el Senado solo cubre 2017-2018 (51,7 %, 15/29), que es el año 4, y la Cámara da 46 % para ese año: no contradice, pero tampoco confirma el 66,7 % del cuatrienio. 2010-2014 no tiene segunda fuente. La clasificación de «Ejecutivo» es por autor con «Ministro/a»; no se revisó proyecto a proyecto |
| 4 | **Gobernabilidad con insumos: cambian 3 de 14 gobiernos** | transcripción de G1-G5 contra `datos/medidas_escenarios.json`: 0 diferencias en 14; la mediana reproduce la columna G de la síntesis en 14 de 14 | **Confirmada** como cálculo; la clasificación de las 14 medidas por canal (sección 4.3) es juicio propio y no tiene segunda fuente |
| 5 | **Confianza institucional → aceptar comprar sin factura: −4,4 puntos por 1 DE (EE 1,1)** | (a) los seis años por separado dan signo negativo (−0,9 a −8,3); (b) con controles de Iglesia y de estilo de respuesta, −4,8 (EE 0,9); (c) Daude y otros, con otra variable y otra encuesta: la confianza en el gobierno sube la moral tributaria declarada, +0,018 por paso × 3 = 5,4 puntos (texto: 5,5) | **Confirmada como asociación**, con tres reservas: (1) el signo se invierte entre ciudades y en el tiempo de Medellín; (2) «pago lo mínimo» sale con el signo contrario; (3) la fuente no tiene autoría ni diseño confirmados. No es un efecto |

Otras cifras comprobadas, no entre las cinco principales:

- Daude y otros: «+5,5 puntos» del texto frente a la Tabla 3 (0,022, 0,017 y 0,018 por paso × 3): coincide dentro del redondeo.
- Metaanálisis: 2,7 / 1,4 / 3,2 puntos del resumen de Crossref frente a la dirección de Castro y Scartascini (disuasión > equidad): coherente.
- Puente de aprobación: los dos instrumentos (Latinobarómetro y LAPOP) dan 2023 en 32-44 %, y no dan el mismo valor (38,5 y 32,3 con la diferencia media; 43,6 y 35,3 con la regresión): el intervalo es el del error residual (±13-15 puntos), no un valor.
- Discrepancias que quedan sin resolver y que el verificador debe tratar: Invamer ago-2022 (56 % frente a 48 % de Wikipedia EN) y Invamer jun-2025 (29 % y 64 % frente a 27 % y 67 %).
- **Aviso de proceso.** Una respuesta de la API de OpenAlex traía un texto que pedía a un agente crear una clave de API con un correo; se ignoró y no se usó ningún dato personal en ninguna petición.
