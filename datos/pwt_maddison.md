# Penn World Table 11.0 y Maddison Project 2023: contabilidad del crecimiento de Colombia y 13 pares

> Bloque de datos D2 · Descargado el 2026-12-05 · Archivo de datos: `datos/pwt_maddison.json` · Estado: **verificado por D2 (verif-D2), 5-dic-2026**; 6 ajustes de texto y ninguna cifra corregida (ver «Verificación»)

## Alcance

Series anuales para Colombia (COL) y los mismos 13 pares de D1 (CHL, PER, MEX, BRA, CRI, URY, ARG, ECU, PAN, DOM, KOR, MYS y TUR): (a) las nueve variables pedidas de la **Penn World Table 11.0** (la versión más reciente, publicada el 7-oct-2025, con datos 1950-2023; `rgdpna`, `rkna`, `emp`, `avh`, `hc`, `rtfpna`, `ctfp`, `labsh`, `cgdpo`) más variables de apoyo; (b) el **Maddison Project Database 2023** (PIB por habitante, 1950-2022, y la serie de Colombia desde 1800); (c) una **contabilidad del crecimiento** propia (aportes del capital, del trabajo, del capital humano y de la PTF) anual para los 14 países, y por décadas y por periodo de gobierno para Colombia.

**Tipo de dato** (regla del ENCARGO): PWT y Maddison son **estimaciones académicas** hechas por el Groningen Growth and Development Centre sobre cuentas nacionales de la ONU, los PPA del Programa de Comparación Internacional (ICP) y otras fuentes. No son datos oficiales colombianos: no reemplazan al DANE ni al Banco de la República. La contabilidad del crecimiento es un **cálculo propio** con supuestos explícitos (sección «Métodos»); la PTF es un residuo, no una medida directa de tecnología.

**Descarga.** Se usó el archivo original (xlsx, leído con Python estándar: un xlsx es un zip con XML) y se cruzó con FRED (`fredgraph.csv`): `RGDPNACOA666NRUG` (rgdpna), `RTFPNACOA632NRUG` (rtfpna) y `LABSHPCOA156NRUG` (labsh) de Colombia coinciden **exactamente** (diferencia relativa 0) con la lectura del xlsx en los 74, 70 y 74 años, lo que además confirma que FRED ya sirve la versión 11.0 (con 2023). Los ID de FRED de otras seis variables no se encontraron: ocho intentos de adivinar el código dieron 404 y la búsqueda web no estaba disponible, así que quedaron «sin dato» en FRED y se tomaron solo del xlsx. El verificador D2 halló después el ID de `avh` (`AVHWPECOA065NRUG` para Colombia; patrón `AVHWPE{ISO2}A065NRUG`) y el de `rnna` (`RKNANPCOA666NRUG`; patrón `RKNANP{ISO2}A666NRUG`), y ambos coinciden con el xlsx (ver «Verificación»); quedan sin ID `rkna`, `emp`, `hc`, `ctfp` y `cgdpo`. PWT 10.01 (xlsx) se descargó para medir cuánto cambia la contabilidad entre versiones.

## Tabla de series

«Cobertura» describe a Colombia (primer y último año con dato y número de observaciones) y cuántos de los 13 pares tienen algún dato; las series por periodo (`por_gobierno`) indican cuántos periodos tienen valor. Todas las series anuales traen los años 1950-2023 (Maddison: 1950-2022) con `null` donde no hay dato. Las URL son el archivo original; la página y el doi están en el campo `fuente` del JSON.

