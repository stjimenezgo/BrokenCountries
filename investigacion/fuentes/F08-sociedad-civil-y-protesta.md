# F08 · Sociedad civil, protesta, sindicatos, gremios y movimientos étnicos y campesinos

> Etiqueta `fuente-F08` · módulo `sociedad` · 5-dic-2026 · catálogo: `datos/catalogo/F08.json` (57 entradas) · rama `contrafactuales-pnd`
>
> Cuando se escribió esta nota no existía ninguna nota en `datos/*.md` (la fase 1 no había dejado nada ahí); no se referencia nada de esa carpeta. Las cifras de esta nota se leyeron en las fuentes durante la sesión; las que no, van marcadas «pendiente». El presupuesto de búsquedas web se agotó a mitad del trabajo: lo que sigue sin explorar está en la sección «Qué falta».

## 1. Qué existe

**Protesta y conflicto social.** Hay una fuente de primer orden y varias que la complementan sin reemplazarla:

- La **Base de Datos de Luchas Sociales (BDLS) del Cinep** cubre 1975-2019 con prensa. Hoy solo se publican agregados por periodo quinquenal (tableros con descarga CSV); los microdatos con municipio y fecha se piden al Cinep. Suman 23.325 luchas entre 1975 y 2015.
- **ACLED** cubre Colombia desde enero de 2018. **Mass Mobilization** trae apenas 141 eventos colombianos en 31 años y **NAVCO** tiene 3 campañas colombianas: sirven de comparador, no de calibración.
- El **Banco de Datos de Derechos Humanos y Violencia Política** (Cinep y Justicia y Paz, revista *Noche y Niebla*, base SIVeL) es público desde el año 2000 y registra 813 casos en 2024.

**Sindicatos.** La **Escuela Nacional Sindical (ENS)** lleva dos sistemas:

- **SINDERH** (violencia antisindical): 14.771 violaciones y 3.166 homicidios entre 1973 y agosto de 2018.
- **SISLAB** (censo sindical desde 1990): reportes públicos semestrales de 2007 a 2020.

**ILOSTAT** completa con densidad sindical (2008-2019), cobertura de negociación (2008-2016, con quiebre), huelgas (1978-1994 y 2002-2008) y el índice ODS 8.8.2 (2015-2024). HRDAG mide cuánto falta en los conteos: hasta 30% de los homicidios de sindicalistas de 1999-2008 estaban fuera de todas las bases.

**Violencia contra líderes sociales.**

- **CNMH-SIEVCAC** (datos.gov.co) trae 184.942 víctimas de asesinato selectivo desde 1944, con municipio DANE y año, y etiqueta de sindicalista, líder comunitario, campesino, indígena, periodista, concejal y miembro de comunidad religiosa.
- **Indepaz** da 2016-2025 (109 asesinatos en 2016, 252 en 2020, 187 en 2025). **Somos Defensores** y la **Defensoría** dan informes sin base descargable.

**Paros de 2019 y 2021.** Los paros se ven en ACLED (desde 2018), en Carnegie y en la BDLS (que termina en 2019). Para el de 2021 hay informes de ONG (Indepaz y Temblores: 75 homicidios, 1.832 detenciones arbitrarias, entre el 28-abr y el 28-jun). Para el de 2019 no encontré un informe consolidado verificable.

**Organizaciones civiles y capital social.**

- **RUES** (Confecámaras, datos.gov.co) cuenta las entidades sin ánimo de lucro (ESAL) desde 1996.
- El **CONPES 3955** (2018) da 63.833 organizaciones de acción comunal y 6.498.321 afiliados.
- La **DIAN** publica las ESAL del régimen tributario especial (2018-2022).
- La **Encuesta de Cultura Política** (DANE, 2023) da el capital social: solo 18,7% encuentra fácil organizarse.

**Movimientos étnicos y campesinos.** Hay foto de 2020 de los resguardos (966 filas, 1,22 millones de personas proyectadas), población afro oficial de 2018 (4.671.160), portales de ONIC y ANZORC sin series, y el marco de la consulta previa (SU-039 de 1997; Decreto 2353 de 2019). No encontré cifras de consultas por año.

**Gremios.** Hay series de entrada (precio, área y producción del café desde 1913/14 en la FNC; ganadería en Fedegán). El peso político del gremio no se mide con ellas; la BDLS cuenta sus paros (convocante «gremial»: de 39 a 162 luchas por periodo).

**Estudios con parámetros.** Prem et al. (asesinato de líderes tras el cese de las FARC), Albarracín et al. (orden político local; datos de replicación abiertos) y HRDAG (subregistro). Los parámetros de efecto de la protesta en otros países (Madestam et al., Acemoglu et al.) quedan «pendiente».

## 2. Columna vertebral del módulo (6 fuentes)

