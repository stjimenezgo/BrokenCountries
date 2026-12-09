# F05 · Fuentes para el módulo `ilegal` (coca, minería ilegal, contrabando, narcotráfico)

> Etiqueta: fuente-F05 · Fecha: 5-dic-2026 · Catálogo: `datos/catalogo/F05.json` (45 entradas)
> Alcance: coca y cocaína, oro de aluvión ilegal, enforcement antidrogas, flujos financieros y lavado, y los estudios que dan elasticidades. Conflicto armado, homicidios y presencia estatal son del módulo `territorio`; aquí solo se cruzan donde el dato sirve a los dos.

## 1. Qué existe

**Coca (lo mejor documentado).** Hay censo anual de coca por municipio de 2001 a 2024, con licencia abierta, en `datos.gov.co` (conjunto `acs4-3wgp`, 319 filas). Lo publica el Observatorio de Drogas con el SIMCI de UNODC. Cuadra con las cifras nacionales de los informes: 136.918 ha en 2001, 48.189 en 2013, 171.495 en 2017, 230.028 en 2022, 252.572 en 2023 y 261.386 en 2024. El mismo censo existe en 119.154 celdas de 1 km² (conjunto `v3rx-q7t3`). El informe SIMCI de 2024 (junio de 2026) y el de 2023 dan región, enclaves y concentración. El informe de 2013 trae precios y márgenes por etapa de la cadena.

**Lo que hace el Estado contra la coca, por municipio.** MinDefensa publica en `datos.gov.co` registros con fecha y municipio de:

- aspersión aérea, 2003 a septiembre de 2015;
- erradicación manual, desde 2007;
- incautaciones de cocaína y de base, desde 2010;
- laboratorios destruidos, desde 2010.

Los totales anuales coinciden con los informes SIMCI y con el panel académico de Campos, Nieto-Matiz y Schenoni (2025), que trae aspersión, erradicación manual, coca y violencia por actor en 1.122 municipios y 16 años.

**Oro ilegal.** El sistema EVOA de UNODC con Minenergía y Minambiente mide por teledetección las hectáreas de oro de aluvión por figura legal. El informe 2023 cubre 2014 a 2023 y los datos municipales abiertos solo 2018 a 2020 (298 filas). Hay además producción reportada a la ANM por municipio desde 2012 y capturas, minas intervenidas y maquinaria incautada desde 2010.

**Tamaño económico.** Dos cuentas: el boletín UNODC, MinJusticia y DANE de flujos financieros ilícitos de la cocaína 2020-2022 (valor agregado, consumo intermedio y flujos entrantes y salientes) y la cadena de valor de 2008 y 2013 de Mejía y Rico, citada en Mejía (2016).

**Serie larga.** Es escasa y de otro método:

- INCSR del Departamento de Estado, cuadro de Colombia 1992-2000;
- GAO de 1988, con coca de 1981 a 1987 tomada de los INCSR de entonces;
- UNODC 2003, con coca 1994-2002 y aspersión por departamento 1994-2003.

**Parámetros de estudios.** Hay elasticidades y costos de Mejía, Restrepo y Rozo, Mejía y Restrepo, Dube y Vargas, y Angrist y Kugler, y siete conjuntos abiertos en Harvard Dataverse (CC0): seis paquetes de replicación y el panel mensual de Alvarez.

**No hay** serie pública verificada de contrabando ni de lavado de activos, y el portal del Observatorio de Drogas no abrió desde esta red.

## 2. Columna vertebral del módulo (6 fuentes)

| # | Fuente | Qué alimenta |
|---|---|---|
| 1 | **Censo de coca por municipio, SIMCI/ODC, 2001-2024** (`simci-coca-municipal-2001-2024`, más la grilla de 1 km² y los informes 2023 y 2024) | El estado del módulo: hectáreas de coca por municipio y región. Calibración de nivel, concentración y trayectoria; validación fuera de muestra |
| 2 | **Series de enforcement de MinDefensa** (aspersión 2003-2015, erradicación manual 2007-, incautaciones y laboratorios 2010-) | Las palancas de política, por municipio y día (agregables a trimestre) |
| 3 | **Elasticidades de los estudios**: Mejía, Restrepo y Rozo (aspersión), Mejía y Restrepo (coca a violencia), Dube y Vargas (precios a conflicto), Angrist y Kugler (choque andino) | Cómo responde la coca a la política, y la violencia a la coca y a las rentas. Son los coeficientes de las ecuaciones |
| 4 | **EVOA + ANM + precio del oro** (`unodc-evoa-colombia-2023`, `evoa-minenergia-municipio-2018-2020`, Pink Sheet) | La rama de oro ilegal: hectáreas por municipio, fracción ilícita (65 a 76 %), brecha producción-exportaciones y regalías |
| 5 | **Cuentas del mercado de la cocaína** (boletín FFI 2020-2022; cadena de valor 2008 y 2013 de Mejía) | Calibración macro: tamaño del mercado, cuánto queda en el país, cuánto sale en insumos |
| 6 | **Serie larga 1981-2002** (GAO 1988, INCSR 2000, UNODC 2003) | Validación de la historia 1980-2000 y del salto de 1994 (cierre del puente aéreo) |

