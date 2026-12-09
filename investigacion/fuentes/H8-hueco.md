# H8. Hueco: presencia de la Iglesia católica por diócesis, 1950-2024 (módulos `religion` y `alianzas`)

Etiqueta: hueco-8. Fecha: 5-dic-2026. Catálogo: `datos/catalogo/H8.json` (10 entradas, ids con prefijo `h8-`). Descargas y scripts, solo en `trabajo-local/fuentes/hueco-8/` (y `scripts-hueco8/`); nada de eso está en el repositorio.

Qué cubre este hueco: M7 (serie subnacional y de 1970-1995), M8 (recursos de las iglesias) y la favorabilidad de M4 necesitan una medida de cuánta Iglesia hay en cada territorio. F10 la dejó anotada como «no se exploró». Esta nota la explora y la mide.

## Resumen

1. **Existe y es abierta.** Catholic-Hierarchy publica, para cada una de las 78 jurisdicciones eclesiásticas vigentes de Colombia, la tabla del Annuario Pontificio: católicos, población, sacerdotes diocesanos y religiosos, diáconos, religiosos, religiosas y parroquias. Se descargaron las 78 páginas y la tabla de cada una: **1.189 filas** de 1950 a 2024.
2. **Es una serie de fotografías, no anual, y hasta 2003 casi no tiene sacerdotes ni parroquias por municipio.** Para 1970-1995 hay cuatro cortes útiles: 1970 (37 diócesis, solo 61 % de la población), 1976 (55 diócesis, 98 %), 1980 (55, 100 %) y 1990 (62, 104 %). No hay nada de 1981 a 1989 ni de 1991 a 1998.
3. **El patrón regional es fuerte y estable.** En 1980 la diócesis más dotada tiene 7,1 veces más sacerdotes por habitante que la menos dotada (Santa Rosa de Osos 3,56 por 10.000 frente a Montería 0,50). La correlación de la dotación entre 1980 y 1990 es 0,75 y entre 1990 y 2000 es 0,84. A escala nacional la dotación es casi plana: 1,7 a 1,9 sacerdotes y 0,77 a 0,94 parroquias por 10.000 habitantes entre 1976 y 2023, mientras la adhesión por encuesta cae de 87 % a 57 %.
4. **El porcentaje católico de la fuente no sirve como afiliación.** Es por bautismo: el Annuario suma 93 % a 97 % de la población del DANE entre 1976 y 2003, frente a 87 % en Latinobarómetro 1996 y 57 % en 2024. Se usan sacerdotes y parroquias, no el porcentaje.
5. **Los límites sí se pueden reconstruir.** Sumando Bogotá, Engativá, Fontibón y Soacha en 2003 se recupera la Bogotá de 2002 con un error de 1,5 % en católicos, 0,2 % en sacerdotes y 1,2 % en parroquias. Lo que no existe como dato abierto es la lista de municipios de cada diócesis por año; hay que armarla (procedimiento abajo).

## Qué existe

**Catholic-Hierarchy** (`h8-catholic-hierarchy-estadisticas-por-diocesis` y `h8-catholic-hierarchy-colombia-diocesis-lista`). La lista de Colombia trae 78 jurisdicciones: 14 arquidiócesis, 52 diócesis, 10 vicariatos apostólicos, 1 exarcado maronita y 1 ordinariato militar. El encargo decía 79; hoy son 78 y GCatholic también cuenta 78. La página de cada una trae la tabla «Statistics» con la edición del Annuario de donde sale cada fila (códigos `ap1951`, `ap1971`, `ap1977`, `ap1981`, `ap1991`, `ap2000` y siguientes). El ejemplo del encargo se confirma: Bogotá 1990 tiene 4.556.000 católicos, 1.160 sacerdotes y 249 parroquias. La salvedad es que «anuales desde 2000» solo vale hasta 2004 en Bogotá: después hay 2006, 2012, 2015, 2018, 2020, 2022 y 2023.

