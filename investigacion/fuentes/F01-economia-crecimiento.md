# F01 · Fuentes para el módulo «economia»: empresas, sectores, productividad, informalidad, empleo y crecimiento de largo plazo

> Etiqueta: fuente-F01 · Fecha: 5-dic-2026 · Catálogo: `datos/catalogo/F01.json` (46 entradas) · Contexto: `docs/DIAGNOSTICO-MOTOR.md` (limitaciones L1, L2, L6, L7 y L8) y `investigacion/fuentes/ENCARGO-FUENTES.md`.
> Las cifras marcadas «cálculo propio» las derivó el agente de archivos descargados; no son cifras publicadas por la fuente. Las muestras bajadas están en `trabajo-local/fuentes/fuente-F01/` (fuera del repo).

## Resumen

- **Hay material de sobra para dar historia al módulo.** Las cuentas nacionales por rama existen de forma continua desde 1975 (DANE, retropolada a base 2015) y, con bases antiguas, desde 1965; el PIB total desde 1905 (GRECO); el empleo por sector desde 1950 (GGDC, hasta 2010); y la estructura del empleo por rama desde 1958 (DANE, pero solo agricultura e industria hasta 1984, sin nada en 1985-1990 y sin tasa de desempleo; las tasas de participación y ocupación solo desde 1988).
- **Para empresas hay tres capas.** Microdatos públicos de la EAM desde 1992 (manufactura), de comercio desde 2003 y de servicios en 2013-2019, y un censo económico urbano (2023); estados financieros de sociedades grandes desde 2015; y el registro mercantil completo (9,5 millones de filas; las matrículas son masivas desde 1972) para nacimiento y supervivencia.
- **Los parámetros más útiles están en ocho estudios** con tabla y página: Cárdenas (fuentes del crecimiento), Kugler y Kugler (aportes de nómina), tres de Eslava y coautores (reasignación, salida, fricciones de ajuste), Goldberg y Pavcnik (aranceles e informalidad), Mondragón-Vélez y coautores (informalidad) y Arango y Pachón (salario mínimo). Casi todos usan datos de 1982 en adelante; solo Cárdenas mira desde 1955. No hay estimaciones fuertes para 1970-1981.
- **Las series de estructura sectorial no coinciden entre sí.** La participación de la agricultura en el valor agregado a precios corrientes es 18,4 % en 1975 en la retropolación del DANE, 23,0 % en 1970 (GGDC) y 23,9 % en 1975 en el Banco Mundial; en 1990 son 12,7 %, 14,6 % y 17,1 %; la base 1975 del DANE da 25,7 % en 1970 y 24,4 % en 1975, como el GGDC y el Banco Mundial. Hay que elegir una serie para calibrar y documentarlo (ver sección 5).
- **Huecos grandes:** microdatos de empresas y de hogares anteriores a 1992 y 1984, salario mínimo 1950-1994 en tabla, estimaciones de desasignación de recursos para Colombia y probabilidades de detección de la informalidad.
- **Límite de este trabajo.** La cuota de búsquedas web del turno se agotó a mitad del trabajo (200 por turno, compartidas con los demás agentes). Después solo se usó WebFetch y curl sobre URL que ya conocía o que encontré dentro de las propias páginas. Por eso quedan pistas sin explorar (sección 6).

## 1. Qué existe

### 1.1 Cuentas nacionales y series largas (entrada, calibración y validación del crecimiento)

- **DANE, retropolación base 2015, 1975-2013** (12 agrupaciones CIIU Rev. 4; precios corrientes y volumen encadenado de 2015; PIB por producción y por gasto). Anexo Excel verificado y leído. Su nota metodológica documenta las rupturas: usa índices Laspeyres y Paasche, modelos de intervención y conciliación oferta-demanda con QSUT del FMI.
- **DANE, cuentas anuales base 2015, 2005-2025pr** (12, 25 y 61 agrupaciones; cuadro cruzado por actividad y sector institucional; oferta-utilización de 109 ramas desde 2014).
- **DANE, bases antiguas:** base 1975 (1965-1995p; 35 ramas, cuenta de producción por rama, FBKF por sector institucional, administraciones públicas) y base 1994 (1990-2005p). Son ZIP de archivos `.xls` (la base 1975 trae 35 ramas y la base 1994 matrices de oferta y utilización por año 1990-2005); sirven para validar con la clasificación de la época.
- **Banco de la República + GRECO, PIB desde 1905.** Las notas del Banco explican que 1905-1974 sale del libro de GRECO (FCE, 2002) y 1975 en adelante de la serie del DANE. El borrador de GRECO de 1999 (Borrador 121) sí trae los cuadros anuales 1905-1997 de población, PEA, PIB, dinero, tasas, precios, sector externo y sector público, y se descarga con GET. El libro de 2002 está solo en índice.
- **Penn World Table 11.0** (octubre de 2025), Colombia 1950-2023, con capital, horas, capital humano, participación del trabajo, PTF y precios relativos. **Maddison Project 2023**: PIB per cápita y población desde 1800.
- **DANE, PIB departamental** con retropolación preliminar 1980-2025 (libro de 7 cuadros verificado: PIB corriente y de volumen y valor agregado por actividad y departamento) y valor agregado municipal 2011-2024 (geovisor). La página enlaza además PIB departamental por habitante de base 1975 para 1980-1995 (sin probar).
- **Banco Mundial (WDI) y OIT (ILOSTAT)** por API abierta: estructura productiva desde 1965, urbanización desde 1960, salario mínimo desde 1995, empleo por rama 1975-2025 (pero 1975-2000 es solo de ciudades principales y hay un corte en 2001; ver sección 5), empleo informal por rama desde 2007 (sin 2020).

### 1.2 Cambio estructural y empleo histórico (L2: «no tiene historia»)