| # | Fuente | Qué aporta al módulo |
|---|---|---|
| 1 | **BDLS del Cinep** (`cinep-bdls-luchas-sociales`) | Ritmo, repertorio, motivos, convocantes y adversarios de la protesta, 1975-2019. Es el objetivo de calibración principal |
| 2 | **ENS: SINDERH y SISLAB** (`ens-sinderh-violencia-antisindical`, `ens-sislab-censo-sindical`) | Costo de organizarse (homicidios antisindicales por año) y tamaño del movimiento (6.082 sindicatos y 1.086.113 afiliados en 2018) |
| 3 | **CNMH-SIEVCAC, asesinatos selectivos** (`cnmh-sievcac-asesinatos-selectivos`) | Panel municipal 1970-2026 de violencia contra líderes por tipo de población; acopla sociedad con territorio |
| 4 | **ILOSTAT** (`ilostat-densidad-sindical`, `ilostat-huelgas`, `ilostat-cobertura-negociacion-colectiva`) | Densidad sindical (3,4% a 6,5%) y huelgas formales (283 en 1990, 3 en 2008): validación del declive laboral organizado |
| 5 | **RUES + CONPES 3955** (`rues-esal-confecamaras`, `conpes-3955-accion-comunal`) | Tejido organizativo: 5.000 a 8.000 ESAL nuevas por año y 63.833 organizaciones de acción comunal |
| 6 | **Prem et al. y Albarracín et al.** (`prem-et-al-matanza-lideres-sociales`, `albarracin-et-al-lideres-sociales-orden-local`) | Los únicos parámetros colombianos hallados para el vínculo entre vacío de control armado y violencia contra líderes |

De apoyo: **V-Dem** (índice de sociedad civil 1789-2025), **ACLED** (2018+), **Indepaz** (2016+), **Indepaz y Temblores** (paro de 2021), **LAPOP** y **ECP-DANE** (participación individual).

## 3. Tabla de fuentes

Acceso: A = abierto, R = registro gratuito, S = solicitud. Calidad: alta, media, baja. «Uso» sigue la tipología del encargo.

### A. Protesta y conflicto social

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| BDLS del Cinep (tableros por periodo) | evento agregado por periodo y departamento; 1975-2019 (microdatos por solicitud) | A / S | calibración, validación, entrada | alta |
| Cinep, informe especial 2013 | nacional-anual 2013: 1.027 luchas, 22 periódicos | A | calibración | alta |
| Cinep, *Cuando la copa se rebosa* (muestra) | estudio 1975-2015; solo índice e introducción | A | estructura, validación | alta |
| Cinep, SIG (archivo de prensa 1979-, SIEDN 2012-) y Datapaz | portales; Datapaz exige cuenta | S | validación, estructura | media |
| Noche y Niebla / SIVeL | caso de violencia política; público desde 2000 (48.187 casos en el sitio) | A | validación, calibración | media |
| ACLED Colombia | evento georreferenciado; 2018-2026 | R | validación, entrada | alta |
| GDELT | evento de prensa mundial; 1979-2026 (v1 hasta 2013, v2 desde 2015) | A | entrada, validación | baja |
| Mass Mobilization (Clark y Regan) | 141 eventos de Colombia, 1990-2020 | A | validación | baja |
| NAVCO 1.3 y 2.1 | campaña; 3 de Colombia; 622 campañas mundiales | A | parámetro | media |
| Carnegie Global Protest Tracker | protesta significativa; 2017-2026; sin descarga | A | validación | media |
| CIVICUS Monitor, Colombia | calificación anual 2018-2025: «reprimido» los ocho años (la vigente figura «bajo revisión») | A | validación | media |

### B. Sindicatos y violencia antisindical

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| ENS SINDERH | hecho violatorio; 1971-2022 | S (informes A) | calibración, validación, parámetro | alta |
| ENS SISLAB (censo sindical) | sindicato y afiliados; reportes 2007-2020 (censo desde 1990) | A | calibración, validación | alta |
| HRDAG (Guzmán, Guberek, Price) | nacional-anual 1999-2008, estimado por sistemas múltiples | A | parámetro, validación | alta |
| Comisión de la Verdad, Caso Sindicalismo | informe 1971-2022 | A | estructura, validación | alta |
| ILOSTAT densidad sindical | nacional-anual 2008-2019 | A | calibración, validación | media |
| ILOSTAT cobertura de negociación | nacional-anual 2008-2016 con quiebre en 2013 | A | calibración | baja |
| ILOSTAT huelgas | nacional-anual 1978-1994 y 2002-2008 | A | calibración, validación | media |
| ILOSTAT ODS 8.8.2 | nacional-anual 2015-2024 | A | validación | media |
| MinTrabajo, sanciones por violar la asociación sindical | 37 filas por dirección territorial; sin año | A | validación | media |
| OCDE, *Labour Market and Social Policies: Colombia* 2022 y 2024 | informe; no se pudo abrir (403) | A | estructura, parámetro | alta |
| ANDI, informe de relaciones laborales colectivas 2023 | informe del gremio; series en gráficas | A | validación, estructura | media |