## 3. Tabla de fuentes

Códigos de uso: **E** entrada, **C** calibración, **V** validación, **P** parámetro, **S** estructura. Los identificadores son los del catálogo.

### Coca y cocaína

| Nombre (id) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| Coca por municipio, `datos.gov.co` (`simci-coca-municipal-2001-2024`) | Municipio-año, 2001-2024 | Abierto, CC BY-SA 4.0 | E, C, V | Alta |
| Densidad de coca en celdas de 1 km² (`simci-coca-densidad-celdas-2001-2024`) | Celda 1 km²-año, 2001-2024, 119.154 celdas | Abierto, CC BY-SA 4.0 | C, V | Alta |
| Informe SIMCI 2024, junio de 2026 (`unodc-simci-monitoreo-coca-2024`) | Nacional y 8 regiones, 2024 | Abierto | C, V | Alta |
| Informe SIMCI 2023 (`unodc-simci-monitoreo-coca-2023`) | Nacional, regiones y enclaves, 2023 | Abierto, uso no comercial | C, V, S | Media (indicador de producción potencial en revisión) |
| Coca Cultivation Survey 2013 (`unodc-colombia-coca-survey-2013`) | Nacional, precios 2008-2013, ingresos por ha | Abierto | C, P | Alta |
| Coca Survey 2002 (`unodc-colombia-coca-survey-2002`) | Nacional y departamento, 1994-2003 | Abierto | C, V | Media |
| INCSR 2000, cuadro de Colombia (`incsr-colombia-estadisticas-1992-2000`) | Nacional, 1992-2000 | Abierto | C, V | Media |
| INCSR, índice de volúmenes (`incsr-departamento-de-estado-informes`) | Nacional, 1999-2025 | Abierto (con cabeceras de navegador) | V, S | Media |
| GAO/NSIAD-89-24 (`gao-nsiad-89-24-colombia-bolivia-1988`) | Nacional, 1981-1987 | Abierto | C, S | Media |
| GAO-09-71, Plan Colombia (`gao-09-71-plan-colombia-2008`) | Nacional, 2000-2008 | Abierto (PDF bloqueado a curl) | C, S | Alta |
| Portal BIESIMCI (`biesimci-simci-portal`) | Informes, WMS del censo | Abierto | S, C | Alta |
| Portal ODC/SIDCO (`odc-minjusticia-portal-sidco`) | Municipio, 1999-2024 anunciada | Abierto, no abrió | E, C | Alta (sin verificar) |
| WDR 2024, anexo de incautaciones (`unodc-wdr-2024-anexo-incautaciones-2018-2022`) | País-año, 2018-2022 | Abierto | V | Media |
| RAND 2019, gasto de usuarios en EE. UU. (`rand-2019-gasto-usuarios-drogas-2006-2016`) | Nacional EE. UU., 2006-2016 | Abierto (solo la página) | V | Alta |

### Política antidrogas

| Nombre (id) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| Aspersión aérea (`mindefensa-aspersion-aerea-2003-2015`) | Municipio-día, 2003-sep. 2015 | Abierto | E, C, V | Alta |
| Erradicación manual (`mindefensa-erradicacion-manual-2007-2026`) | Municipio-día, 2007-oct. 2026 | Abierto | E, C, V | Alta |
| Incautaciones de cocaína (`mindefensa-incautaciones-cocaina-2010-2026`) | Municipio-día, 2010-oct. 2026 | Abierto | E, C, V | Alta |
| Incautaciones de pasta y base (`mindefensa-incautaciones-base-coca-2010-2026`) | Municipio-día, 2010-oct. 2026 | Abierto | E, V | Alta |
| Laboratorios destruidos (`mindefensa-laboratorios-destruidos-2010-2026`) | Municipio-día, 2010-oct. 2026 | Abierto | E, C, V | Alta |
| PNIS, avance de atención (`pnis-avance-atencion-art`) | Municipio, un corte (sep. 2026), 56 municipios | Abierto | C | Media |

### Oro y minería ilegal