- **GGDC 10-Sector Database:** valor agregado (corriente y a precios de 2005) por 10 sectores, Colombia 1950-2011, y empleo 1950-2010. **GGDC/UNU-WIDER ETD:** 12 sectores, 1990-2018, con valor agregado a precios de 2015 y empleo.
- **DANE, indicadores de empleo 1958-2018** (archivo `Ind_empleo_1958_2018.xls`): distribución de los ocupados por rama (agricultura e industria desde 1958 con datos de Reyes 1987; las cuatro ramas desde 1991; vacío 1985-1990), tasas de participación y ocupación desde 1988 y subempleo subjetivo desde 1996, empalmados de la ENH, la ECH y la GEIH. No trae tasa de desempleo. Tres archivos compañeros dan posición ocupacional (1985 y 1991-2018), grupos de ocupación (1991-2018) y nivel educativo (1985, 1991-2005 y 2007-2018).
- **IPUMS Internacional:** muestras censales de 1964 (2 %), 1973, 1985, 1993 y 2005 (10 %), con municipios de más de 20.000 habitantes. El DANE tiene fichas de los censos de 1973 y 1985 pero con «Data Access Not Available».

### 1.3 Empresas y productividad (microestructura de mercados, Cournot, entrada y salida)

- **EAM del DANE, 1992-2024,** microdatos anonimizados descargables (se probó 1992: 12,5 MB, 7.955 establecimientos, formatos `.sav`, `.csv`, `.dta`). Con departamento y CIIU de 4 dígitos. **EAC (comercio) 2003-2024 y EAS (servicios) 2013-2019** en el mismo portal (el ANDA no lista EAS posteriores a 2019). **Censo Económico Nacional Urbano 2024** (referencia 2023).
- **Micronegocios:** EMICRON 2019-2025 y su antecesora MICRO 2008-2016, con registro mercantil y RUT (formalización).
- **Estados financieros NIIF de Supersociedades**, datos abiertos 2015-2025 (8,1 millones de filas en resultados, 19,6 millones en situación financiera, unos 44.500 NIT).
- **Registro mercantil (RUES / Confecámaras)** en datos abiertos: 9,47 millones de filas con fechas de matrícula, renovación y cancelación, CIIU y cámara de comercio. El Observatorio de Movilidad Empresarial de Confecámaras trae las cohortes de 2013 a 2017 seguidas hasta 2022 y la de 2019 seguida hasta 2024.

### 1.4 Trabajo, informalidad y salarios (L7)

- **Microdatos de hogares del DANE:** GEIH desde 2008 (con empalmes) y ECH 2001-2006 (2001 solo trimestres III y IV; 2006 solo I y II). La ENH 1984-2000 que usan los estudios no está en el ANDA; solo hay anexos agregados de 1991-2000.
- **RELAB del DANE** (derivado de la PILA): relaciones laborales formales mensuales, enero de 2019 a septiembre de 2026, por sector económico y por tamaño del aportante. **PILA abierta:** solo agregado 2020-2021 por actividad económica, sin municipio.
- **Estudios con datos de hogares:** Mondragón-Vélez y coautores (1984-2006) y Goldberg y Pavcnik (ENH 1986-1998), ambos con informalidad medida como no pago de seguridad social o por tamaño y ocupación.

### 1.5 Estudios con parámetros (para el módulo «parametros»)

Diez fichas: Cárdenas (2001/2007), Kugler y Kugler (2009), Eslava, Haltiwanger, Kugler y Kugler (2004, 2010 y 2013), Goldberg y Pavcnik (2003), Mondragón-Vélez, Peña y Wills (2010), Kugler y Verhoogen (2012), Arango y Pachón (2004) y la evidencia sobre salario mínimo citada de Bell (1997) y Maloney y Núñez (2004).

## 2. Columna vertebral del módulo

1. **DANE, cuentas nacionales empalmadas** (retropolación base 2015 1975-2013 + base 2015 2005-2025pr + bases 1975 y 1994 para validar 1965-1995). Es la única serie oficial por rama con 50 años de continuidad. Calibra el año base y valida toda la trayectoria.
2. **Penn World Table 11.0** (con Maddison 2023 para el nivel de largo plazo). Da capital, horas, capital humano, participación del trabajo y PTF para convertir el motor en un modelo de crecimiento (L1) y comparar con Cárdenas (2001).
3. **EAM del DANE (1992-2024) con los estudios de Eslava, Haltiwanger, Kugler y Kugler.** Distribución de tamaño y productividad por rama, entrada y salida, persistencia y reasignación: es lo que calibra y valida las 124 empresas heterogéneas.
4. **GGDC 10-Sector y ETD** (con los indicadores de empleo del DANE 1958-2018). Cambio estructural 1950-2018 en valor agregado y empleo: la trayectoria que falta para L2.
5. **Mercado laboral y formalidad:** GEIH + ECH + RELAB + EMICRON + ILOSTAT (solo el salario mínimo 1995-2024; su empleo por rama es nacional únicamente desde 2001), con Mondragón-Vélez (2010), Goldberg y Pavcnik (2003) y Kugler y Kugler (2009). Calibran la informalidad, el empleo formal por tamaño y el salario mínimo, y dan las elasticidades que gobiernan `chooseInformality`.
6. **Parámetros estimados en ocho estudios** (fichas D del catálogo), usados como prior para las palancas `payrollTax`, `minWage`, `tariff` y `regulation`.

## 3. Tabla de fuentes