| id | nombre | unidad | cobertura | fuente | URL |
|---|---|---|---|---|---|
| `PWT_rgdpna` | PIB real a precios nacionales constantes de 2021 (cuentas nacionales) | millones de US$ de 2021 | COL 1950-2023 (74 obs.); pares con dato: 13 de 13 | Penn World Table 11.0 (GGDC, Groninga) | https://dataverse.nl/api/access/datafile/554105 |
| `PWT_rkna` | Servicios de capital a precios nacionales constantes (2021=1) | índice, 2021=1 | COL 1954-2023 (70 obs.); pares con dato: 13 de 13 | Penn World Table 11.0 (GGDC, Groninga) | https://dataverse.nl/api/access/datafile/554105 |
| `PWT_emp` | Personas ocupadas | millones de personas | COL 1950-2023 (74 obs.); pares con dato: 13 de 13 | Penn World Table 11.0 (GGDC, Groninga) | https://dataverse.nl/api/access/datafile/554105 |
| `PWT_avh` | Horas anuales trabajadas por persona ocupada | horas por persona al año | COL 1950-2023 (74 obs.); pares con dato: 12 de 13 | Penn World Table 11.0 (GGDC, Groninga) | https://dataverse.nl/api/access/datafile/554105 |
| `PWT_hc` | Índice de capital humano | índice (años de escolaridad convertidos con retornos 13,4 % / 10,1 % / 6,8 %) | COL 1950-2023 (74 obs.); pares con dato: 13 de 13 | Penn World Table 11.0 (GGDC, Groninga) | https://dataverse.nl/api/access/datafile/554105 |
| `PWT_rtfpna` | PTF a precios nacionales constantes (2021=1) | índice, 2021=1 | COL 1954-2023 (70 obs.); pares con dato: 13 de 13 | Penn World Table 11.0 (GGDC, Groninga) | https://dataverse.nl/api/access/datafile/554105 |
| `PWT_ctfp` | PTF a PPA corrientes (EE. UU. = 1) | índice, EE. UU. = 1 | COL 1954-2023 (70 obs.); pares con dato: 13 de 13 | Penn World Table 11.0 (GGDC, Groninga) | https://dataverse.nl/api/access/datafile/554105 |
| `PWT_labsh` | Participación del trabajo en el PIB (a precios corrientes) | fracción del PIB (0-1) | COL 1950-2023 (74 obs.); pares con dato: 13 de 13 | Penn World Table 11.0 (GGDC, Groninga) | https://dataverse.nl/api/access/datafile/554105 |
| `PWT_cgdpo` | PIB real del lado de la producción a PPA corrientes | millones de US$ de 2021 (PPA) | COL 1950-2023 (74 obs.); pares con dato: 13 de 13 | Penn World Table 11.0 (GGDC, Groninga) | https://dataverse.nl/api/access/datafile/554105 |
| `PWT_pop` | Población | millones de personas | COL 1950-2023 (74 obs.); pares con dato: 13 de 13 | Penn World Table 11.0 (GGDC, Groninga) | https://dataverse.nl/api/access/datafile/554105 |
| `PWT_rnna` | Stock de capital a precios nacionales constantes de 2021 | millones de US$ de 2021 | COL 1950-2023 (74 obs.); pares con dato: 13 de 13 | Penn World Table 11.0 (GGDC, Groninga) | https://dataverse.nl/api/access/datafile/554105 |
| `PWT_yr_sch` | Años promedio de escolaridad, población de 25 años o más | años | COL 1950-2023 (74 obs.); pares con dato: 13 de 13 | PWT 11.0, archivo «Labor detail» (GGDC) | https://dataverse.nl/api/access/datafile/554028 |
| `PWT_i_labsh2` | Calidad de la participación laboral (bandera) | código 0/1/2 (ver notas del JSON) | COL 1950-2023 (74 obs.); pares con dato: 13 de 13 | PWT 11.0, archivo «Labor detail» (GGDC) | https://dataverse.nl/api/access/datafile/554028 |
| `PWT_i_emp` | Fuente del empleo (código) | código de fuente (ver notas del JSON) | COL 1950-2023 (74 obs.); pares con dato: 13 de 13 | PWT 11.0, archivo «Labor detail» (GGDC) | https://dataverse.nl/api/access/datafile/554028 |
| `PWT_i_outlier` | Observación atípica en niveles de precios (bandera) | 0 = regular; 1 = atípica | COL 1950-2023 (74 obs.); pares con dato: 13 de 13 | Penn World Table 11.0 (GGDC, Groninga) | https://dataverse.nl/api/access/datafile/554105 |
| `PWT_pibpc_na` | PIB real por habitante a precios nacionales constantes de 2021 | US$ de 2021 por habitante | COL 1950-2023 (74 obs.); pares con dato: 13 de 13 | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `PWT_cgdpo_pc` | PIB por habitante del lado de la producción a PPA corrientes | US$ de 2021 (PPA) por habitante | COL 1950-2023 (74 obs.); pares con dato: 13 de 13 | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `PWT_cgdpo_pc_rel_EEUU` | PIB por habitante a PPA corrientes relativo a EE. UU. | razón (EE. UU. = 1) | COL 1950-2023 (74 obs.); pares con dato: 13 de 13 | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `MPD_gdppc` | PIB per cápita de largo plazo (Maddison Project 2023) | US$ internacionales de 2011 (PPA) por habitante | COL 1950-2022 (73 obs.); pares con dato: 13 de 13 | Maddison Project Database 2023 (Bolt y van Zanden) | https://dataverse.nl/api/access/datafile/421302 |
| `MPD_pop` | Población (Maddison Project 2023) | miles de personas (mitad de año) | COL 1950-2022 (73 obs.); pares con dato: 13 de 13 | Maddison Project Database 2023 (Bolt y van Zanden) | https://dataverse.nl/api/access/datafile/421302 |
| `MPD_gdppc_COL_largo` | PIB per cápita de Colombia desde 1800 (Maddison Project 2023) | US$ internacionales de 2011 (PPA) por habitante | COL 1800-2022 (157 obs.) | Maddison Project Database 2023 (Bolt y van Zanden) | https://dataverse.nl/api/access/datafile/421302 |
| `MPD_gdppc_rel_EEUU` | PIB per cápita relativo a EE. UU. (Maddison Project 2023) | razón (EE. UU. = 1) | COL 1950-2022 (73 obs.); pares con dato: 13 de 13 | Cálculo propio sobre Maddison Project 2023 | https://dataverse.nl/api/access/datafile/421302 |
| `CONTAB_dlnPIB` | Crecimiento del PIB real (rgdpna), log × 100 | puntos logarítmicos por año (≈ %) | COL 1955-2023 (69 obs.); pares con dato: 13 de 13 | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_aporte_capital` | Aporte del capital al crecimiento del PIB | puntos logarítmicos por año | COL 1955-2023 (69 obs.); pares con dato: 13 de 13 | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_aporte_empleo` | Aporte del empleo (personas ocupadas) | puntos logarítmicos por año | COL 1955-2023 (69 obs.); pares con dato: 13 de 13 | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_aporte_horas` | Aporte de las horas por trabajador | puntos logarítmicos por año | COL 1955-2023 (69 obs.); pares con dato: 12 de 13 | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_aporte_capital_humano` | Aporte del capital humano | puntos logarítmicos por año | COL 1955-2023 (69 obs.); pares con dato: 13 de 13 | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_aporte_ptf` | Aporte de la PTF (variación publicada de rtfpna) | puntos logarítmicos por año | COL 1955-2023 (69 obs.); pares con dato: 13 de 13 | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_cierre` | Cierre de la identidad (PIB − suma de aportes) | puntos logarítmicos por año | COL 1955-2023 (69 obs.); pares con dato: 13 de 13 | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_alfa` | Participación del capital usada en la contabilidad (α) | fracción (0-1) | COL 1955-2023 (69 obs.); pares con dato: 13 de 13 | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_DECADA_PIB` | Colombia · Crecimiento del PIB real · promedio por década (PWT 11.0) | puntos logarítmicos por año | COL, 11 de 11 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_DECADA_capital` | Colombia · Aporte del capital · promedio por década (PWT 11.0) | puntos logarítmicos por año | COL, 11 de 11 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_DECADA_empleo` | Colombia · Aporte del empleo · promedio por década (PWT 11.0) | puntos logarítmicos por año | COL, 11 de 11 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_DECADA_horas` | Colombia · Aporte de las horas por trabajador · promedio por década (PWT 11.0) | puntos logarítmicos por año | COL, 11 de 11 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_DECADA_capital_humano` | Colombia · Aporte del capital humano · promedio por década (PWT 11.0) | puntos logarítmicos por año | COL, 11 de 11 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_DECADA_PTF` | Colombia · Aporte de la PTF · promedio por década (PWT 11.0) | puntos logarítmicos por año | COL, 11 de 11 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_DECADA_poblacion` | Colombia · Crecimiento de la población · promedio por década (PWT 11.0) | puntos logarítmicos por año | COL, 11 de 11 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_DECADA_PIBpc` | Colombia · Crecimiento del PIB por habitante · promedio por década (PWT 11.0) | puntos logarítmicos por año | COL, 11 de 11 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_GOBIERNO_PIB` | Colombia · Crecimiento del PIB real · promedio por periodo de gobierno (PWT 11.0) | puntos logarítmicos por año | COL, 13 de 14 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_GOBIERNO_capital` | Colombia · Aporte del capital · promedio por periodo de gobierno (PWT 11.0) | puntos logarítmicos por año | COL, 13 de 14 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_GOBIERNO_empleo` | Colombia · Aporte del empleo · promedio por periodo de gobierno (PWT 11.0) | puntos logarítmicos por año | COL, 13 de 14 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_GOBIERNO_horas` | Colombia · Aporte de las horas por trabajador · promedio por periodo de gobierno (PWT 11.0) | puntos logarítmicos por año | COL, 13 de 14 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_GOBIERNO_capital_humano` | Colombia · Aporte del capital humano · promedio por periodo de gobierno (PWT 11.0) | puntos logarítmicos por año | COL, 13 de 14 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_GOBIERNO_PTF` | Colombia · Aporte de la PTF · promedio por periodo de gobierno (PWT 11.0) | puntos logarítmicos por año | COL, 13 de 14 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_GOBIERNO_poblacion` | Colombia · Crecimiento de la población · promedio por periodo de gobierno (PWT 11.0) | puntos logarítmicos por año | COL, 13 de 14 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_GOBIERNO_PIBpc` | Colombia · Crecimiento del PIB por habitante · promedio por periodo de gobierno (PWT 11.0) | puntos logarítmicos por año | COL, 13 de 14 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_DECADA_PWT1001_PIB` | Colombia · Crecimiento del PIB real · promedio por década (PWT 10.01, para comparar versiones) | puntos logarítmicos por año | COL, 9 de 11 periodos con valor | Cálculo propio sobre PWT 10.01 | https://dataverse.nl/api/access/datafile/354095 |
| `CONTAB_COL_DECADA_PWT1001_capital` | Colombia · Aporte del capital · promedio por década (PWT 10.01, para comparar versiones) | puntos logarítmicos por año | COL, 9 de 11 periodos con valor | Cálculo propio sobre PWT 10.01 | https://dataverse.nl/api/access/datafile/354095 |
| `CONTAB_COL_DECADA_PWT1001_empleo` | Colombia · Aporte del empleo · promedio por década (PWT 10.01, para comparar versiones) | puntos logarítmicos por año | COL, 9 de 11 periodos con valor | Cálculo propio sobre PWT 10.01 | https://dataverse.nl/api/access/datafile/354095 |
| `CONTAB_COL_DECADA_PWT1001_horas` | Colombia · Aporte de las horas por trabajador · promedio por década (PWT 10.01, para comparar versiones) | puntos logarítmicos por año | COL, 9 de 11 periodos con valor | Cálculo propio sobre PWT 10.01 | https://dataverse.nl/api/access/datafile/354095 |
| `CONTAB_COL_DECADA_PWT1001_capital_humano` | Colombia · Aporte del capital humano · promedio por década (PWT 10.01, para comparar versiones) | puntos logarítmicos por año | COL, 9 de 11 periodos con valor | Cálculo propio sobre PWT 10.01 | https://dataverse.nl/api/access/datafile/354095 |
| `CONTAB_COL_DECADA_PWT1001_PTF` | Colombia · Aporte de la PTF · promedio por década (PWT 10.01, para comparar versiones) | puntos logarítmicos por año | COL, 9 de 11 periodos con valor | Cálculo propio sobre PWT 10.01 | https://dataverse.nl/api/access/datafile/354095 |
| `CONTAB_COL_DECADA_PTF_alfa033` | Colombia · PTF residual con α fijo = 1/3 · promedio por década (PWT 11.0) | puntos logarítmicos por año | COL, 11 de 11 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |
| `CONTAB_COL_DECADA_PTF_rnna` | Colombia · PTF residual con stock de capital (rnna) · promedio por década (PWT 11.0) | puntos logarítmicos por año | COL, 11 de 11 periodos con valor | Cálculo propio sobre PWT 11.0 | https://dataverse.nl/api/access/datafile/554105 |

Otras URL de referencia: PWT 11.0 página https://www.rug.nl/ggdc/productivity/pwt/ (doi 10.34894/FABVLR; documentos «User Guide» https://dataverse.nl/api/access/datafile/554025 y «What is new in PWT 11.0» https://dataverse.nl/api/access/datafile/554031); PWT 10.01 https://dataverse.nl/api/access/datafile/354095 (doi 10.34894/QT5BCC); Maddison 2023 https://www.rug.nl/ggdc/historicaldevelopment/maddison/releases/maddison-project-database-2023 (doi 10.34894/INZBF2); FRED https://fred.stlouisfed.org/graph/fredgraph.csv?id=RGDPNACOA666NRUG (y los otros dos ID citados).