Cobertura de la serie (diócesis con dato por año, y suma de la columna de población frente a la proyección nacional del DANE, archivo `f16-dane-proyecciones-poblacion-nacional-1950-2017`):

| Año de la etiqueta | Edición | Diócesis con dato | Población de la tabla / DANE |
|---|---|---|---|
| 1950 | ap1951 | 25 | sin calcular |
| 1966 | ap1967 | 38 | 61 % |
| 1970 | ap1971 | 37 | 61 % |
| 1976 | ap1977 | 55 | 98 % |
| 1980 | ap1981 | 55 | 100 % |
| 1990 | ap1991 | 62 | 104 % |
| 1999 | ap2000 | 66 | 105 % |
| 2003 | ap2004 | 75 | 107 % |
| 2023 | ap2024 | 66 | no se compara (las otras 12 tienen su último dato en 2022, 8 casos, o en 2024, 4 casos) |

De las 78 jurisdicciones, 65 tienen al menos un dato en 1966-1995. Las 13 sin dato son 11 creadas después de 1995 (El Banco, Engativá, Fontibón, Inírida, Puerto Carreño, Puerto Gaitán, Puerto Leguízamo-Solano, Soacha, Trinidad, Vélez y Yopal), el exarcado maronita (2016) y el ordinariato militar (primer dato en 1999).

**GCatholic** (`h8-gcatholic-colombia-diocesis-estadisticas` y `h8-gcatholic-historial-limites-diocesis`). No trae serie: da una fotografía por diócesis con fecha explícita (31-dic-2022 en 65 de 77 páginas) y los totales del país (31-dic-2023: 48.874.000 católicos, 4.626 parroquias, 9.788 sacerdotes). Lo valioso es el historial fechado de cada diócesis: 314 eventos en total, 207 desde 1950, con las erecciones y las cesiones de territorio (por ejemplo, 6-ago-2003: Bogotá cedió territorio para Engativá, Fontibón y Soacha). **No es una validación independiente**: 62 de las 78 últimas filas de Catholic-Hierarchy coinciden exactamente con GCatholic en católicos y población, y 61 de esas 62 también en sacerdotes y parroquias. Ambos copian del Annuario Pontificio.

**Annuario Pontificio y Annuarium Statisticum Ecclesiae** (`h8-annuario-pontificio-lev-y-digital`, `h8-lev-annuarium-statisticum-ecclesiae`). Son la fuente primaria. La tienda de la Libreria Editrice Vaticana solo ofrece hoy el Annuario 2020 (78 €, disponible) y 2021 (agotado), y dos volúmenes del Annuarium Statisticum (2015 y 2016, 45 y 48 €, ambos agotados). La edición digital del Annuario (annuariopontificio.catholic) es una aplicación de JavaScript que no se pudo leer. Las ediciones de 1971 a 1991, que son las que originan 1970-1995, están en bibliotecas; el webmaster de Catholic-Hierarchy lista en su página «Sources» una colección por décadas de 1950 a 2026 (con algunos volúmenes solo digitales).

**Estructura de la Iglesia** (`h8-cec-jurisdicciones-eclesiasticas`). La Conferencia Episcopal publica el directorio de jurisdicciones y provincias. No tiene estadísticas ni parroquias en el texto leído.

**Para pasar a municipios** (`h8-wikipedia-es-diocesis-territorio-municipios`). Los artículos de Wikipedia en español de las diócesis suelen decir qué municipios las forman (Girardot: 33; Soacha: Soacha y Sibaté más Bosa y dos UPZ de Ciudad Bolívar, en Bogotá; Engativá: la localidad de Engativá, parte de Suba y Cota). De 70 artículos descargados, 58 enlazan 5 o más municipios. Es la única fuente abierta hallada para esto.