### C. Violencia contra líderes y paros de 2019 y 2021

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| CNMH-SIEVCAC, asesinatos selectivos | víctima con municipio y año; 1944-2026 | A | calibración, validación | media |
| CNMH, iniciativas de memoria | 166 organizaciones acompañadas | A | estructura | baja |
| Unidad de Víctimas, RUV (cifras municipales) | municipio-hecho; solo año en curso en datos.gov.co | A | calibración | media |
| Indepaz, líderes asesinados | nacional-anual 2016-2025 | A | calibración, validación | media |
| Somos Defensores (informes) | nacional-anual; sin base descargable | A | calibración, validación | media |
| Defensoría, alertas tempranas | alerta por municipio; no se leyó | A | validación, estructura | media |
| Indepaz y Temblores, cifras del Paro 2021 | 28-abr a 28-jun-2021 | A | validación, calibración | media |
| Temblores, Indepaz y PAIIS, informe a la CIDH | 28-abr a 31-may-2021 | A | estructura | media |
| Temblores, *Bolillo, Dios y Patria* | violencia policial; 2017-2019 | A | estructura | media |
| De-Arteaga y Boecking | homicidios de líderes de JAC 2012-2017 (Fiscalía) | A | validación | media |

### D. Organizaciones civiles y capital social

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| RUES-ESAL (Confecámaras, datos.gov.co) | matrícula; 1996-2026; 9.466.228 filas | A | calibración, validación | media |
| DANE, ESALES 2016-2017 | microdatos de un corte | R | calibración | media |
| DIAN, ESAL del régimen tributario especial | 106.643 en 2018 a 45.175 en 2022 | A | calibración | media |
| CONPES 3955 (acción comunal) | nacional; 63.833 organizaciones y 6.498.321 afiliados (nov-2018) | A | calibración, estructura | alta |
| ECP del DANE | individuo; bienal, 2023: 64.770 personas | A | calibración, validación | alta |
| LAPOP Barómetro de las Américas | individuo; 2004-2023 | A | calibración, validación | alta |
| Latinobarómetro; Encuesta Mundial de Valores | individuo; olas de Colombia sin confirmar | R / A | calibración | media / alta |
| V-Dem v16 (sociedad civil) | nacional-anual 1789-2025 | A | calibración, validación, entrada | media |

### E. Movimientos étnicos y campesinos

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| MinInterior, resguardos indígenas 2020 | 966 filas resguardo-municipio; un corte | A | calibración | media |
| ANT, datos abiertos de territorios étnicos | polígono de resguardo y consejo comunitario; sin comprobar fechas | A | calibración, estructura | media |
| DANE, autorreconocimiento étnico (Censo 2018) | persona; 2005-2018; afro oficial 4.671.160 | A | calibración | alta |
| MinInterior, consulta previa; SU-039 de 1997 | estructura institucional; sin cifras | A | estructura | media / alta |
| ONIC; ANZORC | portales del actor; sin series | A | estructura | media |
| Romero y Saavedra, titulación comunal | polígono de título y deforestación | A | parámetro | media |

### F. Gremios

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| FNC, precios, área y producción del café | diario a anual, 1913-2026 | A | entrada, calibración | alta |
| Fedegán, cifras de referencia | nacional por sector; inicio sin verificar | A | entrada, calibración | media |
| SAC | portal; sin series verificadas | A | estructura | media |

### G. Estudios con parámetros

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| Prem, Rivera, Romero, Vargas (QJPS 2022; HiCN WP 289) | municipio-semestre, 1.069 municipios | A | parámetro, validación | alta |
| Albarracín, Milanese, Valencia, Wolff (International Interactions 2023) | municipio; 1.123 (270 con algún asesinato); datos CC0 | A | parámetro, validación | alta |
| Madestam et al. (QJE 2013); Acemoglu, Hassan, Tahoun (RFS 2018) | otros países; coeficientes sin extraer | A | parámetro | alta |

## 4. Cómo se usaría cada fuente clave

### 4.1 BDLS del Cinep: calibración principal y validación fuera de muestra

Número de luchas por periodo (promedio anual entre paréntesis): 3.015 (503), 2.382 (476), 2.418 (484), 1.808 (362), 2.480 (496), 2.696 (539), 3.839 (768), 4.687 (937) y 2.775 (694 en 4 años).

- **Calibración.** Fijar la frecuencia trimestral de luchas por tipo: de 91 a 234 por trimestre según la época. El modelo actual trata los paros como un choque aleatorio en la aprobación; con la BDLS pasan a tener un proceso con memoria, con sus motivos y su repertorio.
- **Repertorio.** El «paro» baja de 41% del total (1975-1980) a 11% (2011-2015); la «movilización» sube de 27% a 55%; el bloqueo de vías se multiplica por 9 y la «invasión» llega a su pico en 1981-1985 (638), cae a 127 en 1991-1995 y a 27 en 1996-2000 (437 en 1975-1980). Es un cambio estructural que el módulo debe reproducir, no un ruido.
- **Motivos (disparadores).**
  - «Incumplimiento de pactos» (de 309 a 723 por periodo) es el vínculo directo entre metas de un plan sin cumplir y movilización: sirve de parámetro para el mecanismo `ejecucion` → protesta.
  - «Tierra y vivienda» llega a 31% en 1981-1985 y cae a 3% en 1996-2000.
  - Los pliegos laborales caen 83% entre 1975-1980 y 2001-2005.
  - «Derechos» sube con el conflicto armado (821 y 870 en 2001-2010).