### A. Cuentas nacionales y series largas

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| Penn World Table 11.0 | nacional-anual; 1950-2023 (capital y PTF desde 1954) | abierto, CC BY 4.0 | calibración, validación | alta |
| Maddison Project Database 2023 | nacional-anual; 1800-2022, anual desde 1870 | abierto, CC BY 4.0 | validación | media |
| DANE, retropolación base 2015 | nacional-anual, 12 ramas; 1975-2013 | abierto | calibración, validación, entrada | alta |
| DANE, cuentas anuales base 2015 | nacional-anual, 12/25/61 ramas y sector institucional; 2005-2025pr | abierto | calibración, entrada | alta |
| DANE, cuentas base 1975 | nacional-anual, ramas, FBKF, sector institucional; 1965-1995p | abierto (`.xls` en ZIP) | validación | media |
| DANE, cuentas base 1994 | nacional-anual; 1990-2005p | abierto (`.xls` en ZIP) | validación | media |
| Banco de la República, series históricas de PIB (empalme GRECO-DANE) | nacional-anual; 1905-2021 | abierto vía visor (solo página) | calibración, validación | media |
| GRECO, libro «El crecimiento económico colombiano en el siglo XX» (2002) | nacional-anual; 1905-2000; solo el índice accesible | solo página | estructura | alta |
| GRECO, Borrador 121: series 1905-1997 | nacional-anual; cuadros 1905-1997 | abierto | validación, entrada | media |
| GGDC 10-Sector Database | nacional-anual, 10 sectores; 1950-2011 | abierto | calibración, validación | media |
| GGDC/UNU-WIDER ETD | nacional-anual, 12 sectores; 1990-2018 | abierto, CC BY 4.0 | calibración, validación | alta |
| DANE, PIB departamental | departamento-anual; 1980-2025 (varias bases) | abierto | calibración, validación, entrada | media |
| Banco Mundial, WDI (API) | nacional-anual; 1960-2025 | abierto, CC BY 4.0 | entrada, calibración, validación | media |
| CEPALSTAT | portal; Colombia sin explorar | solo página | validación | media |
| The Conference Board, Total Economy Database | nacional-anual; cobertura de Colombia sin verificar | cuenta gratuita (según la página) | validación | media |

### B. Empresas y demografía empresarial

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| DANE, EAM microdatos | establecimiento; 1992-2024 | abierto (aceptar términos) | calibración, validación, parámetro | alta |
| DANE, EAC y EAS microdatos | empresa; comercio 2003-2024, servicios 2013-2019 | abierto | calibración, validación | alta |
| DANE, Censo Económico Nacional Urbano 2024 | unidad económica; referencia 2023, urbano | abierto | calibración, validación | alta |
| DANE, EMICRON y MICRO | micronegocio; 2008-2016 y 2019-2025 | abierto | calibración, validación | alta |
| Supersociedades, estados NIIF (datos abiertos) | empresa (NIT); 2015-2025, solo sociedades vigiladas | abierto, CC BY-SA 4.0 | calibración, validación | media |
| Supersociedades, portal SIIS | empresa; contenido sin verificar | solo página | calibración | media |
| Confecámaras / RUES, registro mercantil | empresa (con nombres de personas naturales); 9,47 millones de filas; matrículas masivas desde 1972 | abierto, CC BY-SA 4.0 | calibración, validación | media |
| Confecámaras, Observatorio de Movilidad Empresarial | empresa; cohortes 2013-2017 y 2019 a cinco años; solo PDF | abierto | calibración, validación | media |

### C. Trabajo, informalidad, salarios y censos

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| DANE, GEIH microdatos | individuo; 2008-2026 (y empalmes) | abierto (términos del ANDA) | calibración, validación, parámetro | alta |
| DANE, ECH microdatos | individuo; 2001-2006 | abierto | calibración, validación | media |
| DANE, indicadores de empleo 1958-2018 | nacional-anual; ocupados por rama 1958-2018 (con hueco 1985-1990), tasas desde 1988; sin desempleo | abierto (`.xls`) | calibración, validación | media |
| DANE, ENH anexos 1991-2000 | departamento-anual; 1991-2000 | abierto (`.xls`) | calibración, validación | media |
| DANE, anexos mensuales GEIH y serie empalmada | nacional-mensual; 2001-2026 | abierto | calibración, validación, entrada | alta |
| DANE, RELAB (de la PILA) | nacional-mensual por sector y tamaño; 2019-2026 | abierto | calibración, validación | alta |
| Ministerio de Salud, PILA agregado | nacional-mensual por actividad; 2020-2021, sin municipio | abierto, CC BY-SA 4.0 | calibración | media |
| OIT, ILOSTAT (API) | nacional-anual; salario mínimo 1995-2024, empleo por rama 1975-2025 (1975-2000 solo ciudades principales), informal 2007-2025 sin 2020 | abierto | entrada, calibración, validación | media |
| IPUMS Internacional, Colombia | individuo; censos 1964-2005 (muestras 2 % y 10 %) | registro gratuito | calibración, validación | alta |
| DANE, microdatos censos 1973 y 1985 | individuo; 1973 y 1985 | no disponible en el ANDA | calibración | media |
| Banco de la República, mercado laboral histórico | nacional-anual; cobertura sin verificar | solo página | calibración | media |
| Salario mínimo legal 1950-1994 | nacional-anual; no localizado en tabla | pendiente | entrada | media |
| Misión de Empleo (DNP, 2020-2021) | documento; el dominio ya no resuelve | no encontrado | estructura, parámetro | media |

### D. Estudios con parámetros

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| Cárdenas (2001; ESPE 2007), fuentes del crecimiento | nacional-anual; 1955-2000 | abierto (PDF) | parámetro, validación | media |
| Kugler y Kugler (2009), aportes de nómina | establecimiento; 1983-1996, manufactura | abierto (NBER) | parámetro, estructura | alta |
| Eslava, Haltiwanger, Kugler y Kugler (2004), reasignación | establecimiento; 1982-1998 | abierto (NBER) | parámetro, validación, calibración | alta |
| Eslava et al. (2013, NBER 14935), selección de mercado | establecimiento; 1982-1998 | abierto (NBER) | parámetro, validación | alta |
| Eslava et al. (2010, NBER 11656), ajuste de factores | establecimiento; 1982-1998 | abierto (NBER) | parámetro, estructura | alta |
| Goldberg y Pavcnik (2003), informalidad y comercio | individuo; ENH 1986-1998 | abierto (NBER) | parámetro, validación | alta |
| Mondragón-Vélez, Peña y Wills (2010), rigideces e informalidad | individuo; 1984-2006 | abierto (revista Economía) | parámetro, calibración | alta |
| Kugler y Verhoogen (2012), precios, tamaño y calidad | establecimiento; 1982-1998 | abierto (NBER) | estructura, parámetro | media |
| Arango y Pachón (2004), salario mínimo | hogar; ENH 1984-2001, siete ciudades | abierto (Borrador 280) | parámetro | media |
| Bell (1997) y Maloney y Núñez (2004), salario mínimo | individuo; 1981-2001, de segunda mano | pendiente | parámetro | media |

