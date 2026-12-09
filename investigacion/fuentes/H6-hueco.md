# H6 · Hueco 6: combatientes por grupo y par armado–armado (módulo «territorio · alianzas», M4 y M8)

> Etiqueta `hueco-6` · 5-dic-2026 · Catálogo: `datos/catalogo/H6.json` (24 entradas, 264 parámetros) · Muestras en `trabajo-local/fuentes/hueco-6/` (fuera del repo). Verificado por quien escribe la nota (ver «Verificación» al final).

## Resumen

- **El hueco se cierra a medias.** Hay ahora cifras de combatientes por grupo y año para FARC, ELN, AUC, Clan del Golfo, Rastrojos, M-19 y EPL (Mapping Militants, 7 perfiles, 74 estimaciones puntuales con su fuente), rangos por episodio (NSA v3.4), y la salida de armados por grupo y año (ARN, MinJusticia, MinDefensa). Del lado del Estado hay dos series de pie de fuerza que **no miden lo mismo** (WDI/IISS y COW NMC v7). Siguen sin aparecer: la Policía Nacional por año, las cifras de MinDefensa, y las FARC entre 1987 y 2000.
- **Cuatro hechos medidos que cambian el diseño:**
  1. **Las FARC no tienen ni una estimación entre 1986 (4.000+) y 2001 (16.000)**, justo el arranque de la ventana de calibración 1993-2012. El NSA da un solo rango para 1978-2011 (5.000-20.000, punto medio 12.500) que no representa ningún año.
  2. **Las dos series de pie de fuerza son idénticas hasta 1994 y se separan en 1995** (WDI salta de 146.000 a 233.400; COW NMC queda en 146.000). En 2010: 441.828 contra 285.000. La diferencia (76.000 a 202.000 según el año) es casi seguro la policía y fuerzas de seguridad interna; es hipótesis, no verificada. Hay que escoger una definición y no mezclar.
  3. **Las estimaciones de tamaño de prensa y el registro administrativo difieren por un factor de dos**: las FARC se estimaban en «unos 7.000» (2012-2016) y la ARN registra 14.405 personas en reincorporación; las AUC aparecen con 10.000 (2006) y con 30.000+ (2000), mientras la ARN cuenta 33.354 y MinJusticia 37.877 desmovilizados. El ELN en 2020 va de 2.450 a 5.400 según la fuente.
  4. **El par armado–armado ya tiene episodios fechados y medidos**: la UCDP codifica 38 díada-año de Colombia entre 1990 y 2025 y 783 eventos de violencia entre grupos no estatales (AUC contra FARC: 260 eventos y 2.825 muertes entre 1997 y 2006). Lo que no hay es la cooperación fechada con fallo o informe oficial: solo narrativa de segunda mano, útil para exploración.
- **Aviso de diseño sobre la Defensoría confirmado:** el portal de alertas tempranas ofrece los años 2017 a 2026 (380 alertas) y nada anterior; no entra en la inferencia de zonas de la ventana 1993-2012 (ver la sección «Aviso de diseño»).
- **Límite del método:** el presupuesto de `WebSearch` del flujo se agotó (la herramienta rechazó la búsqueda); no se usó ningún buscador por otra vía ni archivos de terceros. Todo lo de abajo viene de URL conocidas, de los catálogos propios de los portales (el de datos.gov.co) y de enlaces leídos dentro de las páginas. Lo que no se pudo abrir se marca `pendiente`.

## Qué existe (y qué se agregó)

| Familia | Qué hay | Estado |
|---|---|---|
| Tamaño de armados por año | Mapping Militants: 7 perfiles completos de Colombia con la sección «Size Estimates»; NSA v3.4: 7 episodios con rango | Descargados y analizados; cada cifra con su fuente en el catálogo |
| Salida de armados por grupo y año | ARN (individuo con ex grupo y año), MinJusticia (acumulado por grupo y por régimen legal), MinDefensa (individual, solo ELN; sometimiento desde 2020) | Descargados y sumados |
| Pie de fuerza del Estado | WDI `MS.MIL.TOTL.P1` (1985-2020); COW NMC v7 (1831-2022); SIPRI (gasto, 1958-2025) | Descargados y comparados |
| Costo humano del Estado | MinDefensa, afectación de la Fuerza Pública (asesinados y heridos, 2010-2026) | API leída y agregada |
| Par armado–armado, rivalidad | UCDP Non-State Conflict v26.1 (díada-año) y GED tipo 2 (evento con departamento) | Descargados; 38 díada-año y 783 eventos |
| Par armado–armado, cooperación | Relaciones fechadas en los perfiles de Mapping Militants | Leídas; segunda mano |
| No localizado o no abierto | Policía Nacional por año; memorias y «logros» de MinDefensa; WMEAT (403); BAAD (certificado rechazado); FARC 1987-2000 | Ver «Qué falta» |