- **Escala.** Entre 45% (1991-1995) y 77% (2011-2015) de las luchas son submunicipales (barrio, vereda, comunidad) y solo 5% a 10% son nacionales: el territorio relevante es el municipio, como ya indica el diagnóstico.
- **Convocantes.** Sindicales: de 29% a 13% del total. Gremiales: pico de 162 en 1996-2000. Campesinas: pico de 166 en 1986-1990. Étnicas: de 56 a 20-65 por periodo. Sin información: de 30% a 44%.
- **Adversarios.** Los grupos armados como adversario llegan a 664 (25%) en 2001-2005 y bajan a 70 en 2016-2019: la protesta también mide el control armado del territorio.
- **Validación.** Calibrar con 1975-2000 y comprobar fuera de muestra que se reproduce la subida de la movilización y la caída del paro en 2001-2019.
- **Cautela.** El tablero no trae año, mes ni municipio: la serie anual exacta y el vínculo municipal exigen microdatos al SIG. La base mide visibilidad en prensa.

### 4.2 ENS (SINDERH y SISLAB): costo de organizarse y tamaño del movimiento

- **Calibración del costo.** Homicidios de sindicalistas: 237 (1995), 275 (1996) y 182 (1997), según la Comisión de la Verdad con SINDERH; 3.166 homicidios entre 1973 y agosto de 2018; 12.078 personas y 15.481 hechos entre 1971 y 2022.
- **Parámetro de subregistro.** HRDAG estimó 1.674 homicidios en 1999-2008 (IC 95%: 1.503 a 1.845) y hasta 30% de subregistro en algunos lugares y periodos. La serie observada es un piso.
- **Validación del tamaño.** SISLAB: 6.082 sindicatos y 1.086.113 afiliados en 2018; 6.580 y 1.103.543 en 2020. La OIT da 4,7% de los empleados en 2019. Los reportes 2007-2017 permiten ver la trayectoria (2.768 sindicatos y 831.047 afiliados «a 2005» en el primero; 5.523 y 1.028.764 en 2017); antes de 2005 solo hay censo interno.
- **Mecanismo propuesto.** La entrada y la permanencia en un sindicato disminuyen con la violencia local; la violencia se desplaza hacia el sector (educación, salud, palma). El módulo puede calibrar cuánto de la caída de la densidad se explica por violencia y cuánto por informalidad y cambio estructural. El marco (violencia y reestructuración del Estado) está en el informe de la Comisión de la Verdad.

### 4.3 CNMH-SIEVCAC: panel municipal de violencia contra el tejido social

- **Qué da.** Víctimas de asesinato selectivo por municipio (1.105 municipios con registros desde 1970) y año, con la etiqueta de población vulnerable: 1.406 sindicalistas (pico de 114 en 2001), 4.194 líderes comunitarios, campesinos, indígenas, cívicos y defensores, 217 periodistas, 3.247 militantes políticos y 945 concejales (datos de la tabla completa).
- **Uso.** Alimentar el acoplamiento sociedad-territorio donde las demás fuentes no llegan: 1970-1990 a escala municipal. La curva total (1.440 en 1985; 6.693 en 1995; 16.159 en 2002; 460 en 2025) sirve de validación del conflicto armado.
- **Cautela.** El 88% de los registros no trae etiqueta de población. Cuenta menos que la ENS (1.406 sindicalistas entre 1970 y 2026, contra 3.166 homicidios de la ENS entre 1973 y 2018), porque solo incluye lo que el CNMH liga al conflicto. Tratarlo como piso de lo clasificable, no como la serie de la ENS.

### 4.4 ILOSTAT: validación del declive del trabajo organizado

- Densidad: 3,4% (2009) a 6,5% (2013) y 4,7% (2019). El salto de 2012 a 2013 es de método.
- Huelgas formales: 283 (1990), 638 (1992), 35 (2002) y 3 (2008). La caída coincide con la de los pliegos laborales en la BDLS (347 a 59) y con el pico de violencia antisindical.
- Cobertura de negociación: 0,7% a 1,1% (2008-2012) y 10,7% a 15,7% (2013-2016): incoherente con 5% de afiliación; usar solo como cota.
- ODS 8.8.2: de 4,1 (2015) a 6,3 (2023), donde más alto es peor.

### 4.5 RUES, CONPES 3955 y DIAN: tejido organizativo como capital social

- **ESAL.** De 5.000 a 8.000 matrículas nuevas por año de las siete formas jurídicas tomadas (1998-2025). Hay 170.561 activas de 203.084. Antes de 1996 casi no hay datos (123 matrículas en 1971-1995).
- **Acción comunal.** 63.833 organizaciones y 6.498.321 afiliados (más de 13% de la población) en noviembre de 2018. En el RUES solo hay 418 juntas: las juntas no se registran en cámaras, así que el RUES subestima este tejido.
- **Régimen tributario especial (DIAN).** Cae 58% entre 2018 y 2022.
- **Uso.** Fijar el *stock* inicial de capital social organizado en el año base y su tasa de creación; validar con la ECP (18,7% encuentra fácil organizarse) y LAPOP.