| Nombre (id) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| EVOA por municipio (`evoa-minenergia-municipio-2018-2020`) | Municipio-año, 2018-2020 | Abierto | C, V | Alta |
| Informe EVOA 2023 (`unodc-evoa-colombia-2023`) | Nacional, 2014-2023 | Abierto | C, V, S | Alta |
| Volumen de explotación y regalías, ANM (`anm-volumen-explotacion-regalias-2012`) | Municipio-trimestre, 2012- | Abierto | C, V | Media |
| Capturas por minería ilegal (`mindefensa-capturas-mineria-ilegal-2010-2026`) | Municipio-día, 2010- | Abierto | E, V | Media |
| Minas intervenidas (`mindefensa-minas-intervenidas-2010-2026`) | Municipio-día, 2010-; hermano `dxs6-mdeg` con maquinaria | Abierto | E, V | Media |
| Legalización y formalización, RUCOM (`anm-rucom-legalizacion-formalizacion`) | Expediente (sin fecha) | Abierto | C | Baja |
| Precio del oro, Pink Sheet (`worldbank-cmo-precio-oro-anual-1960-2025`) | Anual, 1960-2025 | Abierto | E | Alta |

### Tamaño económico, flujos y lavado

| Nombre (id) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| Boletín FFI de la cocaína 2020-2022 (`unodc-minjusticia-ffi-coca-2020-2022`) | Nacional-año, 2020-2022 | Abierto | C | Alta |
| ENR 2022-2023, UIAF (`uiaf-enr-libro-evaluacion-nacional-riesgo`) | Nacional, calificación ordinal por delito fuente | Abierto | S, V | Media |
| Steiner 1998 (`steiner-1998-colombia-income-drug-trade`) | Nacional, años sin verificar | Pago | C | Media (sin leer) |

### Paquetes de replicación y paneles

| Nombre (id) | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| Campos, Nieto-Matiz y Schenoni (`campos-nieto-matiz-schenoni-aspersion-violencia-panel`) | 1.122 municipios × 2000-2015, 82 variables | Abierto, CC0 | C, V, P | Alta |
| Alvarez, homicidio y actores ilegales (`alvarez-homicidio-actores-ilegales-2012-2019`) | Municipio-mes, 2012-2019, 96.712 filas | Abierto, CC0 | C, V | Media |
| Dion y Russler (`dion-russler-2008-replicacion-coca-departamental`) | Departamento-año, 2000-2005 | Abierto, CC0 | P, V | Media |
| Angrist y Kugler (`angrist-kugler-2008-replicacion`) | Departamento-año, mortalidad 1990-2000 | Abierto, CC0 | P, V | Media |
| Romero y Saavedra (`romero-saavedra-2021-mineria-ilegal-reforma-replicacion`) | Detección satelital de minas; unos 24 GB en 15 archivos | Abierto, CC0 (solo el código se descargó) | P | Alta |
| Gelvez, costos electorales (`gelvez-costos-electorales-guerra-drogas`) | Municipio × elección (presidenciales 2002, 2006 y 2010; alcaldes 2003 a 2015); trae aspersión por municipio 1994-2015 y erradicación manual 1998-2022 | Abierto, CC0 | C, P, V | Media |
| Lara-Rodríguez (`lara-rodriguez-countryside-at-war-1122-municipios`) | 1.122 municipios, 13 variables, años 2010 | Abierto, CC0 | C | Media |

### Estudios con parámetros

| Nombre (id) | Parámetros que aporta | Acceso | Calidad |
|---|---|---|---|
| Mejía, Restrepo y Rozo 2017 (`mejia-restrepo-rozo-2017-wber-aspersion`) | Coca por ha asperjada, costos | Abierto (versión de trabajo) | Alta |
| Mejía y Restrepo 2013, «Bushes and Bullets» (`mejia-restrepo-2013-bushes-and-bullets`) | Elasticidades de violencia respecto a coca | Abierto (solo el resumen) | Alta |
| Mejía y Restrepo 2016, JEBO (`mejia-restrepo-2016-jebo-economia-guerra-drogas`) | Costo marginal por kg de cocaína | Pago | Alta |
| Mejía y Restrepo 2008, CEDE 2008-19 (`mejia-restrepo-2008-cede-2008-19-calibracion`) | Calibración del modelo de la guerra contra las drogas | Abierto | Media |
| Mejía 2016, Brookings (`mejia-2016-brookings-plan-colombia-costos`) | Cadena de valor, costos, laboratorios, homicidios | Abierto | Alta |
| Angrist y Kugler 2008 (`angrist-kugler-2008-restat-coca-conflicto`) | Choque andino, mortalidad, tamaño de las drogas | Abierto (versión NBER) | Alta |
| Dube y Vargas 2013 (`dube-vargas-2013-restud-precios-conflicto`) | Precios del café y el petróleo a violencia | Abierto (versión de 2008) | Alta |
| Rozo 2018 (`rozo-2018-restat-murder-bad-for-business`) | Violencia a precios y producción de empresas | Pago | Alta (sin elasticidades extraídas) |

## 4. Cómo se usaría cada fuente clave

### 4.1 Censo de coca por municipio (SIMCI/ODC)