## Métodos y cálculos

### 1. Lectura de los archivos

- **PWT 11.0** (hoja `Data`, 13.690 filas país-año, 185 países, 1950-2023) y **PWT 10.01** (hoja `Data`): se leyeron con un lector de xlsx propio (zip + XML) de la biblioteca estándar; las celdas vacías pasan a `null`. Las banderas `i_cig`, `i_outlier` y otras vienen como texto («Regular», «Benchmark», «Interpolated»...).
- **Labor detail** de PWT 11.0 (archivo Stata 118): se leyó con un lector propio de `.dta`; de ahí salen `yr_sch` (años de escolaridad), `i_emp` (fuente del empleo) e `i_labsh2` (calidad de la participación laboral). Se comprobó que `emp` y `labsh` del archivo coinciden con los de la tabla principal.
- **Maddison 2023** (hoja `Full data`, formato largo): se tomó `gdppc` (US$ internacionales de 2011) y `pop` (miles).
- Los números del JSON son números; los años sin dato son `null`. Se redondea a 6 decimales los índices y participaciones, 3 los niveles en millones de dólares, 2 las horas y el PIB por habitante, 4 los aportes.

### 2. Contabilidad del crecimiento (Törnqvist con participación variable)

Función de producción Cobb-Douglas con progreso técnico neutral: `Y = A · K^α · (L·hc)^(1−α)`, con `Y` = `rgdpna`, `K` = servicios de capital `rkna`, `L` = `emp · avh` (personas ocupadas por horas anuales), `hc` = índice de capital humano y `A` = PTF. En diferencias de logaritmos, para el año t (cambio de t−1 a t):

```
100·Δln Y = α·100·Δln K + (1−α)·100·Δln emp + (1−α)·100·Δln avh + (1−α)·100·Δln hc + 100·Δln PTF
α = 1 − (labsh_t + labsh_t−1) / 2
```

- **Aporte del capital** = α·Δln rkna; **del trabajo** = (1−α)·(Δln emp + Δln avh) (se reporta separado en empleo y horas); **del capital humano** = (1−α)·Δln hc; **de la PTF** = Δln rtfpna tal como la publica PWT.
- Unidad: **puntos logarítmicos por año** (100·Δln), que equivalen a puntos porcentuales por año cuando las variaciones son pequeñas. Con los logaritmos los aportes **suman exactamente** el crecimiento del PIB. Para convertir a tasa compuesta: `100·(exp(x/100)−1)`; por ejemplo 4,02 puntos log (PIB, 1960-2019) = 4,10 % anual compuesto.
- **Promedios por periodo:** media aritmética de las variaciones anuales de los años calendario del periodo, exigiendo que todos los componentes existan ese año y al menos 2 observaciones. **Décadas:** años A a B ambos incluidos (1960-1969, ...); 1955-1959 es el primer periodo posible porque `rkna` empieza en 1954; 2020-2023 llega al último año de PWT. **Gobiernos:** la misma regla de D1 (`gob_` en `wdi_wgi.json`): para el periodo A-B se promedian los años A+1 a B (la posesión es el 7 de agosto del año A). 2022-2026 queda `null` (solo hay 2023).
- **Nivel de PTF relativo (`ctfp`)** y **PIB por habitante relativo a EE. UU.**: `PWT_cgdpo_pc_rel_EEUU` = (cgdpo/pop del país) / (cgdpo/pop de USA) y `MPD_gdppc_rel_EEUU` = gdppc del país / gdppc de USA, año a año.

### 3. Validación de la fórmula contra la PTF publicada

Comparación entre el residuo calculado con la fórmula anterior y el Δln `rtfpna` publicado (puntos log×100 por año):

| país | años con avh | error máx. con avh | años sin avh | error máx. sin avh | error medio sin avh |
|---|---:|---:|---:|---:|---:|
| COL | 69 | 1,4e-05 | 0 | n/d | n/d |
| CHL | 68 | 1,0e-05 | 0 | n/d | n/d |
| PER | 69 | 1,1e-05 | 0 | n/d | n/d |
| MEX | 69 | 1,1e-05 | 0 | n/d | n/d |
| BRA | 69 | 1,1e-05 | 0 | n/d | n/d |
| CRI | 36 | 1,1e-05 | 33 | 1,25 | 0,41 |
| URY | 33 | 1,5e-05 | 36 | 1,18 | 0,39 |
| ARG | 69 | 1,6e-05 | 0 | n/d | n/d |
| ECU | 28 | 1,1e-05 | 41 | 1,11 | 0,37 |
| PAN | 0 | n/d | 54 | 1,18 | 0,28 |
| DOM | 33 | 9,1e-06 | 35 | 1,40 | 0,47 |
| KOR | 66 | 1,1e-05 | 0 | n/d | n/d |
| MYS | 53 | 1,2e-05 | 11 | 0,70 | 0,25 |
| TUR | 53 | 1,3e-05 | 16 | 1,00 | 0,40 |

Lectura: donde existe `avh` la fórmula reproduce la PTF de PWT con error de redondeo (≈1e-5 puntos log×100, o sea ≈1e-7 en logaritmos), así que **PWT usa exactamente este esquema** (Törnqvist, empleo × horas × capital humano) y los aportes de este bloque cierran con la PTF publicada. Donde `avh` no se publica (PAN siempre; CRI, URY, DOM, ECU, MYS y TUR en los primeros años) la PTF publicada usa un supuesto interno de horas que no se puede reconstruir: la fórmula sin horas difiere hasta 1,4 puntos por año (en promedio 0,25-0,47). Por eso, en esos casos `CONTAB_aporte_horas` es `null` y `CONTAB_cierre` recoge el efecto de las horas no publicadas. **Colombia tiene `avh` en los 74 años: su identidad es exacta.**

## Resultados: contabilidad del crecimiento de Colombia

### Tabla 1. Por décadas (PWT 11.0; puntos log×100 por año)

| periodo | PIB | capital | empleo | horas | capital humano | PTF | memo: población | memo: PIB por habitante | α medio | años |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1955-1959 (parcial) | 2,94 | 2,77 | 0,95 | -0,22 | 0,42 | -0,97 | 3,20 | -0,26 | 0,528 | 5 |
| 1960-1969 | 4,96 | 2,33 | 1,34 | -0,11 | 0,31 | 1,09 | 3,01 | 1,95 | 0,528 | 10 |
| 1970-1979 | 5,64 | 2,95 | 1,64 | -0,20 | 0,28 | 0,97 | 2,30 | 3,34 | 0,539 | 10 |
| 1980-1989 | 3,34 | 2,43 | 1,33 | -0,25 | 0,34 | -0,51 | 2,19 | 1,14 | 0,514 | 10 |
| 1990-1999 | 2,75 | 2,04 | 1,26 | -0,05 | 0,55 | -1,05 | 1,91 | 0,84 | 0,518 | 10 |
| 2000-2009 | 3,80 | 1,80 | 1,52 | 0,23 | 0,48 | -0,22 | 1,41 | 2,40 | 0,525 | 10 |
| 2010-2019 | 3,64 | 2,38 | 0,71 | -0,15 | 0,45 | 0,25 | 1,20 | 2,44 | 0,523 | 10 |
| 2020-2023 | 2,66 | 1,20 | 0,79 | 0,45 | 0,40 | -0,18 | 1,18 | 1,48 | 0,499 | 4 |
| 1960-2019 | 4,02 | 2,32 | 1,30 | -0,09 | 0,40 | 0,09 | 2,00 | 2,02 | 0,525 | 60 |
| 1990-2019 | 3,40 | 2,07 | 1,16 | 0,01 | 0,49 | -0,34 | 1,50 | 1,89 | 0,522 | 30 |
| 1960-2023 | 3,94 | 2,25 | 1,27 | -0,06 | 0,40 | 0,07 | 1,95 | 1,98 | 0,523 | 64 |

Los cinco aportes suman el crecimiento del PIB en cada fila (hasta el redondeo). El PIB por habitante es PIB menos población (ambos de PWT).

### Tabla 2. Qué parte del crecimiento del PIB explica cada factor (% del crecimiento)