### 4.6 Prem et al. y Albarracín et al.: parámetros del vínculo con el territorio

- **Prem et al.** Tras el cese al fuego de las FARC (2014), en zonas antes dominadas por ellas, una desviación estándar de exposición a otros grupos armados (0,325) sube 0,11 los líderes asesinados por 100.000 habitantes (coeficiente 0,348; duplica el promedio previo; significativo al 5%). La probabilidad de que haya al menos un asesinato sube 1,7 puntos porcentuales (80%; significativo al 10%). En la muestra, 2,1% de los municipios tiene un asesinato por semestre (WP 289, Tablas 2 y 4).
- **Albarracín et al.** Más asesinatos de líderes donde hay fragmentación partidista intermedia, baja participación y más voto de izquierda. Los datos CC0 permiten reproducir los modelos (script R incluido).
- **Uso.** Parámetro de salida del módulo de territorio hacia sociedad: un vacío de control produce violencia selectiva contra líderes y desmoviliza.

### 4.7 Otras fuentes, uso breve

- **V-Dem (`v2x_cspart`).** Colombia: 0,42 (1970), 0,58 (1990), 0,72 (1995), 0,84 (2015), 0,75 (2020). Entrada de largo plazo y validación de tendencia; mide libertad formal, no seguridad de los líderes.
- **ACLED, Carnegie, CIVICUS, Indepaz y Temblores.** Validan los paros de 2019 y 2021; el de 2021 deja 75 homicidios y 1.832 detenciones arbitrarias según las ONG (el conteo oficial es menor y no se verificó).
- **NAVCO.** Éxito de campañas no violentas: 46,9% (150 de 320); violentas: 23,2% (70 de 302), calculado sobre la lista NAVCO 1.3 (1900-2019). Parámetro de probabilidad de éxito de un movimiento.
- **FNC.** Precio del café como entrada: el gremio cafetero moviliza cuando cae el ingreso. Verificar la relación con los paros cafeteros en la BDLS (convocante gremial, 1996-2000).
- **LAPOP y ECP.** Calibrar qué porción de la población protesta y qué porción participa en organizaciones.

## 5. Qué falta

- **Microdatos de la BDLS** con municipio y fecha, y la BDLS 2020-2026 (sin ella el paro de 2021 solo se ve en ACLED y en las ONG). Se piden al SIG del Cinep.
- **Serie de afiliación sindical 1970-2007.** Los reportes SISLAB empiezan en 2007 y la OIT en 2008. Existe el censo interno de la ENS (desde 1990) y literatura histórica, sin verificar.
- **Microdatos de SINDERH** y su desglose por municipio; la ENS los entrega por solicitud.
- **ESAL antes de 1996** y serie anual de afiliados a juntas de acción comunal.
- **Consultas previas por año** (el Ministerio no publica serie en lo que encontré).
- **Gremios como grupo de presión.** No hay registro de cabildeo en Colombia. Los aportes de campaña (Cuentas Claras, CNE) pertenecen al módulo `politica`; pendiente cruzar.
- **Paro de 2019.** Sin informe consolidado verificado; lo que hay son ACLED, Carnegie y la BDLS hasta 2019. Para 2021 falta el conteo final de la Fiscalía y la Defensoría.
- **Parámetros colombianos de efecto.** No hallé una elasticidad estimada de la protesta sobre la aprobación o sobre las políticas, ni del efecto de la violencia sobre la afiliación. Los de Madestam et al. y Acemoglu et al. (otros países) quedan sin extraer.
- **Sin explorar por agotarse el presupuesto de búsquedas:** ICTWSS (el sitio no respondió), tablero de sindicalización de la OCDE, olas de Colombia en WVS y Latinobarómetro, capas de la ANT (fechas de titulación), consejos comunitarios, movimiento de mujeres, movimiento estudiantil y paros camioneros.

## 6. Descartes y advertencias

- **SCAD no cubre Colombia.** Su archivo de América Latina trae 12 países (México, Haití, Guatemala, Cuba, Jamaica, Honduras, República Dominicana, Nicaragua, El Salvador, Panamá, Trinidad y Tobago, Costa Rica).
- **NAVCO 3.0** (eventos 1990-2011, 26 países) no incluye Colombia.
- **«Base de Huelgas Laborales 1979-2024»** de Harvard Dataverse es del Observatorio de Huelgas Laborales de COES; por el productor parece ser de otro país: no se verificó y no se usa.
- **GDELT** duplica eventos y depende de la prensa en inglés.
- **Cifras que no cuadran entre fuentes** (úsense con rango): líderes asesinados (Indepaz, Defensoría, Fiscalía, ONU), sindicalistas (ENS 3.166 frente a CNMH 1.406), muertos del paro de 2021 (ONG 75, gobierno 26 en mayo según una búsqueda sin fuente primaria).
- **El sitio de Noche y Niebla** reportó un acceso indebido a su WordPress el 16-oct-2026; los PDF descargados venían de ahí.
- **Sitios con filtros anti-bot:** `ens.org.co` (429 a curl; abre con navegador), `ilostat.ilo.org`, `oecd.org`, `doi.org` de editoriales (403).