**Iglesias no católicas.** No hay equivalente. Sigue siendo el Registro Público de Entidades Religiosas del Ministerio del Interior, por derecho de petición (`rel-mininterior-registro-entidades-religiosas`, en F10). CEDECOL, la confederación evangélica, publica estados financieros y no un directorio (`h8-cedecol-estados-financieros-y-reportes`; el PDF de 2024 es una imagen de 87 MB sin texto). OpenStreetMap trae 2.256 lugares de culto etiquetados como católicos y 2.333 cristianos sin etiqueta católica (`h8-osm-lugares-de-culto-overpass`): solo sirve como contraste espacial grueso del estado actual.

## Columna vertebral (las seis fuentes que más alimentan)

1. **Catholic-Hierarchy, estadísticas por diócesis** (`h8-catholic-hierarchy-estadisticas-por-diocesis`). La única serie subnacional de recursos de la Iglesia para 1950-2024 y para 1970-1995.
2. **GCatholic, historial de límites** (`h8-gcatholic-historial-limites-diocesis`). Ordena qué diócesis se partió y cuándo; es la mitad de la tabla de paso a municipios.
3. **Wikipedia en español, territorio de cada diócesis** (`h8-wikipedia-es-diocesis-territorio-municipios`). La otra mitad: qué municipios pertenecen a cada diócesis. Se cura a mano.
4. **DANE, población nacional y municipal** (`f16-dane-proyecciones-poblacion-nacional-1950-2017` y `f16-dane-proyecciones-poblacion-municipal-1985-1994`, catalogadas en F16). El denominador. El municipal solo empieza en 1985; para 1970-1984 hay que interpolar entre los censos de 1973 y 1985.
5. **Encuestas de afiliación de F10** (`rel-latinobarometro-informe-religion-2026`, `rel-pew-religion-latinoamerica-2024`, `rel-lapop-americasbarometer-colombia`). Dan la adhesión, que el Annuario no mide.
6. **Annuario Pontificio impreso** (`h8-annuario-pontificio-lev-y-digital`). Para comprobar a mano las filas de 1971, 1977, 1981 y 1991 antes de calibrar sobre ellas.

## Lo que se midió (cálculos propios sobre las 1.189 filas)

Sacerdotes y parroquias por 10.000 habitantes, **panel balanceado de 46 diócesis** con dato completo en 1976, 1980, 1990, 1999 y 2000 (población de la propia tabla):

| Año | Sacerdotes por 10.000 | Parroquias por 10.000 | Católicos por sacerdote | % católico de la tabla |
|---|---|---|---|---|
| 1976 | 1,88 | 0,83 | 5.106 | 95,8 |
| 1980 | 1,76 | 0,75 | 5.402 | 94,9 |
| 1990 | 1,61 | 0,70 | 5.728 | 92,2 |
| 1999 | 1,74 | 0,72 | 5.110 | 89,0 |
| 2000 | 1,75 | 0,74 | 5.109 | 89,6 |

Con el denominador del DANE y todas las diócesis disponibles cada año, los sacerdotes por 10.000 habitantes son 1,85 (1976), 1,77 (1980), 1,70 (1990), 1,90 (1999), 1,94 (2003) y 1,87 (2023, con la población de GCatholic), y las parroquias 0,82, 0,77, 0,77, 0,84, 0,94 y 0,89. Es decir, la dotación de clero y de parroquias por habitante casi no se mueve en cuarenta y siete años. La suma de las últimas filas da 4.584 parroquias y 9.418 sacerdotes, frente a 4.626 y 9.788 del total nacional de GCatholic (99 % y 96 %).

**Diferencias entre regiones (1980, panel).** Arriba: Santa Rosa de Osos 3,56 sacerdotes por 10.000, Medellín 3,49, Sonsón-Rionegro 3,43, Jericó 3,30, Tunja 2,90. Abajo: Montería 0,50, Magangué 0,51, Tibú 0,62, Santa Marta 0,69, Valledupar 0,72. Razón entre extremos: 7,1. El patrón es la Antioquia cafetera y el altiplano frente al Caribe y los márgenes. Persiste: correlación de sacerdotes por habitante 0,754 entre 1980 y 1990 y 0,844 entre 1990 y 2000 (parroquias: 0,755 y 0,841).