- **Entrada.** Condición inicial 2024: 261.386 ha en 180 municipios (Tumaco 31.300 ha y Tibú 25.911). Las 8 regiones SIMCI fijan el mapa: Pacífico 121.612, Putumayo-Caquetá 49.190, Catatumbo 48.739, Central 34.348 y Meta-Guaviare 7.138.
- **Calibración.** Tres objetivos que el módulo debe reproducir: la trayectoria nacional (137 mil ha en 2001, 48 mil en 2013, 261 mil en 2024), la concentración (los 10 municipios con más coca suman 54 % en 2001, 35 % en 2008 y 47 % en 2024) y el número de municipios con coca (164 a 206, hoy 180). La estructura de enclaves del informe 2023 (15 enclaves con 39 % del área en 14 % del territorio) es un objetivo adicional.
- **Validación fuera de muestra.** Calibrar con 2001-2012 y predecir 2013-2024: el mínimo de 2013, el salto de 2014 a 2017 y la meseta posterior. La grilla de 1 km² permite validar vecindad y difusión espacial.
- **Cautela.** Usar solo el área. El rendimiento y la producción potencial de cocaína de 2023 están en revisión; el informe 2024 omitió el indicador porque la estimación de 2023 acumuló cambios de hasta cuatro años en uno solo.

### 4.2 Series de política de MinDefensa

- **Entrada.** Son las palancas «aspersión», «erradicación manual», «interdicción de cocaína» y «destrucción de laboratorios», con esfuerzo por municipio. Los registros diarios se suman a trimestres. En un contrafactual se multiplican o se anulan.
- **Calibración.** Reproducir el cambio de énfasis de 2006 a 2009: 172 mil a 105 mil ha asperjadas, y erradicación manual en alza hasta 96 mil ha en 2008. Reproducir también el aumento de incautaciones de 157 mil kg (2010) a 889 mil kg (2024), que es tamaño de flujo y de esfuerzo a la vez.
- **Validación.** Cruzar la tasa de incautación con la producción potencial: según Mejía (2016) fue de 27 % desde 2000.
- **Parámetro asociado.** El efecto de la aspersión de Mejía, Restrepo y Rozo (0,022 a 0,03 ha menos de coca por ha asperjada) y el de laboratorios (unas 3 ha menos por laboratorio, estudio en curso citado por Mejía). Lo que Dion y Russler agregan es el mecanismo: la aspersión reduce coca sobre todo por desplazamiento.

### 4.3 Estudios con parámetros
Los valores extraídos y su página están en `F05.json`, campo `parametros`. Resumen de lo que entra a cada ecuación:

| Ecuación del módulo | Parámetro | Valor | Fuente |
|---|---|---|---|
| Oferta de coca ante aspersión | ha de coca menos por ha asperjada | 0,022 a 0,03 (publicado); 0,02 a 0,065 (versión 2014) | Mejía, Restrepo y Rozo 2017, resumen |
| Costo de la aspersión | Costo de eliminar 1 ha de coca | USD 37.000 a 120.000 (EE. UU. y Colombia); USD 57.150 en Mejía 2016 | MRR 2014; Mejía 2016, pp. 8-9 |
| Cocaína minorista ante la coca | Elasticidad cocaína en consumo respecto a coca cultivada | 0,004 | Mejía y Restrepo 2013, citado en MRR 2014 |
| Interdicción | Costo marginal por kg de cocaína retirado del mercado minorista | USD 940.000 por erradicación; USD 175.000 por interdicción | Mejía y Restrepo 2016, resumen |
| Interdicción | Coca menos por laboratorio destruido | Cerca de 3 ha | Mejía 2016, p. 12 (estudio en curso) |
| Demanda | Elasticidad precio de la demanda mayorista | 0,64 | CEDE 2008-19, tabla 2 |
| Violencia | Elasticidad de homicidios al valor de la coca | 0,125 (desplazamiento 0,30; ataques insurgentes 0,20; minas 0,10) | Mejía y Restrepo 2013, resumen |
| Violencia | Homicidios atribuibles al mercado de cocaína | 3.800 al año, 25 % del total (1994-2008) | Mejía 2016, p. 13 |
| Rentas disputables | Café -68 % (1997-2003): ataques guerrilleros +4 %, paramilitares +7 % (6 % en el cuerpo del texto), combates +8 % (7 % en el cuerpo) | Elasticidad del salario agrícola al café: 0,18 | Dube y Vargas (versión 2008), tablas II a V |
| Rentas disputables | Petróleo +137 % (1998-2005): ataques paramilitares +13 % (productor), +27 % (oleoducto) | Elasticidad del ingreso municipal: 0,04 y 0,17 | Dube y Vargas (versión 2008), tablas IV y VI |
| Choque andino | Cierre del puente aéreo: producción colombiana +50 % de 1993 a 1994 | Mortalidad en 1995: +0,18 a +0,24 log sin productores medianos (col. 5); +0,10 a +0,14 con medianos (col. 1) | Angrist y Kugler (NBER), figura 1 y tabla 7 |
| Tamaño | Ingreso de las drogas | 4 a 6 % del PIB (primera mitad de los noventa); 2,3 % en 2008 | Steiner 1998 (citado); Mejía 2016, p. 8 |

