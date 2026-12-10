# F06. Fuentes para el módulo `tierra` (propiedad rural, informalidad, restitución, reforma agraria)

Etiqueta del agente: fuente-F06. Fecha de la búsqueda: 5-dic-2026. Catálogo con los detalles: `datos/catalogo/F06.json` (44 entradas, todas con `modulos` que incluyen `tierra`).

**Resumen.** Hoy hay datos abiertos y verificables a escala **municipal** para tres cosas: informalidad de la tenencia (UPRA, 2014 y 2019), restitución de tierras (URT, 2011-2026) y estructura de la propiedad (IGAC y UPRA, nivel nacional y departamental en PDF; municipal en anexos de difícil acceso). Hay microdatos del Censo Agropecuario de 2014. Antes de 2000 solo hay series **nacionales** (Gini de tierras de CEPAL y series de baldíos del INCODER vía el informe del CNMH, que también reparte los baldíos por departamento). No se encontró ninguna serie municipal de 1970 a 1990.

Se agotó el presupuesto de `WebSearch` de la sesión (200 búsquedas por turno, compartido con los demás agentes) cuando faltaban pistas por buscar. Las pistas que quedaron sin buscar se listan en «Qué falta».

## 1. Qué existe

### A. Estructura de la propiedad y concentración (el «nivel» del Gini)

- **Serie nacional de Gini de tierras:** 0,86 (1970), 0,79 (1985) y 0,79 (1994) de CEPAL (2004), reproducidos por Pachón (2021, Tabla 1). Desde 2000 el IGAC publica una serie anual: 0,854 (2000), 0,863 (2010), 0,874 (2011) (Pachón 2021, Tabla 5, que cita el Atlas del IGAC de 2012). La UPRA da 0,861; 0,861; 0,869 y 0,868 para 2015-2018 (predios privados con destino agropecuario en frontera agrícola); su edición 2019 revisó 2018 a 0,863 y da 0,864 para 2019 (Tabla 40). El IGAC (2024-2025) da 0,89 para el Gini de **propietarios** de todos los predios rurales privados, 0,87 dentro de la frontera agrícola y 0,86 con destino agropecuario.
- **Mecanismo de la concentración (Ibáñez y Muñoz 2011).** El Gini de predios pasa de 0,853 a 0,86 entre 2000 y 2010, pero el Gini de **propietarios** sube de 0,877 a 0,891, porque pocos propietarios compran más predios. La brecha se abre desde 2005. En el 54,3 % de los municipios subió la concentración y en el 45,2 % bajó. El Gini municipal de 2010 tiene media 0,69.
- **Tierra rural en cifras (CNA 2014, ficha del estudio):** 113,7 millones de ha rurales; 74,8 M ha de propiedad privada en 3.803.211 predios; 5,2 M ha en 166 territorios colectivos de comunidades negras; cerca de 32 a 34 M ha en 756 resguardos indígenas.
- **Estructura por tamaño (IGAC 2025):** el microfundio es 62,2 % de los predios y 4,2 % del área; el latifundio es cerca de 1 % de los predios y 39 % del área; la mediana propiedad es 10,2 % de los predios y 40,9 % del área (predios privados en frontera agrícola).
- **Uso del suelo:** subutilización 39,2 %, uso adecuado 28,6 % y sobreutilización 27,1 % de 42,74 M ha de frontera (IGAC 2025). La frontera agrícola de la UPRA suma 42,9 M ha: 22,8 M condicionadas y 20,1 M no condicionadas (cálculo propio sobre `fyc7-sbtz`).

### B. Informalidad de la tenencia

- **UPRA, índice de informalidad municipal** de 2014 y de 2019 en datos.gov.co (1.122 municipios, CSV). Nacional: 54,31 % de los predios en 2014 y 52,7 % en 2019. Municipios con informalidad de 75 % o más: 210 en 2014 y 175 en 2019 (el CSV de 2019 reproduce los 175; el texto del informe de 2014 dice 288, pero ni su tabla municipal ni el CSV lo respaldan). El método cambió en 2019, y la UPRA lo dice.
- Cálculo propio: correlación municipal 2014-2019 = 0,715; la informalidad media en municipios PDET es 0,618 frente a 0,535 en el resto.

### C. Despojo, abandono y restitución

- **URT en datos.gov.co:** solicitudes por municipio (177.929 acumuladas al 30-nov-2026, en 1.044 municipios), solicitudes con demanda, sentencias de ruta individual (11.823 sentencias, 312.322 ha con orden, 569 municipios), sentencias de ruta étnica, solicitudes por mes (junio de 2011 a noviembre de 2026) y solicitudes del RUPTA.
- **Embudo de la URT (informe de gestión 2025):** 14,2 M ha inscritas, 13,9 M ha demandadas, 0,94 M ha en sentencias y 0,63 M ha entregadas. Cuidado: las ha inscritas incluyen territorios colectivos extensos.
- **Estimaciones del tamaño del despojo** (CNMH 2016, Tabla 49): de 1,2 M ha (Ibáñez, Moya y Velásquez 2006) a 10 M ha (catastro alternativo); la Comisión de Seguimiento (ENV-2010) estima 6,6 M ha.
- **RUV de la UARIV** con hecho «abandono o despojo forzado de tierras»: 52.271 personas por ocurrencia (acumulado, corte 30/09/2026; 52.445 en el último corte, 31/10/2026). Hay una trampa de apilamiento de cortes (véase la sección 4).