**Prueba de reconstrucción de límites.** Bogotá en 2002 tenía 6.544.026 católicos, 1.424 sacerdotes y 340 parroquias. En 2003 Bogotá sola baja a 3.546.186, 1.251 y 227. Bogotá más Engativá, Fontibón y Soacha suman 6.642.186, 1.427 y 344: la diferencia es de +1,5 %, +0,2 % y +1,2 %.

**Prueba de interpolación (exclusión de una fecha).** Predecir 1980 con 1976 y 1990 (49 diócesis, interpolación lineal de la dotación por habitante): error absoluto relativo mediano de 11,3 % en sacerdotes y 8,2 % en parroquias. Predecir 1990 con 1980 y 1999 (50 diócesis): 15,6 % y 14,4 %. Es la banda de incertidumbre para los años sin dato.

**Consistencia interna.** En las 1.189 filas, diocesanos más religiosos suman el total y los católicos por sacerdote coinciden con el cociente (0 filas con diferencia de más de 5 %). Hay 24 saltos de más de +50 % o menos 33 % entre ediciones separadas por menos de cinco años; la mayoría son cambios de límites (Bogotá 2002-2003; Palmira 1966-1970, cuando se erigió Buga el 29-jun-1966; Tunja 1976-1980, cuando se erigió Chiquinquirá el 26-abr-1977) y otros parecen errores o reestimaciones (Mitú 1976-1980).

## Trampas

1. **El porcentaje católico es por bautismo.** Bogotá repite 86,2 % de 2015 a 2023. El Annuario suma entre 93 % y 97 % de la población del DANE entre 1976 y 2003. Úsese solo como techo de la adhesión; la adhesión sale de las encuestas de F10 (87 % en 1996 y 57 % en 2024 en Latinobarómetro).
2. **Los límites cambian y la tabla no lo dice.** La nota de cada página lo admite: «Any changes in boundaries over time are not indicated». Cada fila describe el territorio de esa diócesis en esa fecha. Hay que pasar de diócesis a municipios año por año, no tomar el territorio actual hacia atrás.
3. **La etiqueta del año no es la fecha de referencia.** La etiqueta es la edición menos uno, y la fecha real es anterior: lo que Catholic-Hierarchy rotula 2023 (edición 2024) GCatholic lo fecha en 31-dic-2022 en 54 casos, 2021 en 6 y 2020 en 2. Para 1970-1995 no se verificó el desfase; se supone de uno a dos años y se debe tratar la fecha como incierta en esa medida.
4. **La columna de población no sirve de denominador.** Sobrestima entre 4 % y 7 % desde 1990 y se corrige sola entre ediciones (Engativá: 1,94 millones en 2021 y 2,65 millones en 2023). La suma de las poblaciones de las últimas filas da 56,1 millones frente a 52,2 millones del total nacional. Úsese la población municipal del DANE.
5. **Una diócesis hija no tiene historia propia.** Las 11 diócesis territoriales creadas después de 1995 no tienen datos de 1966-1995; su pasado está en la madre. Los datos de la madre antes y después de la división no son comparables sin sumar a las hijas.
6. **Años faltantes.** No hay 1981-1989 ni 1991-1998. En 1970 solo 37 diócesis y 61 % de la población; en 1966, 38 y 61 %. El primer corte con cobertura nacional es 1976.
7. **Licencia.** El sitio dice «todos los derechos reservados» y no ofrece descarga masiva; permite la lectura (robots.txt no veta `/diocese/`). Se descargó con pausa de 2,5 s (una segunda pasada completó las páginas que fallaron en la primera), con fines de investigación, y la compilación no se copia al repositorio. Para publicar la serie, citar y, si se quiere redistribuir, recomponerla desde los volúmenes del Annuario.
8. **No son dos fuentes.** GCatholic y Catholic-Hierarchy tienen las mismas cifras. La confirmación independiente solo vendría del Annuario impreso.