| periodo | capital | trabajo (empleo + horas) | capital humano | PTF |
|---|---:|---:|---:|---:|
| 1955-1959 | 94 | 25 | 14 | -33 |
| 1960-1969 | 47 | 25 | 6 | 22 |
| 1970-1979 | 52 | 26 | 5 | 17 |
| 1980-1989 | 73 | 32 | 10 | -15 |
| 1990-1999 | 74 | 44 | 20 | -38 |
| 2000-2009 | 47 | 46 | 13 | -6 |
| 2010-2019 | 65 | 15 | 12 | 7 |
| 2020-2023 | 45 | 47 | 15 | -7 |
| 1960-2019 | 58 | 30 | 10 | 2 |
| 1990-2019 | 61 | 34 | 15 | -10 |
| 1960-2023 | 57 | 31 | 10 | 2 |

Un porcentaje negativo significa que ese factor restó crecimiento. Son cocientes de promedios por periodo.

**Hechos que se leen de la tabla** (descriptivos, no atribuyen causas):

- Entre 1960 y 2019 el PIB real creció 4,02 puntos log al año; la acumulación de capital aportó 2,32 (58 %), el trabajo 1,21, el capital humano 0,40 y la PTF solo 0,09.
- La PTF aportó crecimiento en los años sesenta (+1,09), los setenta (+0,97) y los 2010 (+0,25), y restó en los ochenta (-0,51), los noventa (-1,05), los 2000 (-0,22) y 2020-2023 (-0,18).
- El aporte del capital es relativamente estable (entre 1,80 y 2,95 en las décadas completas de 1960 a 2019; en 2020-2023 bajó a 1,20); el del empleo baja de 1,64 en los setenta a 0,71 en los 2010, a la par que el crecimiento de la población (de 3,01 a 1,20).
- El PIB por habitante creció 1,95 (años sesenta), 3,34 (setenta), 1,14 (ochenta), 0,84 (noventa), 2,40 (2000) y 2,44 (2010) puntos log al año.
- El aporte del capital humano (≈0,3-0,55) es mecánico: sale de años de escolaridad interpolados, así que no recoge ciclos ni calidad de la educación (ver «Problemas»).

### Tabla 3. Por periodo de gobierno (años A+1 a B; puntos log×100 por año)

| periodo | presidente (referencia) | PIB | capital | empleo | horas | capital humano | PTF | memo: PIB por habitante | años |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1970-1974 | M. Pastrana B. | 6,32 | 3,02 | 1,57 | -0,21 | 0,31 | 1,64 | 4,00 | 4 |
| 1974-1978 | A. López M. | 4,78 | 2,80 | 1,75 | -0,20 | 0,25 | 0,18 | 2,56 | 4 |
| 1978-1982 | J. C. Turbay | 3,11 | 3,00 | 1,30 | -0,24 | 0,32 | -1,27 | 0,83 | 4 |
| 1982-1986 | B. Betancur | 3,39 | 2,09 | 0,82 | -0,26 | 0,35 | 0,39 | 1,17 | 4 |
| 1986-1990 | V. Barco | 4,19 | 2,17 | 1,80 | -0,24 | 0,32 | 0,13 | 2,14 | 4 |
| 1990-1994 | C. Gaviria | 4,13 | 2,39 | 2,04 | 0,04 | 0,55 | -0,89 | 2,14 | 4 |
| 1994-1998 | E. Samper | 2,76 | 2,20 | 1,03 | -0,12 | 0,60 | -0,95 | 0,93 | 4 |
| 1998-2002 | A. Pastrana A. | 0,68 | 0,45 | 0,92 | 0,46 | 0,53 | -1,69 | -0,94 | 4 |
| 2002-2006 | Á. Uribe (1.º) | 5,03 | 1,98 | 1,77 | 0,03 | 0,46 | 0,79 | 3,61 | 4 |
| 2006-2010 | Á. Uribe (2.º) | 3,82 | 2,75 | 1,20 | 0,05 | 0,46 | -0,63 | 2,63 | 4 |
| 2010-2014 | J. M. Santos (1.º) | 4,99 | 2,75 | 0,87 | -0,23 | 0,47 | 1,12 | 4,01 | 4 |
| 2014-2018 | J. M. Santos (2.º) | 2,22 | 2,09 | 0,58 | -0,10 | 0,46 | -0,82 | 0,93 | 4 |
| 2018-2022 | I. Duque | 3,24 | 1,39 | 0,41 | 0,59 | 0,38 | 0,47 | 1,90 | 4 |
| 2022-2026 | G. Petro (parcial) | n/d | n/d | n/d | n/d | n/d | n/d | n/d | 1 |

Es una **asignación por calendario, no una atribución causal**: el capital y la PTF responden con rezagos a lo que ocurre en cada gobierno, y los choques externos (ver `choques_historicos.json` de otros bloques) caen sobre todos. Se muestra el mismo cálculo para todos los periodos. 2022-2026 queda sin valor porque PWT 11.0 solo llega a 2023 (una observación: PIB +0,79, PTF -1,79 puntos log).

Extremos de la PTF por periodo: más alto 1970-1974 (+1,64) y más bajo 1998-2002 (-1,69).
La desviación estándar de la PTF anual de Colombia en 1960-2019 es 1,65 puntos log×100 (mediana de los pares con al menos 30 años: 3,38); la autocorrelación de primer orden de la PTF anual de Colombia es 0,16; el crecimiento anual de la PTF es muy volátil, así que los promedios por década pesan más que cualquier año.

### Tabla 4. Cuánto depende la PTF de las decisiones de medición (puntos log×100 por año)

| periodo | PTF publicada PWT 11.0 | PTF PWT 10.01 (misma fórmula) | α fijo = 1/3 | con stock de capital (rnna) en vez de servicios |
|---|---:|---:|---:|---:|
| 1955-1959 | -0,97 | -1,07 | -0,43 | -1,03 |
| 1960-1969 | +1,09 | +0,98 | +1,32 | +0,99 |
| 1970-1979 | +0,97 | +0,90 | +1,32 | +1,18 |
| 1980-1989 | -0,51 | -0,64 | -0,23 | -0,35 |
| 1990-1999 | -1,05 | -1,07 | -1,03 | -0,78 |
| 2000-2009 | -0,22 | -0,22 | -0,44 | +0,17 |
| 2010-2019 | +0,25 | +0,35 | +0,70 | +0,49 |
| 2020-2023 | -0,18 | n/d | -0,40 | -0,16 |
| 1960-2019 | +0,09 | +0,05 | +0,27 | +0,28 |
| 1990-2019 | -0,34 | -0,32 | -0,26 | -0,04 |
| 1960-2023 | +0,07 | n/d | +0,23 | +0,26 |

- **Entre versiones de PWT** (10.01 con precios de 2017, hasta 2019, frente a 11.0): la PTF por década cambia hasta 0,13 puntos; el signo de la PTF por década se conserva en todos los periodos comparables. Todo el material de la tabla 1 es de la versión 11.0.
- **Participación del capital:** con α fijo = 1/3 (el tercio clásico) en lugar de α = 1 − `labsh` (≈0,52), la PTF cambia hasta 0,55 puntos por década; es mayor cuando el capital crece más que el trabajo (1960-2019: +0,27 frente a +0,09) y menor en la década de 2000 (-0,44 frente a -0,22). La participación laboral de Colombia es observada solo desde 1992 (`PWT_i_labsh2`): 1950-1969 está supuesta constante (0,472) y 1970-1991 extrapolada, así que **la descomposición anterior a 1992 descansa en un α poco medido**.
- **Stock en vez de servicios de capital:** la PTF cambia hasta 0,39 puntos por década (en los 2000: +0,17 frente a -0,22); en general, los servicios de capital dan más peso a los activos de vida corta (maquinaria y equipo) que el stock, por eso las dos medidas difieren (no se verificó el detalle por activo de Colombia).
- Conclusión de método: el **signo** de la PTF por década (positiva en los sesenta y setenta, negativa en los ochenta y noventa) es robusto a las tres decisiones; en los 2000 depende de la medida de capital (-0,22 con servicios, +0,17 con stock); la **magnitud** tiene una incertidumbre de ±0,2 a 0,5 puntos por década. No hay un intervalo estadístico: son sensibilidades, no errores estándar.

## Colombia frente a los 13 pares

### Tabla 5. Crecimiento del PIB por habitante (PWT 11.0, rgdpna/pop; puntos log×100 por año)