### D. Reforma agraria y baldíos (historia)

- **Baldíos adjudicados** (INCODER, serie 1903-2012, reproducida en el informe del CNMH): unos 23 M ha a particulares en 112 años, equivalentes a ≈ 61 % de la propiedad privada rural del catastro de 2009 (38,4 M ha). Entre 1962 y 1987 fueron 293.185 adjudicaciones y 10,29 M ha.
- **Fondo Nacional Agrario:** compras del PNR de 1982-1987 (264 predios, 99.808 ha) y compra subsidiada de la Ley 160 en 1995-2000 (303.503 ha ingresadas; 295.619 ha repartidas a 20.681 familias). En el mismo periodo las compras suben a 100.557 ha en 1996 (56.173 ha en 1995) y caen a 15.212 ha en 2000.
- **Ley 160 de 1994:** meta de 1.000.000 ha, entregadas 598.332 ha (Ibáñez y Muñoz). Entre 2002 y 2007 el INCODER asignó 53,4 % como baldíos a colonos, 37,9 % como baldíos a comunidades afro y solo 5,6 % como reforma agraria.
- **Pastos y agricultura (MinAgricultura y DNP 1990, vía CNMH):** de 1950 a 1988 los pastos pasan de 12,1 a 26,7 M ha y el área agrícola de 2,6 a 4,3 M ha.

### E. Posacuerdo

- **Acuerdo Final (2016), punto 1:** Fondo de Tierras de 3 M ha en 12 años y formalización de 7 M ha. **ANT (portada del observatorio, actualizada el 15-may-2024):** 826.735 ha dispuestas para la reforma agraria, 2.370.162 ha formalizadas y 2.335.560 personas en el RESO.
- **PDET (ART):** 170 municipios en 16 subregiones y 33.007 iniciativas por municipio y pilar (3.316 son del pilar de ordenamiento social de la propiedad).

### F. Mercado y uso

- UPRA: precios comerciales de la tierra rural (rangos, foto de 2022), avalúos 2019 y unidades físicas homogéneas de la UAF. EVA (área sembrada por municipio y cultivo, 2006-2025). Inventario bovino por ciclo de vacunación (≈ 28 M cabezas en 2019 y ≈ 29 M en 2025, cálculo propio).

## 2. Columna vertebral (6 fuentes)

1. **UPRA, índice de informalidad municipal 2014 y 2019** (`upra-indice-informalidad-municipal-2019`, `-2014`). Es la única variable municipal abierta, con dos cortes, que mide la precariedad de los derechos de propiedad. Alimenta el estado inicial de cada municipio y permite validar fuera de muestra (2014 predice 2019 con r = 0,72).
2. **IGAC (2024, 2025) y UPRA (2018, 2019): Gini de la propiedad.** Fija el nivel de concentración nacional y departamental (0,86-0,89), la estructura por tamaño y el conflicto de uso. Los anexos por municipio del IGAC estaban en enlaces de SharePoint que hoy están revocados («Este vínculo se ha quitado»); el municipal solo se ve en los visores ArcGIS del IGAC; el panel del CEDE es otra ruta.
3. **URT en datos.gov.co** (solicitudes, demandas, sentencias, series mensuales). Es el registro administrativo con más detalle espacial y temporal de despojo declarado y de la respuesta del Estado: da el embudo de cuatro etapas y la capacidad judicial.
4. **Censo Nacional Agropecuario 2014, microdatos** (`dane-cna-2014-microdatos`). Es la única fuente a escala de unidad productora, vereda y municipio con tenencia, uso del suelo, tierras colectivas y desplazamiento del hogar. Sirve para derivar distribuciones de tamaño y tenencia que ningún informe publica por municipio.
5. **Ibáñez y Muñoz (2011) y Albertus y Kaplan (2013).** Son los dos estudios que dan el mecanismo y el sentido de los efectos: la concentración sube por compra múltiple de predios y se asocia con presencia armada; la reforma agraria del INCORA fue pequeña, dispersa y mayor donde había amenaza insurgente y élites en juego. De Albertus y Kaplan solo se verificó el resumen (texto completo de pago): no hay coeficientes.
6. **CNMH (2016) con las series del INCODER y del INCORA.** Es la única entrada para 1962-1995 (baldíos, compras de tierra, pastos). Es una fuente secundaria: los originales no se localizaron.

## 3. Tabla de fuentes