## Columna vertebral (6 fuentes)

1. **Mapping Militants, perfiles de Colombia** (`h6-mappingmilitants-*-perfil`). La única fuente que junta tamaño por año con fuente y relaciones con otros grupos para los siete grupos relevantes. Calidad media: cada cifra es una estimación de prensa o de un informe, con contradicciones.
2. **ARN + MinJusticia + MinDefensa, desmovilizaciones** (`h6-arn-*`, `h6-minjusticia-*`, `h6-mindefensa-*`). Son registros administrativos, el ancla de nivel más sólida: el flujo anual de salida por grupo desde 2003 y los totales por grupo desde 1990.
3. **NSA v3.4** (`h6-nsa-v3-4-...`). Previo por episodio y codificación homogénea de fuerza relativa al gobierno, mando central, control territorial y apoyo externo; llega a 2011.
4. **COW NMC v7** y **WDI MS.MIL.TOTL.P1** (`h6-cow-nmc-v7-...`, `h6-wdi-ms-mil-totl-p1-...`). Pie de fuerza del Estado; NMC llega a 1970 (45.000) y WDI incluye (probablemente) policía desde 1995. Se usan las dos y se reporta la banda.
5. **UCDP Non-State Conflict v26.1 y GED tipo 2** (`h6-ucdp-nonstate-conflict-261`, `h6-ucdp-ged-26-1-tipo-2-colombia`). Rivalidad armada medida por par, año y departamento.
6. **SIPRI Milex** (`h6-sipri-milex-1949-2025`). Costo del armado del Estado en pesos y en dólares constantes (no dice qué personal cubre; no se dividió por efectivos).

## Lo medido

### 1. Tamaño de los armados: lo que hay y los años sin cifra

Cifras de los perfiles de Mapping Militants (última actualización: FARC jul-2019, ELN y Clan del Golfo jun-2026, AUC, M-19 y EPL ago-2015). `+` es cota inferior, `<` cota superior. La fuente de cada cifra está en el catálogo.

| Grupo | Estimaciones por año | Años sin ninguna cifra en estas fuentes |
|---|---|---|
| FARC | 1964: 48-50 · 1970: 1.000 · 1971: 780 · 1978: 2.000 · 1982: 6.000 · 1983: 3.000+ · 1986: 4.000+ · **2001: 16.000** · 2003: 17.000 · 2007: 18.000 · 2012-2014: 7.000+ · 2016: unos 7.000 (CFR) · 2018: 1.400+ disidentes · 2019: 2.296 disidentes | **1987-2000** (14 años) |
| ELN | 1972: 200 · 1973: 65 · «años noventa»: 8.000 (sospechosa) · 1998: 4.000-5.000 · 2001: 3.500 · 2006: 2.000 · 2008: 2.200-3.000 · 2009: 1.500 · 2010: 5.000 (atípica) · 2012: <1.500 · 2013: 1.380-3.000 · 2015: unos 2.000 (tres fuentes) · 2017: 2.000 · 2018: 3.000 · 2019: 2.402 · 2020: 2.450 y 5.400 · 2021: 5.000 · 2022: >5.800 · 2024: 5.000-6.000 · 2025: 6.200 | 1974-1997 |
| AUC | 2000: 30.000+ · 2006: 10.000 (Global Security, incompatible con el conteo de desmovilizados) · 2008: «20+» (casi seguro eventos, no miembros) | 1997-1999 y 2001-2005 |
| Clan del Golfo | 2009: 350 · 2013: 2.370 · 2014: 2.650 · 2018: 3.803 · 2021: 1.700-3.260 · 2022: 3.260 · 2023: 6.015 · 2024: 9.000 | 2010-2012, 2015-2017, 2019-2020 |
| Rastrojos | 2009: 1.500+ · 2012: 2.000 · 2017: 310 · 2018: 120 | el resto |
| M-19 | 1985: 1.500-2.000 · 1987: 500 y 1.500 | — |
| EPL | 1985: 450 · 1990: 2.000 · 1991: 700 · 2001-2003: 500 · 2011: 200 · 2013: 70-100 (el 3.000 de 1975 no lo respalda el NSA) | — |
| Disidencias y sucesores posteriores a 2016 (EMC, Segunda Marquetalia, 33.º frente, EMBF) | Solo «disidentes de las FARC» de 2018 y 2019. **No hay perfil de Mapping Militants**: el directorio (307 filas) solo trae un perfil corto de «FARC Dissidents» (2016) sin página y uno de ERPAC | todo |