**Cautela.** Dube y Vargas y Angrist y Kugler se leyeron en su versión de trabajo, y los valores de la versión publicada pueden diferir. Rozo (2018) y Romero y Saavedra (2021) dan dirección y diseño, pero sus magnitudes no se extrajeron. Las magnitudes de costo difieren entre trabajos por quién paga y por el supuesto de eficacia.

### 4.4 Oro ilegal (EVOA, ANM, precio del oro)

- **Entrada.** El precio del oro (USD por onza: 383 en 1990, 279 en 2000, 1.225 en 2010, 2.388 en 2024, 3.442 en 2025) es una trayectoria exógena. El módulo `externo` puede reutilizarla.
- **Calibración.** Superficie con evidencia: 92.046 ha (2018), 98.028 (2019), 100.752 (2020) y 105.060 (2023), con 65 a 76 % ilícita. Brecha de exportaciones frente a producción reportada: 21 t por año en promedio de 2020 a 2022. Regalías por oro: COP 134 mil millones (2014) frente a COP 399 mil millones (2023).
- **Validación.** Que la expansión de 2014 a 2023 acompañe el precio, y que la fracción ilícita esté en la banda observada.
- **Parámetro.** Romero y Saavedra: reducir la parte de las regalías que vuelve al municipio minero aumenta la minería ilegal (signo; magnitud por leer). Conecta el módulo `fiscal` con `ilegal`.

### 4.5 Cuentas del mercado de la cocaína

- **Calibración macro.** Valor agregado de COP 21 billones en 2022 (USD 4.955 millones), consumo intermedio COP 12 billones (59 % de la demanda), lo incautado COP 2,0 billones. Flujos entrantes: banda de USD 1.949 a 16.060 millones en 2022 (la banda inferior y la superior se separan 8 veces: calibrar a rango). Insumos importados: USD 375 millones en 2022.
- **Serie larga.** Mejía (2016) da USD 7.500 millones en 2008 (2,3 % del PIB) y USD 4.500 millones en 2013, para validar que el módulo reproduce el desplome de 2008 a 2013.

### 4.6 Serie larga 1981-2002

- **Validación.** INCSR 2000: 37.100 ha en 1992, 44.700 en 1994, 67.200 en 1996, 101.800 en 1998 y 136.200 en 2000. UNODC 2003: 160.100 ha en 1999 con el método SIMCI. GAO 1988: 15.500 ha en 1985 y 25.000 en 1987.
- **Advertencia.** Los valores de EE. UU. y los del SIMCI difieren (1999: 122.500 frente a 160.100). No encadenar sin un factor de enlace; usar la serie de EE. UU. para trayectoria y la del SIMCI para nivel.
- **Choque.** El cierre del puente aéreo de 1993-1994 es un experimento natural que sirve para estimar la respuesta de la coca colombiana a un choque de oferta andina.

## 5. Cortes de método que el módulo debe respetar

1. **1998 a 1999:** de estimación de EE. UU. a censo SIMCI (101.800 a 160.100 ha).
2. **2001:** la serie SIMCI fue revisada hacia atrás (136.918 en la tabla abierta frente a 144.800 publicadas en 2003).
3. **2023:** la producción potencial de cocaína (+53 %) está en revisión por reconocimiento de UNODC y el Gobierno (preámbulo del informe 2024). El área sigue siendo válida.
4. **2007 y 2010:** la erradicación manual y la interdicción en datos abiertos empiezan en esos años; antes hay totales en informes.
5. **2015:** la serie de aspersión termina el 30 de septiembre de 2015.
6. **EVOA:** el informe 2023 dice que el sistema de monitoreo con enfoque geográfico-territorial se diseñó e implementó en 2016, y que el registro histórico arranca en 2014. No mezclar 2014-2015 con 2016 en adelante sin leer la nota metodológica de cada edición. Los datos abiertos de `datos.gov.co` cubren solo 2018-2020 y coinciden con las cifras nacionales del informe.
7. **Moneda:** los precios están en COP corrientes y en USD; deflactar con el IPC y convertir con TRM promedio.

## 6. Qué falta