| Nombre | Unidad y cobertura | Acceso | Uso | Calidad |
|---|---|---|---|---|
| UPRA, índice de informalidad municipal 2019 (`nr49-4vwb`) | municipio, foto dic-2019, 1.122 filas (21 con -1) | abierto, CSV | calibración, validación | media |
| UPRA, índice de informalidad municipal 2014 (`ry73-kuaz`) | municipio, foto dic-2014 (28 con -1) | abierto, CSV | calibración, validación | media |
| UPRA, informalidad departamental 2014 y 2019 (`2ask-qaam`, `hc6u-q778`) | departamento, 32 filas | abierto, CSV | calibración | media |
| UPRA, informes de informalidad 2014 y 2019 (PDF) | nacional, departamento y municipio | abierto, PDF | estructura, calibración | media |
| IGAC, Fragmentación y distribución de la propiedad rural 2024 | nacional, departamento y municipio; catastro 2023 y 2019 | abierto (PDF); anexos xlsx en SharePoint con vínculos revocados | calibración, validación, parámetro | alta |
| IGAC, resumen de la segunda edición 2025 | nacional y departamento | abierto, PDF | calibración, validación | alta |
| UPRA, distribución de la propiedad rural 2018 (serie 2015-2018) y 2019 | nacional, departamento y municipio, 2015-2019 | abierto, PDF de 72-80 MB | calibración, validación | alta |
| IGAC, Atlas de la distribución de la propiedad rural 2012 | nacional y municipal, 2000-2011 | no se localizó el PDF original | calibración, validación | alta (indirecta) |
| Pachón (2021), Gini de tierras 1970-2019 | nacional, años sueltos | abierto, PDF | calibración, validación | media |
| Ibáñez y Muñoz (2011), Nota de Política 9 | nacional anual y municipal, 2000-2010 | abierto, PDF | calibración, validación, parámetro | alta |
| Offstein (2005), Documento CEDE 3267 | nacional, departamento y municipio, IGAC | PDF bloqueado por desafío anti-robots | parámetro | media |
| CEDE, Panel Municipal 1993-2023 | municipio-año | solicitud por correo; usuarios uniandinos con cuenta | calibración, validación, entrada | alta |
| DANE, CNA 2014, microdatos | UPA, vereda y municipio; 2014; zip por departamento | abierto, CSV y SPSS (496 MB el nacional) | calibración, validación, estructura | alta |
| CNMH (2016), Tierras y conflictos rurales | nacional y departamento; baldíos 1827-2012; FNA 1983-2000 | abierto, PDF de 12 MB | entrada, calibración, estructura | media |
| Albertus y Kaplan (2013), JCR | municipio-año, 1988-2000 | de pago; sin replicación localizada | parámetro, validación | alta |
| URT, solicitudes por municipio (`33hn-pgph`, `s87b-tjcc`, `tx4f-vbmu`) | municipio acumulado, 1.044 filas, corte 30-nov-2026 | abierto, CSV | calibración, validación | alta |
| URT, sentencias ruta individual y étnica (`xm93-q47q`, `p4xs-jmek`) | municipio acumulado: 569 municipios más una fila TOTAL, y 88 municipios en formato largo (438 filas) | abierto, CSV | calibración, validación | alta |
| URT, solicitudes por mes (`2df8-4uep`) | nacional mensual, 2011-06 a 2026-11 | abierto, CSV | calibración, validación, entrada | alta |
| URT, demandas por oficina y mes (`snu8-n63b`) y RUPTA (`wcv7-2aau`) | oficina territorial; sin municipio | abierto, CSV | calibración | alta / media |
| URT, informe de gestión 2025 | nacional acumulado | abierto, PDF (certificado TLS del sitio mal configurado) | calibración, validación | alta |
| UARIV, RUV por hechos, municipal (`9qih-4vkc`) | municipio acumulado, sin año; 29 cortes apilados | abierto, CSV de 11,5 M filas | calibración, validación | media |
| UPRA, frontera agrícola 1:100.000 (`fyc7-sbtz`) | polígono-municipio, versión 4.1 | abierto, CSV y geojson | estructura, calibración | alta |
| UPRA, precios de la tierra, avalúos 2019 y UAF (`rttb-pk7n`, `fy2r-gwsd`) | polígono-municipio, foto de 2022 | abierto, CSV | estructura, calibración, parámetro | media |
| EVA 2006-2018 y 2019-2025 (`2pnw-mmge`, `uejq-wxrr`) | municipio-cultivo-año | abierto, CSV | entrada, calibración | media |
| FNG, inventario bovino por ciclo (`cea5-4ctf`) | municipio-ciclo, 2019-2026 | abierto, CSV | entrada, validación | media |
| ART, municipios PDET (`idrk-ba8y`) | 170 municipios en 16 subregiones | abierto, CSV | estructura, validación | alta |
| ART, iniciativas PDET (`gmvf-t63e`) | 33.007 iniciativas por municipio y pilar | abierto, CSV de 31 MB | calibración, estructura | media |
| ART, avance de atención del PNIS (`v4pt-rnn9`) | 56 filas municipales | abierto, CSV | validación (cruce con `ilegal`) | media |
| ANT, Observatorio de Tierras Rurales | nacional, departamento y municipio; sin fecha de corte | portal; sin archivo verificado | calibración, validación | media |
| Instituto Kroc, Barometer Initiative | nacional trimestral, 578 estipulaciones | portal con informes en PDF | validación, estructura | alta |
| Acuerdo Final 2016, punto 1 | documento | abierto, PDF | estructura, parámetro | alta |
| Ley 1448 de 2011 y Ley 160 de 1994 | documento | abierto, HTML | estructura | alta / media |
| Mininterior, resguardos indígenas 2020 (`epzt-64uw`) | resguardo-municipio, solo población | abierto, CSV | estructura | baja |
| IGAC, transacciones inmobiliarias 2015-2023 (`7y2j-43cv`) | transacción, 32 M de registros | requiere cuenta (la API responde 403) | calibración | media |