**NSA v3.4 (previo por episodio):** FARC 1964-1977: 500; FARC 1978-2011: 12.500 (5.000-20.000), «más débil» que el gobierno; ELN 1966-1973 y 1984-2010: 3.250 (1.500-5.000), el mismo rango en los dos episodios; EPL 1984-1990: 1.150 (800-1.500); M-19 1978-1988: 800 (100-1.500). Todos con mando central y control territorial; las FARC y el M-19 con apoyo explícito de Cuba. El libro de códigos del sitio es de la versión 3.3 (24-ene-2012), no de la v3.4 de los datos.

**Anclas administrativas (tamaño al desmovilizarse), más sólidas que las de prensa:**

| Grupo | Cifra administrativa | Cifra de prensa o NSA | Lectura |
|---|---|---|---|
| AUC | ARN 33.354 (30.680 colectivas, 2.674 individuales); MinJusticia 37.877 sumando bloques; decreto 3360 de 2003: 31.877 | 30.000+ (2000); 10.000 (2006) | La de 10.000 no se sostiene; el desmovilizado incluye a no combatientes (no verificado) |
| FARC | ARN 17.818 (individual 17.639, colectiva 179); MinJusticia 18.294; ARN-reincorporación 14.405 | 16.000-18.000 (2001-2007); unos 7.000 (2012-2016) | Del Acuerdo de 2016 se acredita el doble de lo que la prensa llamaba combatientes |
| ELN | ARN 4.796; MinJusticia 4.196; MinDefensa 5.313 (presentaciones individuales) | 1.500-6.200 según el año | Flujos de unos 220 a 470 por año de 2003 a 2010 (ARN) |
| EPL | MinJusticia 2.694 | NSA 1.150 (1984-1990); MM 2.000 (1990) | Coincide con la cifra de 1990 |
| M-19 | MinJusticia 393 | NSA 800 (100-1.500); MM 500-1.500 | Cerca del extremo bajo |

### 2. Flujos: salida de los armados por grupo y año (ARN, personas)

| Año | AUC | FARC | ELN | Año | AUC | FARC | ELN |
|---|---:|---:|---:|---|---:|---:|---:|
| 2003 | 1.287 | 839 | 281 | 2008 | 121 | 2.377 | 299 |
| 2004 | 3.211 | 902 | 224 | 2009 | 8 | 2.052 | 468 |
| 2005 | 10.847 | 896 | 251 | 2010 | 96 | 1.615 | 290 |
| 2006 | 17.663 | 1.564 | 316 | 2012 | 29 | 773 | 101 |
| 2007 | 64 | 2.164 | 360 | 2016 | 2 | 410 | 248 |

Las AUC suman **33.008 en 2003-2006**: es la «salida de 2003-2006» que la arquitectura usa para estimar el vacío (sección 2.6, M4). Las FARC salen entre 5 % (2003: 839 de unos 17.000) y 13 % por año (2008: 2.377 de unos 18.000); el denominador es de otra fuente, así que es un orden de magnitud. Para el ELN, MinDefensa da 426 presentaciones en 2003, 434 en 2009 y 57 en 2023. El municipio de la ARN es de residencia y el de MinDefensa de presentación: ninguno es de operación.

### 3. Del lado del Estado: dos series que no miden lo mismo