| Hueco | Estado | Qué haría falta |
|---|---|---|
| Coca municipal 1980-2000 | Solo nacional (GAO 1981-1987; INCSR 1992-2000) y departamental (UNODC 1994-2003) | Datos de la DNE de 1994 que usan Dube y Vargas (sin paquete público); Uribe (1997) en Thoumi et al. (1997), no localizado en línea |
| Aspersión municipal antes de 2003 | **Resuelto en parte (hallazgo de la verificación):** el paquete de Gelvez trae `aerea_1994` … `aerea_2015` por municipio y reproduce los totales de UNODC 2003 (3.871 ha en 1994 … 130.364 en 2002) | Falta la coca municipal de esos años, no la política |
| Hogares con coca 2013 | Dos cifras: 61.700 (censo UNODC 2013) y 82.000 (Mejía 2016, cálculo propio) | Usar 61.700 y tratar 82.000 como supuesto de Mejía |
| 1970-1980 (marihuana, primera coca) | Ninguna serie; solo GAO 1988 (5.595 t de marihuana potencial en 1987) | Fuentes históricas (Thoumi, Steiner) por leer |
| Precios de hoja, pasta, base y cocaína | Solo 2009-2013 en detalle y 2015-2018 en la página SIMCI de precios; informes de precios 2022-2023 sin localizar | Reintentar el ODC; informes anuales de precios del SIMCI |
| Precio de la cocaína en destino | Gasto de usuarios de EE. UU. 2006-2016 (RAND); anexos del WDR | Serie larga de precio por gramo puro (ONDCP, DEA); Europa |
| **Contrabando** | **Sin serie verificada.** DIAN no publica aprehensiones en datos abiertos (0 resultados en el catálogo de `datos.gov.co`); la ENR solo califica | Estimaciones de DIAN, ANDI, Fedesarrollo o Banco de la República; contrabando de combustibles en la frontera con Venezuela |
| **Lavado de activos** | La UIAF solo publica la ENR cualitativa y plantillas de reporte | Serie de reportes de operaciones sospechosas; monto estimado |
| Rentas por grupo armado | Solo indicadores de presencia (Alvarez 2012-2019) y el flujo nacional del boletín FFI | Reparto de rentas por actor (coordinar con `alianzas` y `territorio`) |
| Sustitución de cultivos | PNIS con un corte (sep. 2026) | Serie de inscripción, pagos, incumplimientos y resiembra |
| Otras minerías (carbón, esmeraldas) y tala | Solo EVOA de oro | Mapas de minería ilegal de otros minerales |
| Producción potencial de cocaína 2023-2024 | Indicador suspendido | Metodología actualizada de UNODC y el Gobierno |
| Magnitudes de Rozo (2018), Romero y Saavedra (2021), Gelvez (2026) | Solo resúmenes (el paquete de Gelvez ya se abrió: falta el artículo) | Leer los artículos y los paquetes |
| Dube y Vargas (2013) con datos | No hay paquete público hallado | Contactar a los autores |
| Datos de celdas de Mejía, Restrepo y Rozo | Del SIMCI, no públicos | Solicitud al SIMCI |
| INCSR 2023-2025 y ONDCP | No se leyeron | Contraste con UNODC |
| Observatorio de Drogas (SIDCO) | No abrió desde esta red | Reintentar desde otra conexión |
| Búsqueda web | La cuota compartida de búsquedas se agotó a mitad del trabajo | Descubrir más estudios con parámetros (Reyes 2014 y otros citados por Mejía 2016) |

## 7. Notas de proceso

- **Descargas.** Las muestras están en `trabajo-local/fuentes/fuente-F05/`, fuera del repo.
- **Archivos mayores de 50 MB.** No se bajó nada que superara el límite práctico: los 15 archivos de Romero y Saavedra suman unos 24 GB (los 10 RAR de imágenes, 23,6 GB) y solo se bajó el código (0,5 MB).
- **Acceso especial.** `state.gov` devuelve 403 a curl sin cabeceras de navegador. `datos.gov.co` entrega todo con la API Socrata (`$limit`, `$offset`, `$select`).
- **doi.org de Dataverse** responde 202 (verificación del sitio); la API de metadatos de Dataverse responde 200.
- **Trampas de datos halladas al verificar.** (1) En `mindefensa-incautaciones-base-coca-2010-2026` la columna `cod_muni` trae el nombre del departamento en todas las filas: no hay código DANE municipal, hay que unir por departamento y nombre. (2) En las incautaciones de cocaína 26 filas tienen `cod_muni` «SIN ESTABLECER»; en erradicación manual 6 filas de 2012 no traen cantidad. (3) En ANM el volumen y las regalías vienen como texto con comas de miles. (4) `banrep.gov.co` declara `text/html` para un PDF válido. (5) El repositorio de la Universidad de los Andes pide un desafío anti-bots a curl.
- **Nombres de personas.** Solo se usan autores y cifras de estudios y de fuentes oficiales; no hay acusaciones ni casos judiciales.

## Verificación

Verificador: verif-F05, 5-dic-2026. Muestras en `trabajo-local/fuentes/verif-F05/`, fuera del repo. Se probaron las 84 URL del catálogo (`url` y `url_datos`) con `curl -sIL` y, donde falló, con cabeceras de navegador, `GET` parcial o WebFetch; las seis fuentes de datos clave se descargaron y se recalcularon (censo municipal de coca, aspersión, erradicación, incautaciones, EVOA y precio del oro) y los estudios y los informes se leyeron en el texto contra cada valor del catálogo.