## 4. Cómo se usaría cada fuente clave

Las ecuaciones son una **propuesta de diseño** del módulo `tierra`, no un resultado. Cada una indica qué valor deben reproducir los datos. Las claves de estado son por municipio `m` y año `t`.

**Estado inicial de cada municipio (entrada).**
- `G_m` (concentración) sale de los anexos del IGAC 2024 o del panel del CEDE; si no hay Gini municipal, se genera a partir de la distribución por tamaño del CNA 2014 y se reescala para que el promedio nacional dé 0,86-0,89.
- `I_m` (informalidad) = `informalid` de UPRA 2019, con los -1 tratados como dato faltante.
- `F_m` (frontera) sale de `fyc7-sbtz` y el uso del suelo de EVA y del inventario bovino.
- La máscara PDET y la etiqueta étnica salen de ART y del CNA (variable `PRED_ETNICA`).

**Ecuación 1: concentración (parámetro, calibración y validación).** `G_{m,t+1} = G_{m,t} + a·c_{m,t} − b·r_{m,t}`, donde `c` es la presión de acaparamiento (compras de varios predios por pocos propietarios, creciente con la presencia armada) y `r` la redistribución (restitución más Fondo de Tierras). Los datos de Ibáñez y Muñoz fijan el objetivo: el Gini de propietarios sube de 0,877 a 0,891 en 2000-2010, la brecha con el Gini de predios se abre desde 2005 y el 54,3 % de los municipios sube. El nivel de 2023 (0,89) y la estabilidad 2015-2018 (0,861 a 0,869) sirven de validación fuera de muestra. Falta un coeficiente de presencia armada sobre la concentración: la nota solo da una correlación.

**Ecuación 2: informalidad (calibración y validación).** `I_{m,t+1} = I_{m,t} + κ·colonización_{m,t} − φ·formalización_{m,t}`, con `formalización` de la ANT y la URT (el índice de 2019 ya descuenta lo regularizado). Objetivos: nacional de 54,31 % (2014) a 52,7 % (2019), correlación municipal 0,715 y 175 municipios por encima de 75 % en 2019 (210 en 2014 según el CSV). Cuidado con el cambio de método: parte de la diferencia 2014-2019 no es real.

**Ecuación 3: embudo de restitución (calibración y validación).** Cuatro colas encadenadas: solicitud, inscripción, demanda y sentencia/entrega, con tasas de paso `p_{k→k+1}` y un tope de capacidad judicial por oficina (`snu8-n63b`). Los datos dan:
- el flujo mensual de entrada desde junio de 2011 (pico de 30.735 solicitudes en 2013; 2.379 en 2020; 8.490 en 2025);
- los stocks municipales (50.563 solicitudes inscritas, 69.187 no inscritas, 38.629 en trámite);
- 18.825 solicitudes resueltas en sentencia en la ruta individual (≈ 37 % de las 50.563 inscritas), con 26,4 ha por sentencia;
- el rezago judicial en la zona PDET: 52,3 % de las solicitudes están en municipios PDET y 43,4 % de las sentencias (una brecha de unos 9 puntos);
- en hectáreas, 0,94 M ha en sentencias (0,31 M de la ruta individual) y 0,63 M ha entregadas frente a 14,2 M ha inscritas.

**Ecuación 4: despojo y abandono como choque (entrada y calibración).** `D_{m,t} ∝ intensidad_conflicto_{m,t} · (1 − título_m)`: la informalidad facilita el despojo (solo 31,2 % de los desplazados propietarios tenía título formal; Ibáñez y Muñoz). Los objetivos agregados van de 1,2 a 10 M ha según la fuente (CNMH, Tabla 49), un rango demasiado amplio para calibrar con un único valor: conviene usar el rango como intervalo de incertidumbre. La distribución espacial sale de las solicitudes de la URT. Falta la serie anual por municipio de abandono y desplazamiento (véase «Qué falta»).

**Regla 5: reforma agraria condicionada (parámetro y validación; alianzas).** Probabilidad de reforma `P_{m,t}` creciente con la amenaza insurgente y decreciente con el poder de los terratenientes locales (Albertus y Kaplan, 1988-2000). Referencias de escala: baldíos de 10,29 M ha entre 1962 y 1987; Ley 160 con 598.332 ha entregadas frente a la meta de 1 M ha; la ANT con 826.735 ha dispuestas para la reforma agraria (portada del observatorio, actualización del 15-may-2024) frente a la meta de 3 M ha del Fondo de Tierras en 12 años (el Acuerdo implica 250.000 ha al año).

**Regla 6: uso del suelo y ganadización (entrada y validación).** Superficie en pastos y área agrícola 1950-1988 (CNMH), frontera agrícola (42,9 M ha), subutilización de 39,2 % (IGAC 2025), hato de ≈ 29 M cabezas. Sirve para la restricción de tierra disponible del módulo `economia`.