## Cómo pasar de diócesis a municipios año por año (procedimiento propuesto)

1. **Llave**: código de diócesis de Catholic-Hierarchy (`dbogo`, `denga`...) y su enlace con la página de GCatholic.
2. **Árbol de límites**: tabla de eventos de GCatholic (fecha, diócesis madre, diócesis hija). Cada erección fija una fecha de corte.
3. **Territorio actual de cada diócesis en municipios**: de los artículos de Wikipedia (58 de 70 con listas útiles; se corrigen a mano falsos positivos como los departamentos Bolívar y Boyacá), con el código DIVIPOLA que da el archivo de población municipal del DANE (1.122 municipios en 1985-1994).
4. **Retroceso en el tiempo**: antes de la fecha de erección de una hija, sus municipios pasan a la madre (Engativá, Fontibón y Soacha son Bogotá antes del 6-ago-2003). Resultado: una tabla municipio, año, diócesis. Los cambios menores de límites entre diócesis vecinas sin erección no vienen en las fuentes y se pierden.
5. **Dotación por habitante de la diócesis y año**, con interpolación lineal entre ediciones, y repartida a los municipios en proporción a su población (DANE). Esto da la dotación media de la diócesis, no la del municipio: no hay forma de saber la distribución interna.
6. **Control**: reescalar para que las sumas nacionales de sacerdotes y parroquias coincidan con los totales del Annuario, y verificar en Bogotá 2002-2003 que la reconstrucción cierra.

## Cómo usar cada fuente

| Fuente | Uso | Qué entra al motor | Valor o regla concreta |
|---|---|---|---|
| Catholic-Hierarchy, estadísticas por diócesis | entrada y calibración | Dotación de clero y parroquias por habitante de cada territorio y año (M8) | Nacional: 1,7 a 1,9 sacerdotes y 0,77 a 0,94 parroquias por 10.000 habitantes; razón entre regiones de 7 en 1980; correlación entre décadas 0,75 a 0,84 |
| Catholic-Hierarchy, mismo, comparado con encuestas | validación | Brecha entre bautizados y afiliación declarada | Annuario 93 % a 97 % de la población DANE (1976-2003) frente a 87 % (Latinobarómetro 1996) y 57 % (2024) |
| GCatholic, historial de límites | estructura | Fechas de corte de los territorios | 6-ago-2003 divide Bogotá; 29-jun-1966 erige Buga; 26-abr-1977 erige Chiquinquirá |
| Wikipedia en español, territorios | estructura | Pertenencia de municipio a diócesis | Girardot: 33 municipios de Cundinamarca; hay que curarla a mano |
| GCatholic, totales y fechas | validación | Totales nacionales y fecha real de la cifra | 4.626 parroquias, 9.788 sacerdotes, 48,9 millones de bautizados (2023) |
| Annuario impreso | validación | Comprobar a mano ap1971, ap1977, ap1981, ap1991 | Pendiente: biblioteca |

### Qué ecuación o artificio alimenta cada pieza (hipótesis de diseño, no resultados)