Resultado: **37 accesibles, 7 solo página, 1 pendiente, 0 no encontradas, 0 con registro.** Ninguna fuente salió de la columna vertebral. La base de alianzas no es de este módulo (va en F12A y F12B); aquí no hay delitos atribuidos a personas.

Qué se corrigió: la cifra de Angrist y Kugler (tabla 7), el peso de Romero y Saavedra (24 GB y no más de 25), la discrepancia interna de Dube y Vargas, los 82.000 hogares de Mejía contra los 61.700 de UNODC, el conteo de filas de `data00.tab`, la trampa de `cod_muni` en incautaciones de base, y el paquete de Gelvez, que sube a accesible y resulta ser la serie municipal de aspersión desde 1994.

| fuente | estado | cómo | nota |
|---|---|---|---|
| `simci-coca-municipal-2001-2024` | accesible | CSV completo (319 filas) recalculado: totales, top 10 y municipios con coca | Todo igual al catálogo y a SIMCI 2024 |
| `simci-coca-densidad-celdas-2001-2024` | accesible | API Socrata: 119.154 celdas, muestra y metadatos | Nombres de columna irregulares confirmados |
| `unodc-simci-monitoreo-coca-2024` | accesible | PDF de 7 MB leído; las 8 regiones suman 261.386 ha | Incautaciones, laboratorios y erradicación coinciden |
| `unodc-simci-monitoreo-coca-2023` | accesible | Resumen oficial de 17 MB leído; informe de 48 MB solo con HEAD | 8,5 t/ha, 2.664 t (+53 %), 15 enclaves 39 %, 80 % en 50 %: igual |
| `unodc-colombia-coca-survey-2013` | accesible | PDF de 8 MB leído (tablas 24 a 26, texto de precios) | Precios, USD 5.922 por ha, 313,4 millones y 61.700 hogares: igual |
| `unodc-colombia-coca-survey-2002` | accesible | PDF de 1,7 MB leído (tablas 2 y 23) | Aspersión 1994-2002 reproducida con el paquete de Gelvez |
| `incsr-colombia-estadisticas-1992-2000` | accesible | curl con cabeceras de navegador; cuadro leído | Son cosecha potencial, no cultivo estimado (183.200 ha en 2000) |
| `incsr-departamento-de-estado-informes` | accesible | curl con cabeceras de navegador: índices 200/206 | Sin cabeceras: 403. INCSR 2023-2025 sin leer |
| `gao-nsiad-89-24-colombia-bolivia-1988` | accesible | PDF de 4,4 MB leído (cap. 2) | 15.500 y 25.000 ha, 457 ha, 5.595 t de marihuana: igual |
| `gao-09-71-plan-colombia-2008` | solo_pagina | WebFetch de la página; PDF y página dan 403 a curl | Cifras por componente confirmadas solo en Mejía, Restrepo y Rozo |
| `mindefensa-erradicacion-manual-2007-2026` | accesible | CSV completo (146.232 filas); sumas de coca por año | Igual al catálogo y a SIMCI; 6 filas de 2012 sin cantidad |
| `mindefensa-aspersion-aerea-2003-2015` | accesible | CSV completo (9.889 filas); sumas por año | Igual al catálogo y a Campos et al.; termina el 30-sep-2015 |
| `mindefensa-incautaciones-cocaina-2010-2026` | accesible | CSV completo (156.187 filas); sumas por año | Igual a SIMCI 2023 y 2024 y al anexo WDR 2018-2022 |
| `mindefensa-incautaciones-base-coca-2010-2026` | accesible | CSV completo (177.570 filas); sumas por año | **`cod_muni` es el nombre del departamento, no un código DANE** |
| `mindefensa-laboratorios-destruidos-2010-2026` | accesible | CSV completo (38.314 filas); sumas por año | SIMCI da 5.226 (2024) frente a 5.261: 0,7 % |
| `pnis-avance-atencion-art` | accesible | API Socrata: 56 filas, corte del 9-sep-2026 | Una sola fecha; no es serie |
| `evoa-minenergia-municipio-2018-2020` | accesible | 298 filas; sumas nacionales recalculadas | 92.046 / 98.028 / 100.752 ha y fracción ilícita 64 a 69 %: igual |
| `unodc-evoa-colombia-2023` | accesible | PDF de 39 MB leído (resumen, ilegalidad, regalías) | 105.060 ha, 76 % ilícita, 21 t, COP 134 y 399 mil millones: igual |
| `mindefensa-capturas-mineria-ilegal-2010-2026` | accesible | CSV completo (6.220 filas); sumas por año | Inicia el 9-ago-2010; `unidad_de_medida` trae números |
| `mindefensa-minas-intervenidas-2010-2026` | accesible | API Socrata: 16.774 filas; hermano con 8.012 | No se agregó |
| `anm-volumen-explotacion-regalias-2012` | accesible | CSV de oro (14.066 filas) sumado por año | Comas de miles; regalías 2023 de COP 479 mil millones frente a 399 del EVOA |
| `anm-rucom-legalizacion-formalizacion` | accesible | API Socrata: 3.449 filas y muestra | Trae nombres de personas: solo agregados |
| `unodc-minjusticia-ffi-coca-2020-2022` | accesible | PDF de 3,6 MB leído | COP 21 billones, 12 billones, bandas de FFI: igual |
| `uiaf-enr-libro-evaluacion-nacional-riesgo` | accesible | PDF de 11 MB leído (4.2.1.1) | 21 delitos: 5 en medio alto, 16 en medio: igual |
| `rand-2019-gasto-usuarios-drogas-2006-2016` | solo_pagina | WebFetch de la página | USD 150.000 millones en 2016; PDF sin leer |
| `biesimci-simci-portal` | solo_pagina | Páginas y GetCapabilities del WMS (200 a GET, 404 a HEAD) | Capas CEN_* listadas; sin descarga de capas |
| `odc-minjusticia-portal-sidco` | pendiente | curl y WebFetch: conexión rechazada | Redirección 302 y DNS bien; HTTPS se rechaza. No está en la columna vertebral |
| `unodc-wdr-2024-anexo-incautaciones-2018-2022` | accesible | xlsx abierto (11.015 filas) | Colombia 2018-2022 idéntico a MinDefensa |
| `worldbank-cmo-precio-oro-anual-1960-2025` | accesible | xlsx abierto, columna Gold (66 años) | 35, 608, 383, 279, 1.225, 1.770, 2.388, 3.442: igual |
| `campos-nieto-matiz-schenoni-aspersion-violencia-panel` | accesible | Tab de 7,7 MB: 17.952 filas, 1.122 municipios, 82 columnas | Aspersión 2006 = 172.025 ha, manual 2008 = 96.003: igual |
| `dion-russler-2008-replicacion-coca-departamental` | accesible | Tab de 192 filas y PDF del artículo leídos | Resumen confirma el efecto por desplazamiento |
| `angrist-kugler-2008-replicacion` | accesible | readme y data00.tab (12.544 filas de datos) | El catálogo decía 12.545 (contaba el encabezado) |
| `romero-saavedra-2021-mineria-ilegal-reforma-replicacion` | accesible | API de Dataverse y código de 0,5 MB; resumen en IDEAS | **Pesa 24,2 GB, no «más de 25 GB»**; solo el signo del efecto |
| `alvarez-homicidio-actores-ilegales-2012-2019` | accesible | Tab de 11,8 MB: 96.712 filas, 24 columnas | Igual al catálogo |
| `gelvez-costos-electorales-guerra-drogas` | accesible | README y los dos xlsx abiertos | **Sube a accesible**: aspersión por municipio desde 1994, elecciones 2002-2015 |
| `lara-rodriguez-countryside-at-war-1122-municipios` | accesible | Archivo 4.1 abierto (1.122 municipios) | Sube a accesible; son 14 xlsx, no 15 |
| `mejia-restrepo-2016-jebo-economia-guerra-drogas` | solo_pagina | IDEAS y Crossref | USD 940.000 y 175.000 por kg en el resumen; texto de pago |
| `mejia-restrepo-2008-cede-2008-19-calibracion` | accesible | PDF de 0,9 MB; tablas 1 y 2 leídas | Valores y descripciones en la misma línea: sin ambigüedad |
| `mejia-restrepo-rozo-2017-wber-aspersion` | accesible | Versión de trabajo de 0,5 MB leída; resumen publicado en IDEAS | 0,02-0,065 (trabajo) y 0,022-0,03 (publicado); costos y 0,004: igual |
| `mejia-restrepo-2013-bushes-and-bullets` | solo_pagina | IDEAS (resumen); el PDF da 403 a curl | 1,25 / 3 / 2 / 1 % por cada +10 %: igual al resumen |
| `mejia-2016-brookings-plan-colombia-costos` | accesible | PDF de 0,8 MB (18 págs.) leído completo | 82.000 hogares con coca contra 61.700 del censo UNODC 2013 |
| `angrist-kugler-2008-restat-coca-conflicto` | accesible | Versión NBER leída; tabla 7 releída en modo raw | **Corregida la tabla 7**: 0,18-0,24 (col. 5) y 0,10-0,14 (col. 1) |
| `dube-vargas-2013-restud-precios-conflicto` | accesible | Versión de trabajo de 2008 leída | Introducción 4/7/8/6 % y cuerpo 4/6/7/6 %; resto igual |
| `rozo-2018-restat-murder-bad-for-business` | solo_pagina | IDEAS y Crossref (artículo y erratum) | Sin elasticidades en el resumen; texto de pago |
| `steiner-1998-colombia-income-drug-trade` | solo_pagina | Crossref y DOI que resuelve a Elsevier | Texto de pago; 4-6 % del PIB visto en la nota 1 de Angrist y Kugler |