## 4. Cómo se usaría cada fuente clave

Mapa rápido: **entrada** = trayectoria exógena que mueve el modelo; **calibración** = valor que el año base debe reproducir; **validación** = patrón fuera de muestra; **parámetro** = elasticidad estimada.

### 4.1 DANE, cuentas nacionales empalmadas

- **Calibración del año base (2023-2025).** Participación de cada sector en el valor agregado (cuadros 1 y 2 de las cuentas anuales base 2015) y peso del sector institucional (cuadro 6): sociedades, gobierno y hogares como productores. Sugerencia de mapeo a los cinco sectores del motor (decisión de diseño que Edwin o el integrador deben confirmar): agro = A, minería = B, manufactura = C, tecnología = J (más una parte de M y N), servicios = el resto.
- **Entrada.** El PIB real por rama (volumen encadenado 2015) sustituye la tasa fija `P.gM` = 0,65 % por trimestre: da la demanda sectorial exógena de 1975 a 2025 y resuelve parte de L1.
- **Validación.** Un modelo con historia debe reproducir la trayectoria 1975-2013 de las participaciones sectoriales (cálculo propio: agricultura 18,4 % en 1975, 12,7 % en 1990, 8,8 % en 2000 y 5,9 % en 2013; minería 1,7 %, 8,0 %, 6,8 % y 11,2 %; manufactura 21,0 %, 15,8 %, 16,9 % y 13,8 %).
- **Validación fuera de muestra de 1965-1995** con la base 1975 (35 ramas) y de 1990-2005 con la base 1994. La manufactura cae en 1981-1982 en el Cuadro 2 de la retropolación (52.311, 49.436 y 48.818 miles de millones de 2015 en 1980, 1981 y 1982): un episodio que el motor debería reproducir.
- **Precaución.** La retropolación es una reconstrucción con 61 actividades; el DANE advierte las rupturas en su nota metodológica.

### 4.2 Penn World Table 11.0 y Maddison

- **Calibración.** Participación del trabajo (`labsh` ≈ 0,47-0,50; ojo, es 0,472 constante hasta 1970 por extrapolación), depreciación (`delta`), capital humano (`hc`) y personas ocupadas (3,43 millones en 1950; 22,93 en 2023).
- **Validación de la contabilidad del crecimiento.** Cálculo propio sobre PWT 11.0: la PTF a precios nacionales crece +0,70 % anual (1955-1979), -0,78 % (1979-2000) y +0,02 % (2000-2023); el PIB por persona ocupada, +1,85 %, +0,14 % y +1,50 %. Esto reproduce el cuadro de Cárdenas (productividad +1,01 y -0,95 puntos) con menos amplitud. Un motor con función de producción debe reproducir el cambio de signo hacia 1979.
- **Maddison:** nivel de PIB per cápita (3.432 en 1950; 14.469 en 2022, dólares de 2011) como control del nivel y de las tasas por década.
- **Aviso sobre la participación del capital.** Cárdenas usa 0,3; PWT implica cerca de 0,5 (1 - `labsh`). Hacer análisis de sensibilidad con ambos.

### 4.3 EAM y estudios de plantas

- **Calibración.** Distribución de tamaño y de productividad por rama CIIU; dispersión de la PTF; edad y salida. La EAM de 1992 (7.955 establecimientos) es la más antigua pública; para el año base moderno usar 2023-2024.
- **Validación (patrones que el motor debe reproducir):**
  - tasa de salida de plantas ≈ 9 % anual (Eslava et al. 2013, Tabla 1);
  - persistencia de la productividad: 67 % de las plantas conserva su productividad inicial a cinco años (Eslava et al. 2004, Tabla 7);
  - peso de la reasignación: 91,4 % de la productividad agregada antes de las reformas y 94,5 % después (Eslava et al. 2004, Tabla 8);
  - ganancia de PTF por mejor selección tras bajar los aranceles: +3,3 puntos log en 1992-1998 (Eslava et al. 2013, Tabla 7; la misma tabla da +4,6 para los incumbentes de 1985, aunque el texto dice que es menor).
- **Parámetro.** Costos de ajuste: la pérdida de productividad agregada por fricciones de ajuste de factores equivale a 20-25 puntos log (Eslava et al. 2010, Figura 5). Pasa a ser un parámetro de la rigidez de capital y empleo de las empresas.
- **Lo que no se puede replicar:** esos estudios usaron la EAM interna con precios y cantidades por producto. La versión pública permite PTF de ingresos (TFPR) y márgenes, no la PTF física ni los mark-ups por producto.

### 4.4 GGDC 10-Sector, ETD e indicadores de empleo del DANE

- **Entrada.** Trayectoria de empleo por sector 1950-2018, que da el cambio estructural al motor. Cálculo propio con el 10-Sector: la agricultura baja de 56,4 % del empleo en 1950 a 40,3 % en 1970, 30,3 % en 1990 y 18,6 % en 2010; la manufactura se mantiene en 11-14 %.
- **Validación.** Empleo agrícola y manufacturero por década; relación entre valor agregado y empleo por sector (productividad relativa).
- **Cuidado.** El empleo agrícola de la OIT modelado en WDI (19,9 % en 1991 y 14,4 % en 2023) no es comparable con el del GGDC (30,3 % en 1990). Tampoco sirve el empleo por rama de ILOSTAT antes de 2001: son solo ciudades principales (2,1 millones de ocupados en 1975 y 5,9 en 2000, frente a 16,1 millones en 2001).

### 4.5 Mercado laboral e informalidad