- **Dotación municipal, `S(m,t)` y `P(m,t)`** (M8). `S(m,t) = s(d(m,t), t) · Pob(m,t) / 10⁴`, con `s` los sacerdotes por 10.000 habitantes de la diócesis `d` que contiene al municipio `m` en el año `t` (interpolados entre ediciones) y `P` igual con parroquias. Es una variable de **estructura lenta**: la dotación nacional casi no se mueve en cuarenta y siete años y su patrón regional persiste, así que el motor debe tratarla como dada y no hacerla reaccionar a choques de corto plazo. El artificio es el reescalado a los totales nacionales (paso 6).
- **Adhesión `A(m,t)`** (M7). Viene de las encuestas de F10 (matriz de cambio de religión de Pew 2024, series de Latinobarómetro), no de la tabla. El Annuario solo fija un techo `A ≤ bautizados/población`.
- **Favorabilidad hacia las iglesias** (M4). Una forma razonable es `Fav_iglesias(m,t) = w1 · A(m,t) + w2 · P(m,t)/Pob(m,t)` o su producto; los pesos son parámetros libres y no hay estudio colombiano que los estime. Con la dotación casi constante, lo que mueve la favorabilidad en el tiempo es la adhesión, y lo que la diferencia entre territorios es la dotación.
- **Presencia católica como ancla de las alianzas** (`alianzas`). La Iglesia entra como mediadora y socia del Estado con más capacidad donde hay más sacerdotes y parroquias por habitante. Esto es consistente con los hechos de F10 (Comisión de Conciliación, confianza en la Iglesia que cae menos que la afiliación), pero este hueco no aporta ningún coeficiente de esa relación.
- **Iglesias no católicas** (M8). Sin dotación medida. El único camino es el Registro Público de Entidades Religiosas por petición; mientras tanto, el motor debe tratar a los actores evangélicos con otros insumos (votos de MIRA y Colombia Justa Libres por municipio en 2018, F10).

## Qué falta

- **Dotación por municipio.** No existe como dato; la serie es por diócesis y repartir a municipios supone igualdad dentro de la diócesis. La lista de parroquias por municipio no se encontró abierta (el directorio de la Conferencia Episcopal no la muestra en el texto leído; los sitios de las diócesis no se revisaron).
- **Territorio histórico de cada diócesis.** Las cesiones de municipios entre diócesis vecinas sin erección de una nueva no están en ninguna fuente abierta hallada.
- **1981-1989 y 1991-1998.** Solo se interpola, con error de 8 % a 16 % (prueba de exclusión).
- **Comprobación del Annuario impreso** de 1971, 1977, 1981 y 1991 y del desfase de fecha de esas ediciones.
- **Iglesias no católicas por municipio y año**, y recursos de cualquier iglesia en pesos (diezmos, contratos, exenciones). El Registro Público de Entidades Religiosas, la contratación pública y las cuentas de las confederaciones son los caminos, todos por solicitud o con trabajo manual.
- **Congregaciones religiosas y obras sociales** (colegios y hospitales católicos): la tabla da número de religiosos y religiosas, no obras. El módulo `estado` necesitará otra fuente para eso.
- **Literatura.** No se hizo búsqueda de estudios que usen datos diocesanos de Colombia (ver «Límites de esta ronda»).

## Límites de esta ronda

- **El presupuesto de búsquedas web del turno estaba agotado** desde la primera consulta (límite compartido de 200 búsquedas por turno). Todo se hizo con descargas directas, con lectura de páginas por WebFetch y con las interfaces de datos de repositorios (API de MediaWiki, consulta SPARQL de Wikidata, Overpass de OpenStreetMap, catálogo de datos.gov.co, Harvard Dataverse), que no son buscadores web. Por eso no se buscó literatura académica sobre presencia de la Iglesia y violencia o voto con datos diocesanos de Colombia.
- **Resultados negativos que se anotan para no repetirlos.** El catálogo de datos.gov.co no tiene ninguna base nacional de parroquias o diócesis (la consulta «parroquias» devolvió 24 resultados sin relación; «diócesis» y «iglesia católica», cero; «entidades religiosas», 11 inventarios locales). Wikidata no enlaza ningún municipio colombiano con su diócesis (0 de 1.106) y solo tiene 275 elementos con diócesis colombiana. Harvard Dataverse (cuatro consultas) no devolvió ningún paquete con datos diocesanos de Colombia. PROLADES respondió 405 a curl y su dirección redirige a un dominio de terceros; no se siguió.
- El PDF financiero de CEDECOL de 2024 pesa 87 MB; se descargó entero para medirlo y se borró de la carpeta de descargas por pasar de 50 MB.