| Año | WDI/IISS | COW NMC v7 | Diferencia | Año | WDI/IISS | COW NMC v7 | Diferencia |
|---|---:|---:|---:|---|---:|---:|---:|
| 1985 | 66.200 | 66.000 | 200 | 2005 | 336.000 | 207.000 | 129.000 |
| 1990 | 110.000 | 110.000 | 0 | 2008 | 411.000 | 254.000 | 157.000 |
| 1994 | 146.000 | 146.000 | 0 | 2010 | 441.828 | 285.000 | 156.828 |
| **1995** | **233.400** | **146.000** | **87.400** | 2015 | 481.100 | 297.000 | 184.100 |
| 2000 | 247.000 | 152.000 | 95.000 | 2019 | 481.000 | 293.000 | 188.000 |
| 2002 | 262.600 | 158.000 | 104.600 | 2020 | 428.000 | 293.000 | 135.000 |

- COW NMC cubre además 1970-1984 (45.000 en 1970, 60.000 en 1980) y define el personal como tropas bajo el mando del gobierno, activas, de tierra, mar y aire, al 1.º de enero, con exclusión de insurgentes y de fuerzas de seguridad interna (documentación v7, p. 12-13). WDI cubre 33 de los 36 años de 1985 a 2020 (faltan 1986-1988) y arrastra valores repetidos.
- NMC tiene un valor de 1960 (18.000) que parece error frente a los 50.000-55.000 de 1961-1969.
- **Gasto (SIPRI):** 2,26 % del PIB en 1970, 1,86 % en 1990, 3,42 % en 2002, 3,64 % en 2010 y 3,20 % en 2025; 900 millones de dólares constantes de 2024 en 1970, 6.042 en 2002 y 13.744 en 2025. El archivo no dice qué personal cubre; no se calculó costo por efectivo.
- **Costo humano (MinDefensa):** miembros de la Fuerza Pública asesinados: 489 (2010), 517 (2011), 361 (2013), 115 (2016), 94 (2020), 148 (2021), 174 (2025); heridos: 2.029 (2010), 2.599 (2013).

### 4. Fuerza relativa del Estado frente a los armados (ilustración, no serie)

Cálculo propio con las cifras de arriba, para mostrar el orden de magnitud que ve la contienda; `≤` marca que la suma de armados incluye una cota inferior.

| Año | Estado, NMC / WDI | Armados sumados (cifra usada) | Razón Estado / armados (NMC; WDI) |
|---|---|---|---|
| 2001 | 158.000 / 262.600 | 49.500+ (FARC 16.000; ELN 3.500; AUC 30.000+ de 2000) | ≤ 3,2; ≤ 5,3 |
| 2007 | 209.000 / 411.000 | 20.600 (FARC 18.000; ELN 2.600 de 2008; AUC ya desmovilizadas) | 10,1; 20,0 |
| 2013 | 281.000 / 455.750 | ≥ 12.455 (FARC 7.000+; ELN 3.000; Clan 2.370; EPL 85) | ≤ 22,6; ≤ 36,6 |
| 2019 | 293.000 / 481.000 | 8.501 (disidentes 2.296; ELN 2.402; Clan 3.803 de 2018) | 34,5; 56,6 |

La razón sube de unos 3 a unos 35 en 18 años. Con NMC y en logaritmos, unas tres cuartas partes de esa subida vienen de que los armados sumados bajan 5,8 veces (49.500 a 8.501) y una cuarta parte de que el Estado crece 1,9 veces (158.000 a 293.000); cálculo propio, con la cota inferior de 2001 incluida. Para una contienda de Tullock o Hirshleifer el insumo no es el cociente nacional sino la fuerza asignada a cada municipio, y esa no está (ver «Qué falta»).

### 5. Par armado–armado: episodios fechados

**Rivalidad medida (UCDP Non-State Conflict v26.1, al menos 25 muertes por año; eventos de GED entre paréntesis):**