- **Calibración de la informalidad inicial** (el diagnóstico menciona cerca de 53 %): GEIH con la definición vigente del DANE (nueva medición 2022) y tasa histórica de Mondragón-Vélez et al.: alrededor de 52 % entre 1984 y 1996, 56 % desde 2001.
- **Distribución de las empresas formales por tamaño.** RELAB, enero de 2019, cálculo propio: 11,9 % del empleo formal en empresas de hasta 10 trabajadores, 16,5 % de 11 a 50, 18,1 % de 51 a 200 y 53,5 % en las de más de 200; tamaño medio por aportante de 3,1; 21,1; 92,7 y 804 relaciones laborales.
- **Entradas.** Salario mínimo nominal 1995-2024 (ILOSTAT: 118.934 pesos en 1995; 1.300.000 en 2024) para la palanca `minWage`; la serie de 1950-1994 está pendiente.
- **Parámetros de informalidad (para `chooseInformality`):**
  - +10 puntos de costos no salariales sube la probabilidad de ser informal entre 5 y 8 puntos (Mondragón-Vélez et al. 2010, p. 83);
  - +20 puntos de la razón mínimo/mediana sube la informalidad 2 puntos con la definición del DANE;
  - -1 punto de arancel sube 0,1 punto la probabilidad de empleo informal (Goldberg y Pavcnik 2003, Tabla 6a, columna 1: -0,092; no es robusto en primeras diferencias). El efecto antes de la reforma laboral de 1990 está en la Tabla 7 (de -0,05 a -0,29) y después de ella no se distingue de cero.
- **Parámetros de empleo formal:** la elasticidad del empleo respecto a la tasa de aportes de nómina va de -0,27 a -0,38 en los años 90 (-0,16 a -0,50 en los 80), y la del salario de -0,14 a -0,23 (Kugler y Kugler 2009, Tabla 3). Los aportes subieron de 35-44 % del salario en 1980 a 51-61 % en 1996 (Tabla 1). Para el salario mínimo, la elasticidad del empleo es 0,15 según Maloney y Núñez (citado, sin verificar el original); Arango y Pachón (2004) dan efectos negativos sobre la probabilidad de empleo y las horas de los jefes de hogar.

### 4.6 Supersociedades, RUES y Confecámaras

- **Calibración.** Márgenes (utilidad sobre ventas), apalancamiento y razón activos/ventas por sector, de los estados NIIF 2015-2025. Sesgo hacia empresas grandes.
- **Validación.** Tasas de nacimiento y supervivencia por cohorte (RUES): la cohorte de 2017 retiene 33 % de las empresas a cinco años (98.692 de 294.880; 24 % con renovación continua), las de 2013-2016 entre 28 y 36 %, y la de 2019, 32 % (Confecámaras, enero de 2024, Tabla 1; octubre de 2025, pp. 20-21). Contraste con la salida anual de plantas de 9 % de la EAM, que a cinco años deja unas 62 de cada 100 (cálculo simple): el RUES es de empresas mucho más pequeñas. Ojo: la página del Observatorio muestra «200.000 nuevas, 50.000 supervivientes, movilidad 0 %»; son cifras de un contador de la página, no de los estudios.
- **Cuidado.** El RUES lleva nombres de personas naturales: solo agregados.

### 4.7 Estudios de crecimiento (Cárdenas)

- **Validación.** Descomposición con alfa = 0,3 y depreciación media de 4,92 %: el producto por persona crece 1,55 % anual en 1955-1979 y 0,66 % en 1980-2000, con aporte de la productividad de +1,01 y -0,95 puntos (Tabla 3). Por década, la productividad aporta +0,91 (1960s), +1,22 (1970s), -0,84 (1980s) y -0,71 (1990s).
- **Hipótesis para el módulo `ilegal`:** el autor atribuye el colapso al aumento del crimen (tesis suya, no un resultado de la descomposición).

### 4.8 Territorio (para regiones y para el módulo «territorio»)

- **DANE, PIB departamental** (1980-2025) y valor agregado municipal (2011-2024) para el tamaño y la especialización de las seis regiones.
- **EAM** con departamento, **CENU 2024** con ubicación, **IPUMS** con municipios mayores de 20.000 habitantes para empleo por rama en 1973-2005, y **RUES** con cámara de comercio: dan estructura económica sub-nacional.

## 5. Hallazgos que cambian el diseño

1. **Cuatro series de estructura productiva, cuatro respuestas.** Participación de la agricultura en el valor agregado a precios corrientes (todo recalculado por el verificador contra los archivos descargados):

   | Año | DANE retropolado (base 2015) | DANE base 1975 | GGDC 10-Sector | Banco Mundial (WDI) |
   |---|---|---|---|---|
   | 1970 | no cubre (la serie empieza en 1975) | 25,7 % | 23,0 % | 25,1 % |
   | 1975 | 18,4 % | 24,4 % | no calculado | 23,9 % |
   | 1980 | 15,2 % | 19,9 % | 18,4 % | no consultado |
   | 1990 | 12,7 % | 16,7 % | 14,6 % | 17,1 % (17,5 % en 1991) |
   | 2000 | 8,8 % | no cubre (termina en 1995) | 10,2 % | 8,3 % |
   | 2010 | 6,9 % | no cubre | 7,9 % | 6,3 % |

   El diagnóstico dice que el agro pesaba cerca de 25 % del PIB en 1970; eso coincide con la base 1975 del DANE, el GGDC y el WDI, no con la retropolación del DANE (que baja el peso de la agricultura 5 o 6 puntos en 1975). Elegir una serie, anotarlo en `src/config.js` y usar las otras como banda de incertidumbre.