**Artificios de implementación recomendados.**
- Usar el código DIVIPOLA de cinco dígitos como llave común; hay que rellenar con ceros a la izquierda (los CSV de la URT y de la UPRA lo traen como número o como texto).
- Tratar `informalid = -1` como dato faltante, no como cero.
- Para años anteriores a 2000, usar las series nacionales (0,86 en 1970; 0,79 en 1985 y 1994) como objetivo del nivel medio y no inventar dinámica municipal. El salto 0,79 a 0,85 entre 1994 y 2000 mezcla bases (censos o estimaciones frente a catastro).
- Mantener la distinción Gini de predios, Gini de propietarios y Gini en frontera agrícola: son universos distintos (0,86 a 0,89).

### Trampas de uso

1. **RUV en datos.gov.co:** el conjunto apila 29 cortes mensuales (jun-2024 a oct-2026; ≈ 430.000 filas cada uno) sin año de ocurrencia; `fecha_corte` es texto con formatos mezclados, así que hay que filtrar con la cadena exacta antes de sumar. El hecho «desaparición forzada» (y otros) aparece con tres codificaciones de tildes. La propia UARIV advierte que las personas por hecho no son víctimas únicas.
2. **Inventario bovino (FNG):** hay dos ciclos de vacunación por año; sumar ambos duplica el hato.
3. **URT:** las solicitudes están en el municipio del **predio**, no en el del solicitante. La serie mensual y el informe de gestión difieren en 2025 (8.490 frente a 8.041). Los datos son de quien solicitó, no del despojo real.
4. **UPRA:** `area_ha` en el índice de informalidad es el área del municipio, no la rural predial: no sirve como ponderador.
5. **EVA:** las dos bases (2006-2018 y 2019-2025) usan nombres de columna distintos; es una estimación por consenso, no un censo.
6. **CNMH:** las tablas son transcripciones del INCODER y del INCORA; verificar contra el original antes de calibrar con ellas.
7. **Sitio de la URT:** el certificado TLS no coincide con el servidor; `curl` solo responde con `-k`.
8. **URT, sentencias de ruta individual (`xm93-q47q`):** la última fila del CSV es «TOTAL»; sumar toda la columna duplica las cifras (el catálogo traía 23.646 sentencias en vez de 11.823 antes de la verificación).
9. **URT, RUPTA (`wcv7-2aau`):** más del 90 % de la suma (57.236 de 62.973) son cancelaciones de la medida de protección, no solicitudes nuevas.
10. **UPRA, informalidad 2014:** el texto del informe (288 municipios con 75 % o más) no coincide con su propia tabla ni con el CSV (210); usar el CSV.

## 5. Qué falta

- **1970-1990 a escala municipal:** no se halló nada. Lo más cercano son series nacionales (Gini de CEPAL, baldíos del INCODER). El Censo Agropecuario de 1970-71 y otros censos antiguos no se localizaron en datos abiertos; podrían existir en publicaciones del DANE o en FAO, pero no se buscaron.
- **Adjudicación de baldíos y formalización de la ANT por municipio y año:** no hay conjunto abierto en datos.gov.co (solo activos de información). Hay que pedir los microdatos a la ANT por solicitud de información. Tampoco se localizaron los originales de la serie del INCODER 1903-2012 y del documento «Colombia: tierra y paz» del INCORA (2002).
- **Gini municipal histórico (2000-2010):** el Atlas del IGAC de 2012 no abrió (la copia localizada da 404); los datos de Ibáñez y Muñoz no son públicos; los anexos municipales del IGAC 2024 tienen los vínculos de SharePoint revocados; el diccionario del Panel Municipal del CEDE no se pudo leer, así que no se sabe si trae Gini de tierras.
- **Serie anual por municipio de abandono y desplazamiento:** el conjunto del RUV en datos.gov.co no trae año. Hay que ir al portal de datos abiertos de la UARIV (la página existe, no se exploró su contenido) o a la serie del CERAC/CNMH (no verificada).
- **Área de territorios colectivos por municipio** (resguardos y territorios de comunidades negras): el conjunto del Ministerio del Interior trae solo población. Hay que buscar la capa geográfica de la ANT o del IGAC.
- **Pistas sin buscar por el límite de búsquedas web:** estudios con elasticidades sobre restitución (por ejemplo equilibrio de mercados de tierras tras la restitución), Deininger y Castagnini sobre conflictos de tierras, Ibáñez sobre desplazamiento y bienestar, el informe de la Misión para la Transformación del Campo (la URL que se probó dio 404), la Comisión de Seguimiento (solo por la cita del CNMH), Contraloría, Banco Mundial y OCDE, y paquetes de replicación en Harvard Dataverse, openICPSR y las páginas de los autores. El paquete de Albertus y Kaplan no se localizó.
- **Zonas de Reserva Campesina, mercado de tierras formal y precios históricos:** no se encontraron series abiertas. El registro de transacciones del IGAC (2015-2023) exige cuenta.
- **Coeficientes de efecto:** de los estudios leídos casi todo es descriptivo. No hay una elasticidad extraída entre presencia armada y concentración, ni entre informalidad y despojo. Es el hueco principal para un módulo que quiere decir cuánto cambia la concentración si cambia algo.