| Par | Años con díada | Muertes (mejor estimación) | Departamentos principales (GED) |
|---|---|---|---|
| AUC contra FARC | 1997-2005 | 46 (1997), 136, 173, 367, 597, 816 (2002), 205, 271, 211; suma 2.822 (GED: 260 eventos, 2.825, 1997-2006) | Antioquia (72), Bolívar (22), Valle del Cauca (19) |
| AUC contra ELN | 1998, 2000, 2001 (GED: 46 eventos, 237 muertes, 1997-2004) | 53, 38, 63 | Antioquia, Bolívar, Santander |
| AUC contra ELN y FARC | 2000-2002 (GED: 22 eventos, 255 muertes) | 28, 66, 89 | Bolívar, Antioquia, Norte de Santander |
| Bloque Central Bolívar contra ELN y FARC | 2003 | 40 | Bolívar |
| ACC contra FARC | 2000 | 28 | Casanare, Cundinamarca |
| Carteles de Cali y de Medellín; Medellín y los PEPES | 1990; 1993 | 41; 45 | Valle del Cauca; Antioquia |
| Clan del Golfo (EGC) contra ELN | 2022-2025 (GED: 71 eventos, 137 muertes, desde 2017) | 34, 25, 31, 35 | Chocó, Bolívar, Antioquia |
| Estado Mayor Central contra ELN | 2022, 2023, 2025 (GED: 83 eventos desde 2019) | 50, 51, 53 | Cauca, Norte de Santander, Arauca |
| EGC contra Autodefensas Conquistadoras de la Sierra Nevada | 2012, 2024, 2025 (GED: 56 eventos) | 151, 37, 29 | La Guajira, Magdalena |
| ELN contra EMBF; EMC contra EMBF; ELN contra EPL-Pelusos | 2025; 2025; 2018 | 57; 31; 27 | Norte de Santander, Guaviare |
| Los Costeños contra Los Pepes; EGC contra La Terraza | 2023-2025; 2025 | 27, 113, 55; 70 | Atlántico; Antioquia |

**Cooperación y pactos (perfiles de Mapping Militants; segunda mano, sin fallo ni informe oficial):**

| Par | Tipo | Desde-hasta | Nota |
|---|---|---|---|
| FARC, ELN, EPL, M-19 (y Quintín Lame, PRT) | Coordinadora Guerrillera Simón Bolívar | 1987-1992 (perfil de las FARC) o 1994 (perfil del ELN) | Dos fuentes dentro del conjunto dan fines distintos; el M-19 sale hacia 1990 y el EPL en 1991 |
| FARC–ELN | Cofundación de la UP; cooperación; pacto de no agresión | 1985; 2008-2016; 2010 | El ELN buscó a las FARC en 2008 por «enemigos comunes: el Estado y los paramilitares» (término de amenaza común de M8) |
| FARC–AUC | Socios en el negocio de la droga tras ser rivales | «mediados de los 2000» | Perfil de las AUC, citando a un informe del Wilson Center; contrasta con la díada de UCDP hasta 2005-2006 |
| ELN–Segunda Marquetalia | Alianza improvisada en la frontera | 2019 a agosto de 2025 | Se rompe con un asesinato; choques desde 2022 |
| ELN–33.º frente | Pacto de no agresión en Catatumbo | roto en enero de 2025 | Sin fecha de inicio |
| ELN–Clan del Golfo | Pacto de no agresión en Simití; luego rivalidad | 2016; rival principal desde 2018 | UCDP: choques desde 2017 |
| ELN–Rastrojos | Colaboración; luego rivalidad | 2016-2017; desde 2019 | |
| Clan del Golfo–Rastrojos | Alianza y absorción | 2021 | |
| Rastrojos–Tren de Aragua | Alianza | 2017 | |
| Clan del Golfo–Estado Mayor Central | «Alianza supuesta» contra el ELN | sin fecha | **Las fuentes se contradicen:** UCDP codifica al Clan del Golfo contra ELN y EMC en 2023 |

Todos son relaciones entre organizaciones, no entre personas. La cooperación entre armados casi siempre implica delitos (narcotráfico, contrabando): con la regla del encargo, no pasa de exploración y estructura; no se usa para validar.

## Cómo usar cada fuente

### Piezas de M4 y M8 que esto alimenta