## 7. Conexiones con otros módulos

- `territorio` e `ilegal`: SIEVCAC, Prem et al. y la BDLS (adversario «grupos armados irregulares») cruzan con control territorial.
- `politica`: convocantes y motivos de la BDLS; fragmentación partidista y voto de izquierda (Albarracín).
- `alianzas`: SIEDN del Cinep (escenarios de diálogo y negociación desde 2012).
- `medios`: periodistas asesinados (217 en SIEVCAC) y CIVICUS.
- `religion`: V-Dem (`v2csrlgrep`, `v2csrlgcon`) y víctimas de comunidades religiosas en SIEVCAC.
- `tierra`: ANT, resguardos, titulación comunal y convocante campesino.
- `opinion`: LAPOP, ECP, WVS y Latinobarómetro.

## Verificación

Verificador adversarial `verif-F08`, 5-dic-2026. Muestras en `trabajo-local/fuentes/verif-F08/`; nada de eso está en el repo.

**Resultado.** De las 57 entradas, 36 quedan «accesible», 15 «solo_pagina», 2 «requiere_registro», 4 «pendiente» y ninguna «no_encontrado». Se probaron las 87 URL con `curl -sIL`: 67 dan 200 y 20 no (11 con 403, 4 con 405, 3 con 202 y 2 con 429). Ninguna falta: son bloqueos anti-bot (ENS 429; ilostat.ilo.org, oecd.org y los DOI de editoriales 403; Dataverse 202 por desafío) o límites de HEAD (rplumber.ilo.org da 405 y los enlaces firmados de Dataverse 403 a HEAD, y los dos responden 200 o 206 con GET). Ningún enlace dio 404. Las 6 fuentes de la columna vertebral se leyeron y sus cifras coinciden; ninguna se saca de la columna.

**Las seis fuentes de la columna vertebral (muestra o API).**
1. BDLS del Cinep: los 9 tableros, 16 parámetros coinciden.
2. ENS: SINDERH (14.771 y 3.166, informe de 2018) y SISLAB (2018 y 2020, Tabla 1).
3. CNMH-SIEVCAC: API SODA, 184.942 filas; año, tipo de población y municipios reproducidos.
4. ILOSTAT: las 4 series reproducidas desde la API (GET).
5. RUES y CONPES 3955: API y PDF; además DIAN reproducida.
6. Prem et al. (Tablas 2 y 4 del WP 289) y Albarracín et al. (archivo y script de replicación).

**Correcciones hechas en el catálogo y en esta nota.**
- Albarracín et al.: el archivo trae 1.123 municipios (270 con algún asesinato, 897 asesinatos), no «unos 359».
- Prem et al.: la muestra va de 2011:1 a 2017:2, no hasta 2018; se precisó la página de cada cifra.
- HRDAG: el total de 1.674 está en la p. 23 del texto (no en un «Anexo A»); se agregó la serie anual observada y estimada del Cuadro 4.
- CIVICUS: «reprimido» los ocho años 2018-2025, no siete.
- BDLS, tipo «invasión»: el pico es de 1981-1985 (638), no 1975-1980 (437); se corrigió el texto de §4.1.
- Cinep, *Cuando la copa se rebosa*: la cifra de 22.988 protestas no está en la muestra del libro y queda marcada «no_verificado».
- Bolillo, Dios y Patria: el periodo es 2017-2019.
- NAVCO: el inicio es 1899, no 1900. FNC: el libro trae 11 hojas, no 10. CNMH-SIEVCAC: 1.672 filas tienen año 0. RUES: las «siete formas» (203.084) no incluyen utilidad común (72.861) ni comunidades indígenas (75.326); quedan desglosadas.
- Datos agregados porque se leyeron en la fuente: SISLAB 2005 y 2017, población indígena de los censos 2005 y 2018.

**Sin verificar (quedan «pendiente» o «solo_pagina» con motivo).** OCDE (403 a curl y WebFetch), WVS y Latinobarómetro (olas de Colombia), LAPOP (olas), Madestam et al. y Acemoglu et al. (403 de los editores: sin tablas), los coeficientes de la Tabla 2 de Albarracín et al., las gráficas de la ANDI y el capítulo 1 de *Cuando la copa se rebosa*. En §6 de esta nota, la lista de países de SCAD y la hoja de «Base de Huelgas Laborales» no se volvieron a comprobar; NAVCO 3.0 sí (26 países, sin Colombia).

**Base de alianzas.** F08 no trae una base de alianzas ni entradas con delitos atribuidos a personas; solo cita el SIEDN del Cinep como pista para `alianzas` (sin datos descargados). No hubo nada que quitar.

**Tabla fuente | estado | cómo | nota.**