## 6. Una verificación cruzada que ya se hizo

El conteo de 175 municipios con informalidad de 75 % o más en el CSV de 2019 coincide con el informe de la UPRA. La suma mensual de la URT (177.929 solicitudes) coincide con el total municipal. El Gini de 0,861 a 0,869 de la UPRA (2015-2018) es coherente con el 0,86 del IGAC (2025) para los predios privados con destino agropecuario en frontera agrícola. La verificación posterior (sección siguiente) confirmó estos tres cruces.

## Verificación

Verificador: verif-F06, 5-dic-2026. Método: `curl -sIL` a las 74 URL del catálogo (campos `url` y `url_datos`), descarga o consulta de la API de las fuentes de datos y de todos los estudios, y cotejo de cada parámetro con el texto (los PDF se extrajeron con `pdftotext`; las tablas dudosas se leyeron sobre imagen). Las muestras están en la carpeta de descargas del verificador, fuera del repositorio.

**Resultado de las URL.** 71 de 74 responden 200 con el tipo de contenido esperado (73 con `-k`). Excepciones: el DOI de Albertus y Kaplan responde 403 (SAGE, de pago); el sitio de la URT falla con `curl` sin `-k` (certificado TLS) y responde 200 con `-k`; el PDF de Offstein en el repositorio de Uniandes responde 403 y redirige a un desafío; `/d/7y2j-43cv` (transacciones del IGAC) redirige a un inicio de sesión. Los enlaces de SharePoint de los anexos del IGAC 2024 (Gini municipal; 4 probados) están revocados («Este vínculo se ha quitado»), y la segunda edición completa del IGAC exige inicio de sesión de Microsoft.

**Correcciones hechas en el catálogo.**
- `urt-sentencias-ruta-individual`: el CSV trae una fila «TOTAL» al final y la suma previa la contó dos veces. Sentencias 11.823 (no 23.646), ha con orden 312.322 (no 624.644), solicitudes resueltas 18.825 (no 37.650), 37 % de las inscritas (no 74 %), y sentencias en municipios PDET 43,4 % (no 21,7 %). La nota (ecuación 3) se corrigió: el rezago judicial en la zona PDET es de unos 9 puntos, no de 31.
- `upra-indice-informalidad-municipal-2014`: el texto del informe (288 municipios con 75 % o más) no coincide con su tabla ni con el CSV (210). Se añadió el parámetro recalculado y la comparación 2014-2019 es 210 -> 175.
- `uariv-ruv-...`: son 29 cortes apilados (no 17); se añadió el último corte (31/10/2026) y la advertencia sobre `fecha_corte`.
- `upra-distribucion-propiedad-rural-2018`: el cuadro se rotula 4-6 (p. 95). `upra-distribucion-propiedad-rural-2019` pasó de `solo_pagina` a `accesible` con la Tabla 40 (Gini 2018 revisado a 0,863; 2019 = 0,864).
- `cnmh-2016`: Tabla 30 en la p. 201; pico del FNA en 1996. `upra-informe-informalidad-2019`: la cifra de 78 % está tras el Cuadro 4. `ibanez-munoz-2011`: dos precisiones de contexto. `art-pnis-avance-atencion`: un único corte. `upra-frontera-agricola`: difiere ≈ 0,2 M ha de las 42,74 M ha del IGAC. `upra-precios-comerciales`, `urt-rupta`, `fng`: advertencias nuevas en `notas`.
- Ninguna entrada pasó a `no_encontrado` (solo la del Atlas del IGAC, que ya lo estaba y no está en la columna vertebral). De la columna vertebral, Albertus y Kaplan queda en `solo_pagina`: solo se verificó el resumen.

**Base de alianzas.** No existe en este lote: F06 no trae entradas de alianzas con delitos ni con personas. Las tres entradas con el módulo `alianzas` (Albertus y Kaplan, Kroc y el Acuerdo Final) son estudios y documentos públicos, sin hechos atribuidos a personas.

**Sin resolver.** Con el presupuesto de búsqueda web agotado no se buscó otra copia del Atlas del IGAC (2012) ni un paquete de replicación de Albertus y Kaplan. La versión SSRN de este estudio (10.2139/ssrn.1848129, según Crossref) devuelve 403. El catálogo JSON parsea (`json.load`, 44 entradas).