| Pieza | Variable que falta | Fuente que la alimenta | Cómo entra | Reserva |
|---|---|---|---|---|
| **Costos del armado en la favorabilidad (M4)**: fuerza pública | Efectivos del Estado por año; gasto; bajas | COW NMC y WDI; SIPRI; MinDefensa 8rpn-wpty | **Entrada** (trayectoria nacional) y **calibración** (nivel y quiebre de 1995) | Dos definiciones; sin policía por año; bajas solo desde 2010 |
| **Costos del armado (M4)**: rivales | Combatientes de cada armado por año | Mapping Militants, NSA, ARN, MinJusticia | **Calibración**: banda por grupo y año (mínimo y máximo entre fuentes, no punto único); previo de nivel para el estado «armado dominante» | Sin FARC 1987-2000; nada fiable de disidencias posteriores a 2016 |
| **Contienda de Tullock o Hirshleifer (M4)**: forma del multiplicador | Fuerzas relativas `x_E / y_A` en el municipio, dureza `m` | Los cocientes nacionales de la sección 4 como rango; UCDP (muertes por par y departamento) como objetivo | **Calibración** del parámetro `m` contra muertes de la díada por año y departamento y contra los cambios de control; **validación** fuera de muestra con 2013-2025 | No hay fuerza por municipio: hace falta un supuesto de reparto (por ejemplo, proporcional a los eventos del CNMH) y declararlo |
| **Vacíos (M4, 2.6 punto 3)** | Salida de un armado por año y departamento | ARN 39pj-dba6 y uea5-is6n (AUC 2003-2006: 33.008) | **Calibración** de la magnitud del vacío con 1993-2012 | El departamento es de residencia, no de operación |
| **Complementariedad de recursos (M8)** | Recursos por actor y periodo: combatientes (seguridad) y rentas | Esta nota (combatientes); coca, minería y rentas en F05 | **Entrada** al término de complementariedad `renta ↔ seguridad` | Solo nacional; las alianzas se arman por subregión |
| **Amenaza común (M8)** | Enemigo compartido de dos armados | Perfil del ELN (nota [328]): cooperación de 2008 por «enemigos comunes: el Estado y los paramilitares» | **Estructura**: ejemplo de un término observado | Un solo caso |
| **Par armado–armado, rivalidad (M8)** | Utilidad negativa del par | UCDP NSC y GED tipo 2 | **Validación**: pares con díada medida deben salir como no aliados | Solo díadas con ≥ 25 muertes por año |
| **Par armado–armado, cooperación (M8)** | Alianzas fechadas | Perfiles de Mapping Militants | **Exploración y estructura**; no se valida ni se muestra | Segunda mano; las fuentes se contradicen en 2 de las 10 filas de arriba |

### Reglas de uso

- **Nunca un punto único.** Cada grupo y año se usa como banda `[mínimo, máximo]` entre las fuentes del catálogo (la columna `cota` y `valor_min`, `valor_max` de los parámetros lo permiten). Los años sin cifra no se interpolan en silencio: si el diseño necesita FARC 1987-2000, se interpola entre 1986 (4.000+) y 2001 (16.000) y se declara que es interpolación con banda ancha.
- **No sumar peras con manzanas:** `miembros acreditados`, `combatientes` y `desmovilizados` son tres cosas. La salida de la ARN se usa como flujo, no como tamaño.
- **Dos definiciones de pie de fuerza, dos corridas.** M4 se corre con NMC (solo militares) y con WDI (con policía desde 1995), y se reporta el rango; el quiebre de 1995 se trata como cambio de definición.
- **Separar calibración y prueba.** Los eventos y las muertes de UCDP validan; las cifras de tamaño calibran. La Defensoría (2017-2026) solo puede servir como prueba en la ventana 2013-2024.

## Aviso de diseño: la Defensoría cubre solo 2017-2026

Verificado el 5-dic: el portal `alertastempranas.defensoria.gov.co` muestra el filtro de años de 2017 a 2026 y 380 alertas; no menciona ningún archivo anterior a 2017 (no se pudo comprobar si existen informes de riesgo anteriores por otra vía). La arquitectura (sección 2.6) la lista entre las entradas para inferir zonas; para la ventana de estimación 1993-2012 hay que reemplazarla por entradas que existan en esa ventana:

| Entrada de inferencia | Fuente con cobertura en 1993-2012 | Estado |
|---|---|---|
| Combates y acciones bélicas | CNMH (acciones bélicas, 1944-2026); UCDP GED con actor y municipio (1989+) | En el catálogo (F04) |
| Reportes de presencia | Siete bases de Osorio (1988-2017); y, nuevas aquí, el municipio de presentación de los desmovilizados del ELN (MinDefensa, 2002+) como reporte de presencia con las reservas del lugar | Parcial; la nueva es indirecta |
| Choques entre armados | UCDP GED tipo 2 por departamento y municipio (1990+) | Nuevo (esta nota) |
| Anomalías electorales | MOE | Solo mapa de 2026 verificado en F04 |
| Alertas de la Defensoría | **2017-2026**: solo validación en 2017-2024 | Fuera de calibración |

## Qué falta