| Fuente | Estado | Cómo | Nota |
|---|---|---|---|
| `cinep-bdls-luchas-sociales` | accesible | GET a los 9 tableros; series incrustadas leídas | Los 16 parámetros coinciden; la suma de cada pestaña es igual por periodo y 1975-2015 = 23.325. Etiquetas de adversarios 1975-1985 no cuadran (omitidas con razón) |
| `cinep-libro-cuando-la-copa-se-rebosa` | solo_pagina | PDF de la muestra, pdftotext | La cifra de 22.988 no está en la muestra: marcada «no_verificado» (los tableros dan 23.325) |
| `cinep-informe-especial-protestas-2013` | accesible | PDF, pdftotext | 1.027 luchas y 22 periódicos confirmados |
| `cinep-sig-portal` | solo_pagina | GET a la página, texto leído | Seis bases confirmadas; el acceso es por correo a sig@cinep.org.co |
| `cinep-datapaz` | requiere_registro | curl -sIL | Redirige a /accounts/login: exige cuenta |
| `noche-y-niebla-sivel` | accesible | GET a la base y al PDF «Análisis nacional 2024» | 48.187 casos en el sitio; 813, 967 y 1.039 casos y 452 víctimas fatales (129 líderes) confirmados |
| `ens-sinderh-violencia-antisindical` | accesible | PDF de la ENS (UNI Global), pdftotext | 14.771 violaciones y 3.166 homicidios (1973 a 27-ago-2018) confirmados; ens.org.co da 429 a curl; microdatos por solicitud |
| `ens-sislab-censo-sindical` | accesible | Playwright (21 PDF) y GET a los PDF | 6.082 / 1.086.113 (2018) y 6.580 / 1.103.543 (2020) confirmados; se agregaron 2005 (2.768 / 831.047) y 2017 (5.523 / 1.028.764) |
| `hrdag-subregistro-homicidios-sindicalistas` | accesible | PDF, pdftotext | 1.674 (1.503 a 1.845) confirmado; ubicación corregida (p. 23, no «Anexo A»); se agregó la serie anual del Cuadro 4 |
| `cev-caso-sindicalismo` | accesible | PDF, pdftotext | 237, 275 y 182 (694); 12.078 personas y 15.481 hechos; 700 sindicatos y 322 con asesinados confirmados |
| `ilostat-densidad-sindical` | accesible | GET a la API (200, 12 filas) | Los 12 valores coinciden; HEAD da 405 y el portal 403 (usar GET a rplumber.ilo.org) |
| `ilostat-cobertura-negociacion-colectiva` | accesible | GET a la API (200, 9 filas) | Los 9 valores coinciden; el quiebre 2012-2013 (0,9 a 10,7) es real |
| `ilostat-huelgas` | accesible | GET a la API, filtro ECO_AGGREGATE_TOTAL | Los 24 valores de huelgas y los 15 de trabajadores coinciden; 1991 sin dato de trabajadores |
| `ilostat-sdg-8-8-2-derechos-laborales` | accesible | GET a la API (200, 10 filas) | Los 10 valores coinciden (4,14 a 6,31) |
| `mintrabajo-sanciones-asociacion-sindical` | accesible | API SODA | 37 filas por dirección territorial, sin año |
| `oecd-reviews-labour-colombia` | pendiente | curl y WebFetch (403); Crossref | Existen las ediciones 2022 y 2024 (y una de 2026), pero el texto no se pudo abrir: sin cifras verificadas |
| `andi-erlc-2023` | solo_pagina | PDF, pdftotext | Solo etiquetas de gráficas; el rango 3,6%-10,3% es plausible, sin confirmar |
| `fnc-precios-area-produccion` | accesible | GET al xlsx, 11 hojas leídas | Precio anual desde 1913 y 1913/14, mensual desde 1944, diario desde 2003; nota del factor 94 a 88 (7-ago-2023) confirmada; formato corregido a 11 hojas |
| `fedegan-cifras-referencia` | solo_pagina | GET a la página | Menú de series leído; sin datos descargables |
| `sac-portal` | solo_pagina | GET a la página | Portal real; sin series verificadas |
| `acled-colombia` | requiere_registro | GET a la página de cobertura | Colombia 1/2018 en adelante confirmado; los datos exigen cuenta |
| `mass-mobilization-clark-regan` | accesible | GET al CSV de Dataverse (15 MB) | 141 eventos de Colombia (1990-2020), respuestas del Estado y 14 con violencia de manifestantes confirmados |
| `navco-1-3-campanas` | accesible | GET a la lista NAVCO 1.3 y cálculo | 46,9% (150/320) y 23,2% (70/302) reproducidos; 3 campañas de Colombia; NAVCO 3.0 no trae Colombia; inicio corregido a 1899 |
| `gdelt-eventos` | accesible | GET a lastupdate.txt y HEAD al zip | Archivo 1979-2013 de 1.088.704.384 bytes confirmado; sin muestra descargada |
| `carnegie-global-protest-tracker` | solo_pagina | WebFetch | Colombia 2019 y 2021 (y otras) confirmados; sin descarga de datos |
| `civicus-monitor-colombia` | accesible | GET a la página | Corregido: «reprimido» los ocho años 2018-2025 (no siete) |
| `vdem-sociedad-civil` | accesible | GET al CSV de OWID y al codebook v16 | Los 15 valores coinciden con el CSV; los 11 códigos de variable están en el codebook v16 |
| `lapop-americasbarometer` | solo_pagina | GET a la página | «Free, unrestricted»; no se comprobaron las olas de Colombia |
| `wvs-colombia` | pendiente | GET a la página | Página real; olas de Colombia sin comprobar |
| `latinobarometro` | solo_pagina | GET a la página | Página real (análisis en JavaScript); olas de Colombia sin comprobar |
| `dane-ecp-cultura-politica` | accesible | GET a la página de la ECP 2023 | 18,7%, 24,9% y 64.770 personas confirmados; el anexo .xls responde 200 y no se abrió |
| `rues-esal-confecamaras` | accesible | API SODA, consultas agrupadas | 203.084 / 170.561 / 17.206 y las matrículas por año coinciden; las siete formas quedan desglosadas y se advierte que excluyen 148 mil registros de utilidad común e indígenas |
| `dane-esales-2016-2017` | solo_pagina | GET a la ficha | Ficha real (7.016 descargas); sin microdatos |
| `dian-esal-regimen-tributario-especial` | accesible | API SODA | 340.038 filas y los 5 conteos anuales coinciden |
| `conpes-3955-accion-comunal` | accesible | PDF, pdftotext | 63.833 organizaciones y 6.498.321 afiliados (más de 13%) confirmados |
| `de-arteaga-boecking-jac-2019` | solo_pagina | API de arXiv | Resumen coincide (Fiscalía 2012-2017, JAC); PDF no leído y sin parámetros |
| `cnmh-sievcac-asesinatos-selectivos` | accesible | API SODA, consultas por año y tipo | 184.942 filas, 12 cifras anuales, 1.406 / 4.194 / 217 y 1.105 municipios coinciden; se advierte de 1.672 filas con año 0 |
| `cnmh-iniciativas-memoria-historica` | accesible | API SODA | 166 filas y 37 columnas |
| `unidad-victimas-ruv-cifras` | accesible | API SODA | 11.566.909 filas; solo año en curso, según la ficha |
| `somos-defensores-siaddhh` | solo_pagina | GET a la página | Informes 2023, 2024 y 2025 listados; ninguno leído |
| `indepaz-lideres-asesinados` | accesible | PDF, pdftotext | Serie 2016-2025 (109 a 187) confirmada en el texto |
| `defensoria-alertas-tempranas` | solo_pagina | GET a la página | Página real; alertas sin leer |
| `indepaz-temblores-paro-2021-cifras` | accesible | PDF, pdftotext | 75 asesinatos (44 de la fuerza pública), 1.832 detenciones, 1.468, 3.486, 83 y 28 confirmados |
| `temblores-indepaz-paiis-informe-cidh-2021` | accesible | PDF, pdftotext | Portada y tabla de contenidos confirmadas (28-abr a 31-may-2021) |
| `temblores-bolillo-dios-y-patria` | accesible | PDF de 13,9 MB, pdftotext | Periodo corregido a 2017-2019 |
| `mininterior-resguardos-indigenas-2020` | accesible | API SODA, suma | 966 filas y 1.221.534 personas confirmadas |
| `ant-datos-abiertos-territorios-etnicos` | solo_pagina | GET al portal | Portal real; capas y fechas sin comprobar |
| `dane-autorreconocimiento-etnico` | accesible | GET a la página | 4.671.160 afro confirmado; se agregó indígena 1.392.623 (2005) a 1.905.617 (2018) |
| `onic-portal` | solo_pagina | GET a la página | Portal real; sin series |
| `anzorc-portal` | solo_pagina | GET a la página | Portal real; sin series |
| `mininterior-dancp-consulta-previa` | accesible | GET a la página y al decreto | Decreto 2353 de 2019 leído; sin cifras de consultas |
| `corte-constitucional-su039-1997` | accesible | GET a la relatoría | Sentencia SU-039/97 (consulta previa, U'wa) leída |
| `romero-saavedra-titulacion-comunal` | accesible | API de Dataverse | 6 archivos y CC0 confirmados; solo código de replicación; el efecto es cualitativo (resumen) |
| `prem-et-al-matanza-lideres-sociales` | accesible | WP 289, pdftotext | 0,348, 0,325, 0,11, 1,7 puntos, 80%, 2,1% y 1.069 confirmados en las Tablas 2 y 4; la muestra termina en 2017:2 (no 2018): corregido |
| `albarracin-et-al-lideres-sociales-orden-local` | accesible | API de Dataverse; archivo y script leídos | Corregido: 1.123 municipios (270 con asesinato; 897 asesinatos), no «unos 359»; coeficientes de la Tabla 2 sin leer (editor 403) |
| `madestam-et-al-2013-protestas` | pendiente | Crossref; doi.org 403 | Cita confirmada; sin lectura de tablas ni parámetros |
| `acemoglu-hassan-tahoun-2018-protestas` | pendiente | Crossref; doi.org 403 | Cita confirmada; sin lectura de tablas ni parámetros |