2. **La desaceleración de 1980 es de productividad, no de acumulación.** Cárdenas y PWT coinciden en el signo: el motor sin función de producción no puede reproducirla.
3. **La reasignación pesa más del 90 % de la productividad agregada** en la sección cruzada de plantas (Eslava et al. 2004); un modelo con empresas heterogéneas y salida endógena reproduce ese mecanismo, no uno con empresa representativa.
4. **Los aportes de nómina bajaron el empleo formal** más de lo que subieron el costo para el trabajador (traslado parcial al salario). Es evidencia directa a favor de las palancas `payrollTax` y `minWage` como determinantes de la informalidad, pero con coeficientes de manufactura 1983-1996.
5. **Los microdatos más antiguos públicos son de 1992** (EAM), 2001 (ECH) y 2008 (GEIH, según el buscador del ANDA); los de 1973 y 1985 no se pueden bajar del DANE pero sí de IPUMS.
6. **El Banco de la República bloquea las páginas HTML con un muro anti-bots (Radware) a curl y a WebFetch,** pero sus PDF estáticos sí se descargan con GET (se bajaron los Borradores 121 y 280). Las series históricas del Banco se leen en un visor SAS que hay que abrir con navegador.
7. **El empleo por actividad de ILOSTAT no es una serie continua** (hallazgo del verificador): 1975-2000 cubre solo «ciudades principales o áreas metropolitanas» (3.er trimestre; 2,1 millones de ocupados en 1975 y 5,9 en 2000) y desde 2001 es nacional (16,1 millones); faltan 1981-1984 y 2004. Para estructura sectorial del empleo antes de 2001 usar el GGDC, el ETD o los indicadores del DANE.
8. **Los indicadores de empleo del DANE 1958-2018 son más escasos de lo que dice su nombre:** ramas solo de agricultura e industria hasta 1984 (Reyes 1987) y vacío en 1985-1990; tasas de participación y ocupación desde 1988; no hay tasa de desempleo. El 1980 de la serie (31,6 % de agricultura) rompe la tendencia (35,9 % en 1979 y 34,6 % en 1981).

## 6. Qué falta

| Hueco | Estado | Qué haría falta |
|---|---|---|
| Microdatos de la EAM antes de 1992 y la versión interna con precios por producto | no público | Solicitud de acceso al DANE (cuarto seguro) o a los autores de Eslava et al. |
| Microdatos de la ENH 1984-2000 | no están en el ANDA | Solicitar al DANE; los usaron Goldberg y Pavcnik y Mondragón-Vélez |
| Informalidad y empleo por sector 1970-1983 | sin serie (solo agricultura e industria como % de los ocupados en 1958-1984, y nada en 1985-1990) | Las muestras censales de IPUMS (1973 y 1985) dan una foto, no una serie |
| Salario mínimo 1950-1994 en tabla | no localizado | Boletines del Banco de la República o decretos; solo hay gráfico 1984-2001 en el Borrador 280 |
| Stock de capital y PTF oficiales | no hallados | Solo PWT y Cárdenas; falta la serie del Banco de la República o de Fedesarrollo |
| Estimaciones de desasignación de recursos (Hsieh y Klenow) para Colombia | no halladas | Calcularlas con la EAM pública o buscar el estudio |
| Probabilidad de detección y multas de la informalidad (UGPP, DIAN) | no halladas | Documento de la UGPP o de la DIAN; lo comparte con los módulos `fiscal` y `estado` |
| Elasticidad de demanda y márgenes por sector (Cournot) | solo derivable | Estimar con la EAM y los estados NIIF; no hay estudio verificado |
| PILA por municipio | no abierta | Solicitar al Ministerio de Salud o al DANE (RELAB municipal) |
| Estados financieros de Supersociedades antes de 2015 y portal SIIS | sin verificar | Abrir el portal con navegador |
| Misión de Empleo (informe final y documentos de trabajo) | dominio caído | Pedir copia al DNP |
| Distribución de ingresos y hogares (L6) | otra ficha | Módulo `sociedad`; aquí solo hay mercado laboral |
| Relocalización de empresas al país vecino | sin fuente | Módulo `externo` |

**Pistas que no alcancé a explorar por la cuota de búsqueda** (hipótesis, sin verificar): LA-KLEMS (CEPAL) para Colombia; estudios de PTF de Fedesarrollo, del Banco de la República y de Echavarría y coautores; Informe Nacional de Competitividad del Consejo Privado de Competitividad (la página no respondió a tiempo); PIB regional histórico de Bonet y Meisel (1926-1995); Encuesta de Desarrollo e Innovación Tecnológica del DANE (EDIT, catálogos 529-532 en el ANDA); Censo General 2005 en el ANDA (catálogo 421, descargable) para empleo por rama y municipio.

## 7. Reproducibilidad

- Se bajaron muestras a `trabajo-local/fuentes/fuente-F01/`: `pwt/` (PWT 11.0 completo y filas de Colombia), `maddison/`, `ggdc/` (10-Sector), `dane/` (retropolación, agregados 2025, base 1975, RELAB, indicadores de empleo), `eam/` (EAM 1992), `estudios/` (PDF y texto de los estudios), `ilo/`, `wdi/`. Los scripts están en `scratchpad/scripts-F01/`, fuera de esa carpeta. Todo con `python -I`; no se instaló nada.
- Cálculos propios (marcados en el catálogo como «derivado por el agente»): participaciones sectoriales de la retropolación, participaciones de empleo del GGDC, tasas de crecimiento de PWT y distribución de empleo por tamaño de RELAB.
- Citas verificadas en Crossref por DOI (estudios y bases). Las fichas con `verificado.estado = pendiente` o `no_encontrado` son: salario mínimo 1950-1994, Bell y Maloney-Núñez (de segunda mano) y Misión de Empleo.

## Verificación

Verificador adversarial «verif-F01», 5-dic-2026. Muestras en `trabajo-local/fuentes/verif-F01/` (fuera del repo); scripts en `scratchpad/scripts-verif-F01/`.

**Resultado.** 46 fuentes: 35 accesibles, 8 solo página, 2 pendientes y 1 no encontrada. Se probaron las 83 URL del catálogo (`url` y `url_datos` de las 46 fichas; HEAD con `curl -sIL` y, donde HEAD falla, GET con rango): todas responden 200 con GET salvo las dos de `misionempleo.gov.co` (sin DNS) y `ilostat.ilo.org` (403 a curl; la API de ILOSTAT sí responde); las páginas de `banrep.gov.co` responden 200 pero con el captcha Radware (sus PDF solo se bajan con GET), los enlaces firmados de PWT y Maddison dan 403 a HEAD y la Conference Board da HEAD 000 y GET 200. Se descargaron y recalcularon las muestras de PWT, Maddison, DANE (retropolación, RELAB, EAM 1992, indicadores de empleo y anexos GEIH), GGDC 10-Sector y ETD, ILOSTAT y WDI, y se leyeron los diez estudios con `pdftotext`. La base de alianzas no existe en F01: el punto 5 del encargo no aplica. Los 46 registros del catálogo parsean como JSON.