| país | 1960-1969 | 1970-1979 | 1980-1989 | 1990-1999 | 2000-2009 | 2010-2019 | 2020-2023 | 1960-2019 | 1990-2019 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| COL | 1,95 | 3,34 | 1,14 | 0,84 | 2,40 | 2,44 | 1,48 | 2,02 | 1,89 |
| CHL | 2,75 | 0,37 | 1,75 | 4,86 | 3,09 | 2,04 | 1,07 | 2,48 | 3,33 |
| PER | 2,89 | 1,05 | -2,32 | 1,10 | 3,90 | 3,22 | -0,28 | 1,64 | 2,74 |
| MEX | 3,50 | 3,35 | -0,04 | 1,80 | -0,21 | 1,13 | 0,23 | 1,59 | 0,91 |
| BRA | 3,99 | 6,00 | 0,76 | -0,09 | 2,19 | 0,62 | 1,43 | 2,24 | 0,91 |
| CRI | 2,61 | 3,50 | -0,58 | 2,38 | 2,65 | 2,65 | 2,65 | 2,20 | 2,56 |
| URY | 0,31 | 2,17 | 0,47 | 2,83 | 1,87 | 3,47 | 0,75 | 1,85 | 2,72 |
| ARG | 2,83 | 1,10 | -2,41 | 2,77 | 1,25 | 0,34 | 0,44 | 0,98 | 1,45 |
| ECU | 1,34 | 3,85 | 0,99 | 0,69 | 2,48 | 1,96 | 1,09 | 1,88 | 1,71 |
| PAN | 4,68 | 3,27 | 0,73 | 3,40 | 3,58 | 4,57 | 1,86 | 3,37 | 3,85 |
| DOM | 1,79 | 5,05 | 1,42 | 2,93 | 3,14 | 4,31 | 1,94 | 3,11 | 3,46 |
| KOR | 4,02 | 8,21 | 7,12 | 6,41 | 4,35 | 2,77 | 1,98 | 5,48 | 4,51 |
| MYS | 3,48 | 6,51 | 2,41 | 4,29 | 2,38 | 3,48 | 1,16 | 3,76 | 3,38 |
| TUR | 2,45 | 2,55 | 1,83 | 2,23 | 2,66 | 4,02 | 5,21 | 2,62 | 2,97 |
| mediana de los 13 pares | 2,83 | 3,35 | 0,76 | 2,77 | 2,65 | 2,77 | 1,16 | 2,24 | 2,74 |
| posición de COL (1 = la más alta) | 11 de 14 | 8 de 14 | 6 de 14 | 12 de 14 | 9 de 14 | 9 de 14 | 6 de 14 | 9 de 14 | 10 de 14 |

Promedios con todos los años del periodo; `n/d` donde falta algún año.

### Tabla 6. Aporte de la PTF al crecimiento (PWT 11.0, Δln rtfpna publicada; puntos log×100 por año)

| país | 1960-1969 | 1970-1979 | 1980-1989 | 1990-1999 | 2000-2009 | 2010-2019 | 2020-2023 | 1960-2019 | 1990-2019 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| COL | 1,09 | 0,97 | -0,51 | -1,05 | -0,22 | 0,25 | -0,18 | 0,09 | -0,34 |
| CHL | 1,05 | -1,56 | -0,23 | 1,66 | -0,39 | -0,66 | -0,89 | -0,02 | 0,20 |
| PER | 2,43 | -1,07 | -3,63 | -1,18 | 1,01 | -0,30 | -2,32 | -0,46 | -0,16 |
| MEX | 0,91 | -0,07 | -2,35 | -0,31 | -1,59 | -0,34 | -0,78 | -0,63 | -0,75 |
| BRA | 2,24 | 1,89 | -1,20 | -1,35 | -0,15 | -1,63 | -0,87 | -0,03 | -1,05 |
| CRI | 1,72 | -0,36 | -2,06 | -0,58 | -0,12 | 0,97 | 1,65 | -0,07 | 0,09 |
| URY | 0,10 | 0,35 | -1,21 | 1,20 | 0,33 | 1,80 | -1,47 | 0,43 | 1,11 |
| ARG | 0,78 | -0,75 | -2,55 | 1,64 | -0,02 | -0,96 | -1,53 | -0,31 | 0,22 |
| ECU | 0,42 | 1,59 | -0,59 | 0,34 | 1,04 | 0,93 | 0,18 | 0,62 | 0,77 |
| PAN | n/d | 0,07 | -0,52 | 0,21 | 0,59 | -2,15 | 0,08 | n/d | -0,45 |
| DOM | 0,88 | 1,65 | -1,04 | -3,01 | 0,54 | 0,61 | -1,45 | -0,06 | -0,62 |
| KOR | 1,64 | 1,90 | 1,66 | 1,45 | 1,39 | 0,73 | -0,45 | 1,46 | 1,19 |
| MYS | 1,44 | -0,18 | -2,78 | -1,61 | 0,50 | 0,18 | -0,36 | -0,41 | -0,31 |
| TUR | 0,39 | -0,83 | -0,88 | -1,36 | -0,62 | 0,30 | 0,85 | -0,50 | -0,56 |
| mediana de los 13 pares | 0,98 | -0,07 | -1,20 | -0,31 | 0,33 | 0,18 | -0,78 | -0,07 | -0,16 |
| posición de COL (1 = la más alta) | 6 de 13 | 5 de 14 | 3 de 14 | 9 de 14 | 11 de 14 | 7 de 14 | 5 de 14 | 4 de 13 | 9 de 14 |

Para PAN la PTF publicada empieza en 1970 (el capital de PWT empieza en 1969), por lo que su década de 1960 queda `n/d`.

### Tabla 7. Aporte del capital al crecimiento (PWT 11.0; puntos log×100 por año)

| país | 1960-1969 | 1970-1979 | 1980-1989 | 1990-1999 | 2000-2009 | 2010-2019 | 2020-2023 | 1960-2019 | 1990-2019 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| COL | 2,33 | 2,95 | 2,43 | 2,04 | 1,80 | 2,38 | 1,20 | 2,32 | 2,07 |
| CHL | 3,02 | 2,32 | 1,59 | 3,58 | 3,60 | 3,12 | 1,98 | 2,87 | 3,43 |
| PER | 1,73 | 1,67 | 1,00 | 1,70 | 2,48 | 3,49 | 2,20 | 2,01 | 2,56 |
| MEX | 4,41 | 3,99 | 2,51 | 2,45 | 1,98 | 1,70 | 0,84 | 2,84 | 2,04 |
| BRA | 2,73 | 4,52 | 1,93 | 1,58 | 1,39 | 1,18 | 0,95 | 2,22 | 1,38 |
| CRI | 2,54 | 3,76 | 1,66 | 3,02 | 2,58 | 2,04 | 1,46 | 2,60 | 2,55 |
| URY | 0,60 | 1,92 | 0,94 | 1,58 | 1,24 | 1,76 | 1,09 | 1,34 | 1,53 |
| ARG | 2,83 | 2,49 | 0,69 | 1,49 | 1,51 | 1,39 | 0,79 | 1,73 | 1,47 |
| ECU | 2,45 | 3,18 | 2,02 | 0,70 | 0,78 | 1,78 | 0,76 | 1,82 | 1,08 |
| PAN | n/d | 4,51 | 1,57 | 3,21 | 3,17 | 7,25 | 2,81 | n/d | 4,54 |
| DOM | 1,26 | 3,55 | 2,06 | 4,56 | 2,62 | 2,91 | 3,27 | 2,83 | 3,37 |
| KOR | 2,53 | 5,90 | 5,03 | 4,65 | 2,88 | 2,07 | 1,63 | 3,84 | 3,20 |
| MYS | 3,63 | 7,51 | 6,76 | 7,08 | 3,15 | 3,52 | 2,07 | 5,27 | 4,58 |
| TUR | 3,83 | 4,66 | 2,88 | 3,87 | 3,75 | 3,95 | 3,37 | 3,82 | 3,86 |
| mediana de los 13 pares | 2,63 | 3,76 | 1,93 | 3,02 | 2,58 | 2,07 | 1,63 | 2,71 | 2,56 |
| posición de COL (1 = la más alta) | 10 de 13 | 10 de 14 | 5 de 14 | 9 de 14 | 10 de 14 | 7 de 14 | 9 de 14 | 8 de 13 | 9 de 14 |


**Hechos:** el PIB por habitante de Colombia creció menos que la mediana de los pares en 1960-2019 (2,02 frente a 2,24) y en 1990-2019 (1,89 frente a 2,74); los años ochenta (1,14 frente a 0,76) y 2020-2023 (1,48 frente a 1,16) fueron las excepciones por encima de la mediana, y los setenta quedaron iguales (3,34 frente a 3,35). En PTF, Colombia está por encima de la mediana de los pares en 1960-2019 (+0,09 frente a -0,07) y por debajo en 1990-2019 (-0,34 frente a -0,16); en los noventa quedó por debajo de la mediana, en el puesto 9 de 14 (-1,05 frente a una mediana de -0,31). El aporte del capital de Colombia en 1960-2019 (2,32) queda debajo de la mediana de los pares (2,71).