1. **Pie de fuerza de la Policía Nacional por año.** No hay en datos.gov.co (las consultas por efectivos, uniformados y talento humano devolvieron solo conjuntos de comparendos y de salud), el portal del Ministerio de Defensa no devolvió contenido legible, y el portal de UNODC redirige a `data.unodc.org` sin un indicador de personal policial visible. Hay que pedir a MinDefensa la serie histórica de pie de fuerza por fuerza o buscar sus memorias al Congreso.
2. **FARC 1987-2000, ELN 1974-1997 y AUC 1997-2005 con cifras.** Candidatas no verificadas: los informes del CRS (403 a curl) y los documentos del CEDE que cita F16 (la copia del repositorio de la Universidad de los Andes devolvió una página anti-bots).
3. **Fuerza por municipio.** No hay efectivos del Estado ni de los armados por municipio; la contienda de M4 necesita un supuesto de reparto que hay que declarar.
4. **BAAD (START, Maryland)** y **WMEAT (Departamento de Estado)** quedan `pendiente`: ni la URL de BAAD (certificado rechazado) ni la de WMEAT (403) se pudieron abrir. BAAD, si existe con tamaño y alianzas entre organizaciones, sería la única fuente de par armado–armado dentro de 1993-2012.
5. **Cooperación fechada entre armados con fallo o informe oficial.** No se encontró; las relaciones de la sección 5 son de segunda mano. La JEP, la Corte Suprema y la Comisión de la Verdad (ya en F12A) son el lugar donde buscar.
6. **Disidencias y sucesores posteriores a 2016.** Sin perfil de Mapping Militants ni serie de tamaño; solo el flujo de sometimientos (MinDefensa, 2021-2026, el último año parcial: Clan del Golfo 112 a 211 por año, residuales 212 a 424).

## Verificación

Verificado el 5-dic-2026 por quien escribe esta nota (hueco-6). No hubo verificador aparte; la lista siguiente es lo que se comprobó, para que un segundo revisor lo repita.

### Enlaces (curl `-sIL`, con GET de un byte donde HEAD falló)

| Enlace | Resultado |
|---|---|
| `mappingmilitants.org/` y los 7 perfiles (FARC, ELN, AUC, Clan del Golfo, M-19, EPL, Rastrojos) y `/networks` | 200 text/html, todos |
| `ksgleditsch.com/eacd.html`, `data/nsa_v3.4_21November2013.asc`, `data/NSAEX_codebook.pdf` | 200 (el `.asc` sale como `application/pgp-signature`, pero el contenido es una tabla de texto) |
| `api.worldbank.org/v2/country/COL/indicator/MS.MIL.TOTL.P1` y `/v2/indicator/MS.MIL.TOTL.P1` | 200 application/json |
| `data.worldbank.org/indicator/MS.MIL.TOTL.P1?locations=CO` | **403**; se usa el API |
| `correlatesofwar.org/data-sets/national-material-capabilities/`, `NMCv7.zip`, aviso de la v7 | 200 (zip de 4,7 MB) |
| `sipri.org/databases/milex` y el xlsx `SIPRI-Milex-data-1949-2025_v1.2.xlsx` | 200 |
| `datos.gov.co/d/` y `/resource/*.csv` de 39pj-dba6, uea5-is6n, jenm-aku6, wavk-2hmm, s44d-v5fw, 3pur-d5ez, xg7g-dzk4, 8rpn-wpty; página de gkbc-gw7x | 200 |
| `ucdp.uu.se/downloads/`, `nsos/ucdp-nonstate-261-csv.zip`, `nsos/ucdp-nonstate-261.pdf`, `ged/ged261-csv.zip`, `ged/ged261.pdf` | 200 |
| `cfr.org/backgrounder/colombias-civil-conflict` | 200 |
| `alertastempranas.defensoria.gov.co/`, `data.unodc.org/` | 200 |
| `state.gov/world-military-expenditures-and-arms-transfers/` (WMEAT) | **403** (curl y WebFetch) → `pendiente` |
| `start.umd.edu/baad/database` (BAAD) | **000** (curl) y «certificate rejected» (WebFetch) → `pendiente` |
| `repositorio.uniandes.edu.co/.../dcede2000-08.pdf` (documento del CEDE) | 200, pero devuelve una página de verificación anti-bots, no el PDF; no se usó |
| `crsreports.congress.gov/...` y `congress.gov/crs-product/...` | **403**; no se usó |