**Correcciones que cambian el uso de una fuente:**
1. ILOSTAT, empleo por actividad: 1975-2000 es solo de ciudades principales y hay un corte en 2001 (de 5,9 a 16,1 millones de ocupados). No es serie continua.
2. Indicadores de empleo del DANE 1958-2018: no traen tasa de desempleo; las tasas empiezan en 1988; las ramas son solo agricultura e industria hasta 1984 y faltan 1985-1990. La nota decía «desempleo y ocupación desde 1958».
3. Confecámaras: la supervivencia a cinco años es 33 % (cohorte 2017: 98.692 de 294.880) y 32 % (cohorte 2019), no «25 % de 200.000»; esas cifras eran de un contador de la página.
4. Goldberg y Pavcnik: el efecto del arancel «antes de 1990» está en la Tabla 7, no en la 6a (cuyo -0,092 es de todos los años y no es robusto en primeras diferencias); el 60-80 % del costo de despido es de Eslava et al.
5. GEIH: los microdatos del ANDA empiezan en 2008, no en 2010; EAS llega solo a 2019; los anexos de la GEIH no traen informalidad.
6. Eslava et al. (2013), Tabla 7: para los incumbentes de 1985 la ganancia es +4,6 puntos log, mayor que los +3,3 de todas las plantas, aunque el texto diga que es menor.
7. La retropolación DANE base 2015 da 18,4 % de agricultura en 1975; la base 1975 del mismo DANE da 24,4 % (25,7 % en 1970), como GGDC y WDI.

**Límite:** la cuota de búsquedas web del turno estaba agotada, de modo que no se buscaron ubicaciones nuevas para la Misión de Empleo ni el salario mínimo 1950-1994; la serie del Banco de la República (PIB 1905-2021 y mercado laboral) no se puede leer desde este equipo y queda en `solo_pagina`.