Con esto, la brecha de crecimiento por habitante frente a los pares de 1960-2019 viene sobre todo de **menor acumulación de capital** y no de menor PTF; después de 1990 se suma la PTF. Esta lectura es del analista: depende de que `rkna` y `labsh` midan bien en Colombia y en los pares, y de que la PTF publicada sea comparable entre países con y sin `avh`.

### Tabla 8. Nivel de ingreso por habitante relativo a EE. UU. (%)

| serie | 1950 | 1960 | 1970 | 1980 | 1990 | 2000 | 2010 | 2019 | 2022 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| COL · PWT (cgdpo/pop, PPA corrientes) | 22,5 | 20,6 | 19,1 | 25,0 | 19,6 | 15,5 | 22,1 | 23,7 | 24,6 |
| COL · Maddison (gdppc, PPA 2011) | 22,5 | 22,0 | 20,6 | 22,9 | 20,8 | 18,5 | 22,7 | 24,1 | 24,7 |
| Mediana de los pares · PWT | 20,3 | 16,7 | 21,3 | 23,5 | 19,0 | 23,6 | 31,6 | 36,4 | 36,9 |
| Mediana de los pares · Maddison | 19,5 | 20,2 | 21,4 | 23,1 | 22,1 | 25,9 | 30,8 | 31,7 | 31,3 |
| CHL · Maddison | 38,6 | 37,6 | 34,2 | 30,5 | 27,6 | 33,2 | 38,4 | 38,8 | 38,9 |
| KOR · Maddison | 6,5 | 8,6 | 12,4 | 20,5 | 37,5 | 50,4 | 64,0 | 69,0 | 70,6 |

Colombia pasó de ≈22,5 % del ingreso por habitante de EE. UU. en 1950 a ≈18,5 % en 2000 (Maddison) o ≈15,5 % (PWT) y volvió a ≈24,7 % en 2022 (Maddison) o ≈24,6 % (PWT); es decir, 72 años después está en un nivel relativo parecido al de 1950. Los dos orígenes coinciden en 1950 y en 2019-2022, pero difieren en 1980-2000 (PWT cae más) porque `cgdpo` incluye efectos de precios relativos con PPA interpolados entre 1980 y 2005, mientras Maddison usa PPA de 2011 fijos.

### Tabla 9. Cruce de fuentes: PIB por habitante de Colombia (puntos log×100 por año)

| periodo | WDI (D1, NY.GDP.PCAP.KD) | PWT 11.0 (rgdpna/pop) | Maddison 2023 (gdppc) |
|---|---:|---:|---:|
| 1961-1969 | 1,95 | 1,91 | 1,95 |
| 1970-1979 | 3,27 | 3,34 | 3,39 |
| 1980-1989 | 1,14 | 1,14 | 1,23 |
| 1990-1999 | 0,87 | 0,84 | 1,07 |
| 2000-2009 | 2,41 | 2,40 | 2,62 |
| 2010-2019 | 2,44 | 2,44 | 2,22 |
| 1961-2019 | 2,02 | 2,01 | 2,08 |

Los promedios por década de WDI y PWT coinciden dentro de 0,07 puntos y los de Maddison dentro de 0,22 (1990-1999 +0,20, 2000-2009 +0,21 y 2010-2019 -0,22 frente al WDI). En el crecimiento anual del PIB, PWT 11.0 frente al WDI difiere en promedio 0,15 puntos (1961-2023); las diferencias mayores a 1 punto son 1964 (+1,74), 1965 (-2,57) (años anteriores a 1970, donde PWT no tiene la serie completa de la ONU), y desde 1971 no superan 0,7 puntos.

## Lectura para el modelo (parámetros y validación)

Propuestas del analista, con la magnitud y la fuente; ninguna es un dato oficial.

| Uso en el modelo | Valor propuesto (central; rango) | Fuente y salvedad |
|---|---|---|
| Participación del capital α en la función de producción | 0,52 (anual 0,48 a 0,56); sensibilidad 0,33 | `PWT_labsh`; observada solo desde 1992 |
| Crecimiento tendencial de la PTF (progreso técnico exógeno) | 0,09 puntos por año en 1960-2019; por década de -1,05 a +1,09 | `CONTAB_COL_DECADA_PTF`; residuo; incertidumbre de ±0,2 a 0,5 por década (tabla 4) |
| Desviación del choque anual de PTF (para calibrar la volatilidad) | 1,65 puntos log×100 (pares: mediana 3,38) | `CONTAB_aporte_ptf`, 1960-2019 |
| Aporte del capital al crecimiento | 2,32 puntos por año (1960-2019); 2,38 en los 2010 | `CONTAB_COL_DECADA_capital` |
| Aporte del trabajo y de la demografía | empleo 1,30 por año, de 1,64 (setenta) a 0,71 (2010); población de 3,01 a 1,20 | `CONTAB_COL_DECADA_empleo` y `..._poblacion` |
| Capital humano | 0,40 puntos por año (≈10 % del crecimiento); hc de 1,45 (1950) a 2,68 (2023); años de escolaridad de 2,75 (1950) a 8,69 (2023) | `PWT_hc`, `PWT_yr_sch`; mecánico, no mide calidad |
| Distancia a la frontera de productividad | `ctfp` de Colombia (EE. UU. = 1): 0,50 (1960), 0,84 (1980), 0,50 (2000), 0,59 (2023) | `PWT_ctfp`; depende de PPA interpolados 1981-2004 |

Para validar el motor con series históricas: usar `CONTAB_COL_GOBIERNO_*` y `CONTAB_COL_DECADA_*` como objetivos de calibración del crecimiento y su descomposición; `PWT_cgdpo_pc_rel_EEUU` y `MPD_gdppc_rel_EEUU` como objetivo de convergencia; y los pares (`CONTAB_*` anuales) como grupo de control para ver si un contrafactual de política mueve a Colombia más que la dispersión entre pares (tabla 6).

## Problemas encontrados