| Fuente | Estado | Cómo | Nota |
|---|---|---|---|
| `upra-indice-informalidad-municipal-2019` | accesible | curl 200 text/csv; GET completo (1.122 filas) y estadísticos recalculados | Coincide: 21 con -1, media 0,547, 175 con 0,75 o más, r = 0,715, PDET 0,618 frente a 0,535. El informe dice 1.121 municipios con cálculo pero sus rangos suman 1.102 (CSV: 78 en 0-25 %, no 79). |
| `upra-indice-informalidad-municipal-2014` | accesible | curl 200 text/csv; GET completo (1.122 filas) y cotejo con la tabla del PDF | CORREGIDO: el CSV y la tabla municipal del informe dan 210 municipios con 75 % o más (rangos 210/448/348/88), no los 288 del texto del informe. Se añadió el parámetro recalculado. |
| `upra-indice-informalidad-departamental-2019` | accesible | curl 200 text/csv; 32 filas; cotejo con los Cuadros 3 y 4 del informe | Coincide (Boyacá 63,36; Antioquia 51,06; Cundinamarca 41,49; Nariño 67,91; Cauca 66,46). |
| `upra-indice-informalidad-departamental-2014` | accesible | curl 200 text/csv; 32 filas; cotejo con el Cuadro 2 del informe | Coincide (Boyacá 59,34; Cundinamarca 47,76; Nariño 66,57; Antioquia 44,82; Cauca 68,88). |
| `upra-informe-informalidad-2014` | accesible | curl 200 pdf (12,5 MB); pdftotext | 54,31 %, Cuadro 2 y nota al pie (sin Cali ni La Tola) correctos. Los rangos del texto contradicen su tabla municipal. |
| `upra-informe-informalidad-2019` | accesible | curl 200 pdf (14,6 MB); pdftotext | 52,7 % y rangos 175/497/351/79 correctos; 78 % (77,86 %) está tras el Cuadro 4, no tras el 3 (corregido). Los rangos suman 1.102, no 1.121. |
| `igac-fragmentacion-distribucion-propiedad-rural-2024` | accesible | curl 200 pdf (11,1 MB); lectura de Tabla 32, vigencias y anexos; 4 enlaces de SharePoint probados | Gini 0,89, 1,03 predios y 14,08 ha correctos. Los anexos xlsx (Gini municipal) tienen los enlaces REVOCADOS («Este vínculo se ha quitado»); los anexos 5 y 6 repiten el mismo enlace. |
| `igac-concentracion-fragmentacion-2025-resumen` | accesible | curl 200 html y pdf (3,7 MB); lectura de las láminas | Todas las cifras coinciden. La segunda edición completa exige inicio de sesión de Microsoft; los dos visores ArcGIS responden 200. |
| `upra-distribucion-propiedad-rural-2018` | accesible | curl 200 pdf (80,5 MB, 171 págs.) leído en memoria, sin guardarlo | Valores 2015-2018 correctos; el cuadro es el 4-6 (p. 95), no «46» (corregido). La edición 2019 revisó 2018 a 0,863. |
| `upra-distribucion-propiedad-rural-2019` | accesible (antes solo_pagina) | curl 200 pdf (72,4 MB, 223 págs.) leído en memoria, sin guardarlo | Ahora con la Tabla 40 (p. 122): Gini 0,861 (2016), 0,869 (2017), 0,863 (2018), 0,864 (2019); Theil 0,159; disparidad superior 8,014. |
| `pachon-2021-distribucion-propiedad-rural-siglo-xxi` | accesible | curl 200 pdf (0,9 MB); Tablas 1, 4 y 5 (la 1 sobre imagen); Crossref | Coincide: 0,86/0,79/0,79; seis cifras sin Antioquia; doce cifras 2000-2011. DOI correcto. |
| `ibanez-munoz-2011-persistencia-concentracion-tierra` | accesible | curl 200 pdf (1,4 MB); lectura completa | Todos los parámetros coinciden. Dos precisiones: la Ley 160 no trae el periodo 1994-2002 en la nota (el texto compara 1993-2002) y el 4,3 % está en el apartado 1, no en el resumen. |
| `offstein-2005-gini-tierra-municipal-cede` | solo_pagina | curl 200 en EconPapers; resumen leído | Resumen coincide (≈ 2,5 M de registros; la distribución no explica significativamente la violencia). El PDF del repositorio responde 403 y redirige a un desafío. |
| `cede-panel-municipal` | requiere_registro | curl 200; ficha del catálogo leída | Ficha coincide (1993-2023, temas). Descarga con usuario Uniandes o por correo. El catálogo lista también ELCA Tierras y la Encuesta de Hogares Desplazados. |
| `dane-cna-2014-microdatos` | accesible | ficha 200; GET del zip CSV de Vichada (2,7 MB); HEAD de los zips nacionales | Ficha coincide. Muestra: 6.565 UPA × 380 columnas con P_DEPTO, P_MUNIC, COD_VEREDA, PRED_ETNICA, S05_TENENCIA, TIPO_UC. Zip nacional SPSS de 496 MB y CSV de 398 MB. |
| `cnmh-2016-tierras-y-conflictos-rurales` | accesible | curl 200 pdf (12 MB); Tablas 17, 21, 29, 30 y 49 (la 49 sobre imagen) | Coincide. Tabla 30 está en la p. 201, no la 200 (corregido). El pico de ingresos al FNA fue 1996 (100.557 ha), no 1995. |
| `albertus-kaplan-2013-land-reform-counterinsurgency` | solo_pagina | DOI 403 (SAGE); Crossref | Título, autores, revista y resumen coinciden. Sin coeficientes ni paquete de replicación; la versión SSRN devuelve 403. |
| `urt-solicitudes-por-departamento-municipio` | accesible | curl 200 text/csv; GET (1.044 filas); todas las sumas recalculadas | Coincide: 177.929; 50.563/69.187/38.629; 19.550 sin estado; top 20 = 21,5 %; PDET 52,3 %. |
| `urt-solicitudes-discriminadas-municipios` | accesible | curl 200; GET (1.044 filas) | Coincide (suma 177.932, 3 más que 33hn-pgph). |
| `urt-solicitudes-etapa-administrativa-y-judicial` | accesible | curl 200; GET (1.044 filas) | Coincide (177.929). |
| `urt-sentencias-ruta-individual` | accesible | curl 200; GET (570 filas de datos) | CORREGIDO: la última fila es «TOTAL» y estaba sumada dos veces. Valores reales: 11.823 sentencias, 312.322 ha, 18.825 solicitudes resueltas (≈ 37 % de las inscritas), sentencias PDET 43,4 % (no 21,7 %). |
| `urt-sentencias-ruta-etnica` | accesible | curl 200; GET (438 filas) | Formato largo (5 variables × 88 municipios); 138 sentencias. Las 1,84 M ha sumadas por municipio no concilian con las 938.339 ha del informe: no usar sin depurar. |
| `urt-solicitudes-por-mes` | accesible | curl 200; GET (186 filas) | Coincide: 2011-06 a 2026-11 sin huecos, suma 177.929 y sumas anuales. |
| `urt-demandas-por-oficina-y-mes` | accesible | curl 200; GET (2.905 filas) | Coincide (11 filas con año 0; suma 45.514). |
| `urt-rupta-solicitudes` | accesible | curl 200; GET (273 filas) | Coincide, con una advertencia nueva: 57.236 de 62.973 son cancelaciones de la medida. |
| `urt-informe-de-gestion-2025` | accesible | curl falla sin -k (código 60, TLS); con -k 200 pdf (6,2 MB) leído | Todas las cifras y páginas coinciden (pp. 17, 18, 20). |
| `uariv-ruv-cifras-victimas-por-hechos-municipal` | accesible | curl 200 text/csv; consultas agregadas a la API | Cifras coinciden (52.271; 9.967.220). CORREGIDO: son 29 cortes apilados, no 17; último corte 31/10/2026 (52.445); fecha_corte con formatos mezclados. |
| `upra-frontera-agricola-1-100000` | accesible | curl 200; GET con $select; API | Coincide: 22,80 y 20,14 M ha; 455.143 polígonos. Difiere ≈ 0,2 M ha de las 42,74 M ha del IGAC (antes decía «reconcilia»). |
| `upra-precios-comerciales-tierra-rural` | accesible | curl 200; GET con $select; API | 101.644 polígonos; rango_prec incluye «CA» y «Cuerpo de Agua», que no son precios. |
| `upra-unidades-fisicas-homogeneas-uaf` | accesible | curl 200; GET con $select; API | 169.088 polígonos y columnas confirmadas. |
| `minagricultura-eva-2007-2018` | accesible | curl 200; API | 206.068 filas, años 2006-2018 (incluye 2006). |
| `minagricultura-eva-2019-2025` | accesible | curl 200; API | 166.732 filas, años 2019-2025. |
| `fng-inventario-bovino-ciclos-vacunacion` | accesible | curl 200; API | 15.884 filas; hato ≈ 28,2 M (2019) y ≈ 29,2 M (2025) confirmados. La vigencia 2026 viene como «2026.00». |
| `art-municipios-pdet` | accesible | curl 200; GET (170 filas) | Coincide: 170 municipios, 16 subregiones. |
| `art-iniciativas-pdet` | accesible | curl 200; API | Coincide: 8 pilares, total 33.007. |
| `art-pnis-avance-atencion` | accesible | curl 200; GET (56 filas) | 56 filas con un único corte (2026-09-09); no es semestral (corregido). |
| `ant-observatorio-de-tierras-rurales` | solo_pagina | curl 200 (portal y datos abiertos); portada leída | Cifras coinciden (2'370.162; 826.735; 2'335.560) pero son de la actualización del 15-may-2024. Sin archivo descargable. |
| `kroc-barometro-acuerdo-colombia` | solo_pagina | curl 200 con un agente y 403 con otro; WebFetch | Confirma «578 stipulations». Sin datos descargables comprobados. |
| `acuerdo-final-2016-punto-1-reforma-rural-integral` | accesible | curl 200 pdf (2,5 MB); pdftotext | 3 M ha en 12 años (p. 14) y 7 M ha de formalización (p. 16) coinciden. |
| `ley-1448-2011-victimas-y-restitucion` | accesible | curl 200 html; título leído | Coincide. |
| `ley-160-1994-reforma-agraria` | accesible | curl 200 html; título y texto | Coincide (Unidad Agrícola Familiar). |
| `mininterior-resguardos-indigenas-2020` | accesible | curl 200; GET (966 filas) | Coincide; 268 municipios distintos. |
| `igac-transacciones-inmobiliarias-2015-2023` | requiere_registro | curl 200 en la página del IGAC; API | La API responde «You must be logged in»; /d/7y2j-43cv redirige a /login. |
| `igac-atlas-distribucion-propiedad-rural-2012` | no_encontrado | curl a la página del IGAC y a la copia citada | La página del IGAC no enlaza el Atlas; la copia citada responde 404; no hay otra copia hallada (búsqueda web agotada). No está en la columna vertebral. |