| fuente | estado | cómo | nota |
|---|---|---|---|
| Penn World Table 11.0 | accesible | GET de la hoja Excel (5,8 MB) y lectura de las 74 filas de COL; metadatos en la API de Dataverse | Sin cambios. labsh, emp, PTF y tasas derivadas coinciden. HEAD da 403 (URL firmada); GET funciona. |
| Maddison Project 2023 | accesible | GET del Excel (4,9 MB) y lectura de COL (157 observaciones) | Sin cambios. 3.432 (1950), 7.693 (1990) y 14.469 (2022) confirmados. |
| GGDC 10-Sector | accesible | GET del Excel y recálculo de participaciones de valor agregado y empleo | El empleo llega a 2010, no a 2011 (aclarado). Todas las participaciones del catálogo coinciden. |
| GGDC/UNU-WIDER ETD | accesible | descargado ETD_230918.xlsx; COL con VA, VA_Q15 y EMP, 1990-2018, 12 sectores | Sube de solo_pagina a accesible; se agregó el enlace directo y la participación del empleo agrícola (31,2; 25,4; 19,3; 19,0 %). |
| DANE, retropolación base 2015 | accesible | GET del Excel; participaciones recalculadas sobre B.1b | Participaciones coinciden. Se añadió 2010 (agricultura 6,9 %), que la nota daba por no extraíble. |
| DANE, cuentas anuales base 2015 | accesible | GET del Excel; hojas y encabezados 2005-2025pr | Sin cambios. |
| DANE, cuentas base 1975 | accesible | ZIP de 47 archivos `.xls`; el de PIB por ramas leído con Excel (35 ramas) | Se añadieron participaciones calculadas: agricultura 25,7 % en 1970 y 24,4 % en 1975, que casan con GGDC y WDI y no con la retropolación. |
| DANE, cuentas base 1994 | accesible | ZIP abierto: 152 archivos `.xls` de 1990-2005; celdas sin leer | Sube de solo_pagina a accesible: 152 archivos, con matrices de oferta y utilización 1990-2005. |
| Banco de la República, series históricas de PIB | solo_pagina | curl: captcha Radware; el visor SAS no da tabla | Sigue solo_pagina; no se puede confirmar 1905-2021 desde este equipo. |
| GRECO, libro de 2002 (índice) | solo_pagina | PDF del índice (163 KB) leído con pdftotext | Sin cambios (solo el índice). |
| GRECO, Borrador 121 | accesible | PDF (512 KB) leído; índice, sección 2.2 y hoja PIB | Fuente del PIB 1950-1996 es López, Gómez y Rodríguez (1996), no 1950-1993; se suavizó que sea «la fuente» del empalme del Banco (el Banco cita el libro de 2002). |
| DANE, PIB departamental | accesible | GET de los anexos 2025pr y de la retropolación 1980-2025pr (2,4 MB) | El enlace de retropolación 1980-2025pr se probó y pasó a ser url_datos; hay PIB departamental de base 1975 (1980-1995) sin probar. |
| DANE, EAM microdatos | accesible | ZIP de 1992 descargado; CSV con 583 columnas y 7.955 filas; catálogos del ANDA | Hallazgos: `periodo` vale 2092 en todo el archivo de 1992; CIIU2N4 viene a 4 dígitos solo en 73 % de los registros; un `nordest` repetido. |
| DANE, EAC y EAS microdatos | accesible | GET con rango del ZIP de 2019; buscador del ANDA | La EAS solo llega a 2019 en el ANDA (decía «y siguientes»). |
| DANE, CENU 2024 | accesible | HEAD 200 al ZIP y ficha 917 leída | Sin cambios. |
| DANE, EMICRON y MICRO | accesible | HEAD 200 al módulo de 2019; buscador del ANDA | Sin cambios. |
| DANE, GEIH microdatos | accesible | GET con rango del ZIP de enero de 2010; buscador del ANDA | La GEIH empieza en 2008 en el ANDA, no en 2010. |
| DANE, ECH microdatos | accesible | buscador del ANDA y GET con rango de un ZIP (PK) | Sin cambios (2001 solo trimestres III-IV y 2006 solo I-II). |
| DANE, indicadores de empleo 1958-2018 | accesible | cuatro `.xls` leídos celda por celda con Excel | Corrección grande: no trae tasa de desempleo; tasas desde 1988; ramas 1958-1984 solo agricultura e industria y vacío en 1985-1990; los nombres de los archivos compañeros estaban cruzados. |
| DANE, ENH anexos 1991-2000 | accesible | GET del `.xls` de diciembre de 2000; notas leídas | Sin cambios. |
| DANE, anexos GEIH y serie empalmada | accesible | GET de los dos Excel (7,6 y 3,7 MB) y lectura de la hoja nacional | Se quitaron de las variables la informalidad y los departamentos: no están en los anexos. |
| DANE, RELAB | accesible | GET del Excel; recalculados totales, tamaños y participaciones | Sin cambios; todas las cifras recalculadas coinciden. |
| DANE, censos 1973 y 1985 | solo_pagina | fichas 117 y 115; «Data Access Not Available» | Sin cambios. |
| IPUMS Internacional, Colombia | solo_pagina | página de detalle (32 KB) leída con curl | Tamaños y fracciones coinciden; variables sin verificar y descarga con registro. |
| Supersociedades, estados NIIF | accesible | API Socrata: conteos, NIT, fechas, columnas y licencia | Conteos exactos (8.091.357 filas; 44.497 NIT); unidad «miles de pesos» confirmada en la descripción. |
| Supersociedades, portal SIIS | solo_pagina | GET 200 de 2 KB (aplicación de página única) | Sin cambios. |
| Confecámaras/RUES, registro mercantil | accesible | API Socrata: conteos, columnas y matrículas por año | Cobertura desde 1972 (antes: año mínimo no obtenido); 49 mil filas con fecha no válida. |
| Confecámaras, Observatorio de Movilidad | accesible | tres PDF descargados y leídos con pdftotext | Corrección: cohortes 2013-2017 (33 % en 2017) y 2019 (32 %); las cifras 200.000 / 50.000 / 0 % de la página no son de los estudios. |
| Minsalud, PILA agregado | accesible | API Socrata: conteo, columnas y fechas | Sin cambios. |
| Banco Mundial, WDI | accesible | GET de ocho indicadores en JSON; valores recalculados | Valores coinciden; se añadió el de 1990 (agricultura 17,1 %; urbana 69,5 %). |
| OIT, ILOSTAT | accesible | GET de los tres CSV; años, fuentes y notas de cobertura revisados | Advertencia: empleo por actividad 1975-2000 solo de ciudades principales, corte en 2001, faltan 1981-1984 y 2004; informal sin 2020. El salario mínimo coincide. |
| Banco de la República, mercado laboral | solo_pagina | curl: cascarón del visor SAS y captcha | Sin cambios. |
| Salario mínimo 1950-1994 | pendiente | búsqueda sin resultado; ILOSTAT empieza en 1995 | Sigue pendiente; no forma parte de la columna vertebral. |
| Misión de Empleo (DNP) | no_encontrado | DNS: misionempleo.gov.co no resuelve (también con www y en dnp.gov.co) | No existe en la red desde este equipo; ya estaba fuera de la columna vertebral. No se pudo buscar otra ubicación (cuota de búsquedas agotada). |
| Conference Board, TED | solo_pagina | GET de la página (294 KB); datos con cuenta gratuita | Sin cambios (131 países; Colombia sin comprobar). |
| CEPALSTAT | solo_pagina | GET de la portada (cascarón JavaScript) | Sin cambios. |
| Cárdenas (2001) | accesible | PDF (271 KB) leído; Tabla 3 y notas 8 y 9 | Cifras correctas; el texto de 1,55 y 0,66 está en la p. 12 del PDF (decía 11). |
| Kugler y Kugler (2009) | accesible | PDF NBER leído; Tablas 1 y 3 | Todas las cifras de las Tablas 1 y 3 coinciden. |
| Eslava et al. (2004) | accesible | PDF NBER leído; Tablas 7 y 8 y secciones 5.2 y 6 | Todas las cifras coinciden (Tabla 8; persistencia de la Tabla 7). |
| Eslava et al. (2013) | accesible | PDF NBER leído; Tablas 1 y 7 | Cifras coinciden; el texto y la Tabla 7 se contradicen para los incumbentes de 1985 (4,6 en la tabla; «menor» en el texto). |
| Eslava et al. (2010) | accesible | PDF NBER leído; sección 6 y Figura 5 | Cifra correcta; está en la p. 17 impresa (decía 16). |
| Goldberg y Pavcnik (2003) | accesible | PDF NBER leído; Tablas 1b, 6a y 7 | Corregido: el -0,092 de la Tabla 6a es de todos los años y no es robusto; el efecto previo a 1990 está en la Tabla 7; el 60-80 % de costos de despido es de Eslava et al.; aranceles de solo 21 industrias. |
| Mondragón-Vélez et al. (2010) | accesible | PDF de la revista leído; Tablas 1 y 2 y texto | Todas las cifras de las Tablas 1 y 2 y del texto coinciden. |
| Kugler y Verhoogen (2012) | accesible | PDF NBER descargado (502 KB); resumen leído | Sube de solo_pagina a accesible; los coeficientes siguen sin extraerse. |
| Arango y Pachón (2004) | accesible | PDF del Banco leído; Tabla 3 | Los coeficientes de la Tabla 3 coinciden. |
| Bell (1997) y Maloney y Núñez (2004) | pendiente | solo la cita de segunda mano en Kugler y Kugler | Sigue pendiente; la frase de Kugler y Kugler está confirmada, los originales no. |