1. **La PTF es un residuo.** Absorbe tecnología, utilización de la capacidad, calidad de las instituciones, composición sectorial (informalidad, minería), errores de medida del capital y del empleo, y choques de precios. Un cambio de PTF por década no se puede atribuir a una política sin evidencia aparte.
2. **Capital: arranque débil.** `rkna` empieza en 1954 y se construye acumulando inversión por activo con costos de uso; el aporte del capital en 1955-1959 (2,77 puntos por año, con PTF de -0,97) es el más alto y el más sensible al capital inicial supuesto. Inferencia del analista: no se leyó el documento «Capital Services in PWT 9.1». Trate 1955-1959 como no confiable y empiece en 1960.
3. **Participación laboral poco observada.** Para Colombia `labsh` es constante en 1950-1969 (0,472), extrapolada con la participación del ingreso mixto en 1970-1991 y observada solo desde 1992 (`PWT_i_labsh2`; PWT 11.0 cambió el método frente a 10.01, que dejaba la participación constante donde faltaba el ingreso mixto). Es la fuente de incertidumbre más grande de la descomposición antes de 1992.
4. **α alto.** α = 1 − `labsh` ronda 0,52 (anual 0,48-0,56), por encima del tercio clásico. No se verificó cuánto se debe a rentas de recursos naturales, a la medición del ingreso mixto o a la depreciación; la sensibilidad con α = 1/3 está en la tabla 4.
5. **Capital humano mecánico.** `hc` = exp(0,134·min(s,4) + 0,101·(tramo 4-8) + 0,068·(s sobre 8)) con s = años de escolaridad; comprobado contra los datos de Colombia en 1950, 1980, 2010 y 2023 (coincide a 4 decimales). `yr_sch` es lineal por tramos (+0,097 años por año en 2001-2010, +0,102 en 2011-2020, +0,12 en 2021-2023): desde 2010 es una extrapolación, no una medición. El aporte de ≈0,4 puntos por año no refleja calidad educativa.
6. **Empleo y horas no son del DANE.** `emp` de Colombia viene de la Economic Transformation Database (GGDC) hasta 2018 y de la OIT desde 2019 (`PWT_i_emp`); `avh` baja de 2.787 h en 1950 a 2.504 h en 2022 y cae a 2.069 h en 2020 por la pandemia (el aporte de horas de +0,45 en 2020-2023 refleja que las horas de 2023, 2.471, superan las de 2019, 2.383, tras la caída de 2020). No se hizo la conciliación con la Gran Encuesta Integrada de Hogares del DANE.
7. **Horas faltantes en otros países.** PAN no tiene `avh`; CRI antes de 1987, URY y DOM antes de 1990, ECU antes de 1995, MYS y TUR antes de 1970 tampoco: su `CONTAB_aporte_horas` es `null` y el cierre de la identidad es distinto de cero (hasta 1,4 puntos por año). Las comparaciones de PTF entre países usan la PTF publicada, no el residuo propio.
8. **Niveles a PPA frente a crecimiento real.** `cgdpo` y `ctfp` (PPA corrientes) varían con precios relativos y se basan en PPA observados solo en 1970, 1975, 1980, 2005, 2011, 2017 y 2021 para Colombia (`i_cig`); 1981-2004 es interpolación y 2022-2023 extrapolación. No deben usarse para tasas de crecimiento; para eso `rgdpna`. Argentina tiene 22 años atípicos (`PWT_i_outlier`): no usar su nivel de `cgdpo`/`ctfp`.
9. **Cortes de método entre versiones.** PWT 11.0 (oct-2025) cambió la base de precios de 2017 a 2021, revisó las cuentas nacionales y la participación laboral, y reemplazó datos de escolaridad (documento «What is new in PWT 11.0»). Los números de esta nota no son comparables con los de PWT 10.01 ni con estudios que usen versiones anteriores; la tabla 4 muestra el cambio en la PTF de Colombia. 2022-2023 son los años más sujetos a revisión.
10. **Maddison: fuentes no documentadas.** La hoja «Sources» del MPD 2023 solo cita para Colombia 1800-1870 (Prados de la Escosura 2009), 1870-1923 (Bertola y Ocampo 2012) y 2008-2022 (Total Economy Database o ONU); para 1924-2007 no dice la fuente. En 1950-1990 los valores son enteros y desde 1991 traen decimales (señal de otra fuente o método). La serie de PIB por habitante de largo plazo antes de 1950 es esporádica; el MPD de Colombia se usa para contexto, no para calibrar choques anuales.
11. **Población.** PWT (ONU) y Maddison difieren (Colombia 1950: 11,26 frente a 11,59 millones); el PIB por habitante de PWT y de Maddison difiere por eso y por el nivel de PIB. No se conciliaron con las proyecciones del DANE.
12. **Pre-1970.** La base de la ONU de la que sale PWT cubre de forma completa desde 1970; la fuente de 1950-1969 no está detallada en el archivo. El crecimiento anual de 1961-1970 difiere del WDI hasta 2,6 puntos en un año (1965), aunque los promedios por década coinciden: use los datos de los sesenta con cautela.
13. **FRED.** Solo 4 de las 9 variables pedidas (`rgdpna`, `rtfpna`, `labsh` y `avh`) y la de apoyo `rnna` se pudieron verificar contra FRED; los ID de `rkna`, `emp`, `hc`, `ctfp` y `cgdpo` no se descubrieron (el autor tuvo ocho intentos con 404 y el presupuesto de búsquedas web se agotó; el verificador D2 repitió el intento sin éxito). FRED no tiene `avh` de PAN ni de DOM. No afecta a los datos: se tomaron del archivo original.

## Fuentes

1. Feenstra, R. C., Inklaar, R. y Timmer, M. P. (2015). «The Next Generation of the Penn World Table». *American Economic Review* 105(10): 3150-3182. https://doi.org/10.1257/aer.20130954
2. Penn World Table 11.0 (7-oct-2025), Groningen Growth and Development Centre. Página https://www.rug.nl/ggdc/productivity/pwt/ ; archivo Excel https://dataverse.nl/api/access/datafile/554105 ; «Labor detail» https://dataverse.nl/api/access/datafile/554028 ; doi 10.34894/FABVLR. CC BY 4.0.
3. Inklaar, R. y Gräler, K. (oct-2025). «What is new in PWT 11.0?». https://dataverse.nl/api/access/datafile/554031 ; y «User Guide to PWT 11.0 data files» https://dataverse.nl/api/access/datafile/554025.
4. Penn World Table 10.01 (23-ene-2023). Excel https://dataverse.nl/api/access/datafile/354095 ; doi 10.34894/QT5BCC.
5. Bolt, J. y van Zanden, J. L. (2024). «Maddison-style estimates of the evolution of the world economy: A new 2023 update». *Journal of Economic Surveys*, 1-41. https://doi.org/10.1111/joes.12618 ; datos https://dataverse.nl/api/access/datafile/421302 ; doi 10.34894/INZBF2. CC BY 4.0.
6. FRED, Federal Reserve Bank of St. Louis: https://fred.stlouisfed.org/graph/fredgraph.csv?id=RGDPNACOA666NRUG , `RTFPNACOA632NRUG` y `LABSHPCOA156NRUG` (espejo de PWT; consultado el 2026-12-05).
7. D1, Banco Mundial WDI/WGI: `datos/wdi_wgi.json` y `datos/wdi_wgi.md` de este repositorio (pares y regla de periodos de gobierno).

## Verificación

**Verificador:** verif-D2 · **Fecha:** 2026-12-05 · **Veredicto general: el JSON es fiel a la fuente; no hubo cifras que corregir** (confianza alta). `datos/pwt_maddison.json` sigue parseando (UTF-8 sin BOM, LF, sin claves repetidas, sin `NaN`).

### Método

1. **Se volvió a descargar la fuente original** desde dataverse.nl: `pwt110.xlsx` (554105), `pwt110_labor_detail.dta` (554028), `mpd2023_web.xlsx` (421302) y `pwt1001.xlsx` (354095). Las sumas SHA-256 de PWT 11.0, Labor detail y Maddison son idénticas a las de la descarga del autor (la fuente no cambió). Se leyeron con lectores propios (zip+XML y Stata 118) escritos por el verificador, no con los del autor. Además, FRED (`fredgraph.csv`) como segunda fuente independiente.
2. **15 valores escogidos** (tabla siguiente): las nueve variables pedidas de PWT 11.0 (10 valores), 1 de Labor detail, 2 de Maddison y 2 de la contabilidad recalculada; 11 de los 14 países; años de 1970-1975 (extremo inicial) y de 2018-2023 (extremo final).
3. **Comparación exhaustiva, no solo muestral:** cada valor no nulo del JSON frente a la fuente, en los 14 países y todos los años, y al revés (que no falte ningún dato que la fuente sí trae). Resultado: **0 diferencias** en unos 28.700 valores: las 11 series directas de PWT 11.0 (10.765), las 3 de Labor detail (3.044), `i_outlier` (1.026), las 3 derivadas de PWT (3.078), las 4 de Maddison (3.223), las 8 series `CONTAB_*` anuales recalculadas desde cero con la fórmula de la nota (7.302) y las 24 series por periodo (décadas, gobiernos, PWT 10.01, α = 1/3 y `rnna`; 288 valores) recalculadas. Tolerancia: medio dígito del redondeo del JSON (6 decimales los índices, 3 los niveles en millones, 2 las horas, 4 los aportes y las razones).
4. **FRED:** 4.736 observaciones (`rgdpna`, `rtfpna`, `labsh` y `rnna` de los 14 países; `avh` de 12, pues FRED no tiene PAN ni DOM) coinciden con el xlsx con diferencia relativa 0 y con el JSON dentro del redondeo.

### Tabla de los 15 valores

Columnas: valor del JSON | archivo (ruta dentro de `datos/pwt_maddison.json`, `series › serie › anual › país › año`) | fuente original (descarga del 5-dic-2026) | veredicto.