## Verificación

Verificador: autoverificación del agente hueco-8 (5-dic-2026); queda pendiente la verificación adversarial. Cada URL del catálogo se probó con `curl` (código y tipo de contenido) y las fuentes de datos clave se descargaron y se recalcularon.

| Fuente | Estado | Cómo | Nota |
|---|---|---|---|
| `h8-catholic-hierarchy-colombia-diocesis-lista` | accesible | `curl -sIL` 200; página descargada (17.650 bytes); 78 enlaces de diócesis extraídos | 14 arquidiócesis, 52 diócesis, 10 vicariatos, 1 exarcado, 1 ordinariato |
| `h8-catholic-hierarchy-estadisticas-por-diocesis` | accesible | 78 páginas descargadas (curl, 2,5 s de pausa; la primera tanda falló por un salto de línea en la lista de códigos y se repitió); tabla analizada: 1.189 filas, 0 inconsistencias internas | Ejemplo de Bogotá recalculado y coincide con el encargo. Se leyó el aviso de derechos y robots.txt |
| `h8-gcatholic-colombia-diocesis-estadisticas` | accesible | `curl` 200; página del país y 77 páginas de diócesis descargadas; cifras cruzadas con Catholic-Hierarchy | 62 de 78 coinciden exactamente (misma fuente). Fecha: 65 de 77 páginas dicen 2022 |
| `h8-gcatholic-historial-limites-diocesis` | accesible | misma descarga; 314 eventos con fecha extraídos | El recuento de eventos territoriales (109) es por palabras clave y aproximado |
| `h8-annuario-pontificio-lev-y-digital` | solo_pagina | `curl` 200 de la tienda y de la aplicación digital (965 bytes sin contenido legible) | Dos ediciones listadas (2020 disponible, 2021 agotada); el acceso a la edición digital no se pudo confirmar |
| `h8-lev-annuarium-statisticum-ecclesiae` | solo_pagina | `curl` 200; lectura de la categoría | Dos volúmenes (2015, 2016), agotados; sin versión en línea hallada |
| `h8-cec-jurisdicciones-eclesiasticas` | solo_pagina | `curl` 200 de las dos URL; WebFetch | Sin estadísticas; lectura de 100.000 de 166.724 caracteres |
| `h8-wikipedia-es-diocesis-territorio-municipios` | accesible | API de MediaWiki 200; 70 artículos descargados y analizados; WebFetch de Girardot, Soacha y Engativá | 58 de 70 con 5 o más municipios enlazados; sin verificar a mano ninguna lista completa salvo Girardot (33) |
| `h8-osm-lugares-de-culto-overpass` | accesible | POST con consulta: 200 (no católicos), 502 y luego 200 (católicos); un GET sin consulta da 406 | Conteos del 5-dic-2026 |
| `h8-cedecol-estados-financieros-y-reportes` | solo_pagina | `curl` 200 y WebFetch; PDF de 2024 descargado (87.189.418 bytes, 200 `application/pdf`) y borrado | Sin capa de texto (`pdftotext` devolvió 16 bytes); no se leyó ninguna cifra |

Correcciones al encargo: (1) la lista de Catholic-Hierarchy tiene 78 jurisdicciones, no 79; (2) los datos anuales de Bogotá llegan hasta 2004, no «desde 2000» en adelante; (3) Catholic-Hierarchy y GCatholic no son fuentes independientes entre sí.

Archivos de descarga (fuera del repositorio): `ch/` (78 páginas), `ch_estadisticas_dioceses_colombia.csv` (1.189 filas), `ch_tabla_larga.json`, `ch_meta.json`, `gc/` (77 páginas), `gc_historia_eventos.json`, `gc_stats.json`, `wp/` (wikitexto de 70 artículos), `cifras.json`, `dane_nacional.json`. Scripts en `scripts-hueco8/`.