### Muestras descargadas (en la carpeta de descargas, nunca en el repo)

- `nsa_v3.4.asc` (156.045 bytes): 578 filas mundiales, 7 de Colombia, leídas con Python; libro de códigos convertido a texto.
- `mm_farc|eln|auc|clan|april-19-movement|popular-liberation-army|los-rastrojos.html` y `.txt`: la sección «Size Estimates» se analizó con un script; las filas leídas son 16, 28, 5, 8, 3, 10 y 4, y ninguna se descartó (las dos sin valor numérico quedan como `cualitativo`).
- `wdi_ms_mil_totl_p1.json`, `wdi_ms_mil_xpnd_gd_zs.json`: API leída; 66 filas, 33 con valor en personal; 66 en gasto (1960-2025).
- `nmc7/NMCv7.zip` y `nmc7_colombia_1960_2020.csv`: 192 filas de Colombia (1831-2022), documentación leída.
- `sipri/SIPRI-Milex-data-1949-2025_v1.2.xlsx` (922.552 bytes): leído con un lector propio de xlsx; Colombia con 68 valores.
- `dg_*.csv`, `arn_39pj_agregado.csv`, `afectacion_fp_por_anio*.csv`, `sometimiento_por_anio_grupo.csv`: conjuntos de datos.gov.co; las sumas por año y grupo de esta nota se recalcularon desde ellos.
- `ucdp/ucdp-nonstate-261-csv.zip` y `ucdp_nonstate_colombia.csv` (38 filas); `ged/ged261-csv.zip` (39.122.522 bytes) y `ged261_colombia_tipo2_diadas.csv` (783 eventos, 17 díadas).

### Cifras del encargo contrastadas

| Cifra del encargo | Resultado |
|---|---|
| FARC: 1.000 (1970), 2.000 (1978), 16.000 (2001), 18.000 (2007), 7.000 (2013), 2.296 disidentes (2019) | **Confirmadas** tal como están en el perfil; el de 2013 es «7.000+» |
| ELN, AUC y Clan del Golfo actualizados en 2026 y uno de las AUC | ELN y Clan del Golfo, 5-jun-2026; AUC, 1-ago-2015 (no 2026): es el perfil más viejo |
| NSA: FARC 1978-2011 12.500 (5.000-20.000), ELN 3.250, EPL 1.150, M-19 800 | **Confirmadas**; el ELN trae el mismo valor en dos episodios, y las FARC un solo rango de 34 años |
| WDI `MS.MIL.TOTL.P1`: 1985-2020, de 66.200 a 428.000 | **Matiz:** 1985 y 2020 son los extremos de años, pero el máximo es 481.200 (2018), y 33 de 36 años tienen valor |
| Gasto militar en WDI «desde 1970» | **Corrección:** `MS.MIL.XPND.GD.ZS` trae 66 años, 1960-2025 (SIPRI llega a 1958) |
| Defensoría: 2017-2026 | **Confirmado**: años 2017 a 2026 y 380 alertas |
| UCDP: 783 eventos entre no estatales (F04) | **Confirmado** y desglosado por díada |

### Límites y cosas no verificadas

- La búsqueda web no estuvo disponible (presupuesto agotado); nada de lo que no se pudo abrir directamente está en el catálogo como `accesible`.
- Las citas de Cunningham, Gleditsch y Salehyan (2013, CMPS 30(5): 516-531) y de Sundberg y Melander (2013, JPR 50(4): 523-532) se escribieron de memoria; el libro de códigos del NSA que se leyó es de la v3.3 y no las trae. La del UCDP Non-State (Sundberg, Eck y Kreutz 2012) y la de Davies, Pettersson y Öberg (2026) sí se leyeron en el codebook.
- Los totales administrativos incluyen no combatientes en una proporción que no se midió; la explicación de la brecha de 1995 en WDI (la policía) y la de los 14.405 (milicianos acreditados) son hipótesis.
- El directorio de Mapping Militants dice «303» perfiles; se leyeron las 307 filas de sus cuatro primeras páginas, y en Colombia solo hay 7 perfiles completos y 3 cortos sin página (ERPAC, «FARC Dissidents», Rastrojos corto). Las notas al pie de las relaciones se leyeron para ELN, FARC, AUC y Clan del Golfo, no para las demás.
- No se descargó el contenido de ninguna página de MinDefensa ni del Congreso de EE. UU.