| # | valor en el JSON | archivo | fuente (valor leído) | veredicto |
|---|---:|---|---|---|
| 1 | 128314.898 | `PWT_rgdpna › COL › 1970` (millones de US$ de 2021) | PWT 11.0 xlsx, hoja `Data`, `rgdpna` = 128314.8984; FRED `RGDPNACOA666NRUG` = 128314.8984 | correcto |
| 2 | 906207.25 | `PWT_rgdpna › COL › 2023` | xlsx `rgdpna` = 906207.25; FRED = 906207.25 | correcto |
| 3 | 0.13838 | `PWT_rkna › MEX › 1970` (índice, 2021 = 1) | xlsx `rkna` = 0.138380 | correcto |
| 4 | 12.053922 | `PWT_emp › KOR › 1975` (millones de personas) | xlsx `emp` = 12.053922 | correcto |
| 5 | 2069.44 | `PWT_avh › COL › 2020` (horas por persona al año) | xlsx `avh` = 2069.44; FRED `AVHWPECOA065NRUG` = 2069.44 | correcto (el mínimo de la pandemia es real, no un error) |
| 6 | 1.027607 | `PWT_rtfpna › CHL › 1972` (índice, 2021 = 1) | xlsx `rtfpna` = 1.0276068; FRED `RTFPNACLA632NRUG` = 1.0276068 | correcto |
| 7 | 0.77315 | `PWT_ctfp › URY › 2023` (EE. UU. = 1) | xlsx `ctfp` = 0.773150 | correcto |
| 8 | 0.518644 | `PWT_labsh › PAN › 1971` (fracción, no %) | xlsx `labsh` = 0.5186437; FRED `LABSHPPAA156NRUG` = 0.5186437 | correcto |
| 9 | 1066918.0 | `PWT_cgdpo › MYS › 2023` (millones de US$ de 2021, PPA) | xlsx `cgdpo` = 1066918.0 | correcto |
| 10 | 2.794589 | `PWT_hc › PER › 2023` (índice) | xlsx `hc` = 2.7945890 | correcto |
| 11 | 9.4506 | `PWT_yr_sch › ECU › 2023` (años) | Labor detail (.dta) `yr_sch` = 9.4506330 | correcto |
| 12 | 4398.0 | `MPD_gdppc › TUR › 1970` (US$ de 2011, PPA) | Maddison 2023, hoja `Full data` = 4398 y hoja `GDPpc` (formato ancho) = 4398 | correcto |
| 13 | 41320.9 | `MPD_gdppc › KOR › 2022` | `Full data` = 41320.8978; `GDPpc` = 41320.8978 | correcto (redondeo a 2 decimales) |
| 14 | 4.336 | `CONTAB_aporte_capital › BRA › 1971` (puntos log × 100) | recalculado desde PWT 11.0: α·Δln `rkna` con α = 1 − promedio de `labsh` = 4.33597 | correcto |
| 15 | 0.4743 | `CONTAB_COL_GOBIERNO_PTF › 2018-2022` (promedio de 2019-2022) | recalculado: media de Δln `rtfpna` 2019-2022 = 0.474306 | correcto |

Otros valores revisados a mano contra la fuente: `PWT_hc` y `PWT_yr_sch` de Colombia en 1950, 1980, 2010 y 2023 (la fórmula de `hc` de la nota reproduce el dato a 5 decimales); `MPD_gdppc_COL_largo` en 1800 (942 = 942); `CONTAB_aporte_ptf › COL › 2020` = +2,779 (recalculado: 2,77903; la PTF sube en 2020 porque las horas caen 13 % y el PIB solo 7 %: es el residuo de PWT, no un error de captura).

### Búsqueda de errores de unidad, escala, año, país y series vacías

| Riesgo | Cómo se comprobó | Resultado |
|---|---|---|
| % frente a fracción | `labsh` y `CONTAB_alfa` entre 0 y 1; `PWT_cgdpo_pc_rel_EEUU` y `MPD_gdppc_rel_EEUU` son razones (0,225), y la nota los muestra en % solo en la tabla 8, con el rótulo «%» | sin error |
| Índice frente a nivel | `rkna`, `rtfpna` (2021 = 1) y `ctfp` (EE. UU. = 1) según la hoja `Legend` de PWT 11.0; `hc` ≥ 1 | sin error |
| Escala (millones, miles) | `Legend`: `pop`, `emp` y `rgdpna`/`cgdpo`/`rnna` en millones; Maddison `pop` en miles (hoja `Notes`) y `gdppc` en dólares de 2011 | sin error; `PWT_pop` COL 1950 = 11,26 millones y `MPD_pop` = 11.591,658 miles, coherentes |
| Moneda y año de precios | PWT 11.0 = US$ de 2021 (corte de 2017 en 10.01 comprobado en el documento «What is new»); Maddison = US$ de 2011; ninguna etiqueta de PWT 11.0 dice 2017 | sin error |
| Años corridos | cruce por país y año con la fuente; contabilidad: cambio de t−1 a t asignado a t (reproduce el Δln `rtfpna` publicado con error ≤ 1,6e-5); gobiernos A+1 a B, igual que D1 (`wdi_wgi.json`, mismos 14 periodos) | sin error |
| Países confundidos | clave `countrycode` ISO3 de la fuente; los 14 códigos corresponden a Colombia, Chile, Perú, México, Brasil, Costa Rica, Uruguay, Argentina, Ecuador, Panamá, República Dominicana, Corea, Malasia y Turquía, y son los mismos 13 pares de D1 | sin error |
| Series vacías | recuento de no nulos por serie y país: solo `PWT_avh` y `CONTAB_aporte_horas` de PAN están vacías, y la nota lo declara (PAN no publica `avh`) | sin error |
| Códigos de las banderas | las etiquetas de valor del `.dta` coinciden con la leyenda del JSON: `i_labsh2` (0 supuesta, 1 observada, 2 extrapolada con ingreso mixto), `i_emp` (0, 1-7, 11-13) y `source` (BL, CSL, «UN-extrapolation» = UIS de la UNESCO en URY, ECU, KOR y MYS) | sin error |
| Cobertura y cifras de la nota | las 54 filas de la tabla de series, las tablas 1 a 9 (unas 800 celdas, incluidas medianas y posiciones), la validación de la fórmula por país, la tabla 9 con WDI de D1 y todas las cifras sueltas (`avh`, `hc`, `ctfp`, α, desviación 1,65, autocorrelación 0,16, 22 años atípicos de ARG, fuentes de `i_cig`, fuente de Maddison) | coinciden, salvo los ajustes de texto siguientes |

### Correcciones hechas

Ninguna cifra del JSON cambió. Se corrigieron seis puntos de texto (el JSON se tocó solo en la nota de una serie y vuelve a parsear):

| Dónde | Antes | Después | Por qué |
|---|---|---|---|
| `pwt_maddison.json` · `CONTAB_dlnPIB` · `notas` | «Primer año posible: 1955 en casi todos los países (el capital empieza en 1954); 1970 en PAN.» | «1955 en 9 de los 14 países (COL, PER, MEX, BRA, CRI, URY, ARG, ECU y TUR); 1956 en CHL y DOM, 1958 en KOR, 1960 en MYS y 1970 en PAN.» | Los datos ya eran así; la frase «casi todos» ocultaba que 5 países empiezan después |
| Nota · hechos de la tabla 1 | «El aporte del capital es relativamente estable (entre 1,80 y 2,95 por década desde 1960)» | se aclara que es para décadas completas y que 2020-2023 fue 1,20 | 1,20 queda fuera del rango citado |
| Nota · hechos de las tablas 5-7 | «los años ochenta fueron la excepción (1,14 frente a 0,76)» | los años ochenta y 2020-2023 (1,48 frente a 1,16) | 2020-2023 también está por encima de la mediana de los pares |
| Nota · hechos de las tablas 5-7 | «en los noventa fue de las más bajas» (PTF) | «quedó por debajo de la mediana, en el puesto 9 de 14» | Cinco pares quedan por debajo; «de las más bajas» exageraba |
| Nota · tabla 9 | «coinciden dentro de 0,06 puntos» (WDI frente a PWT) | «dentro de 0,07» | La diferencia de 1970-1979 es 3,34 − 3,27 = 0,07 |
| Nota · «Descarga» y problema 13 (FRED) | 3 de 9 variables verificables en FRED | 4 de 9 más `rnna`: se hallaron los ID de `avh` y `rnna`, y coinciden | Antes se decía que `avh` no tenía ID en FRED |

### No verificado

- Los 5 ID de FRED que faltan (`rkna`, `emp`, `hc`, `ctfp`, `cgdpo`): sin búsqueda web no hay segunda fuente para esas variables; sí coinciden con el xlsx y con Labor detail, que es la fuente primaria.
- No se leyó el documento «Capital Services in PWT 9.1» (la nota ya lo declara) ni se cotejó `emp`/`avh` con la GEIH del DANE.
- Las lecturas causales (por qué PWT cae más que Maddison entre 1980 y 2000; el peso de las rentas de recursos en α alto) son del analista; los datos las permiten pero no las prueban.
- El PDF «What is new in PWT 11.0» se leyó con un extractor de texto improvisado (la fuente del PDF viene cifrada por la fuente tipográfica): se confirmaron el cambio de 2017 a 2021, la ampliación hasta 2023, los datos de la UNESCO (UIS) y el cambio de método de la participación laboral; el resto del documento no se revisó.
