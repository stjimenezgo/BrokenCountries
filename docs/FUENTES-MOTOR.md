# Fuentes que alimentan los motores: catálogo unido, semáforo y plan de ingesta


> **Cifras vigentes (9-dic-2026).** El catálogo creció después de este documento: hoy tiene las fuentes que dice `datos/catalogo_fuentes.json` (936 el 9-dic, con las 63 que agregó la integración del 8-dic). Las cifras de este documento (872 fuentes y 2.116 valores) son las del 5-dic; los 284 efectos de 107 estudios no incluyen las fuentes nuevas.

> **Correcciones del 10-dic-2026 (M0.11 y regla 6).** Se unieron tres estudios que tenían dos ids: Prem, Vargas y Mejía (2023) queda como `f14-prem-vargas-mejia-2023-cultivos-ilicitos-y-anuncio-de-politica` (paquete de réplica y artículo; el id del artículo, `prem-vargas-mejia-2023-anuncio-coca`, va en `ids_unidos`); Van den Bulte y Stremersch (2004), como `van-den-bulte-stremersch-2004-contagio` (absorbe `f13-van-den-bulte-stremersch-2004-q-p`); y Caruso, Gómez Cañón y Mueller (2021), como `caruso-2021-venezuela-spillovers` (absorbe `caruso-et-al-2021-migracion-salarios`). Además, siete estudios con un solo rol en `datos/procedencia.json` dejan de figurar con otros usos: Acemoglu, Robinson y Santos (2013) es solo patrón de calibración 25; Olken (2007), solo patrón reservado de M3; los cuatro de la rebaja de 2012, solo patrón reservado 11; y Prem, Vargas y Mejía, solo patrón reservado 23. Las tablas de abajo ya lo dicen; las cifras de la portada siguen siendo las del 5-dic.

> 5-dic-2026 · Rama `contrafactuales-pnd`. Síntesis de la fase de fuentes del encargo `investigacion/fuentes/ENCARGO-FUENTES.md`: los 21 catálogos verificados (F01 a F20, con F12 en dos partes, A y B), los 8 de la ronda de huecos (H1 a H8, integrados el mismo día) y las dos bases de alianzas. Contexto: `docs/DIAGNOSTICO-MOTOR.md` y `docs/ARQUITECTURA-MOTOR.md` (versión en revisión), cuyos motores M0 a M10 se citan entre paréntesis. Este documento no toca código.

**Qué se entrega:**

- `datos/catalogo_fuentes.json`: **872 fuentes distintas** a partir de 1.093 fichas (971 de F01 a F20 y 122 de los huecos). Se unieron 132 grupos de fichas que eran la misma fuente (221 fichas absorbidas), sumando sus módulos, usos, variables y parámetros. Mismo formato del encargo, más tres campos: `catalogos` (de qué notas viene), `ids_unidos` (ids absorbidos, para buscar por cualquiera) y `marca` (solo en las fuentes no encontradas o que no traen el dato buscado, que van al final). **Ninguna fuente anterior cambió de id:** si una ficha de hueco era una fuente ya catalogada, el id viejo se conservó y el nuevo quedó en `ids_unidos` (anexo).
- `datos/alianzas_documentadas.json`: **80 hechos de alianza o ruptura** a partir de 105 registros (48 de F12A y 57 de F12B). Se unieron 23 grupos que eran el mismo hecho: los 21 del anexo B de la arquitectura y 2 más hallados al revisar; además, un tercer registro se sumó a la parapolítica agregada (anexo de este documento). La ronda de huecos no tocó esta base.
- Este documento, con las secciones a) a h) del encargo.

**Cómo leer las cifras.** Todas salen de los catálogos verificados; cuando una cifra la calculó un agente sobre los datos, se dice. Los F17 a F20 (tecnología, terceros, movimientos e ideas, y choques naturales, sanitarios y migratorios) no venían en la lista de esta tarea, pero ya tenían su verificación hecha y se incluyeron porque son las fuentes del módulo `externo`. Cómo entra cada choque en las ecuaciones de cada motor, con sus parámetros de difusión, está en `docs/CHOQUES-MOTOR.md`, que se escribió en paralelo.

**La ronda de huecos.** Las notas H1 a H8 (`investigacion/fuentes/H1-hueco.md` a `H8-hueco.md`) atacaron ocho huecos de la sección g: rigidez y evasión (H1), gabinetes y aprobación (H2), detección judicial (H3), base municipal (H4), ayuda de EE. UU. (H5), fuerza de los armados y par armado–armado (H6), EMBI y tasa de la Reserva Federal (H7) e Iglesia por diócesis (H8). Trajeron 96 fuentes nuevas y completaron 15 que ya estaban. Su verificación la hizo el mismo agente que escribió cada nota: falta el verificador adversarial independiente que tuvieron F01 a F20, así que sus cifras se citan con esa reserva. Como control mínimo, el integrador volvió a probar con curl las 188 URL distintas de sus fichas: 165 respondieron 200 y las otras 23 son bloqueos o faltantes que las notas ya anotan (el desafío de Cloudflare de ForeignAssistance.gov, el handle de la CEPAL, DOI de editoriales y de Dataverse, Overpass sin consulta, y WMEAT, BAAD y el Explorer de USAID, que siguen pendientes o ya no existen).

## a. Resumen y semáforo por módulo

**En ocho líneas:**

1. **Lo que mejor se puede calibrar y validar es lo nacional y lo externo:** cuentas nacionales empalmadas desde 1965, series fiscales desde 1899, recaudo desde 1970, precios, clima, comercio y, desde la ronda de huecos, el spread soberano diario desde 1998 y la tasa de la Reserva Federal desde 1954. Ahí M1, M2 y M9 tienen con qué.
2. **El territorio tiene muchos datos que no coinciden.** La violencia municipal está desde 1979 (DANE) y los eventos desde 1958 (CNMH), pero el control es latente y las siete bases de presencia armada discrepan. Los paquetes de réplica cubren 1988-2005; 2006-2024 hay que armarlo (control de datos de la semana 4). La base municipal ya está: población de 1985 a 2042, luces de 1992-2024 (con un corte de sensor en 2013-2014) y lluvia desde 1981.
3. **El hueco más grave sigue siendo la plata por dentro:** no hay una sola medición de la fuga. El embudo contable (rigidez, ejecución, rezago, obra) sí tiene datos desde 2000 en la nación y desde 1984 en los municipios, y ahora la rigidez por componente (2019-2027) y el embudo judicial (2010-2026): solo el 10,9 % de los procesados por corrupción termina condenado.
4. **1970-1990 a escala municipal casi no existe** fuera de homicidios (desde 1979), eventos del CNMH (con subregistro), ejecuciones territoriales (desde 1984) y, desde 1976, los sacerdotes y las parroquias por diócesis. Ninguna encuesta de opinión abierta es anterior a 1996, y la aprobación presidencial empieza en 1993.
5. **Parámetros:** 284 valores de efecto en 107 estudios; ninguno mide la fuga, el ahorro de bonanzas ni el efecto de terceros distintos de EE. UU. En todo el catálogo hay 2.116 valores de parámetros, la mayoría descriptivos.
6. **Alianzas:** 80 hechos distintos tras quitar 25 duplicados; el tipo político–armado contrainsurgente tiene un efecto medido, y ahora la coalición de gobierno y la rivalidad entre armados tienen datos. Para medios, iglesias y sociedad civil no hay con qué validar.
7. **La ronda de huecos (H1 a H8)** cerró del todo la ayuda de EE. UU. de 1970-1999 (hay serie anual por cuenta desde 1946), los gabinetes por partido, el EMBI desde 1998, la tasa de la Reserva Federal y la población municipal desde 1995; en parte, la aprobación (hasta 2021), la detección judicial (desde 2010), la rigidez y la evasión, el tamaño de los armados (como bandas) y la Iglesia por diócesis. Sus fichas solo tienen autoverificación.
8. **Acceso:** 625 de 872 fuentes se abrieron y verificaron (72 %); 172 solo se vieron en su página, 31 piden registro o solicitud, 35 quedan pendientes y 9 no se encontraron o no traen el dato buscado. Lo que hay que pedir ya está en la sección h.

| Módulo | Motor de la arquitectura | Semáforo | Por qué | Fuentes (accesibles) |
|---|---|---|---|---|
| Economía (`economia`) | M2 Nación (y M9 zoom) | **Verde** | Cuentas nacionales empalmadas desde 1965 (bases 1975, 1994 y 2015, y retropolación), PWT 1950-2023 y Maddison para la contabilidad del crecimiento; EAM con microdatos desde 1992, GEIH desde 2008 y elasticidades colombianas de aportes, salario mínimo e informalidad. La ronda de huecos suma actividad municipal: el valor agregado de 1.123 municipios (2011-2024p) y las luces nocturnas de 1992-2024. Flojo: microdatos de la EAM antes de 1992 y de la ENH 1984-2000 (no públicos), salario mínimo 1950-1994 en tabla, stock de capital oficial y detección de la informalidad; las series de estructura no coinciden entre sí (el agro pesa 18,4 % en 1975 en la retropolación del DANE y 23,0 % a 23,9 % hacia 1970-1975 en GGDC y WDI). | 239 (159) |
| Fiscal (`fiscal`) | M2 Nación (y M9 zoom) | **Verde** | Series fiscales 1899-2003 (Junguito y Rincón) y del FMI 1905-2024, recaudo de la DIAN por impuesto desde 1970, ejecución, rezago y SGP del PGN desde 2000, calificaciones desde 1993 e incumplimientos externos (ninguno después de 1944). La ronda de huecos cerró tres faltantes: el EMBIG de Colombia diario de 1998 a 2026 y los TES cero cupón desde 2003; la rigidez del gasto por componente de 2019 a 2027 (90,6 % del gasto total en 2024, según el CARF); y la evasión del IVA (2005-2019) y de la renta de sociedades (2007-2019), ambas sin 2013-2014. Cuidado: la serie del FMI salta de gobierno central a general en 2000 (de 12,3 % a 23,6 % del PIB), hay cuatro definiciones de deuda y cuatro cifras oficiales de rigidez para 2024-2025 (83 %, 86,4 %, 89,6 % y 90,6 %; la de 86,4 %, del MFMP, no se pudo abrir). Faltan el EMBI antes de 1998, la rigidez por componente antes de 2019, la evasión antes de 2005 y después de 2019, el gasto tributario y los multiplicadores; el Marco Fiscal de Mediano Plazo sigue bloqueado. | 168 (131) |
| Estado por dentro (`estado`) | M3 Estado por dentro | **Amarillo (rojo en la fuga)** | El embudo contable tiene datos: ejecución territorial 1984-2024 (con cambio de cuentas en 1996), PGN 2000-2026, IDF 2000-2023, IDI 2006-2017, MDM 2016-2021, SECOP útil desde 2015, proyectos con avance físico y financiero, y FURAG 2022-2025. La ronda de huecos suma la rigidez por componente desde 2019 (paso 1 del embudo) y el embudo judicial desde 2010: procesos y procesados del SPOA por municipio y sentencia (10,9 % de los procesados por corrupción quedó condenado en las cohortes de 2014-2017), capacidad de los juzgados y cifra oculta de la ECSC (69,2 %). Rojo: sigue sin haber una medida directa de fuga (hay riesgo, percepción, sanciones y ahora condenas, que no son lo mismo), nada municipal antes de 1984, nada judicial antes de 2010 ni de los aforados, y las ecuaciones de PPI no se han leído. | 336 (274) |
| Territorio (`territorio`) | M4 Territorio | **Amarillo** | La violencia municipal abunda: CNMH desde 1958 (con subregistro fuerte en los setenta: 54 masacres en toda la década), defunciones del DANE desde 1979, homicidios de la Policía desde 2003, RUV desde 1985, UCDP desde 1989 y paneles de réplica de 1988-2005 (Osorio; Bazzi y otros; Acemoglu y otros; Ch y otros hasta 2013). La ronda de huecos puso la base municipal (población de 1985 a 2042, luces de 1992-2024, valor agregado de 2011-2024p y lluvia desde 1981) y la fuerza de los armados como bandas, con la salida de cada grupo desde 2003 y 38 díada-año de combate entre armados. Pero el control no se observa: siete bases de presencia armada coinciden poco (índice de Jaccard de 0,287), no hay fuerza por municipio ni cifra de las FARC entre 1986 y 2001, el panel del CEDE va por solicitud, 2006-2024 hay que armarlo con seis a ocho fuentes y para 1970-1978 no hay nada municipal. | 329 (260) |
| Economías ilegales (`ilegal`) | M4 Territorio (rentas) | **Amarillo (verde en coca)** | Coca por municipio 2001-2024 (los totales coinciden con UNODC), represión por municipio y día desde 2003-2010, oro ilegal (EVOA 2014-2023) y elasticidades colombianas (aspersión, valor de la coca y violencia, choques de precios). Rojo: contrabando y lavado sin serie, rentas por grupo armado, coca municipal antes de 2001 (solo series nacionales de 1981-1987 y 1992-2000, con un corte de método en 1998-1999) y producción potencial 2023-2024 suspendida. | 102 (88) |
| Tierra (`tierra`) | M4 Territorio y M2 (distribución) | **Amarillo** | Informalidad de la tenencia por municipio en 2014 y 2019 (con cambio de método), Gini nacional y departamental (0,86 en 1970; 0,89 de propietarios en 2024-2025), embudo de restitución desde 2011 y el censo agropecuario de 2014 con microdatos. Faltan 1970-1990 municipal (solo series nacionales), la adjudicación de baldíos por municipio, el Gini municipal 2000-2010 (los anexos del IGAC tienen el enlace revocado) y coeficientes de efecto: los estudios leídos son descriptivos. | 96 (74) |
| Política (`politica`) | M5 Política | **Amarillo (verde en elecciones y gabinetes)** | Resultados electorales por municipio 1958-2023 abiertos (CEDE, CC0), V-Dem, votaciones del Senado 2017-2024, 29.551 sentencias de la Corte Constitucional y estudios con efectos de la presencia armada en el voto. La ronda de huecos cerró los gabinetes por partido (PresCab, con fechas, 1958-2018, y WhoGov 1966-2025, sin formulario) y alargó la aprobación a 1993-2021 (EAD 3.0, mensual y trimestral). Rojo: la aprobación de 2022-2026 (solo dos anclas de LAPOP; Invamer se interrumpió en agosto de 2025), la «mermelada» atribuida a congresistas, la coalición legislativa desde 2018 (las declaraciones ante el CNE no se pudieron abrir), las votaciones nominales antes de 2017 y el sentido de los fallos de constitucionalidad. | 226 (167) |
| Sociedad civil (`sociedad`) | M5 Política (protesta) y M7 | **Amarillo** | La protesta tiene una medición excepcional (CINEP, 1975-2019, más la serie anual 1948-2016 de Díaz Pabón), y hay violencia antisindical (ENS) y asesinatos selectivos (CNMH) por municipio. Pero lo público del CINEP son tableros agregados (los microdatos van por solicitud), 2020-2026 depende de ACLED (desde 2018 y con registro), la afiliación sindical 1970-2007 no existe y no hay elasticidades colombianas de la protesta. | 223 (150) |
| Medios (`medios`) | M7 Tendencias y M6 (detección) | **Amarillo (rojo en lo municipal histórico)** | Hay series nacionales largas (libertad de prensa de V-Dem y de Freedom House 1980-2017), violencia contra periodistas 1977-2015 (CNMH) y 2022-2026 (FLIP), digitalización municipal desde 2015 (MinTIC) y confianza en los medios (LAPOP, DNR). Faltan medios por municipio antes de 2026 (el listado de emisoras es una sola foto), audiencias (de pago), propiedad después de 2017, la base de agresiones de la FLIP (tablero caído) y efectos causales medidos en Colombia. | 75 (52) |
| Religión (`religion`) | M7 Tendencias y M8 | **Amarillo** | La afiliación nacional tiene serie desde 1996 (Latinobarómetro), Pew 2014 y 2024 dan el cambio de religión y la ENDR 2019 la composición por región. La ronda de huecos suma la presencia de la Iglesia católica por diócesis (sacerdotes y parroquias de 1950 a 2024, con cortes útiles en 1976, 1980 y 1990), con un patrón regional fuerte y estable. Pero no hay afiliación municipal, el paso de diócesis a municipios hay que armarlo a mano, para las iglesias no católicas no hay nada equivalente, las fuentes de afiliación no cuadran entre sí (católicos de 87 % frente a 95 % en 1995-1996) y los votos de partidos religiosos por municipio solo están abiertos para 2018. | 59 (44) |
| Opinión y tendencias (`opinion`) | M6 Normas y confianza, M7 | **Amarillo** | Latinobarómetro desde 1996, LAPOP desde 2004, Encuesta de Cultura Política desde 2007 (microdatos 2019-2023) y BARCAS 1997-2017 con código de municipio; V-Dem da la polarización desde 1970, y los censos e IPUMS, las tendencias desde 1964. La ronda de huecos suma lo que la gente hace, no solo lo que opina: la evasión del IVA y de la renta de sociedades (DIAN, 2005-2019, con huecos) y la denuncia (ECSC). Pero antes de 1996 no hay ninguna encuesta de opinión abierta, así que confianza y normas serán estados latentes, y la misma pregunta de confianza da 14,8 % en Latinobarómetro y 4,5 % en la WVS. | 117 (82) |
| Externo y choques (`externo`) | M1 Reloj (choques) | **Verde (amarillo en efectos)** | Las entradas están: precios de materias primas (Pink Sheet 1960-2026; café desde 1913), ONI 1950-2026, comercio bilateral (COW 1870-2014, WITS 1991-2023, EXPO e IMPO del DANE desde 1970), migración venezolana, desastres (UNGRD, CEPAL, ERN), COVID (INS) y difusión tecnológica (WDI, UIT, CHAT). La ronda de huecos cerró la ayuda de EE. UU. por cuenta de 1946 a 2026, la tasa de la Reserva Federal (desde 1954), el Tesoro, el VIX y la lluvia por municipio desde 1981 (CHIRPS). Amarillo en efectos: solo la ayuda militar de EE. UU. tiene efecto medido en Colombia, y el crecimiento de 92 % anual de esa ayuda en el estudio no se reproduce con la serie oficial (da 72 %); falta la certificación completa. | 142 (98) |
| Alianzas (`alianzas`) | M8 Actores y alianzas | **Rojo (amarillo en tres clases: político–armado contrainsurgente, coalición de gobierno y rivalidad armada)** | Tras unir los dos archivos quedan 80 hechos, 34 de ellos armado-políticos, concentrados en 1980-2009 y en lo que llegó a un juez: de los hechos con respaldo de fallo, 20 involucran a paramilitares y 1 a guerrillas. La ronda de huecos dio datos a dos clases más: la coalición de gobierno (gabinetes de 1958 a 2025 y un logit condicional de 13 democracias) y la rivalidad entre armados (UCDP: 38 díada-año y 783 eventos). Lo demás sigue en rojo: la cooperación entre armados solo tiene relatos de segunda mano, los medios aparecen en 2 hechos y las iglesias en 4, y la prueba en el tiempo de 2013-2025 sigue corta (19 hechos; las 33 entradas y salidas de partidos del gabinete no bastan solas). | 128 (102) |
| Parámetros (`parametros`) | M0 Banco de evidencia | **Amarillo** | Hay 284 valores de efecto en 107 estudios y paquetes de réplica (sección e). Los colombianos cubren aportes y empleo, conflicto y precios, coca y represión, capacidad estatal en red, desmovilización, medios y, desde la ronda de huecos, la elasticidad del recaudo al PIB (CARF). Faltan fuga y ejecución (ningún estudio colombiano), ahorro de bonanzas, la disuasión de la justicia en Colombia (las anclas son de Indonesia y Brasil), los efectos en Colombia de los choques del 5-dic (tecnología, migración, clima) y los p y q de Bass, que solo tienen ajustes propios. Varias cifras vienen de borradores (Dube y Vargas 2008; documento CEDE de Mejía y Restrepo), y el logit de coaliciones es una reestimación propia con el código de los autores. | 145 (82) |

Verde: se puede calibrar y validar bien. Amarillo: parcial. Rojo: no hay con qué. Una fuente cuenta en todos los módulos que alimenta, así que las columnas no suman el total.

## b. Columna vertebral de cada módulo

### b.1 Los motores y sus fuentes de alimentación

El diagrama junta lo que sigue: cada motor de la arquitectura, con las familias de fuentes que lo mueven (entrada), lo calibran o lo validan. Un asterisco marca lo que falta: va por solicitud, está bloqueado o no se ha localizado.

```text
FUENTES (catálogo unido)                                         MOTOR QUE ALIMENTAN
─────────────────────────────────────────────────────────────────────────────────────────────
Precios: Pink Sheet 1960-, café FNC 1913-; ONI 1950-;        ──► M1 Reloj: choques exógenos y
  lluvia por municipio CHIRPS 1981-; comercio COW                semiendógenos, eventos y reglas
  1870-2014, WITS 1991-, EXPO/IMPO 1970-; ayuda de
  EE. UU. por cuenta 1946-2026; garantes (PA-X, UCDP-ESD);
  migración; desastres (UNGRD, CEPAL, ERN); COVID (INS);
  TIC (WDI, UIT); Reserva Federal 1954-; Tesoro; VIX
Cuentas nacionales DANE 1965-; PWT 1950-2023; Maddison;      ──► M2 Nación: crecimiento, fisco,
  EAM 1992-; GEIH 2008-; Junguito-Rincón 1899-2003;              deuda y distribución
  FMI FPP 1905-; DIAN 1970-; evasión DIAN 2005-2019;
  calificaciones 1993-; EMBIG 1998-; TES 2003-;
  EMBI antes de 1998*
PTE 2000-2026; rigidez por componente (CARF) 2019-2027;      ──► M3 Estado por dentro: embudo
  ejecuciones territoriales 1984-2024; IDF, IDI, MDM;            contable; la fuga solo como cota
  Mapa Inversiones; SGR; SECOP 2015-; FURAG, SIGEP;
  embudo judicial (Fiscalía) 2010-; código de PPI;
  WGI 1996-; Hanson-Sigman; rigidez antes de 2019*
CNMH 1958-; defunciones DANE 1979-; RUV 1985-; UCDP 1989-;   ──► M4 Territorio: control,
  Osorio 1988-2017; Bazzi 1991-2004; Ch y otros 1988-2013;       violencia, coca y tierra
  población municipal 1985-2042; luces 1992-2024;
  valor agregado municipal 2011-; armados (bandas);
  coca SIMCI 2001-2024; MinDefensa 2003-; UPRA; URT; CEDE*
CEDE electoral 1958-2023; V-Dem; EAD 1993-2021;              ──► M5 Política: aprobación,
  gabinetes (PresCab 1958-2018, WhoGov 1966-2025);               coaliciones, reformas, cortes
  Senado; Corte Constitucional 1992-; CINEP 1975-2019;           y protesta
  ACLED 2018-; aprobación 2022-2026*
Latinobarómetro 1996-; LAPOP 2004-; ECP 2007-; BARCAS        ──► M6 Normas y confianza
  1997-2017; WVS 1997-2018; evasión DIAN 2005-2019;
  denuncia (ECSC); condenas (Fiscalía) 2010-
Censos e IPUMS 1964-2018; WDI; MinTIC 2015-; Pew 2014/2024;  ──► M7 Tendencias: urbanización,
  Latinobarómetro; ENDR 2019; Iglesia por diócesis               religión, medios, movimientos
  1950-2024; FLIP; MOM; CINEP
Alianzas documentadas (80 hechos); CEV (88 sentencias);      ──► M8 Actores y alianzas
  Corte IDH; JEP; PA-X; Kroc; gabinetes (coalición);             (semáforo; efecto medido en un
  UCDP no estatal 1989- (armado–armado)                          tipo y datos en tres)
Estudios con parámetros (F13), paquetes de réplica (F14)     ──► M0 Banco de evidencia ──► todos
  y anclas de detección y disuasión (H3)
GEIH, RELAB y PILA; EAM; calificaciones; EMBIG 1998-;        ──► M9 Zoom de Steven (10 años)
  Tesoro a 5 y 10 años; TES 2003-; VIX; MFMP*
```

### b.2 Las fuentes que más alimentan, por módulo

Cada fila trae los ids del catálogo unido (`datos/catalogo_fuentes.json`). Si una fuente se unió con otras, se cita por su id principal; los demás están en `ids_unidos`.

**Economía** · M2 Nación (y M9 zoom)

| # | Fuente | ids | Uso | Qué aporta |
|---|---|---|---|---|
| 1 | Cuentas nacionales del DANE empalmadas | `dane-cn-retropolacion-base-2015`, `dane-cn-anuales-base-2015`, `f16-dane-cuentas-nacionales-base-1975-1965-1995`, `dane-cn-base-1994` | calibración, validación | Año base y trayectoria sectorial 1965-2025; el PIB real por rama reemplaza la tasa fija `P.gM` (L1) |
| 2 | Penn World Table 11.0 y Maddison 2023 | `pwt-11-0`, `f16-maddison-project-2023-colombia` | calibración, validación | Capital, horas, capital humano, participación del trabajo y PTF 1950-2023; nivel desde 1800. PTF +0,70 % anual en 1955-1979 y −0,78 % en 1979-2000 (cálculo de F01) |
| 3 | EAM con microdatos y los estudios de Eslava y otros | `dane-eam-microdatos`, `eslava-et-al-2004-reallocation`, `eslava-et-al-2010-factor-adjustments`, `eslava-et-al-2013-market-selection` | calibración, parámetro | Tamaño y productividad de las plantas desde 1992; salida de 9 % anual y reasignación de más de 90 % de la productividad agregada |
| 4 | Cambio estructural: GGDC, ETD e indicadores de empleo 1958-2018 | `ggdc-10-sector-2014`, `ggdc-etd-2023`, `dane-indicadores-empleo-1958-2018` | calibración, validación | Valor agregado y empleo por sector (agro de 56,4 % del empleo en 1950 a 18,6 % en 2010): lo que falta para L2 |
| 5 | Mercado laboral y formalidad | `dane-geih-microdatos`, `dane-ech-2001-2006`, `dane-relab`, `dane-emicron-micro`, `ilostat-colombia-api` | calibración | Informalidad, empleo formal por tamaño (RELAB desde 2019) y salario mínimo desde 1995 |
| 6 | Estudios con parámetros de empleo e informalidad | `kugler-kugler-2009-payroll-taxes`, `mondragon-velez-et-al-2010-informality`, `goldberg-pavcnik-2003-informal-trade`, `cardenas-2001-crecimiento-colombia`, `arango-pachon-2004-salario-minimo` | parámetro | Elasticidades de aportes de nómina (−0,27 a −0,38), costos no salariales e informalidad, aranceles y contabilidad del crecimiento |

**Fiscal** · M2 Nación (y M9 zoom)

| # | Fuente | ids | Uso | Qué aporta |
|---|---|---|---|---|
| 1 | Series fiscales largas | `f02-junguito-rincon-2004-series-fiscales-1899-2003`, `f02-fmi-public-finances-modern-history-colombia` | calibración, estructura | Ingresos, gasto, intereses, balance y deuda 1899-2024; la serie del FMI pasa de gobierno central a general en 2000 |
| 2 | Recaudo de la DIAN por impuesto | `f02-dian-recaudo-anual-por-impuesto-1970-2026`, `f02-dian-recaudo-mensual-por-impuesto-2000-2026`, `f02-dian-recaudo-bruto-por-seccional-2005-2026` | calibración, validación | Mezcla del recaudo desde 1970 (renta 78,8 % e IVA 13,2 % en 1970; 56,0 % y 30,9 % en 2025) y efecto de cada reforma |
| 3 | Portal de Transparencia Económica | `f02-pte-ejecucion-pgn-2000-2026-precios-corrientes-y-constantes`, `f02-pte-rezago-presupuestal-pgn-2000-2025`, `f02-pte-perdidas-de-apropiacion-y-ajustes-electorales-pgn-2000-2025`, `f02-pte-sgp-y-transferencias-territoriales-1986-2026` | calibración, entrada | Ejecución del PGN por sector, rezago (5,2 % a 11,3 % del PGN), aplazamientos de años electorales y SGP desde 1986 |
| 4 | Deuda, calificaciones, spread e incumplimientos | `f02-irc-calificacion-credito-historica-1993-2026`, `h7-bcrp-embig-colombia-diario-pd04715xd`, `h7-suameca-tes-cero-cupon-2003-2026`, `f02-reinhart-rogoff-incumplimiento-externo-colombia`, `f02-perez-reyna-osorio-2016-historia-fiscal-y-monetaria-1963-2012`, `f02-fmi-gdd-deuda-gobierno-central-colombia-1950-2023` | entrada, calibración, validación | Calificaciones de cinco agencias desde 1993; EMBIG de Colombia diario desde 1998 (mediana de 267 pb; media de 528 pb con grado de inversión en 1998-1999, 392 sin grado en 2000-2011, 202 con grado en 2011-2021 y 323 desde 2021) y TES cero cupón desde 2003; ningún incumplimiento externo después de 1944; deuda del gobierno central desde 1950 |
| 5 | Hacienda territorial | `f02-cgr-chip-presupuesto-gastos-historico-2008-2020`, `f02-cgr-cuipo-ejecucion-gastos-2023-2026`, `f02-cgr-icld-ley-617-2011-2020`, `f02-cgr-registro-deuda-publica` | calibración | Gasto municipal 2008-2020 y 2023-2026 (hueco 2021-2022), Ley 617 y deuda territorial; se une con las ejecuciones 1984-2012 del módulo Estado |
| 6 | Reglas escritas | `f02-pte-libro-aspectos-generales-proceso-presupuestal-2023`, `f02-marco-constitucion-1991-hacienda-publica`, `f02-marco-estatuto-organico-presupuesto-y-ley-planeacion`, `f02-marco-transferencias-territoriales-sgp`, `f02-marco-regla-fiscal-y-comite-autonomo`, `f02-marco-regalias-fondo-nacional-y-sgr` | estructura | Proceso presupuestal, SGP, disciplina territorial, regla fiscal y regalías: la regla frente a la ejecución (registro ADICO de M1) |
| 7 | Rigidez del gasto y evasión | `h1-carf-analisis-pgn-2027`, `h1-carf-informe-congreso-2s-2026`, `h1-carf-documento-tecnico-recaudo-por-gestion-2022`, `h1-wb-herrera-olaberria-2020-budget-rigidity`, `h1-carf-documento-tecnico-elasticidades-recaudo-2026` | calibración, validación, parámetro | Inflexibilidad del gasto del GNC por componente y por tipo, 2019-2027 (90,6 % del gasto total con intereses en 2024; 9,3 % flexible en 2027); evasión del IVA 2005-2019 (de 30,2 % a 23,2 %) y de la renta de sociedades 2007-2019 (de 39,5 % a 31,6 %); elasticidad del recaudo al PIB de 1,157 |

**Estado por dentro** · M3 Estado por dentro

| # | Fuente | ids | Uso | Qué aporta |
|---|---|---|---|---|
| 1 | Desempeño municipal del DNP encadenado | `dnp-idi-desempeno-integral-2006-2017`, `dnp-mdm-municipal`, `dnp-idf-desempeno-fiscal` | calibración, validación | Capacidad territorial por código DANE: IDF 2000-2023, IDI 2006-2017 y MDM 2016-2021, con quiebres de método en 2016 y 2019-2020 |
| 2 | Ejecuciones presupuestales territoriales | `dnp-ejecuciones-presupuestales-territoriales-1984-1999`, `dnp-ejecuciones-presupuestales-territoriales-2000-2012`, `dnp-ciffit-fut-cuipo` | calibración, entrada | Única serie municipal de gasto y rigidez que llega a 1984; en 1996 las transferencias cambian de cuenta |
| 3 | Cadena plan, proyecto, contrato y obra | `dnp-mapa-inversiones-proyectos`, `dnp-sgr-proyectos-ejecucion`, `secop-integrado`, `secop-ii-contratos-electronicos`, `mhcp-pgn-ejecucion-presupuestal` | calibración | Embudo de M3: 531.991 proyectos, regalías con avance físico y financiero (la plata va 6 puntos delante de la obra), SECOP útil desde 2015 |
| 4 | Dentro del aparato | `funcion-publica-furag-mipg`, `funcion-publica-sigep-servidores`, `funcion-publica-plan-anual-vacantes`, `wb-wwbi-colombia`, `dane-edi-edid` | calibración | Desempeño institucional 2022-2025 (brecha nación-territorio de 23 a 29 puntos), provisionalidad y empleo público |
| 5 | Presencia estatal y su efecto | `f13-agjr-2015-capacidad-estatal-red`, `garcia-villegas-espinosa-2013` | parámetro, estructura | Capacidad estatal en red con instrumentos históricos (complementariedad entre vecinos ≈ 0,02); debilidad institucional y presencia armada |
| 6 | PPI y trayectorias de gobernanza | `ppi-colombia-undp-2024`, `ppi-metodo-y-codigo`, `hanson-sigman-state-capacity`, `wb-wgi-colombia` | estructura, validación | Esqueleto del paso gasto-resultado (código abierto; sin datos calibrados de Colombia) y trayectorias de gobernanza 1960-2025 |
| 7 | Embudo judicial: del hecho a la condena | `fgn-procesos-v3`, `fgn-procesados-v3`, `rama-judicial-movimiento-procesos-penal`, `dane-ecsc`, `cej-informe-spoa-2024`, `ley-599-2000-codigo-penal` | calibración, validación, estructura | Procesos y procesados del SPOA desde 2010, por municipio, delito, etapa y sentencia: en las cohortes de 2014 a 2017, el 10,9 % de los procesados por corrupción quedó condenado; el 69,2 % de los delitos con víctima no se denuncia; los juzgados penales del circuito evacuan 0,835 de lo que les entra (2022). Alimenta la detección de M3 y M6 |
| 8 | Rigidez del gasto por componente (CARF) | `h1-carf-analisis-pgn-2027`, `h1-carf-informe-congreso-2s-2026`, `h1-carf-informe-congreso-sep-2025`, `h1-carf-informe-congreso-abr-2025` | calibración, entrada | Paso 1 del embudo: el piso legal es de 86,6 % a 90,7 % del gasto total en 2026-2027, y lo que se puede recortar sin tocar mandatos, de 9,3 % a 13,4 % (unos 2,3 % del PIB en 2027). La serie empieza en 2019 y se puede reconstruir hasta 2000 con el PTE |

**Territorio** · M4 Territorio

| # | Fuente | ids | Uso | Qué aporta |
|---|---|---|---|---|
| 1 | CNMH, Observatorio de Memoria y Conflicto | `cnmh-omc-sievcac-bases`, `cnmh-sievcac-datos-gov-co-api` | calibración, validación | Eventos por municipio y presunto responsable desde 1958 (corte 30-sep-2026); subregistro fuerte en los setenta |
| 2 | Paquetes de presencia y ataques por municipio | `osorio-2023-presencia-armados-siete-bases`, `acemoglu-robinson-santos-2013-replicacion` (solo calibración: patrón 25), `f14-bazzi-et-al-2022-panel-conflicto-municipal`, `f14-ch-shapiro-steele-vargas-2018-impuestos-y-conflicto-municipal` (solo patrón reservado 26) | calibración, parámetro | Quién está, 1988-2017 (siete bases que coinciden poco); 455 predictores 1991-2004; fisco y violencia 1988-2013 |
| 3 | Panel Municipal del CEDE | `cede-panel-municipal` | calibración | 1993-2023: conflicto, buen gobierno y fisco; solo por solicitud (decisión D2) |
| 4 | Muertes violentas por municipio | `dane-eevv-defunciones-microdatos-1979-2022`, `mindefensa-policia-homicidio-municipal` | validación | Defunciones con municipio desde 1979 y homicidios de la Policía desde 2003; validación independiente del CNMH |
| 5 | RUV: desplazamiento por municipio y año | `ruv-desplazamiento-municipal-datos-gov-co` | validación | Único indicador municipal anual de disputa desde 1985; hay que filtrar una sola fecha de corte |
| 6 | JEP-CEV-HRDAG | `hrdag-jep-cev-subregistro-1985-2018` | calibración | Nivel absoluto (450.665 homicidios registrados; más de 800.000 con subregistro, 1985-2018) y reparto por responsable |
| 7 | Base municipal: población, luces, valor agregado y lluvia | `f16-dane-proyecciones-poblacion-municipal-1985-1994`, `h4-dane-proyecciones-poblacion-municipal-1995-2004`, `h4-dane-proyecciones-poblacion-municipal-2005-2017-vp`, `h4-dane-proyecciones-poblacion-municipal-2018-2042-pped`, `h4-li-2020-ntl-armonizada-dmsp-viirs-1992-2024`, `h4-dane-valor-agregado-municipal-2011-2024p`, `h4-chirps-v3-latam-mensual-1981-2026` | entrada, calibración, validación | Población de los municipios encadenada de 1985 a 2042 (empalmes nacionales de +1,2 % a +1,8 %); luces de 1992-2024 con un corte de sensor en 2013-2014 que deja los pueblos de brillo medio en 0,44 a 0,50 de su nivel; valor agregado de 1.123 municipios 2011-2024p; lluvia mensual por celda desde 1981 |
| 8 | Fuerza de los armados y choques entre ellos | `mapping-militants-stanford`, `h6-nsa-v3-4-cunningham-gleditsch-salehyan`, `h6-arn-desmovilizados-por-grupo-y-anio`, `h6-minjusticia-desmovilizaciones-por-grupo-armado`, `h6-cow-nmc-v7-personal-militar-colombia`, `h6-ucdp-nonstate-conflict-261` | calibración, validación | Tamaño por grupo y año solo como bandas (74 estimaciones de prensa de siete grupos; ninguna de las FARC entre 1986 y 2001); salida de armados por grupo y año desde 2003 (ARN); pie de fuerza del Estado con dos definiciones que se separan en 1995 (COW frente al WDI); 38 díada-año de combate entre armados (UCDP) |

**Economías ilegales** · M4 Territorio (rentas)

| # | Fuente | ids | Uso | Qué aporta |
|---|---|---|---|---|
| 1 | Censo de coca por municipio (SIMCI) | `simci-coca-municipal-2001-2024`, `simci-coca-densidad-celdas-2001-2024`, `unodc-simci-monitoreo-coca-2024`, `unodc-simci-coca-2023` | entrada, calibración, validación | Hectáreas por municipio 2001-2024 y grilla de 1 km²; la producción potencial 2023-2024 quedó suspendida |
| 2 | Represión por municipio y día (MinDefensa) | `mindefensa-aspersion-aerea-2003-2015`, `mindefensa-erradicacion-manual-2007-2026`, `mindefensa-incautaciones-cocaina-2010-2026`, `mindefensa-incautaciones-base-coca-2010-2026`, `mindefensa-laboratorios-destruidos-2010-2026` | entrada | Palancas de política: aspersión 2003-2015, erradicación desde 2007, incautaciones y laboratorios desde 2010 |
| 3 | Elasticidades de estudios colombianos | `mejia-restrepo-rozo-2017-wber-aspersion`, `mejia-restrepo-2013-bushes-and-bullets`, `f13-dube-vargas-2013-commodities-conflicto` (patrón 18: prueba de signo de β_c y β_p, que son rango de sensibilidad), `f13-angrist-kugler-2008-coca-ingreso-conflicto`, `mejia-2016-brookings-plan-colombia-costos` | parámetro | Aspersión y coca (0,022 a 0,03 ha menos por ha asperjada), valor de la coca y violencia, precios y conflicto, costos de la cadena |
| 4 | Oro ilegal | `unodc-evoa-colombia-2023`, `minenergia-evoa-oro-aluvion`, `anm-volumen-explotacion-regalias-2012`, `f16-bm-pink-sheet-commodities-1960-2026` | entrada, calibración | Explotación aluvial 2014-2023 (65 a 76 % ilícita), producción reportada y precio del oro desde 1960 |
| 5 | Cuentas del mercado de la cocaína | `unodc-minjusticia-ffi-coca-2020-2022` | calibración | Valor agregado de COP 21 billones en 2022 y flujos financieros ilícitos (banda de 8 veces) |
| 6 | Serie larga 1981-2002 | `gao-nsiad-89-24-colombia-bolivia-1988`, `incsr-colombia-estadisticas-1992-2000`, `unodc-colombia-coca-survey-2002` | calibración | Coca nacional 1981-1987 y 1992-2002; corte de método entre la serie de EE. UU. y SIMCI en 1998-1999 |

**Tierra** · M4 Territorio y M2 (distribución)

| # | Fuente | ids | Uso | Qué aporta |
|---|---|---|---|---|
| 1 | Informalidad de la tenencia (UPRA) | `upra-indice-informalidad-municipal-2014`, `upra-indice-informalidad-municipal-2019` | calibración, validación | 1.122 municipios en 2014 y 2019 (54,3 % y 52,7 % de predios informales), con cambio de método en 2019 |
| 2 | Gini y estructura de la propiedad (IGAC y UPRA) | `igac-fragmentacion-distribucion-propiedad-rural-2024`, `igac-concentracion-fragmentacion-2025-resumen`, `upra-distribucion-propiedad-rural-2018`, `upra-distribucion-propiedad-rural-2019` | calibración | Gini nacional y departamental; los anexos municipales del IGAC tienen el enlace revocado |
| 3 | Restitución (URT) | `urt-solicitudes-por-departamento-municipio`, `urt-sentencias-ruta-individual`, `urt-sentencias-ruta-etnica`, `urt-solicitudes-por-mes`, `urt-informe-de-gestion-2025` | calibración, validación | Embudo 2011-2026: 177.929 solicitudes, 11.823 sentencias (cifra corregida en la verificación), 0,31 M ha con orden |
| 4 | Censo Nacional Agropecuario 2014 | `dane-cna-2014-microdatos` | calibración | Microdatos por unidad productora, vereda y municipio |
| 5 | Estudios de mecanismo | `ibanez-munoz-2011-persistencia-concentracion-tierra`, `albertus-kaplan-2013-land-reform-counterinsurgency` | parámetro, validación | Gini de propietarios de 0,877 a 0,891 (2000-2010); reforma agraria condicionada a la amenaza insurgente (solo resumen) |
| 6 | CNMH 2016 con las series del INCORA y el INCODER | `cnmh-2016-tierras-y-conflictos-rurales` | calibración, estructura | Baldíos 1903-2012, Fondo Nacional Agrario y despojo (1,2 a 10 M ha): la única entrada para 1962-1995 |

**Política** · M5 Política

| # | Fuente | ids | Uso | Qué aporta |
|---|---|---|---|---|
| 1 | Resultados electorales y partidos del CEDE | `cede-resultados-electorales-1958-2023`, `cede-partidos-politicos-1958-2022`, `cede-colombian-politicians-archive-1958-2022` | calibración, validación | Sistema de partidos por municipio 1958-2023, abierto con licencia CC0 (descarga con navegador real) |
| 2 | V-Dem y V-Party | `vdem-v16-country-year-colombia`, `vdem-vparty-v2` | calibración, validación | Control estatal del territorio, clientelismo, cohesión, polarización y restricciones judiciales; partidos 1970-2019 |
| 3 | Aprobación presidencial | `ead-aprobacion-presidencial-colombia-1994-2018`, `lapop-americasbarometer-colombia`, `carlin-etal-2018-aprobacion-presidentes-latinoamericanos`, `invamer-poll` | calibración, validación | EAD 3.0: serie mensual y trimestral 1993-2021 (113 trimestres; media de 47,5 %; AR(1) de 0,94; mínimo de 2021, 25,7 % en mayo), con los paros de 2019 y 2021 y la COVID; para 2022-2026 solo hay dos anclas de LAPOP (en 2023, el 24,6 % califica de bueno o muy bueno el trabajo del ejecutivo) |
| 4 | Parapolítica y política armada | `acemoglu-robinson-santos-2013-replicacion` (solo calibración: patrón 25), `dube-naidu-2015-bases-bullets-ballots` (solo patrón reservado 24), `fergusson-robinson-torvik-vargas-2016-need-for-enemies`, `fergusson-querubin-ruiz-vargas-2021-real-winners-curse`, `daly-alcaldes-ligados-paramilitares-1988-2015`, `f14-arjona-chacon-garcia-montoya-2025-asesinatos-de-politicos-locales`, `cev-consultoria-parapolitica-88-sentencias-2022` | parámetro, validación | Presencia armada y voto, ayuda de EE. UU. y violencia, victorias de la izquierda antes excluida, alcaldes ligados, asesinatos de políticos y 88 sentencias |
| 5 | Cortes y reglas | `datosgov-corte-constitucional-sentencias`, `datosgov-corte-constitucional-exhortos-al-congreso`, `datosgov-consejo-estado-perdida-investidura-1991-2022`, `ley-1909-2018-estatuto-de-la-oposicion`, `acto-legislativo-01-2003-reforma-politica`, `ley-1475-2011-partidos-y-financiacion` | estructura, calibración | 29.551 sentencias 1992-2026 (sin el sentido del fallo), 658 pérdidas de investidura, umbrales y plazos de las reformas |
| 6 | Congreso abierto | `datosgov-senado-votaciones-plenaria`, `datosgov-camara-proyectos-de-ley`, `congreso-visible-uniandes` | calibración | Votos nominales del Senado 2017-2024; en la Cámara, 18,3 % de los proyectos que concluyen terminan en ley (cálculo de F07) |
| 7 | Gabinetes y coaliciones de gobierno | `h2-prescab-colombia-gabinetes-1958-2018`, `h2-whogov-4-0-gabinetes-1966-2025`, `h2-freudenreich-2016-formacion-de-gabinetes-presidenciales`, `h2-bittencourt-2025-gabinetes-y-parlamentos-america-latina`, `dpi-2020-database-of-political-institutions`, `h2-party-facts-2023` | calibración, validación, parámetro | Cada nombramiento con fechas y partido, 1958-2018 (PresCab), y la foto de julio de 1966-2025 (WhoGov; correlación de 0,877 en la cuota liberal): la favorabilidad de T06 ya no se codifica a mano, y la razón de Gamson sale de ministro-días contra curules |

**Sociedad civil** · M5 Política (protesta) y M7

| # | Fuente | ids | Uso | Qué aporta |
|---|---|---|---|---|
| 1 | Base de Datos de Luchas Sociales del CINEP | `cinep-bdls-luchas-sociales`, `cinep-copa-se-rebosa-2019`, `diaz-pabon-protesta-conflicto-replicacion` | calibración, validación | Luchas por periodo, tipo, motivo y convocante 1975-2019 (23.325 en 1975-2015) y serie anual 1948-2016 |
| 2 | Escuela Nacional Sindical | `ens-sinderh-violencia-antisindical`, `ens-sislab-sindicalismo` | calibración | Violencia antisindical 1973-2018 (3.166 homicidios) y censo sindical (1.086.113 afiliados en 2018) |
| 3 | Asesinatos selectivos del CNMH | `cnmh-sievcac-asesinatos-selectivos` | calibración, validación | Víctimas desde 1944 con municipio, año y tipo de líder; usar como piso |
| 4 | ILOSTAT: sindicatos, huelgas y negociación | `ilostat-colombia-api` | calibración | Densidad sindical 2008-2019, huelgas 1978-1994 y 2002-2008, cobertura con quiebre en 2013 |
| 5 | Tejido organizativo | `rues-esal-confecamaras`, `conpes-3955-accion-comunal` | calibración | Entidades sin ánimo de lucro desde 1996 y 63.833 organizaciones comunales (2018) |
| 6 | Movimientos y consultas | `registraduria-historico-consultas-populares`, `hdx-plebiscito-2016-municipal`, `acled-colombia` | validación | Consultas populares 1995-2018, plebiscito por municipio y protesta 2018-2026 (ACLED, con registro) |
| 7 | Vacíos de control y asesinato de líderes | `prem-et-al-matanza-lideres-sociales`, `albarracin-et-al-lideres-sociales-orden-local` | parámetro, validación | +0,11 asesinatos por 100.000 habitantes por desviación estándar; +1,7 puntos de probabilidad |

**Medios** · M7 Tendencias y M6 (detección)

| # | Fuente | ids | Uso | Qué aporta |
|---|---|---|---|---|
| 1 | Oferta de medios por municipio | `mintic-listado-emisoras-2026-11` | entrada, calibración | 1.802 emisoras: 851 de 1.122 municipios tienen alguna (foto de nov-2026) |
| 2 | Violencia contra la prensa | `cnmh-la-palabra-y-el-silencio-2015`, `flip-balance-gobierno-petro-2026`, `flip-informe-elecciones-2026`, `flip-agresiones-libertad-de-prensa` | calibración, validación | 152 periodistas asesinados en 1977-2015; 2.003 agresiones en 2022-2026; la base de la FLIP hay que pedirla |
| 3 | Conectividad | `mintic-accesos-fijos-internet-municipio-trimestral`, `mintic-cobertura-movil-centro-poblado-2015-2023`, `dane-ecv-tic-hogares`, `wdi-colombia-api` | entrada, calibración | Internet fijo por municipio y cobertura móvil por centro poblado desde 2015; series nacionales desde 1960 |
| 4 | Libertad de prensa | `vdem-v16-country-year-colombia`, `freedom-house-fotp-1980-2017`, `rsf-indice-libertad-de-prensa` | calibración, validación | La única serie larga que cubre 1970-1990 |
| 5 | Confianza en los medios | `lapop-americasbarometer-colombia`, `reuters-dnr-colombia` | calibración | LAPOP B37: 27,2 % (2021); DNR: 32 % (2025) y 25 % (2026) |
| 6 | Propiedad y captura | `mom-colombia-rsf-fecolper`, `flip-moe-pauta-visible-2018`, `secop-ii-contratos-electronicos` | calibración, estructura | Tres grupos con 57 % del alcance (2017); pauta oficial con un piso en SECOP II |

**Religión** · M7 Tendencias y M8

| # | Fuente | ids | Uso | Qué aporta |
|---|---|---|---|---|
| 1 | Latinobarómetro | `latinobarometro-microdatos`, `rel-latinobarometro-informe-religion-2026` | calibración, validación | Afiliación, práctica y confianza en la Iglesia desde 1996: católicos de 87 % (1996) a 57 % (2024) |
| 2 | Pew 2014 y 2024 | `rel-pew-religion-latinoamerica-2014`, `rel-pew-religion-latinoamerica-2024` | parámetro | Matriz de cambio de religión, retención y gradiente por edad (criados católicos 79 %, hoy 60 %) |
| 3 | ENDR 2019 y serie de protestantes | `rel-endr-2019-beltran-larotta`, `rel-beltran-2013-pluralizacion` | calibración, validación | 11.034 casos por región; protestantes de 0,3 % (1951) a 5,3 % (2000) |
| 4 | Encuesta de Cultura Política del DANE | `dane-ecp-microdatos` | calibración, validación | Religión cruzada con voto, partidos y democracia, cada dos años desde 2007 |
| 5 | Votos de partidos religiosos | `rel-registraduria-senado-2018-datosgov`, `rel-moe-2019-religion-y-politica`, `rel-beltran-quiroga-2017-pentecostalismo-electoral` | calibración | Senado 2018 por mesa; conversión de fieles en votos cercana a un tercio en 2010 |
| 6 | Validación negativa | `rel-basset-2018-plebiscito-cartografia` | validación | El voto cristiano de 2014 no explica el NO de 2016: el motor no debe atribuirle el plebiscito |
| 7 | Iglesia católica por diócesis | `h8-catholic-hierarchy-estadisticas-por-diocesis`, `h8-gcatholic-historial-limites-diocesis`, `h8-wikipedia-es-diocesis-territorio-municipios` | entrada, calibración, validación | Sacerdotes y parroquias por diócesis en 1.189 filas de 1950-2024 (cortes útiles en 1976, 1980 y 1990; nada en 1981-1989 ni en 1991-1998); en 1980 la diócesis mejor dotada tenía 7,1 veces los sacerdotes por habitante de la peor. El porcentaje católico es por bautismo y no sirve como afiliación |

**Opinión y tendencias** · M6 Normas y confianza, M7

| # | Fuente | ids | Uso | Qué aporta |
|---|---|---|---|---|
| 1 | Latinobarómetro | `latinobarometro-microdatos` | calibración | Confianza (14,8 % en 2023), cumplimiento y legitimidad desde 1996; evasión de impuestos en 11 oleadas |
| 2 | LAPOP y Observatorio de la Democracia | `lapop-americasbarometer-colombia`, `observatorio-democracia-uniandes` | calibración, validación | Confianza por institución, corrupción e ideología desde 2004; muestra especial de zonas de conflicto en 2013 |
| 3 | Encuesta de Cultura Política del DANE | `dane-ecp-microdatos` | calibración | Dato oficial desde 2007, microdatos 2019-2023 |
| 4 | BARCAS | `barcas-microdatos-contrial`, `barcas-metodologia-sudarsky-2022` | calibración, parámetro | Cuatro cortes 1997-2017 con código de municipio; confianza institucional de 119,6 a 71,6 |
| 5 | V-Dem, polarización | `vdem-v16-country-year-colombia` | calibración, validación | Única serie de actitudes 1970-1995: 0,46 en 1970, 0,06 en 1990, 1,89 en 2024 |
| 6 | Tendencias exógenas | `ipums-international-colombia`, `dane-cnpv-2018-microdatos`, `barro-lee-escolaridad`, `un-wpp-2024`, `wdi-colombia-api` | entrada | Urbanización de 58 % a 79 %, escolaridad de 3,4 a 9 años, fecundidad de 5,3 a 1,6, internet de 2 % a 79 % |
| 7 | Evasión y denuncia observadas | `h1-carf-documento-tecnico-recaudo-por-gestion-2022`, `h1-cepal-gomez-sabaini-moran-2020-evasion-tributaria`, `dane-ecsc`, `fgn-procesados-v3` | calibración, validación | Lo que hace la gente, no solo lo que opina: evasión del IVA de 2005-2012 para calibrar los dos parámetros libres de M6 y de 2015-2019 para validarlos (tolerancia de ±3 puntos en IVA y ±9 en renta de sociedades); denuncia de 30,8 % (ECSC 2024) y condena de 10,9 % de los procesados por corrupción |

**Externo y choques** · M1 Reloj (choques)

| # | Fuente | ids | Uso | Qué aporta |
|---|---|---|---|---|
| 1 | Precios de materias primas | `f16-bm-pink-sheet-commodities-1960-2026`, `fnc-estadisticas-cafeteras`, `f16-fnc-exportaciones-cafe-1958` | entrada | Petróleo, carbón, oro y café desde 1960 (café externo desde 1913) |
| 2 | Clima, desastres y epidemias | `noaa-oni-enso`, `ungrd-emergencias-2019-2022`, `cepal-bid-2012-ola-invernal`, `cepal-1999-eje-cafetero`, `ern-colombia-2004-desastres`, `ins-covid-casos-positivos`, `h4-chirps-v3-latam-mensual-1981-2026` | entrada, parámetro, calibración | ONI 1950-2026 (El Niño de 2026 con +2,73), daños en % del PIB de cinco desastres y de La Niña 2010-2011, olas de COVID; lluvia mensual por celda desde 1981 (CHIRPS): la lluvia de diciembre responde al ONI con −61 % por °C en Riohacha y +5 % en Leticia |
| 3 | Ayuda de EE. UU. por cuenta, 1946-2026 | `h5-foreignassistance-country-csv`, `h5-foreignassistance-complete-csv`, `h5-foreignassistance-funding-csv`, `h5-serie-derivada-ayuda-colombia-por-grupo`, `crs-r48287-colombia-relaciones` | entrada, calibración, validación | Obligaciones desde 1946 y desembolsos desde 2001, con lo militar, lo policial-antinarcótico y lo económico separados por cuenta; el máximo es el año fiscal 2000 (1.169 millones de dólares corrientes). Lo militar más lo policial salta 5,0 veces en 1989, 5,2 en 1997, 2,8 en 1999 y 3,2 en 2000 |
| 4 | Garantes y banca multilateral | `ucdp-esd-apoyo-externo`, `pax-colombia-acuerdos-de-paz`, `wb-projects-api-colombia`, `idb-projects-dataset`, `fmi-acuerdos-colombia` | entrada, calibración | Apoyo externo 1975-2017, garantes en unos 240 acuerdos (1990-2025) y préstamos del Banco Mundial, el BID y el FMI |
| 5 | Comercio bilateral | `wits-comercio-bilateral-colombia`, `cow-trade-4-0`, `f15-dane-expo-1970-2026`, `f15-dane-impo-1970-2026` | entrada, calibración | Venezuela, EE. UU. y China 1870-2023; exportaciones e importaciones del DANE desde 1970 |
| 6 | Migración | `migracion-colombia-informe-venezolanos-2024`, `migracion-colombia-etpv-preregistro`, `dane-cnpv2018-migrantes-retornados-venezuela`, `bahar-ibanez-rozo-2021-amnistia-pep` | entrada, calibración | Venezolanos por departamento y mes desde 2017; regularización |
| 7 | Difusión tecnológica | `wdi-colombia-api`, `chat-comin-hobijn`, `mintic-cobertura-movil-centro-poblado-2015-2023`, `worldbank-findex-colombia`, `unmas-colombia-drones-2026` | entrada, parámetro | Celular, internet y banda ancha desde 1960 (Bass ajustado por F17), tractores y fertilizante 1961-2001, pagos digitales y drones armados |
| 8 | Tasas mundiales y aversión al riesgo | `h7-fred-fedfunds-dff-tasa-efectiva-fondos-federales`, `h7-fred-gs5-gs10-rendimiento-tesoro-mensual`, `h7-fred-vixcls-indice-volatilidad-cboe`, `h7-bcrp-embig-pares-latam-emergentes-diario` | entrada, calibración | Fondos federales desde julio de 1954 (AR(1) trimestral de 0,964 en 1990-2026, más persistente que el 0,92 del motor), Tesoro a 5 y 10 años desde 1953, VIX desde 1990 y el EMBIG de América Latina para separar lo común de lo propio del spread |

**Alianzas** · M8 Actores y alianzas

| # | Fuente | ids | Uso | Qué aporta |
|---|---|---|---|---|
| 1 | Base unida de alianzas | `datos/alianzas_documentadas.json` | estructura, calibración, validación | 80 hechos con actores tipados, contraprestación, resultado, ruptura, evidencia y respaldo del delito (sección f) |
| 2 | Consultoría de la Comisión de la Verdad sobre parapolítica | `cev-consultoria-parapolitica-88-sentencias-2022` | calibración, validación | 88 sentencias 2006-2022 y 10 pactos con fecha y alcance |
| 3 | CNMH | `cnmh-basta-ya-informe-general-2013`, `cnmh-paramilitarismo-balance-2018` | calibración, estructura | Atribución por actor y relato documentado 1965-2005 |
| 4 | Corte IDH | `corteidh-sentencias-colombia-estado-paramilitares`, `corteidh-up-455-integrantes-y-militantes-2022`, `corteidh-19-comerciantes-2004` | estructura, parámetro | Mezcla de autoría en la violencia contra la UP: 71,5 % paramilitares, 16,4 % agentes estatales, 6,2 % conjunta |
| 5 | Microdatos municipales de réplica | `daly-alcaldes-ligados-paramilitares-1988-2015`, `nieto-matiz-colusion-criminal-capacidad-estatal-municipal`, `acemoglu-robinson-santos-2013-replicacion` (solo calibración: patrón 25) | parámetro, validación | El único tipo con efecto medido: político–armado contrainsurgente |
| 6 | Acuerdos, procesos y elecciones | `jep-macrocaso-06-union-patriotica`, `jep-macrocaso-08-fuerza-publica-paramilitares-terceros`, `pax-colombia-acuerdos-de-paz`, `kroc-pam-colombia-barometer-2025`, `eu-eom-colombia-2026-informe-final`, `moe-seguimiento-legislativo-2022-2026` | validación | Estado de los procesos, acuerdos con partes y garantes, coaliciones de 2026 y aprobación de reformas (8,66 %) |
| 7 | Coaliciones de gobierno (gabinetes) | `h2-prescab-colombia-gabinetes-1958-2018`, `h2-whogov-4-0-gabinetes-1966-2025`, `h2-freudenreich-2016-formacion-de-gabinetes-presidenciales` | calibración, validación, parámetro | La clase «coalición» de M8 ya tiene datos: quién entra al gabinete y quién sale (33 entradas y salidas de partidos en 2013-2025) y un logit condicional de formación de gabinetes de 13 democracias de América Latina (compromiso preelectoral +3,62; número de partidos −1,32) |
| 8 | Par armado–armado | `h6-ucdp-nonstate-conflict-261`, `ucdp-ged-26-1`, `mapping-militants-stanford` | calibración, validación | Rivalidad medida: 38 díada-año (AUC contra FARC, 1997-2005, 2.822 muertes en combate) y 783 eventos con departamento en 17 díadas (UCDP). La cooperación fechada (CGSB 1987-1994, FARC y ELN 2008-2016) solo es de segunda mano |

**Parámetros** · M0 Banco de evidencia

Los estudios marcados con un patrón están aquí porque M0 los guarda y los sella con `patrones.json`; no los usa como parámetros (corregido el 10-dic).

| # | Fuente | ids | Uso | Qué aporta |
|---|---|---|---|---|
| 1 | Precios y conflicto | `f13-dube-vargas-2013-commodities-conflicto` (patrón 18: prueba de signo de β_c y β_p, que son rango de sensibilidad) | guarda el patrón 18 | El café (intensivo en trabajo) baja la violencia; el petróleo (intensivo en capital) la sube. Las cifras de los motores son las de la versión publicada (9-dic); las demás de la ficha, del borrador de 2008 |
| 2 | Capacidad estatal en red | `f13-agjr-2015-capacidad-estatal-red` | parámetro | Complementariedad de 0,02; pobreza −3 puntos (parcial) o −11 (equilibrio de red) |
| 3 | Paramilitares y votos | `acemoglu-robinson-santos-2013-replicacion` | calibración (patrón 25) | Terceros partidos +16 puntos donde la presencia paramilitar era alta |
| 4 | Bloque de aportes, salario mínimo e informalidad | `kugler-kugler-2009-payroll-taxes`, `f13-bernal-et-al-2017-cambio-parafiscales-renta`, `f13-fernandez-villar-2017-parafiscales-informalidad`, `f13-kugler-kugler-herrera-2017-reforma-2012-formalidad`, `f13-morales-medina-2016-reforma-2012-empleo` (los cuatro de 2012: solo patrón reservado 11), `f13-becerra-morales-2025-demanda-laboral-formal`, `mondragon-velez-et-al-2010-informality` | parámetro | Traslado a salarios de 14 a 23 %; empleo formal −4 a −5 % por 10 % de aportes; la reforma de 2012 queda como patrón reservado |
| 5 | Plan Colombia y ayuda de EE. UU. | `mejia-restrepo-2008-cede-2008-19-calibracion`, `dube-naidu-2015-bases-bullets-ballots` (solo patrón reservado 24) | parámetro | 1 % más de ayuda, 3 % más de ataques paramilitares cerca de las bases; elasticidades de la cocaína a erradicación e interdicción |
| 6 | Paz y conflicto | `f13-prem-namen-vargas-capital-humano-paz`, `f13-prem-saavedra-vargas-deforestacion-paz`, `f13-prem-purroy-vargas-minas-desminado`, `f13-riascos-vargas-2011-violencia-crecimiento` | parámetro | Cese al fuego: deserción −0,84 puntos, deforestación +0,12; desminado +0,7 % del PIB al año; conflicto y crecimiento de 0,3 a 2 puntos |
| 7 | Paneles de réplica para estimar | `f14-bazzi-et-al-2022-panel-conflicto-municipal`, `f14-ch-shapiro-steele-vargas-2018-impuestos-y-conflicto-municipal` (solo patrón reservado 26), `f14-prem-vargas-mejia-2023-cultivos-ilicitos-y-anuncio-de-politica` (solo patrón reservado 23), `campos-nieto-matiz-schenoni-aspersion-violencia-panel`, `alvarez-homicidio-actores-ilegales-2012-2019` | parámetro, calibración | Datos municipales listos para reestimar efectos con el diseño de cada estudio |
| 8 | Detección y disuasión (fuera de Colombia) | `olken-2007-monitoring-corruption` (no es ancla: patrón reservado de M3), `avis-ferraz-finan-2018-audits`, `ferraz-finan-2008-exposing-corrupt-politicians`, `chalfin-mccrary-2017-criminal-deterrence`, `becker-1968-crime-and-punishment` | parámetro | Anclas del costo de exposición de M6: haber sido auditado baja 8 % la corrupción posterior (Brasil). Olken (2007: auditar siempre en vez de 4 % de las veces baja en 8 puntos el gasto sin explicar, Indonesia) es patrón reservado de M3, no ancla. Entran con el rango duplicado (peldaño 3) |
| 9 | Coaliciones y recaudo | `h2-freudenreich-2016-formacion-de-gabinetes-presidenciales`, `h1-carf-documento-tecnico-elasticidades-recaudo-2026` | parámetro | Logit condicional de formación de gabinetes, reestimado con el código y los datos de los autores (107 gabinetes de 13 democracias); elasticidad del recaudo al PIB del CARF (1,157 en el resto de impuestos no petroleros y 1,031 en las cuotas de renta, con datos de 1987 a 2025) |

## c. Matriz módulo × periodo × escala

Cuenta solo fuentes de datos (series, paneles, microdatos, eventos, encuestas, índices, API y paquetes de réplica), no estudios ni documentos, y deja fuera las no encontradas. Una fuente entra en un periodo si su cobertura lo toca; los huecos internos no se descuentan. La escala sale de la unidad de cada ficha: los microdatos de personas, hogares o empresas cuentan como municipales si traen código de municipio. Es un mapa para ver dónde hay con qué, no un inventario exacto.

### c.1 Cuántas fuentes de datos hay en cada celda

| Módulo · escala | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | 2020-26 |
|---|---|---|---|---|---|---|
| Economía · nacional | 26 | 28 | 33 | 39 | 49 | 42 |
| Economía · departamental | 2 | 4 | 7 | 7 | 8 | 8 |
| Economía · municipal | 1 | 3 | 9 | 11 | 24 | 28 |
| Fiscal · nacional | 18 | 20 | 25 | 37 | 44 | 45 |
| Fiscal · departamental | 1 | 1 | 1 | 2 | 3 | 4 |
| Fiscal · municipal | — | 2 | 4 | 8 | 17 | 15 |
| Estado por dentro · nacional | 19 | 22 | 27 | 40 | 50 | 55 |
| Estado por dentro · departamental | 2 | 4 | 4 | 6 | 8 | 11 |
| Estado por dentro · municipal | 3 | 13 | 22 | 37 | 70 | 55 |
| Territorio · nacional | 24 | 29 | 28 | 33 | 39 | 39 |
| Territorio · departamental | 4 | 7 | 9 | 13 | 16 | 16 |
| Territorio · municipal | 10 | 26 | 41 | 62 | 99 | 81 |
| Economías ilegales · nacional | 7 | 8 | 8 | 9 | 11 | 10 |
| Economías ilegales · departamental | 3 | 3 | 3 | 4 | 4 | 3 |
| Economías ilegales · municipal | 1 | 4 | 9 | 18 | 32 | 21 |
| Tierra · nacional | 7 | 8 | 8 | 8 | 10 | 7 |
| Tierra · departamental | 1 | 1 | 1 | 1 | 5 | 2 |
| Tierra · municipal | — | 4 | 6 | 8 | 24 | 18 |
| Política · nacional | 21 | 22 | 30 | 35 | 45 | 34 |
| Política · departamental | 4 | 4 | 4 | 3 | 7 | 5 |
| Política · municipal | 6 | 9 | 18 | 21 | 35 | 18 |
| Sociedad civil · nacional | 16 | 19 | 23 | 31 | 38 | 35 |
| Sociedad civil · departamental | 1 | 2 | 4 | 6 | 8 | 10 |
| Sociedad civil · municipal | 5 | 11 | 15 | 17 | 25 | 24 |
| Medios · nacional | 7 | 7 | 9 | 12 | 14 | 14 |
| Medios · departamental | — | — | — | — | 1 | 2 |
| Medios · municipal | 2 | 2 | 3 | 4 | 6 | 8 |
| Religión · nacional | 4 | 4 | 6 | 8 | 14 | 10 |
| Religión · departamental | 2 | 2 | 2 | 3 | 5 | 4 |
| Religión · municipal | 2 | 2 | 2 | 2 | 5 | 4 |
| Opinión y tendencias · nacional | 9 | 9 | 16 | 21 | 30 | 22 |
| Opinión y tendencias · departamental | 1 | 1 | 2 | 3 | 5 | 4 |
| Opinión y tendencias · municipal | 1 | 2 | 5 | 5 | 12 | 9 |
| Externo y choques · nacional | 24 | 26 | 33 | 37 | 42 | 41 |
| Externo y choques · departamental | 2 | 2 | 2 | 3 | 3 | 4 |
| Externo y choques · municipal | 2 | 4 | 7 | 9 | 9 | 5 |
| Alianzas · nacional | 16 | 19 | 21 | 24 | 26 | 17 |
| Alianzas · departamental | 6 | 6 | 8 | 6 | 7 | 3 |
| Alianzas · municipal | 3 | 7 | 9 | 11 | 18 | 9 |
| Parámetros · nacional | 5 | 6 | 6 | 9 | 9 | 7 |
| Parámetros · departamental | — | — | — | 1 | 1 | 1 |
| Parámetros · municipal | — | 3 | 8 | 13 | 12 | 1 |

Solo entran fuentes abiertas y verificadas o con registro; las vistas solo en su página, las pendientes y las que no entregan datos quedan fuera.

**Lectura.** En los setenta, lo municipal se sostiene en pocas fuentes: eventos del CNMH (con subregistro fuerte), resultados electorales del CEDE desde 1958, asesinatos de políticos locales (Arjona y otros, desde 1934), violencia antisindical (ENS, desde 1971) y, desde 1979, las defunciones del DANE. Lo municipal crece en los ochenta con las ejecuciones territoriales (1984), los paneles de Ahmed y otros (1980) y de Ch y otros (1988), y los paquetes de réplica de 1988-2005, y de golpe desde 2000 en estado, territorio e ilegal. Medios y opinión casi no tienen nada departamental ni municipal antes de 2000, y religión solo tiene las diócesis de la Iglesia católica (desde 1950) y la historia de sus límites. Lo departamental es la escala más pobre en casi todo: pocas fuentes nacen departamentales, aunque las municipales se pueden agregar. La ronda de huecos suma la base municipal que faltaba (población de 1985 a 2042, luces de 1992-2024 y lluvia desde 1981) y el embudo de la Fiscalía desde 2010. Las diócesis cuentan como escala departamental (regional), y las grillas de luces y de lluvia, como municipales, porque se suman por municipio.

### c.2 Qué fuentes llenan cada celda

Hasta tres por celda, en este orden: columna vertebral del módulo, verificada, de calidad alta y de cobertura larga; «+n» dice cuántas más hay.

**Economía**

| Escala | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | 2020-26 |
|---|---|---|---|---|---|---|
| nacional | Penn World Table 11.0; ILOSTAT; DANE retropolación base 2015 (+23) | Penn World Table 11.0; ILOSTAT; DANE retropolación base 2015 (+25) | Penn World Table 11.0; ILOSTAT; DANE retropolación base 2015 (+30) | Penn World Table 11.0; ILOSTAT; DANE retropolación base 2015 (+36) | Penn World Table 11.0; ILOSTAT; DANE retropolación base 2015 (+46) | Penn World Table 11.0; ILOSTAT; DANE cuentas base 2015 (+39) |
| departamental | DANE EXPO; DANE IMPO | DANE EXPO; DANE IMPO; DANE PIB departamental (+1) | DANE EXPO; DANE IMPO; DANE ECV (+4) | DANE GEIH; DANE EXPO; DANE IMPO (+4) | DANE GEIH; DANE EXPO; DANE IMPO (+5) | DANE GEIH; DANE EXPO; DANE IMPO (+5) |
| municipal | ENS SINDERH | ENS SINDERH; IDEAM inundaciones; DANE población municipal 1985-1994 | DANE EAM; ENS SINDERH; Luces DMSP-VIIRS (Li y otros) (+6) | DANE EAM; ENS SINDERH; Luces DMSP-VIIRS (Li y otros) (+8) | DANE EAM; ENS SINDERH; Luces DMSP-VIIRS (Li y otros) (+21) | DANE EAM; ENS SINDERH; Luces DMSP-VIIRS (Li y otros) (+25) |

**Fiscal**

| Escala | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | 2020-26 |
|---|---|---|---|---|---|---|
| nacional | DIAN recaudo anual; FMI FPP; FMI GDD deuda (+15) | DIAN recaudo anual; PTE: SGP; FMI FPP (+17) | DIAN recaudo anual; PTE: SGP; Calificaciones 1993-2026 (+22) | DIAN recaudo anual; PTE: SGP; Calificaciones 1993-2026 (+34) | DIAN recaudo anual; PTE: SGP; Calificaciones 1993-2026 (+41) | DIAN recaudo anual; PTE: SGP; Calificaciones 1993-2026 (+42) |
| departamental | DANE IMPO | DANE IMPO | DANE IMPO | DIAN: recaudo bruto por seccional…; DANE IMPO | DIAN: recaudo bruto por seccional…; DANE IMPO; SECOP II | DIAN: recaudo bruto por seccional…; DANE IMPO; SECOP II (+1) |
| municipal | — | Ch, Shapiro, Steele y Vargas 2018; Ejecuciones territoriales 1984-1999 | Ch, Shapiro, Steele y Vargas 2018; Bazzi y otros 2022; Panel CEDE (solicitud) (+1) | CHIP gastos 2008-2020; Ch, Shapiro, Steele y Vargas 2018; IDF (DNP) (+5) | Ley 617 (CGR); CHIP gastos 2008-2020; Ch, Shapiro, Steele y Vargas 2018 (+14) | Ley 617 (CGR); CHIP gastos 2008-2020; IDF (DNP) (+12) |

**Estado por dentro**

| Escala | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | 2020-26 |
|---|---|---|---|---|---|---|
| nacional | Hanson y Sigman; PresCab gabinetes; ONI (NOAA) (+16) | Hanson y Sigman; PresCab gabinetes; ONI (NOAA) (+19) | Hanson y Sigman; Rama Judicial: procesos penales; WGI (+24) | Hanson y Sigman; DANE EDI; Rama Judicial: procesos penales (+37) | Hanson y Sigman; DANE EDI; Rama Judicial: procesos penales (+47) | DANE EDI; DANE ECSC; Rama Judicial: procesos penales (+52) |
| departamental | CINEP BDLS; Alles, Pachón y Muñoz (listas 1970-2002) | CINEP BDLS; Alles, Pachón y Muñoz (listas 1970-2002); DANE PIB departamental (+1) | CINEP BDLS; Alles, Pachón y Muñoz (listas 1970-2002); DANE PIB departamental (+1) | CINEP BDLS; Alles, Pachón y Muñoz (listas 1970-2002); DANE ECP (+3) | SECOP II; CINEP BDLS; DANE ECP (+5) | SECOP II; DANE ECP; DANE PIB departamental (+8) |
| municipal | USGS sismos; CEDE archivo de políticos; Medicina Legal | Ejecuciones territoriales 1984-1999; USGS sismos; CEDE archivo de políticos (+10) | Acemoglu, García-Jimeno y Robinson 2015; Ejecuciones territoriales 1984-1999; USGS sismos (+19) | Acemoglu, García-Jimeno y Robinson 2015; IDF (DNP); SECOP Integrado (+34) | IDF (DNP); MDM (DNP); SECOP Integrado (+67) | IDF (DNP); MDM (DNP); SECOP Integrado (+52) |

**Territorio**

| Escala | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | 2020-26 |
|---|---|---|---|---|---|---|
| nacional | NSA v3.4; COW NMC v7; DANE EXPO (+21) | UCDP no estatal; NSA v3.4; COW NMC v7 (+26) | UCDP no estatal; NSA v3.4; COW NMC v7 (+25) | UCDP no estatal; NSA v3.4; COW NMC v7 (+30) | UCDP no estatal; NSA v3.4; COW NMC v7 (+36) | UCDP no estatal; COW NMC v7; DANE EXPO (+36) |
| departamental | DANE EXPO; CINEP BDLS; GCatholic límites (+1) | DANE EXPO; CINEP BDLS; GCatholic límites (+4) | MinJusticia: desmovilizados por grupo; DANE EXPO; CINEP BDLS (+6) | MinJusticia: desmovilizados por grupo; DANE EXPO; CINEP BDLS (+10) | MinJusticia: desmovilizados por grupo; DANE EXPO; CINEP BDLS (+13) | DANE EXPO; GCatholic límites; Catholic-Hierarchy diócesis (+13) |
| municipal | CNMH-SIEVCAC (bases); CNMH-SIEVCAC (API); DANE defunciones (desde 1979) (+7) | CHIRPS lluvia; CNMH-SIEVCAC (bases); CNMH-SIEVCAC (API) (+23) | CHIRPS lluvia; CNMH-SIEVCAC (bases); CNMH-SIEVCAC (API) (+38) | CHIRPS lluvia; CNMH-SIEVCAC (bases); CNMH-SIEVCAC (API) (+59) | CHIRPS lluvia; CNMH-SIEVCAC (bases); CNMH-SIEVCAC (API) (+96) | CHIRPS lluvia; CNMH-SIEVCAC (bases); CNMH-SIEVCAC (API) (+78) |

**Economías ilegales**

| Escala | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | 2020-26 |
|---|---|---|---|---|---|---|
| nacional | Pink Sheet (Banco Mundial); DANE EXPO; ONI (NOAA) (+4) | Pink Sheet (Banco Mundial); DANE EXPO; ONI (NOAA) (+5) | Pink Sheet (Banco Mundial); DANE EXPO; ONI (NOAA) (+5) | Pink Sheet (Banco Mundial); DANE EXPO; ONI (NOAA) (+6) | Pink Sheet (Banco Mundial); DANE EXPO; ONI (NOAA) (+8) | Pink Sheet (Banco Mundial); DANE EXPO; ONI (NOAA) (+7) |
| departamental | DANE EXPO; DANE IMPO; CINEP BDLS | DANE EXPO; DANE IMPO; CINEP BDLS | DANE EXPO; DANE IMPO; CINEP BDLS | DANE EXPO; DANE IMPO; CINEP BDLS (+1) | DANE EXPO; DANE IMPO; CINEP BDLS (+1) | DANE EXPO; DANE IMPO; ACLED |
| municipal | DANE defunciones (desde 1979) | CHIRPS lluvia; DANE defunciones (desde 1979); UCDP-GED (+1) | CHIRPS lluvia; DANE defunciones (desde 1979); UCDP-GED (+6) | SIMCI coca municipal; Erradicación (MinDefensa); SIMCI coca por celda (+15) | SIMCI coca municipal; Erradicación (MinDefensa); Incautaciones de cocaína (+29) | SIMCI coca municipal; Erradicación (MinDefensa); Incautaciones de cocaína (+18) |

**Tierra**

| Escala | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | 2020-26 |
|---|---|---|---|---|---|---|
| nacional | ONI (NOAA); CINEP BDLS; USDA ERS productividad agrícola (+4) | ONI (NOAA); CINEP BDLS; USDA ERS productividad agrícola (+5) | ONI (NOAA); CINEP BDLS; USDA ERS productividad agrícola (+5) | ONI (NOAA); CINEP BDLS; USDA ERS productividad agrícola (+5) | Solicitudes de restitución por…; ONI (NOAA); CINEP BDLS (+7) | Solicitudes de restitución por…; ONI (NOAA); USDA ERS productividad agrícola (+4) |
| departamental | CINEP BDLS | CINEP BDLS | CINEP BDLS | CINEP BDLS | CINEP BDLS; URT demandas; URT RUPTA (+2) | URT demandas; URT RUPTA |
| municipal | — | CHIRPS lluvia; Ahmed y otros 2025 (1980-2012); RUV por hecho (+1) | CHIRPS lluvia; Ahmed y otros 2025 (1980-2012); Consultas populares (+3) | CHIRPS lluvia; Ahmed y otros 2025 (1980-2012); Consultas populares (+5) | URT solicitudes; URT sentencias (individual); CNA 2014 (+21) | URT solicitudes; URT sentencias (individual); URT sentencias (étnica) (+15) |

**Política**

| Escala | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | 2020-26 |
|---|---|---|---|---|---|---|
| nacional | PresCab gabinetes; CEDE partidos 1958-2022; V-Dem v16 (+18) | PresCab gabinetes; CEDE partidos 1958-2022; V-Dem v16 (+19) | PresCab gabinetes; CEDE partidos 1958-2022; Corte Constitucional: sentencias (+27) | PresCab gabinetes; CEDE partidos 1958-2022; Corte Constitucional: sentencias (+32) | PresCab gabinetes; CEDE partidos 1958-2022; Corte Constitucional: sentencias (+42) | CEDE partidos 1958-2022; Corte Constitucional: sentencias; V-Dem v16 (+31) |
| departamental | CINEP BDLS; Alles, Pachón y Muñoz (listas 1970-2002); Navia 2024 (fragmentación) (+1) | CINEP BDLS; Alles, Pachón y Muñoz (listas 1970-2002); Navia 2024 (fragmentación) (+1) | CINEP BDLS; Alles, Pachón y Muñoz (listas 1970-2002); Navia 2024 (fragmentación) (+1) | CINEP BDLS; Alles, Pachón y Muñoz (listas 1970-2002); DANE ECP | CINEP BDLS; DANE ECP; ENDR 2019 (+4) | DANE ECP; ENDR 2019; Indepaz líderes (+2) |
| municipal | CEDE resultados electorales; Arjona y otros 2025; CEDE archivo de políticos (+3) | CEDE resultados electorales; Arjona y otros 2025; CEDE archivo de políticos (+6) | CEDE resultados electorales; Arjona y otros 2025; CEDE archivo de políticos (+15) | CEDE resultados electorales; Arjona y otros 2025; CEDE archivo de políticos (+18) | CEDE resultados electorales; Arjona y otros 2025; CEDE archivo de políticos (+32) | CEDE resultados electorales; Arjona y otros 2025; CEDE archivo de políticos (+15) |

**Sociedad civil**

| Escala | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | 2020-26 |
|---|---|---|---|---|---|---|
| nacional | CINEP BDLS; ENS SINDERH; ILOSTAT (+13) | CINEP BDLS; ENS SINDERH; ILOSTAT (+16) | CINEP BDLS; ENS SINDERH; ILOSTAT (+20) | CINEP BDLS; ENS SINDERH; ILOSTAT (+28) | CINEP BDLS; ENS SINDERH; ILOSTAT (+35) | ENS SINDERH; ILOSTAT; RUES (Confecámaras) (+32) |
| departamental | CINEP BDLS | CINEP BDLS; DANE NBI | CINEP BDLS; DANE ECV; DANE NBI (+1) | CINEP BDLS; DANE ECV; DANE GEIH (+3) | CINEP BDLS; ACLED; DANE ECV (+5) | ACLED; DANE ECV; DANE GEIH (+7) |
| municipal | ENS SINDERH; CNMH asesinatos selectivos; Arjona y otros 2025 (+2) | ENS SINDERH; CNMH asesinatos selectivos; Arjona y otros 2025 (+8) | ENS SINDERH; CNMH asesinatos selectivos; Consultas populares (+12) | ENS SINDERH; CNMH asesinatos selectivos; Consultas populares (+14) | ENS SINDERH; CNMH asesinatos selectivos; Consultas populares (+22) | ENS SINDERH; CNMH asesinatos selectivos; ACLED (+21) |

**Medios**

| Escala | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | 2020-26 |
|---|---|---|---|---|---|---|
| nacional | WDI (Banco Mundial); V-Dem v16; Freedom House FOTP (+4) | WDI (Banco Mundial); V-Dem v16; Freedom House FOTP (+4) | WDI (Banco Mundial); V-Dem v16; Freedom House FOTP (+6) | WDI (Banco Mundial); V-Dem v16; LAPOP (+9) | WDI (Banco Mundial); V-Dem v16; LAPOP (+11) | WDI (Banco Mundial); V-Dem v16; LAPOP (+11) |
| departamental | — | — | — | — | SECOP II | DANE TIC en hogares; SECOP II |
| municipal | CNMH asesinatos selectivos; GDELT | CNMH asesinatos selectivos; GDELT | CNMH asesinatos selectivos; BARCAS; GDELT | CNMH asesinatos selectivos; BARCAS; GDELT (+1) | MinTIC cobertura móvil; CNMH asesinatos selectivos; BARCAS (+3) | MinTIC emisoras (2026); MinTIC internet fijo; MinTIC cobertura móvil (+5) |

**Religión**

| Escala | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | 2020-26 |
|---|---|---|---|---|---|---|
| nacional | CEDE partidos 1958-2022; V-Dem v16; Payne 2026 (actores) (+1) | CEDE partidos 1958-2022; V-Dem v16; Payne 2026 (actores) (+1) | Latinobarómetro; CEDE partidos 1958-2022; V-Dem v16 (+3) | Latinobarómetro; DANE ECP; CEDE partidos 1958-2022 (+5) | Latinobarómetro; DANE ECP; Pew 2014 (+11) | Latinobarómetro; DANE ECP; Pew 2024 (+7) |
| departamental | GCatholic límites; Catholic-Hierarchy diócesis | GCatholic límites; Catholic-Hierarchy diócesis | GCatholic límites; Catholic-Hierarchy diócesis | GCatholic límites; Catholic-Hierarchy diócesis; DANE ECP | GCatholic límites; Catholic-Hierarchy diócesis; DANE ECP (+2) | GCatholic límites; Catholic-Hierarchy diócesis; DANE ECP (+1) |
| municipal | CEDE resultados electorales; CNMH asesinatos selectivos | CEDE resultados electorales; CNMH asesinatos selectivos | CEDE resultados electorales; CNMH asesinatos selectivos | CEDE resultados electorales; CNMH asesinatos selectivos | Senado 2018 por mesa; CEDE resultados electorales; CNMH asesinatos selectivos (+2) | CEDE resultados electorales; CNMH asesinatos selectivos; MinTIC emisoras (2026) (+1) |

**Opinión y tendencias**

| Escala | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | 2020-26 |
|---|---|---|---|---|---|---|
| nacional | ONU WPP 2024; WDI (Banco Mundial); V-Dem v16 (+6) | ONU WPP 2024; WDI (Banco Mundial); V-Dem v16 (+6) | ONU WPP 2024; WDI (Banco Mundial); Latinobarómetro (+13) | ONU WPP 2024; WDI (Banco Mundial); Latinobarómetro (+18) | ONU WPP 2024; WDI (Banco Mundial); Latinobarómetro (+27) | ONU WPP 2024; WDI (Banco Mundial); Latinobarómetro (+19) |
| departamental | CINEP BDLS | CINEP BDLS | CINEP BDLS; DANE ECV | DANE ECP; CINEP BDLS; DANE ECV | DANE ECP; CINEP BDLS; DANE ECV (+2) | DANE ECP; DANE ECV; ENDR 2019 (+1) |
| municipal | CEDE resultados electorales | CEDE resultados electorales; DANE población por sexo y edad | BARCAS; CEDE resultados electorales; DANE población por sexo y edad (+2) | BARCAS; CEDE resultados electorales; DANE población por sexo y edad (+2) | BARCAS; Fiscalía: procesados; CEDE resultados electorales (+9) | Fiscalía: procesados; CEDE resultados electorales; DANE población por sexo y edad (+6) |

**Externo y choques**

| Escala | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | 2020-26 |
|---|---|---|---|---|---|---|
| nacional | DANE EXPO; FNC: exportaciones de café; ONI (NOAA) (+21) | DANE EXPO; FNC: exportaciones de café; ONI (NOAA) (+23) | DANE EXPO; FNC: exportaciones de café; ONI (NOAA) (+30) | DANE EXPO; FNC: exportaciones de café; ONI (NOAA) (+34) | DANE EXPO; FNC: exportaciones de café; ONI (NOAA) (+39) | DANE EXPO; FNC: exportaciones de café; ONI (NOAA) (+38) |
| departamental | DANE EXPO; DANE IMPO | DANE EXPO; DANE IMPO | DANE EXPO; DANE IMPO | DANE EXPO; DANE IMPO; IDEAM lluvia (10 min) | DANE EXPO; DANE IMPO; IDEAM lluvia (10 min) | DANE EXPO; DANE IMPO; ETPV prerregistros (+1) |
| municipal | USGS sismos; GDELT | CHIRPS lluvia; USGS sismos; Osorio 2023 (siete bases) (+1) | CHIRPS lluvia; USGS sismos; Rozo y Vargas 2021 (+4) | CHIRPS lluvia; USGS sismos; Prem, Vargas y Mejía 2023 (+6) | CHIRPS lluvia; USGS sismos; Prem, Vargas y Mejía 2023 (+6) | CHIRPS lluvia; USGS sismos; GDELT (+2) |

**Alianzas**

| Escala | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | 2020-26 |
|---|---|---|---|---|---|---|
| nacional | PresCab gabinetes; WhoGov gabinetes; Freudenreich 2016 (+13) | PresCab gabinetes; WhoGov gabinetes; UCDP no estatal (+16) | PresCab gabinetes; WhoGov gabinetes; UCDP no estatal (+18) | PresCab gabinetes; WhoGov gabinetes; UCDP no estatal (+21) | PresCab gabinetes; WhoGov gabinetes; UCDP no estatal (+23) | WhoGov gabinetes; UCDP no estatal; UCDP-GED (+14) |
| departamental | CINEP BDLS; GCatholic límites; Catholic-Hierarchy diócesis (+3) | CINEP BDLS; GCatholic límites; Catholic-Hierarchy diócesis (+3) | CINEP BDLS; GCatholic límites; Catholic-Hierarchy diócesis (+5) | CINEP BDLS; GCatholic límites; Catholic-Hierarchy diócesis (+3) | CINEP BDLS; GCatholic límites; Catholic-Hierarchy diócesis (+4) | GCatholic límites; Catholic-Hierarchy diócesis; ACLED |
| municipal | CEDE resultados electorales; CNMH-SIEVCAC (bases); CEDE archivo de políticos | Daly 2021; UCDP-GED; CEDE resultados electorales (+4) | Daly 2021; Acemoglu, Robinson y Santos 2013; UCDP-GED (+6) | Daly 2021; Acemoglu, Robinson y Santos 2013; UCDP-GED (+8) | Daly 2021; UCDP-GED; Nieto-Matiz 2022 (+15) | UCDP-GED; CEDE resultados electorales; CNMH-SIEVCAC (bases) (+6) |

**Parámetros**

| Escala | 1970-79 | 1980-89 | 1990-99 | 2000-09 | 2010-19 | 2020-26 |
|---|---|---|---|---|---|---|
| nacional | WDI (Banco Mundial); CHAT (Comin y Hobijn); Hanson y Sigman (+2) | WDI (Banco Mundial); CHAT (Comin y Hobijn); Hanson y Sigman (+3) | WDI (Banco Mundial); CHAT (Comin y Hobijn); Hanson y Sigman (+3) | WDI (Banco Mundial); CHAT (Comin y Hobijn); Hanson y Sigman (+6) | WDI (Banco Mundial); Hanson y Sigman; NAVCO (+6) | WDI (Banco Mundial); PIP (Banco Mundial); DANE pobreza e IPM (+4) |
| departamental | — | — | — | Dion y Russler 2008 | DANE pobreza e IPM | DANE pobreza e IPM |
| municipal | — | Ahmed y otros 2025 (1980-2012); Weintraub 2016; Osorio 2023 (siete bases) | Acemoglu, García-Jimeno y Robinson 2015; Acemoglu, Robinson y Santos 2013; Ahmed y otros 2025 (1980-2012) (+5) | Acemoglu, García-Jimeno y Robinson 2015; Acemoglu, Robinson y Santos 2013; Prem, Vargas y Mejía 2023 (+10) | Prem, Vargas y Mejía 2023; Campos y otros 2025; Ahmed y otros 2025 (1980-2012) (+9) | DANE EAM |

## d. Fuentes por módulo, con uso y calidad

Las 15 fuentes que más pesan en cada módulo (primero la columna vertebral, después por verificación, calidad, tipo de dato y cobertura). El resto está en el catálogo unido: se filtra por el campo `modulos`. Estado: accesible (abierta y verificada), solo página, registro (pide cuenta o solicitud), pendiente.

### d.1 Economía · 239 fuentes

| Fuente | id | Tipo | Cobertura | Escala | Usos | Calidad | Acceso · estado |
|---|---|---|---|---|---|---|---|
| Penn World Table 11.0 (Colombia 1950-2023) | `pwt-11-0` | panel | 1950-2023 | nac. | calibración, validación, parámetro | alta | abierto · accesible |
| OIT, ILOSTAT (API): salario mínimo, empleo por rama, informalidad, afiliación sindical… | `ilostat-colombia-api` | API | 1975-2025 | nac. | entrada, calibración, validación | alta | abierto · accesible |
| DANE, Cuentas Nacionales: retropolación base 2015 (1975-2013, 12 agrupaciones de… | `dane-cn-retropolacion-base-2015` | serie | 1975-2013 | nac. | calibración, validación, entrada | alta | abierto · accesible |
| DANE, Encuesta Anual Manufacturera (EAM), microdatos anonimizados 1992-2024 | `dane-eam-microdatos` | microdatos | 1992-2024 | mun. | calibración, validación, parámetro | alta | abierto · accesible |
| DANE: Cuentas Nacionales de Colombia, base 1975, serie 1965-1995 (47 cuadros) | `f16-dane-cuentas-nacionales-base-1975-1965-1995` | serie | 1965-1995 | nac. | entrada, calibración, validación | alta | abierto · accesible |
| GGDC 10-Sector Database (valor agregado y empleo por sector, Colombia 1950-2011) | `ggdc-10-sector-2014` | panel | 1950-2011 | nac. | calibración, validación | media | abierto · accesible |
| DANE, Cuentas Nacionales Anuales base 2015: agregados macroeconómicos 2005-2025pr | `dane-cn-anuales-base-2015` | serie | 2005-2025 | nac. | calibración, validación, entrada | alta | abierto · accesible |
| DANE, series históricas de competitividad: indicadores de empleo 1958-2018… | `dane-indicadores-empleo-1958-2018` | serie | 1958-2018 | nac. | calibración, validación | media | abierto · accesible |
| Maddison Project Database 2023: PIB per cápita y población de Colombia, 1 a 2022 | `f16-maddison-project-2023-colombia` | serie | 1-2022 | nac. | calibración, validación | media | abierto · accesible |
| GGDC/UNU-WIDER Economic Transformation Database (Colombia, 12 sectores, 1990-2018) | `ggdc-etd-2023` | panel | 1990-2018 | nac. | calibración, validación | alta | abierto · accesible |
| DANE, Gran Encuesta Integrada de Hogares (GEIH), microdatos 2008-2026 y empalmes | `dane-geih-microdatos` | microdatos | 2008-2026 | dep. | calibración, validación, parámetro | alta | abierto · accesible |
| DANE, Encuesta de Micronegocios (EMICRON 2019-2025) y Encuesta de Microestablecimientos… | `dane-emicron-micro` | microdatos | 2008-2025 | nac. | calibración, validación | alta | abierto · accesible |
| DANE, Registro Estadístico de Relaciones Laborales (RELAB, derivado de la PILA), enero de… | `dane-relab` | serie | 2019-2026 | nac. | calibración, validación | alta | abierto · accesible |
| Cárdenas, «Economic Growth in Colombia: A Reversal of "Fortune"?» (descomposición de las… | `cardenas-2001-crecimiento-colombia` | estudio | 1950-2000 | nac. | calibración, validación, parámetro | media | abierto · accesible |
| Eslava, Haltiwanger, Kugler y Kugler, «The effects of structural reforms on productivity… | `eslava-et-al-2004-reallocation` | estudio | 1982-1998 | nac. | parámetro, validación, calibración | alta | abierto · accesible |

### d.2 Fiscal · 168 fuentes

| Fuente | id | Tipo | Cobertura | Escala | Usos | Calidad | Acceso · estado |
|---|---|---|---|---|---|---|---|
| DIAN: recaudo anual de los tributos administrados, por tipo de impuesto, 1970-2026 | `f02-dian-recaudo-anual-por-impuesto-1970-2026` | serie | 1970-2026 | nac. | calibración, entrada, validación | alta | abierto · accesible |
| La política fiscal en el siglo XX en Colombia (series fiscales del gobierno, 1899-2003) | `f02-junguito-rincon-2004-series-fiscales-1899-2003` | estudio | 1899-2003 | nac. | calibración, validación, parámetro, estructura | alta | abierto · accesible |
| Portal de Transparencia Económica: detalle del Sistema General de Participaciones… | `f02-pte-sgp-y-transferencias-territoriales-1986-2026` | serie | 1986-2026 | nac. | calibración, entrada, estructura | alta | abierto · accesible |
| Calificación de crédito histórica de largo plazo en moneda extranjera de Colombia… | `f02-irc-calificacion-credito-historica-1993-2026` | serie | 1993-2026 | nac. | entrada, calibración, validación | alta | abierto · accesible |
| FMI, Public Finances in Modern History Database (FPP): ingresos, gasto, intereses… | `f02-fmi-public-finances-modern-history-colombia` | API | 1905-2024 | nac. | calibración, validación, entrada | media | abierto · accesible |
| EMBIG Colombia, diferencial de rendimiento diario (BCRP, serie PD04715XD), 1998-2026 | `h7-bcrp-embig-colombia-diario-pd04715xd` | serie | 1998-2026 | nac. | entrada, calibración, validación | alta | abierto · accesible |
| Portal de Transparencia Económica: ejecución del Presupuesto General de la Nación… | `f02-pte-ejecucion-pgn-2000-2026-precios-corrientes-y-constantes` | serie | 2000-2026 | nac. | calibración, validación, entrada | alta | abierto · accesible |
| Portal de Transparencia Económica: rezago presupuestal del PGN (reservas presupuestales y… | `f02-pte-rezago-presupuestal-pgn-2000-2025` | serie | 2000-2025 | nac. | calibración, validación, parámetro | alta | abierto · accesible |
| Portal de Transparencia Económica: pérdidas de apropiación del PGN, 2000-2025, y decretos… | `f02-pte-perdidas-de-apropiacion-y-ajustes-electorales-pgn-2000-2025` | serie | 2000-2025 | nac. | calibración, validación, parámetro | alta | abierto · accesible |
| SUAMECA: tasas cero cupón de los TES en pesos y en UVR a 1, 5 y 10 años, diarias… | `h7-suameca-tes-cero-cupon-2003-2026` | serie | 2003-2026 | nac. | entrada, calibración, validación | alta | abierto · accesible |
| FMI, Global Debt Database: deuda del gobierno central y del gobierno general de Colombia… | `f02-fmi-gdd-deuda-gobierno-central-colombia-1950-2023` | API | 1950-2023 | nac. | calibración, validación | media | abierto · accesible |
| Reinhart y Rogoff, «This Time Is Different»: apéndice de datos de incumplimientos y… | `f02-reinhart-rogoff-incumplimiento-externo-colombia` | estudio | 1826-2012 | nac. | validación, parámetro | alta | abierto · accesible |
| Contraloría: Registro de Deuda Pública (contratos de crédito y emisiones de bonos, saldos… | `f02-cgr-registro-deuda-publica` | API | 1944-2020 | nac. | calibración, validación | media | abierto · accesible |
| DIAN: recaudo mensual por tipo de impuesto, 2000-2026 | `f02-dian-recaudo-mensual-por-impuesto-2000-2026` | serie | 2000-2026 | nac. | calibración, validación | alta | abierto · accesible |
| Contraloría: certificación de ingresos corrientes de libre destinación y relación gastos… | `f02-cgr-icld-ley-617-2011-2020` | API | 2011-2020 | mun. | calibración, validación, parámetro | alta | abierto · accesible |

### d.3 Estado por dentro · 336 fuentes

| Fuente | id | Tipo | Cobertura | Escala | Usos | Calidad | Acceso · estado |
|---|---|---|---|---|---|---|---|
| Acemoglu, García-Jimeno y Robinson (2015), «State Capacity and Economic Development: A… | `f13-agjr-2015-capacidad-estatal-red` | réplica | 1560-2008 | mun. | calibración, validación, parámetro, estructura | alta | abierto · accesible |
| Hanson y Sigman (2021), índice de capacidad estatal 1960-2015 (extractiva, coercitiva y… | `hanson-sigman-state-capacity` | panel | 1960-2015 | nac. | entrada, validación, calibración | media | abierto · accesible |
| Índice de Desempeño Fiscal (IDF) de departamentos y municipios, DNP | `dnp-idf-desempeno-fiscal` | índice | 2000-2023 | mun. | calibración, validación, entrada | alta | abierto · accesible |
| Encuesta sobre Ambiente y Desempeño Institucional Nacional y Departamental (EDI-EDID)… | `dane-edi-edid` | encuesta | 2003-2025 | nac. | parámetro, calibración, validación | alta | abierto · accesible |
| Medición de Desempeño Municipal (MDM), DNP | `dnp-mdm-municipal` | índice | 2016-2021 | mun. | entrada, calibración, validación | alta | abierto · accesible |
| Encuesta de Convivencia y Seguridad Ciudadana (ECSC) del DANE: victimización, denuncia y… | `dane-ecsc` | encuesta | 2020-2024 | nac. | validación, parámetro | alta | abierto · accesible |
| Estadísticas de movimiento de procesos de la Rama Judicial: penal (circuito, municipal… | `rama-judicial-movimiento-procesos-penal` | serie | 1993-2026 | nac. | calibración, entrada | media | abierto · accesible |
| Ejecución del Presupuesto General de la Nación por entidad y por rubro (apropiación… | `mhcp-pgn-ejecucion-presupuestal` | panel | 2026 | nac. | estructura, calibración | alta | abierto · accesible |
| Indicadores de Gobernanza Mundial (WGI) del Banco Mundial: eficacia del gobierno y… | `wb-wgi-colombia` | API | 1996-2025 | nac. | validación, entrada | media | abierto · accesible |
| SECOP Integrado: procesos de compra pública de SECOP I y II que terminaron en contrato | `secop-integrado` | microdatos | 2008-2026 | mun. | calibración, validación, entrada | media | abierto · accesible |
| Procesos Fiscalía - V3: noticias criminales del SPOA (Ley 906) desde 2010, con municipio… | `fgn-procesos-v3` | microdatos | 2010-2026 | mun. | calibración, validación, parámetro | media | abierto · accesible |
| Procesados Fiscalía - V3: personas procesadas por noticia criminal, con categoría y tipo… | `fgn-procesados-v3` | microdatos | 2010-2026 | mun. | calibración, validación, parámetro | media | abierto · accesible |
| Ley 599 de 2000, Código Penal: títulos XIV (mecanismos de participación democrática) y XV… | `ley-599-2000-codigo-penal` | documento | 2000-2026 | nac. | parámetro, estructura | alta | abierto · accesible |
| Indicadores Mundiales de Burocracia (WWBI) del Banco Mundial: empleo público y masa… | `wb-wwbi-colombia` | API | 2000-2022 | nac. | entrada, calibración | media | abierto · accesible |
| Ejecuciones presupuestales de municipios (1984-1992 y 1993-1999) y departamentos… | `dnp-ejecuciones-presupuestales-territoriales-1984-1999` | panel | 1984-2005 | mun. | calibración, entrada | media | abierto · accesible |

### d.4 Territorio · 329 fuentes

| Fuente | id | Tipo | Cobertura | Escala | Usos | Calidad | Acceso · estado |
|---|---|---|---|---|---|---|---|
| CHIRPS v3.0: precipitación mensual en celdas de 0,05°, recorte de América Latina, 1981 a… | `h4-chirps-v3-latam-mensual-1981-2026` | serie | 1981-2026 | mun. | entrada, calibración, parámetro, estructura | alta | abierto · accesible |
| CNMH, Observatorio de Memoria y Conflicto (SIEVCAC): bases de casos y víctimas desde 1958 | `cnmh-omc-sievcac-bases` | eventos | 1944-2026 | mun. | calibración, validación | alta | abierto · accesible |
| SIEVCAC del CNMH en datos.gov.co (API Socrata, mismos datos en formato consultable) | `cnmh-sievcac-datos-gov-co-api` | API | 1944-2026 | mun. | calibración, validación | alta | abierto · accesible |
| DANE, Estadísticas Vitales: certificados de defunción con municipio y causa (microdatos… | `dane-eevv-defunciones-microdatos-1979-2022` | microdatos | 1979-2025 | mun. | calibración, validación | alta | abierto · accesible |
| UCDP Non-State Conflict Dataset v26.1: conflictos armados entre grupos no estatales… | `h6-ucdp-nonstate-conflict-261` | panel | 1989-2025 | nac. | calibración, validación | alta | abierto · accesible |
| Acemoglu, Robinson y Santos (2013), «The Monopoly of Violence: Evidence from Colombia»… | `acemoglu-robinson-santos-2013-replicacion` | réplica | 1991-2006 | mun. | calibración (rol único: patrón 25) | alta | abierto · accesible |
| Endogenous Taxation in Ongoing Internal Conflict: finanzas, elecciones, regalías y… | `f14-ch-shapiro-steele-vargas-2018-impuestos-y-conflicto-municipal` | réplica | 1988-2013 | mun. | calibración, validación, parámetro | alta | abierto · accesible |
| Luces nocturnas armonizadas DMSP-VIIRS 1992-2024 (Li, Zhou, Zhao y Zhao; figshare v10… | `h4-li-2020-ntl-armonizada-dmsp-viirs-1992-2024` | serie | 1992-2024 | mun. | entrada, calibración, validación, parámetro, estructura | media | abierto · accesible |
| Non-State Actor Data v3.4 (Cunningham, Gleditsch y Salehyan): capacidades militares de… | `h6-nsa-v3-4-cunningham-gleditsch-salehyan` | panel | 1946-2011 | nac. | calibración, validación | media | abierto · accesible |
| Correlates of War, National Material Capabilities v7.0: personal militar (milper) y gasto… | `h6-cow-nmc-v7-personal-militar-colombia` | serie | 1831-2022 | nac. | calibración, entrada | media | abierto · accesible |
| ARN: estadísticas de las personas desmovilizadas que han ingresado al proceso de… | `h6-arn-desmovilizados-por-grupo-y-anio` | microdatos | 2001-2026 | mun. | calibración, validación | alta | abierto · accesible |
| DANE: proyecciones de población por municipio, 2018-2042, por área (PPED, actualización… | `h4-dane-proyecciones-poblacion-municipal-2018-2042-pped` | serie | 2018-2042 | mun. | entrada, calibración | alta | abierto · accesible |
| Homicidios por municipio y fecha, Ministerio de Defensa y Policía Nacional | `mindefensa-policia-homicidio-municipal` | eventos | 2003-2026 | mun. | calibración, validación | alta | abierto · accesible |
| Panel municipal de violencia y factores de riesgo de Colombia (Colombia_prepped), paquete… | `f14-bazzi-et-al-2022-panel-conflicto-municipal` | réplica | 1991-2004 | mun. | calibración, validación, entrada | alta | abierto · accesible |
| Osorio (2023): panel municipal 1988-2018 de presencia armada en siete bases, con el panel… | `osorio-2023-presencia-armados-siete-bases` | réplica | 1988-2017 | mun. | entrada, calibración, validación, parámetro | media | abierto · accesible |

### d.5 Economías ilegales · 102 fuentes

| Fuente | id | Tipo | Cobertura | Escala | Usos | Calidad | Acceso · estado |
|---|---|---|---|---|---|---|---|
| Banco Mundial: Commodity Price Data (Pink Sheet), series históricas anuales y mensuales… | `f16-bm-pink-sheet-commodities-1960-2026` | serie | 1960-2026 | nac. | entrada, calibración | alta | abierto · accesible |
| Detección de cultivos de coca (hectáreas) por municipio, 2001-2024 | `simci-coca-municipal-2001-2024` | panel | 2001-2024 | mun. | entrada, calibración, validación | alta | abierto · accesible |
| Erradicación (manual forzosa) de cultivos ilícitos por municipio y fecha | `mindefensa-erradicacion-manual-2007-2026` | eventos | 2007-2026 | mun. | entrada, calibración, validación | alta | abierto · accesible |
| Incautaciones de clorhidrato de cocaína (kg) por municipio y fecha | `mindefensa-incautaciones-cocaina-2010-2026` | eventos | 2010-2026 | mun. | entrada, calibración, validación | alta | abierto · accesible |
| Destrucción de infraestructura de producción de drogas ilícitas (laboratorios) por… | `mindefensa-laboratorios-destruidos-2010-2026` | eventos | 2010-2026 | mun. | entrada, calibración, validación | alta | abierto · accesible |
| Densidad de cultivos de coca en celdas de 1 km², 2001-2024 | `simci-coca-densidad-celdas-2001-2024` | panel | 2001-2024 | mun. | calibración, validación | alta | abierto · accesible |
| Aspersión aérea de cultivos ilícitos (hectáreas asperjadas) por municipio y fecha | `mindefensa-aspersion-aerea-2003-2015` | eventos | 2003-2015 | mun. | entrada, calibración, validación | alta | abierto · accesible |
| Incautaciones de pasta y base de cocaína (kg) por municipio y fecha | `mindefensa-incautaciones-base-coca-2010-2026` | eventos | 2010-2026 | mun. | entrada, validación | alta | abierto · accesible |
| Plan Colombia: An Analysis of Effectiveness and Costs (Mejía, Brookings, 2016) | `mejia-2016-brookings-plan-colombia-costos` | estudio | 1994-2013 | nac. | parámetro, calibración, estructura | alta | abierto · accesible |
| Monitoreo de territorios con presencia de cultivos de coca 2024 (informe SIMCI, junio de… | `unodc-simci-monitoreo-coca-2024` | documento | 2001-2024 | nac. | calibración, validación | alta | abierto · accesible |
| Angrist y Kugler (2008), «Rural Windfall or a New Resource Curse? Coca, Income, and Civil… | `f13-angrist-kugler-2008-coca-ingreso-conflicto` | estudio | 1990-2000 | dep. | validación, parámetro, estructura | alta | abierto · accesible |
| Colombia. Explotación de oro de aluvión: evidencias a partir de percepción remota 2023 | `unodc-evoa-colombia-2023` | documento | 2014-2023 | nac. | calibración, validación, estructura | alta | abierto · accesible |
| Dube y Vargas (2013), «Commodity Price Shocks and Civil Conflict: Evidence from Colombia» | `f13-dube-vargas-2013-commodities-conflicto` | estudio | 1988-2005 | mun. | validación, parámetro | alta | abierto · accesible |
| Volumen de explotación de minerales asociado a pagos de regalías (oro, plata, carbón… | `anm-volumen-explotacion-regalias-2012` | panel | 2012-2026 | mun. | calibración, validación | media | abierto · accesible |
| UNODC y Gobierno de Colombia: monitoreo de territorios con presencia de cultivos de coca… | `unodc-simci-coca-2023` | documento | 2001-2023 | dep. | entrada, calibración, validación, estructura | media | abierto · accesible |

### d.6 Tierra · 96 fuentes

| Fuente | id | Tipo | Cobertura | Escala | Usos | Calidad | Acceso · estado |
|---|---|---|---|---|---|---|---|
| Solicitudes de restitución por mes de presentación | `urt-solicitudes-por-mes` | serie | 2011-2026 | nac. | calibración, validación, entrada | alta | abierto · accesible |
| Solicitudes de restitución por departamento y municipio (SRTDAF) | `urt-solicitudes-por-departamento-municipio` | eventos | 2011-2026 | mun. | calibración, validación | alta | abierto · accesible |
| Consolidado de sentencias de restitución, ruta individual, por municipio | `urt-sentencias-ruta-individual` | eventos | 2011-2026 | mun. | calibración, validación | alta | abierto · accesible |
| Tercer Censo Nacional Agropecuario 2014 (3er CNA), microdatos | `dane-cna-2014-microdatos` | microdatos | 2014 | mun. | calibración, validación, estructura | alta | abierto · accesible |
| Tierras y conflictos rurales: historia, políticas agrarias y protagonistas (informe del… | `cnmh-2016-tierras-y-conflictos-rurales` | documento | 1827-2013 | nac., dep. | entrada, calibración, estructura | media | abierto · accesible |
| La persistencia de la concentración de la tierra en Colombia: ¿qué pasó entre 2000 y… | `ibanez-munoz-2011-persistencia-concentracion-tierra` | estudio | 2000-2010 | nac., mun. | calibración, validación, parámetro | alta | abierto · accesible |
| Fragmentación y distribución de la propiedad rural en Colombia (primera edición, 2024)… | `igac-fragmentacion-distribucion-propiedad-rural-2024` | estudio | 2019-2023 | nac., dep., mun. | calibración, validación, parámetro | alta | abierto · accesible |
| Informe de gestión 2025 de la URT (con el Contador de la Reforma Agraria) | `urt-informe-de-gestion-2025` | documento | 2011-2025 | nac. | calibración, validación | alta | abierto · accesible |
| Consolidado de sentencias de restitución, ruta étnica, por municipio | `urt-sentencias-ruta-etnica` | eventos | 2011-2026 | mun. | calibración | media | abierto · accesible |
| Análisis de la distribución de la propiedad rural en Colombia, resultados 2018 (serie… | `upra-distribucion-propiedad-rural-2018` | documento | 2015-2018 | nac., dep., mun. | calibración, validación | alta | abierto · accesible |
| Análisis de la distribución de la propiedad rural en Colombia, resultados 2019 | `upra-distribucion-propiedad-rural-2019` | documento | 2016-2019 | nac., dep., mun. | calibración, validación | alta | abierto · accesible |
| Indicadores de distribución de la tenencia de la tierra: curva de Lorenz y Gini (segunda… | `igac-concentracion-fragmentacion-2025-resumen` | documento | 2023-2025 | nac., dep. | calibración, validación | alta | abierto · accesible |
| Índice de informalidad de la tenencia de la tierra, municipal, diciembre de 2019 | `upra-indice-informalidad-municipal-2019` | índice | 2019 | mun. | calibración, validación | media | abierto · accesible |
| Índice de informalidad de la tenencia de la tierra, municipal, diciembre de 2014 | `upra-indice-informalidad-municipal-2014` | índice | 2014 | mun. | calibración, validación | media | abierto · accesible |
| Land Reform as a Counterinsurgency Policy: Evidence from Colombia | `albertus-kaplan-2013-land-reform-counterinsurgency` | estudio | 1988-2000 | mun. | parámetro, validación | alta | pago · solo página |

### d.7 Política · 226 fuentes

| Fuente | id | Tipo | Cobertura | Escala | Usos | Calidad | Acceso · estado |
|---|---|---|---|---|---|---|---|
| PresCab_BASIC_Colombia: ministros, carteras, partido y fechas de cada nombramiento… | `h2-prescab-colombia-gabinetes-1958-2018` | eventos | 1958-2018 | nac. | calibración, validación, parámetro, estructura | alta | abierto · accesible |
| Resultados electorales de Colombia (repositorio CEDE: v2.0 en DataHub Uniandes; documento… | `cede-resultados-electorales-1958-2023` | panel | 1958-2023 | mun. | entrada, calibración, validación | alta | abierto · accesible |
| Una caracterización histórica de los partidos políticos de Colombia: 1958-2022 | `cede-partidos-politicos-1958-2022` | panel | 1958-2022 | nac. | entrada, calibración, estructura | alta | abierto · accesible |
| The Impact of Political Assassinations on Turnout: casi 2.000 asesinatos de políticos… | `f14-arjona-chacon-garcia-montoya-2025-asesinatos-de-politicos-locales` | réplica | 1934-2023 | mun. | calibración, validación, parámetro | alta | abierto · accesible |
| The Colombian Politicians Archive: 1958-2022 | `cede-colombian-politicians-archive-1958-2022` | panel | 1958-2022 | mun. | calibración, validación | alta | abierto · accesible |
| Replication Data for: How Do Violent Politicians Govern? The Case of Paramilitary-Tied… | `daly-alcaldes-ligados-paramilitares-1988-2015` | réplica | 1981-2019 | mun. | calibración, validación, parámetro | alta | abierto · accesible |
| Sentencias proferidas por la Corte Constitucional, 1992-2026 | `datosgov-corte-constitucional-sentencias` | microdatos | 1992-2026 | nac. | calibración, validación, estructura | alta | abierto · accesible |
| V-Dem (v16, con notas de v15): índices de democracia, clientelismo, corrupción, sociedad… | `vdem-v16-country-year-colombia` | índice | 1789-2025 | nac. | entrada, calibración, validación | media | abierto · accesible |
| WhoGov 4.0: miembros del gabinete por país y año (julio), con partido y cartera, 1966-2025 | `h2-whogov-4-0-gabinetes-1966-2025` | panel | 1966-2025 | nac. | calibración, validación, estructura | media | abierto · accesible |
| Acemoglu, Robinson y Santos (2013), «The Monopoly of Violence: Evidence from Colombia»… | `acemoglu-robinson-santos-2013-replicacion` | réplica | 1991-2006 | mun. | calibración (rol único: patrón 25) | alta | abierto · accesible |
| Sentencias de la Corte Constitucional con exhortos al Congreso de la República | `datosgov-corte-constitucional-exhortos-al-congreso` | microdatos | 1994-2026 | nac. | calibración, estructura | alta | abierto · accesible |
| The Formation of Cabinet Coalitions in Presidential Systems: 146 gabinetes de 13… | `h2-freudenreich-2016-formacion-de-gabinetes-presidenciales` | réplica | 1978-2010 | nac. | parámetro, validación | alta | abierto · accesible |
| Pérdidas de investidura de congresistas 1991-2022 | `datosgov-consejo-estado-perdida-investidura-1991-2022` | microdatos | 1991-2022 | nac. | calibración, validación | alta | abierto · accesible |
| Barómetro de las Américas (LAPOP), Colombia 2004-2023: archivos por ronda | `lapop-americasbarometer-colombia` | encuesta | 2004-2023 | nac. | calibración, validación, parámetro | alta | abierto · accesible |
| Replication data for: The Real Winner's Curse (alcaldías 1997-2011, municipios) | `fergusson-querubin-ruiz-vargas-2021-real-winners-curse` | réplica | 1997-2011 | mun. | calibración, validación, parámetro | alta | abierto · accesible |

### d.8 Sociedad civil · 223 fuentes

| Fuente | id | Tipo | Cobertura | Escala | Usos | Calidad | Acceso · estado |
|---|---|---|---|---|---|---|---|
| CINEP, Base de Datos de Luchas Sociales (BDLS) 1975-2019: tableros públicos por periodo | `cinep-bdls-luchas-sociales` | eventos | 1975-2019 | nac., dep. | entrada, calibración, validación, parámetro | alta | abierto · accesible |
| SINDERH: Sistema de Información de Derechos Humanos de la Escuela Nacional Sindical… | `ens-sinderh-violencia-antisindical` | eventos | 1971-2022 | nac., mun. | calibración, validación, parámetro | alta | solicitud · accesible |
| OIT, ILOSTAT (API): salario mínimo, empleo por rama, informalidad, afiliación sindical… | `ilostat-colombia-api` | API | 1975-2025 | nac. | entrada, calibración, validación | alta | abierto · accesible |
| Datos de replicación: protesta, campañas de protesta y conflicto armado en Colombia y… | `diaz-pabon-protesta-conflicto-replicacion` | réplica | 1948-2016 | nac. | calibración, validación, parámetro | media | abierto · accesible |
| CONPES 3955 de 2018: Estrategia para el fortalecimiento de la acción comunal en Colombia | `conpes-3955-accion-comunal` | documento | 1958-2018 | nac. | calibración, estructura | alta | abierto · accesible |
| SIEVCAC: víctimas de asesinatos selectivos (Centro Nacional de Memoria Histórica… | `cnmh-sievcac-asesinatos-selectivos` | eventos | 1944-2026 | mun. | calibración, validación | media | abierto · accesible |
| RUES: Personas naturales, jurídicas y entidades sin ánimo de lucro (Confecámaras… | `rues-esal-confecamaras` | microdatos | 1972-2026 | nac. | calibración, validación | media | abierto · accesible |
| Registraduría: histórico de consultas populares (municipales), 1995-2018 en la versión de… | `registraduria-historico-consultas-populares` | serie | 1995-2018 | mun. | calibración, validación | alta | abierto · accesible |
| Cuando la copa se rebosa. Luchas sociales en Colombia, 1975-2015 (muestra con índice) | `cinep-copa-se-rebosa-2019` | documento | 1975-2015 | nac. | calibración, validación, estructura | alta | abierto · accesible |
| Local competitive authoritarianism and post-conflict violence: assassination of social… | `albarracin-et-al-lideres-sociales-orden-local` | réplica | 2017-2019 | mun. | calibración, validación, parámetro | alta | abierto · accesible |
| ACLED: eventos de protesta, disturbios y violencia política en Colombia | `acled-colombia` | eventos | 2018-2026 | nac., dep., mun. | entrada, calibración, validación | alta | registro gratuito · registro |
| Selective Civilian Targeting: The Unintended Consequences of Partial Peace (Prem, Rivera… | `prem-et-al-matanza-lideres-sociales` | estudio | 2011-2017 | mun. | parámetro, validación | alta | abierto · accesible |
| Escuela Nacional Sindical: sistema de información laboral y sindical | `ens-sislab-sindicalismo` | portal | 1990-2020 | nac., dep. | calibración, validación | media | abierto · accesible |
| The Impact of Political Assassinations on Turnout: casi 2.000 asesinatos de políticos… | `f14-arjona-chacon-garcia-montoya-2025-asesinatos-de-politicos-locales` | réplica | 1934-2023 | mun. | calibración, validación, parámetro | alta | abierto · accesible |
| DANE: proyecciones de población por municipio, área, sexo y edad simple (1985-2042, tres… | `h4-dane-proyecciones-poblacion-municipal-area-sexo-edad` | serie | 1985-2042 | mun. | entrada, calibración | alta | abierto · accesible |

### d.9 Medios · 75 fuentes

| Fuente | id | Tipo | Cobertura | Escala | Usos | Calidad | Acceso · estado |
|---|---|---|---|---|---|---|---|
| Banco Mundial, Indicadores del Desarrollo Mundial (WDI): API para Colombia (estructura… | `wdi-colombia-api` | API | 1960-2025 | nac. | entrada, calibración, validación, parámetro | media | abierto · accesible |
| V-Dem (v16, con notas de v15): índices de democracia, clientelismo, corrupción, sociedad… | `vdem-v16-country-year-colombia` | índice | 1789-2025 | nac. | entrada, calibración, validación | media | abierto · accesible |
| Barómetro de las Américas (LAPOP), Colombia 2004-2023: archivos por ronda | `lapop-americasbarometer-colombia` | encuesta | 2004-2023 | nac. | calibración, validación, parámetro | alta | abierto · accesible |
| Listado de emisoras de Colombia (Mapa de Radio), corte noviembre de 2026 | `mintic-listado-emisoras-2026-11` | microdatos | 2026 | mun. | entrada, calibración, validación | alta | abierto · accesible |
| La palabra y el silencio: la violencia contra periodistas en Colombia (1977-2015) | `cnmh-la-palabra-y-el-silencio-2015` | estudio | 1977-2015 | nac., dep. | calibración, validación | alta | abierto · accesible |
| Freedom of the Press (Freedom House): datos públicos de las ediciones 1980 a 2017 | `freedom-house-fotp-1980-2017` | índice | 1979-2016 | nac. | entrada, validación | media | abierto · accesible |
| Accesos fijos a Internet por departamento, municipio y población (penetración trimestral) | `mintic-accesos-fijos-internet-municipio-trimestral` | panel | 2023-2026 | mun. | entrada, calibración | alta | abierto · accesible |
| Indicadores básicos de TIC en hogares (Encuesta Nacional de Calidad de Vida): Internet… | `dane-ecv-tic-hogares` | encuesta | 2025 | dep. | calibración, validación | alta | abierto · accesible |
| SECOP II: contratos electrónicos (datos.gov.co, conjunto jbjy-vk9h) | `secop-ii-contratos-electronicos` | microdatos | 2015-2026 | dep. | entrada, calibración, validación | media | abierto · accesible |
| Reuters Institute, Digital News Report: Colombia (ediciones 2024-2026) | `reuters-dnr-colombia` | encuesta | 2016-2026 | nac. | entrada, calibración, validación | media | abierto · accesible |
| Cobertura móvil por tecnología, departamento y municipio por proveedor (2G a 5G, por… | `mintic-cobertura-movil-centro-poblado-2015-2023` | panel | 2015-2023 | mun. | entrada, calibración, validación | media | abierto · accesible |
| Prensa señalada y desprotegida: balance de los cuatro años del gobierno de Gustavo Petro | `flip-balance-gobierno-petro-2026` | documento | 2022-2026 | nac., dep. | calibración, validación | alta | abierto · accesible |
| Elecciones 2026: la prensa entre amenazas, obstrucciones y estigmatizaciones | `flip-informe-elecciones-2026` | documento | 2026 | nac., dep. | calibración, validación | alta | abierto · accesible |
| Pauta Visible: análisis del contenido de los mensajes de publicidad oficial en 10… | `flip-moe-pauta-visible-2018` | estudio | 2018 | nac. | calibración, estructura | alta | abierto · accesible |
| FLIP: tablero de agresiones a la libertad de prensa en Colombia | `flip-agresiones-libertad-de-prensa` | eventos | 2006-2026 | dep. | calibración, validación | alta | no disponible · solo página |

### d.10 Religión · 59 fuentes

| Fuente | id | Tipo | Cobertura | Escala | Usos | Calidad | Acceso · estado |
|---|---|---|---|---|---|---|---|
| GCatholic: estadísticas por diócesis de Colombia (corte 2020-2023) e historial fechado de… | `h8-gcatholic-historial-limites-diocesis` | eventos | 1562-2026 | dep. | validación, estructura | alta | abierto · accesible |
| Catholic-Hierarchy: estadísticas del Annuario Pontificio por diócesis de Colombia… | `h8-catholic-hierarchy-estadisticas-por-diocesis` | panel | 1950-2026 | dep. | entrada, calibración, validación, estructura | media | abierto · accesible |
| Latinobarómetro: microdatos por oleada y serie de tiempo (Colombia desde 1996) | `latinobarometro-microdatos` | encuesta | 1995-2026 | nac. | entrada, calibración, validación | alta | abierto · accesible |
| DANE, Encuesta de Cultura Política (ECP) 2007-2023: anexos, boletines y microdatos | `dane-ecp-microdatos` | microdatos | 2007-2023 | nac., dep. | calibración, validación, parámetro | alta | abierto · accesible |
| Pew Research Center (2014), Religion in Latin America: Widespread Change in a… | `rel-pew-religion-latinoamerica-2014` | encuesta | 2013-2014 | nac. | calibración, validación, parámetro, estructura | alta | registro gratuito · accesible |
| Pew Research Center (2026), Religious Affiliation in Latin America: encuesta de primavera… | `rel-pew-religion-latinoamerica-2024` | encuesta | 2013-2024 | nac. | calibración, parámetro, validación | alta | registro gratuito · accesible |
| Beltrán y Quiroga (2017), Pentecostalismo y política electoral en Colombia (1991-2014) | `rel-beltran-quiroga-2017-pentecostalismo-electoral` | estudio | 1991-2014 | nac. | calibración, parámetro, estructura | alta | abierto · accesible |
| La religión en América Latina. Latinobarómetro 1995-2025/2026 (informe con serie por país) | `rel-latinobarometro-informe-religion-2026` | documento | 1995-2026 | nac. | calibración, validación | alta | abierto · accesible |
| Encuesta Nacional sobre Diversidad Religiosa 2019 (ENDR): Diversidad religiosa, valores y… | `rel-endr-2019-beltran-larotta` | encuesta | 2019-2020 | nac., dep. | calibración, validación | alta | abierto · accesible |
| Beltrán (2013), Pluralización religiosa y cambio social en Colombia (síntesis de la tesis… | `rel-beltran-2013-pluralizacion` | estudio | 1918-2010 | nac. | calibración, parámetro | media | abierto · accesible |
| Resultados electorales 2018, Senado de la República, por mesa (incluye MIRA y Colombia… | `rel-registraduria-senado-2018-datosgov` | API | 2018 | nac., dep., mun. | calibración, validación | alta | abierto · accesible |
| MOE (2019), Religión y política: capítulo 4, Impacto de los partidos políticos… | `rel-moe-2019-religion-y-politica` | documento | 1991-2018 | nac. | calibración, validación, estructura | media | abierto · accesible |
| Basset (2018), Claves del rechazo del plebiscito para la paz en Colombia (cartografía… | `rel-basset-2018-plebiscito-cartografia` | estudio | 2014-2016 | mun. | validación | alta | abierto · accesible |
| Wikipedia en español: artículos de las diócesis de Colombia (territorio, municipios o… | `h8-wikipedia-es-diocesis-territorio-municipios` | documento | 2026 | nac. | estructura | media | abierto · accesible |
| Resultados electorales de Colombia (repositorio CEDE: v2.0 en DataHub Uniandes; documento… | `cede-resultados-electorales-1958-2023` | panel | 1958-2023 | mun. | entrada, calibración, validación | alta | abierto · accesible |

### d.11 Opinión y tendencias · 117 fuentes

| Fuente | id | Tipo | Cobertura | Escala | Usos | Calidad | Acceso · estado |
|---|---|---|---|---|---|---|---|
| ONU: Perspectivas de la Población Mundial 2024, indicadores demográficos | `un-wpp-2024` | serie | 1950-2100 | nac. | entrada, calibración | alta | abierto · accesible |
| Banco Mundial, Indicadores del Desarrollo Mundial (WDI): API para Colombia (estructura… | `wdi-colombia-api` | API | 1960-2025 | nac. | entrada, calibración, validación, parámetro | media | abierto · accesible |
| Latinobarómetro: microdatos por oleada y serie de tiempo (Colombia desde 1996) | `latinobarometro-microdatos` | encuesta | 1995-2026 | nac. | entrada, calibración, validación | alta | abierto · accesible |
| V-Dem (v16, con notas de v15): índices de democracia, clientelismo, corrupción, sociedad… | `vdem-v16-country-year-colombia` | índice | 1789-2025 | nac. | entrada, calibración, validación | media | abierto · accesible |
| BARCAS: Barómetro de Capital Social de Colombia, bases 1997, 2005, 2011 y 2017 | `barcas-microdatos-contrial` | microdatos | 1997-2017 | mun. | calibración, validación, parámetro | alta | abierto · accesible |
| Barro-Lee: logro educativo de la población 1950-2015 (versión 3) | `barro-lee-escolaridad` | panel | 1950-2015 | nac. | entrada, calibración | media | abierto · accesible |
| Barómetro de las Américas (LAPOP), Colombia 2004-2023: archivos por ronda | `lapop-americasbarometer-colombia` | encuesta | 2004-2023 | nac. | calibración, validación, parámetro | alta | abierto · accesible |
| DANE, Encuesta de Cultura Política (ECP) 2007-2023: anexos, boletines y microdatos | `dane-ecp-microdatos` | microdatos | 2007-2023 | nac., dep. | calibración, validación, parámetro | alta | abierto · accesible |
| IPUMS Internacional: muestras de los censos de Colombia de 1964, 1973, 1985, 1993 y 2005 | `ipums-international-colombia` | microdatos | 1964-2005 | nac. | entrada, calibración, validación | alta | registro gratuito · registro |
| DANE: Censo Nacional de Población y Vivienda 2018, microdatos anonimizados por… | `dane-cnpv-2018-microdatos` | microdatos | 2018 | nac. | calibración, validación, entrada | alta | abierto · accesible |
| Encuesta de Convivencia y Seguridad Ciudadana (ECSC) del DANE: victimización, denuncia y… | `dane-ecsc` | encuesta | 2020-2024 | nac. | validación, parámetro | alta | abierto · accesible |
| Sudarsky, García y Sudarsky (2022): contribuciones metodológicas del BARCAS | `barcas-metodologia-sudarsky-2022` | estudio | 1997-2017 | nac. | estructura, parámetro, calibración | alta | abierto · accesible |
| Observatorio de la Democracia (Uniandes): bases, cuestionarios y banco de preguntas… | `observatorio-democracia-uniandes` | portal | 2004-2023 | nac. | calibración, validación, parámetro | alta | abierto · accesible |
| Gómez Sabaini, J. C. y Morán, D. (2020), «Estrategias para abordar la evasión tributaria… | `h1-cepal-gomez-sabaini-moran-2020-evasion-tributaria` | estudio | 2000-2017 | nac. | validación, estructura, parámetro | alta | abierto · accesible |
| Procesados Fiscalía - V3: personas procesadas por noticia criminal, con categoría y tipo… | `fgn-procesados-v3` | microdatos | 2010-2026 | mun. | calibración, validación, parámetro | media | abierto · accesible |

### d.12 Externo y choques · 142 fuentes

| Fuente | id | Tipo | Cobertura | Escala | Usos | Calidad | Acceso · estado |
|---|---|---|---|---|---|---|---|
| DANE: estadísticas de exportaciones (EXPO), registros por posición arancelaria, destino y… | `f15-dane-expo-1970-2026` | microdatos | 1970-2026 | nac., dep. | entrada, calibración, validación, estructura | alta | abierto · accesible |
| Federación Nacional de Cafeteros: exportaciones de café, volumen y valor mensual desde… | `f16-fnc-exportaciones-cafe-1958` | serie | 1958-2026 | nac. | entrada, calibración, validación | alta | abierto · accesible |
| Índice Oceánico de El Niño (ONI), trimestres móviles 1950-2026 | `noaa-oni-enso` | serie | 1950-2026 | nac. | entrada, validación, parámetro | alta | abierto · accesible |
| ForeignAssistance.gov, resumen por país (us_foreign_aid_country.csv): obligaciones y… | `h5-foreignassistance-country-csv` | serie | 1946-2026 | nac. | entrada, calibración, validación | alta | abierto · accesible |
| ForeignAssistance.gov, conjunto completo por actividad y transacción… | `h5-foreignassistance-complete-csv` | microdatos | 1946-2026 | nac. | calibración, validación, estructura | alta | abierto · accesible |
| DANE: estadísticas de importaciones (IMPO), registros por posición arancelaria y país de… | `f15-dane-impo-1970-2026` | microdatos | 1970-2026 | nac., dep. | entrada, calibración, validación | alta | abierto · accesible |
| CHIRPS v3.0: precipitación mensual en celdas de 0,05°, recorte de América Latina, 1981 a… | `h4-chirps-v3-latam-mensual-1981-2026` | serie | 1981-2026 | mun. | entrada, calibración, parámetro, estructura | alta | abierto · accesible |
| Banco Mundial: Commodity Price Data (Pink Sheet), series históricas anuales y mensuales… | `f16-bm-pink-sheet-commodities-1960-2026` | serie | 1960-2026 | nac. | entrada, calibración | alta | abierto · accesible |
| Banco Mundial: API de proyectos (308 proyectos de Colombia desde 1949) | `wb-projects-api-colombia` | API | 1949-2024 | nac. | entrada, calibración | alta | abierto · accesible |
| BID: conjunto de datos de proyectos (operaciones aprobadas, 1960-2025) | `idb-projects-dataset` | microdatos | 1960-2026 | nac. | entrada, calibración | alta | abierto · accesible |
| Tasa efectiva de fondos federales: mensual FEDFUNDS (jul-1954 a nov-2026) y diaria DFF… | `h7-fred-fedfunds-dff-tasa-efectiva-fondos-federales` | serie | 1954-2026 | nac. | entrada, calibración | alta | abierto · accesible |
| Rendimiento constante del Tesoro de EE. UU. a 5 y 10 años, mensual (FRED GS5 y GS10)… | `h7-fred-gs5-gs10-rendimiento-tesoro-mensual` | serie | 1953-2026 | nac. | entrada, calibración | alta | abierto · accesible |
| Banco Mundial, Indicadores del Desarrollo Mundial (WDI): API para Colombia (estructura… | `wdi-colombia-api` | API | 1960-2025 | nac. | entrada, calibración, validación, parámetro | media | abierto · accesible |
| UCDP External Support Dataset (ESD) v18.1: apoyo externo en conflictos armados, 1975-2017 | `ucdp-esd-apoyo-externo` | panel | 1975-2017 | nac. | calibración, validación | alta | abierto · accesible |
| WITS (Banco Mundial): comercio bilateral de Colombia con Venezuela, EE.UU. y China… | `wits-comercio-bilateral-colombia` | API | 1991-2023 | nac. | entrada, calibración, validación | alta | abierto · accesible |

### d.13 Alianzas · 128 fuentes

| Fuente | id | Tipo | Cobertura | Escala | Usos | Calidad | Acceso · estado |
|---|---|---|---|---|---|---|---|
| PresCab_BASIC_Colombia: ministros, carteras, partido y fechas de cada nombramiento… | `h2-prescab-colombia-gabinetes-1958-2018` | eventos | 1958-2018 | nac. | calibración, validación, parámetro, estructura | alta | abierto · accesible |
| Replication Data for: How Do Violent Politicians Govern? The Case of Paramilitary-Tied… | `daly-alcaldes-ligados-paramilitares-1988-2015` | réplica | 1981-2019 | mun. | calibración, validación, parámetro | alta | abierto · accesible |
| WhoGov 4.0: miembros del gabinete por país y año (julio), con partido y cartera, 1966-2025 | `h2-whogov-4-0-gabinetes-1966-2025` | panel | 1966-2025 | nac. | calibración, validación, estructura | media | abierto · accesible |
| UCDP Non-State Conflict Dataset v26.1: conflictos armados entre grupos no estatales… | `h6-ucdp-nonstate-conflict-261` | panel | 1989-2025 | nac. | calibración, validación | alta | abierto · accesible |
| Acemoglu, Robinson y Santos (2013), «The Monopoly of Violence: Evidence from Colombia»… | `acemoglu-robinson-santos-2013-replicacion` | réplica | 1991-2006 | mun. | calibración (rol único: patrón 25) | alta | abierto · accesible |
| ¡Basta Ya! Colombia: memorias de guerra y dignidad (informe general del CNMH) | `cnmh-basta-ya-informe-general-2013` | documento | 1958-2012 | nac. | calibración, validación, estructura | alta | abierto · accesible |
| The Formation of Cabinet Coalitions in Presidential Systems: 146 gabinetes de 13… | `h2-freudenreich-2016-formacion-de-gabinetes-presidenciales` | réplica | 1978-2010 | nac. | parámetro, validación | alta | abierto · accesible |
| UCDP: eventos georreferenciados (GED 26.1) y díadas de Colombia | `ucdp-ged-26-1` | eventos | 1964-2025 | nac., mun. | calibración, validación | media | abierto · accesible |
| Instituto Kroc: Matriz de Acuerdos de Paz (PAM) y Barómetro de implementación del Acuerdo… | `kroc-pam-colombia-barometer-2025` | índice | 2016-2026 | nac. | calibración, validación, parámetro, estructura | alta | abierto · accesible |
| Corte IDH, Caso Integrantes y Militantes de la Unión Patriótica vs. Colombia (Serie C… | `corteidh-up-455-integrantes-y-militantes-2022` | documento | 1984-2022 | nac. | calibración, validación, parámetro, estructura | alta | abierto · accesible |
| PA-X: base de acuerdos de paz (acuerdos de Colombia) | `pax-colombia-acuerdos-de-paz` | portal | 1990-2025 | nac. | calibración, validación, parámetro, estructura | alta | abierto · accesible |
| Paramilitarismo: balance de la contribución del CNMH al esclarecimiento histórico | `cnmh-paramilitarismo-balance-2018` | documento | 1965-2018 | nac. | estructura, validación | alta | abierto · accesible |
| Replication Data for: When the state becomes complicit: mayors, criminal actors, and the… | `nieto-matiz-colusion-criminal-capacidad-estatal-municipal` | réplica | 2004-2015 | mun. | calibración, validación, parámetro | alta | abierto · accesible |
| Partidos políticos y paramilitarismo: «el Estado de Autodefensa» (consultoría para la… | `cev-consultoria-parapolitica-88-sentencias-2022` | documento | 1990-2022 | dep. | calibración, validación, estructura | alta | abierto · accesible |
| Mapping Militants Project (Universidad Rice; antes Stanford): perfiles de FARC-EP, ELN… | `mapping-militants-stanford` | documento | 1964-2026 | nac. | calibración, validación, estructura | media | abierto · accesible |

### d.14 Parámetros · 145 fuentes

| Fuente | id | Tipo | Cobertura | Escala | Usos | Calidad | Acceso · estado |
|---|---|---|---|---|---|---|---|
| Acemoglu, García-Jimeno y Robinson (2015), «State Capacity and Economic Development: A… | `f13-agjr-2015-capacidad-estatal-red` | réplica | 1560-2008 | mun. | calibración, validación, parámetro, estructura | alta | abierto · accesible |
| Acemoglu, Robinson y Santos (2013), «The Monopoly of Violence: Evidence from Colombia»… | `acemoglu-robinson-santos-2013-replicacion` | réplica | 1991-2006 | mun. | calibración (rol único: patrón 25) | alta | abierto · accesible |
| The Rise and Persistence of Illegal Crops (REStat 2023): artículo y paquete de réplica… | `f14-prem-vargas-mejia-2023-cultivos-ilicitos-y-anuncio-de-politica` | réplica | 2000-2018 | mun. | validación (rol único: patrón reservado 23) | alta | abierto · accesible |
| Replication Data for «Spraying Conflict: Aerial Drug Eradication and Armed Violence in… | `campos-nieto-matiz-schenoni-aspersion-violencia-panel` | réplica | 2000-2015 | mun. | calibración, validación, parámetro | alta | abierto · accesible |
| Violence and growth in Colombia: A review of the quantitative literature | `f13-riascos-vargas-2011-violencia-crecimiento` | estudio | 1950-2005 | nac. | parámetro, validación | media | abierto · accesible |
| Mondragón-Vélez, Peña y Wills, «Labor Market Rigidities and Informality in Colombia» | `mondragon-velez-et-al-2010-informality` | estudio | 1984-2006 | nac. | calibración, parámetro | alta | abierto · accesible |
| Dube y Naidu (2015), «Bases, Bullets, and Ballots»: ayuda militar de EE. UU. y conflicto… | `dube-naidu-2015-bases-bullets-ballots` | estudio | 1988-2005 | nac., mun. | validación, parámetro | alta | abierto · accesible |
| Dube y Vargas (2013), «Commodity Price Shocks and Civil Conflict: Evidence from Colombia» | `f13-dube-vargas-2013-commodities-conflicto` | estudio | 1988-2005 | mun. | validación, parámetro | alta | abierto · accesible |
| The Human Capital Peace Dividend (cese al fuego de las FARC y deserción escolar) | `f13-prem-namen-vargas-capital-humano-paz` | estudio | 2011-hoy | mun. | validación, parámetro | alta | abierto · accesible |
| Kugler y Kugler, «Labor Market Effects of Payroll Taxes in Developing Countries: Evidence… | `kugler-kugler-2009-payroll-taxes` | estudio | 1982-1996 | nac. | parámetro, estructura | alta | abierto · accesible |
| The Impact of Lowering the Payroll Tax on Informality in Colombia | `f13-fernandez-villar-2017-parafiscales-informalidad` | estudio | s. f. | nac. | validación (rol único: patrón reservado 11) | alta | abierto · accesible |
| End-of-conflict deforestation: Evidence from Colombia's peace agreement | `f13-prem-saavedra-vargas-deforestacion-paz` | estudio | s. f. | mun. | parámetro, validación | alta | abierto · accesible |
| Switching from payroll taxes to corporate income taxes: firms' employment and wages after… | `f13-bernal-et-al-2017-cambio-parafiscales-renta` | estudio | s. f. | nac. | validación (rol único: patrón reservado 11) | alta | abierto · accesible |
| Mejía y Restrepo, evaluación económica del Plan Colombia (documento CEDE 2008-19 y JEBO… | `mejia-restrepo-2008-cede-2008-19-calibracion` | estudio | 1999-2006 | nac. | calibración, parámetro, estructura | media | abierto · accesible |
| Landmines: the Local Effects of Demining | `f13-prem-purroy-vargas-minas-desminado` | estudio | 2004-2019 | mun. | parámetro, validación | media | abierto · accesible |

## e. Parámetros estimados en la literatura

**Qué entra.** De los 2.116 valores de parámetros del catálogo, esta tabla toma los de estudios, paquetes de réplica y dos documentos técnicos del CARF que estiman un efecto (284 valores de 107 fuentes, sin repetir el mismo valor de una fuente que vino en dos notas) que describen un efecto, una elasticidad, un coeficiente, una tasa de difusión o un costo, y deja fuera los conteos descriptivos (votos, eventos, personas). El valor, la unidad y el contexto se copian de la ficha y se recortan si son largos; la ficha completa, con la tabla o página de donde sale, está en el catálogo. Ninguna cifra se recalculó aquí: las verificaciones de cada nota ya las cotejaron y corrigieron.

**¿Colombia?** «sí»: estimado con datos de Colombia. «parcial»: muestra regional que incluye a Colombia. «no»: otro país o teoría; según la regla de la arquitectura, entra con el rango duplicado (peldaño 3).

**Cuidado con los roles.** Varios de estos estudios ya tienen un rol en la arquitectura (ancla, patrón de calibración o patrón reservado) y no pueden cumplir dos (regla 6). Esta tabla no asigna roles: es el insumo para `datos/efectos.json` y `datos/procedencia.json`.

### Trabajo, aportes, salario mínimo e informalidad · 29 valores

| Mecanismo | Valor | Unidad | Contexto | Fuente y ubicación | ¿Colombia? |
|---|---|---|---|---|---|
| Efecto de la tasa de aportes de nómina sobre el salario, años 90 | -0,142 (sin tendencias); -0,187 (tendencias por sector); -0,235 (tendencias por planta) | elasticidad (la nota lo lee así: +10 % de aportes baja el… | Traslado parcial al salario: el piso del salario mínimo y la rigidez impiden trasladar todo | `kugler-kugler-2009-payroll-taxes` (Tabla 3, columna 1, y texto p. 18-19) | sí |
| Efecto de la tasa de aportes de nómina sobre el empleo formal, años 90 | -0,273; -0,305; -0,384 | elasticidad (+10 % de aportes baja el empleo 2,7 a 3,8 %) | Reforma de seguridad social de 1993: los aportes de pensiones y salud subieron entre 10,5 y 11,5 puntos en 1994-1996 | `kugler-kugler-2009-payroll-taxes` (Tabla 3, columna 2) | sí |
| Efecto sobre el salario y el empleo, años 80 (expansión) | salario -0,169 / -0,175 / -0,227; empleo -0,193 / -0,209 / -0,503 | elasticidad (sin tendencias / por sector / por planta) | Con controles por planta el efecto sobre el empleo es mucho mayor | `kugler-kugler-2009-payroll-taxes` (Tabla 3, columnas 3 y 4) | sí |
| Efecto sobre el salario y el empleo, años 80 (recesión) | salario -0,172 / -0,175 / -0,137; empleo -0,164 / -0,209 / -0,498 | elasticidad | Menor traslado al salario en recesión | `kugler-kugler-2009-payroll-taxes` (Tabla 3, columnas 5 y 6) | sí |
| Elasticidad del empleo respecto al salario mínimo, citada de Maloney y Núñez (2004) | 0,15 | elasticidad | Panel de hogares desde 1997; Bell (1997): +10 % del mínimo en 1981-87 bajó el empleo no calificado entre 2 y 12 %. Valor tomado… | `kugler-kugler-2009-payroll-taxes` (texto, sección 3 (antecedentes…) | sí |
| Traslado de parafiscales a salarios | -1.4 a -2.3 | % del salario formal por cada 10 % más de impuesto a la… | Traslado incompleto a los trabajadores (14 % a 23 %): vínculo débil entre aporte y beneficio, rigidez salarial a la baja | `kugler-kugler-2009-payroll-taxes` (Resumen del NBER WP 13855) | sí |
| Elasticidad empleo formal a parafiscales | -4 a -5 | % del empleo formal por cada 10 % más de impuesto a la… | Manufactura formal 1982-96; mayor caída entre los menos calificados | `kugler-kugler-2009-payroll-taxes` (Resumen del NBER WP 13855) | sí |
| Efecto de una rebaja arancelaria sobre la probabilidad de empleo informal | Tabla 6a, col. 1 (todos los años): -0,092 puntos de probabilidad por punto de arancel… | puntos porcentuales de probabilidad por punto porcentual de… | Una caída de 40 puntos de arancel equivale a +4 puntos de probabilidad de informalidad. La reforma laboral de 1990 bajó los… | `goldberg-pavcnik-2003-informal-trade` (Tabla 6a (p. 46 del PDF; cols. 1 y 4-6)…) | sí |
| Tasa de informalidad (definición del DANE: tamaño de firma y ocupación) | alrededor de 52 % (1984-1996); 56 % desde 2001 | % de ocupados | Aumento durante los 90; punto de partida histórico de la informalidad del motor | `mondragon-velez-et-al-2010-informality` (Figura 1 y texto p. 69-70) | sí |
| Efecto de los costos no salariales sobre la probabilidad de ser informal | +10 puntos porcentuales de costos no salariales -> +5 a +8 puntos porcentuales de… | puntos porcentuales | Según la definición de informalidad; Kugler y Kugler dan un efecto de 4-5 % sobre el empleo formal. Tabla 1: costos no salariales… | `mondragon-velez-et-al-2010-informality` (Tabla 1 y texto pp. 83-84) | sí |
| Efecto del salario mínimo (relativo a la mediana) sobre la informalidad | +20 puntos porcentuales de mínimo/mediana (1996-2001) -> +2 puntos porcentuales de… | puntos porcentuales | Con la definición por salud el coeficiente no es significativo | `mondragon-velez-et-al-2010-informality` (texto pp. 83-84) | sí |
| Coeficientes de la regresión con interacción por escolaridad | salario mínimo/mediana 0,257 (tamaño y ocupación) y 0,175 (salud); costos no salariales… | coeficiente de probabilidad lineal; unidades de los… | El efecto de los costos no salariales cae para trabajadores de alta escolaridad según la definición | `mondragon-velez-et-al-2010-informality` (Tabla 2) | sí |
| Efecto costos no salariales en informalidad | 0.843 (definición por tamaño y ocupación), 0.448 (definición por salud) | puntos de informalidad por punto de costos no salariales | Diez puntos más en costos no salariales se asocian con 5 a 8 puntos más en el sector informal, según el texto | `mondragon-velez-et-al-2010-informality` (Tabla 1) | sí |
| Efecto salario minimo mediano en informalidad | 0.117 (n.s. con salud: -0.007) | puntos por punto del cociente | Muestra total | `mondragon-velez-et-al-2010-informality` (Tabla 1) | sí |
| Efecto salario minimo mediano baja educacion | 0.257 (tamaño y ocupación), 0.175 (salud) | puntos por punto del cociente | El efecto se invierte para educación alta: -0.268 y -0.352 | `mondragon-velez-et-al-2010-informality` (Tabla 2) | sí |
| Efecto total de la razón mínimo/mediana (RMM) sobre la probabilidad de empleo de los jefes de hogar | -0,617 y -2,083 (dos especificaciones; ambos con valor p 0,00) | coeficiente de la RMM (suma de rezagos 0 a 3) | Las dos especificaciones difieren en las interacciones; la correspondencia exacta de columnas con los grupos no se verificó | `arango-pachon-2004-salario-minimo` (Tabla 3, fila «RMM total efect», columnas de…) | sí |
| Efecto total de la RMM sobre las horas trabajadas de los jefes de hogar | -0,058 (valor p 0,05) y -0,279 (valor p 0,00) | coeficiente de la RMM | Efecto más fuerte en mujeres, jóvenes y menos educados según el resumen | `arango-pachon-2004-salario-minimo` (Tabla 3, columnas de horas trabajadas) | sí |
| Elasticidad del empleo respecto al salario mínimo (Maloney y Núñez 2004) | 0,15 | elasticidad | Panel rotativo de hogares desde 1997; hay efecto sobre trabajadores con salarios por encima del mínimo (efecto numerario) | `maloney-nunez-bell-salario-minimo` (citado en Kugler y Kugler (2009), sección 3) | sí |
| Efecto de +10 % del salario mínimo sobre el empleo no calificado (Bell 1997) | -2 % a -12 % | % de empleo, 1981-1987 | El máximo coincide con la elasticidad de Maloney y Núñez | `maloney-nunez-bell-salario-minimo` (citado en Kugler y Kugler (2009), sección 3) | sí |
| Aporte a salud o pension por reforma 2012 | 12.4 | puntos porcentuales (32 % de aumento) | Probabilidad de aportar a pensión o a salud; 11,1 puntos solo pensión y 13,4 puntos para beneficios de salud | `f13-kugler-kugler-herrera-2017-reforma-2012-formalidad` (Sección de resultados con la GEIH) | sí |
| Transicion informal a formal por reforma 2012 | 3.5 | puntos porcentuales (15,2 % de aumento) | Probabilidad de pasar de informal a registrado | `f13-kugler-kugler-herrera-2017-reforma-2012-formalidad` (Sección de resultados con la GEIH) | sí |
| Efecto empleo reforma 2012 | 4.3 | % más empleo formal | Primeros cinco meses de plena vigencia; solo en microempresas y pequeñas; no en medianas y grandes | `f13-bernal-et-al-2017-cambio-parafiscales-renta` (Tabla de tratamiento (columnas principales)) | sí |
| Efecto salario reforma 2012 | 2.7 | % más salario promedio | Mismo periodo | `f13-bernal-et-al-2017-cambio-parafiscales-renta` (Tabla de tratamiento) | sí |
| Elasticidad empleo implicita | cerca de un cuarto de la de Kugler y Kugler (2009) |  | Los autores comparan con el estudio de 2009 y no encuentran significancia en manufactura | `f13-bernal-et-al-2017-cambio-parafiscales-renta` (Sección de comparación con la literatura) | sí |
| Reduccion informalidad trabajadores afectados | -4.8 | puntos porcentuales | Trece áreas, emparejamiento y diferencias en diferencias; equivale a -2,1 puntos en la informalidad total | `f13-fernandez-villar-2017-parafiscales-informalidad` (Resumen e introducción) | sí |
| Aportes a la nomina antes y despues | 29.5 a 16.0 | % de la nómina | Contribuciones patronales antes y después de la reforma de 2012 | `f13-fernandez-villar-2017-parafiscales-informalidad` (Introducción) | sí |
| Relacion costo laboral formal informal | 2.2 | puntos porcentuales de empleos registrados por cada punto… | Estimación citada del Banco Mundial con paneles sintéticos | `f13-fernandez-villar-2017-parafiscales-informalidad` (Introducción) | sí |
| Empleos formales adicionales largo plazo | 600000 | empleos (más de) | Efecto de largo plazo en la misma especificación; el resumen en inglés dice «más de 600k» y el español «casi 600 mil»: el valor… | `f13-morales-medina-2016-reforma-2012-empleo` (Resumen en EconPapers) | sí |
| Elasticidad demanda laboral formal | -0.53 a -0.87 | elasticidad | Se recupera de la respuesta al crédito tributario para contratar menores de 28; la incidencia recae en los empleadores | `f13-becerra-morales-2025-demanda-laboral-formal` (Resumen en IDEAS) | sí |

### Crecimiento, productividad y empresas · 21 valores

| Mecanismo | Valor | Unidad | Contexto | Fuente y ubicación | ¿Colombia? |
|---|---|---|---|---|---|
| Contribución de la razón capital-producto, del capital humano y de la productividad | 1955-1979: -0,21 / +0,74 / +1,01; 1980-2000: +0,64 / +0,96 / -0,95 | puntos porcentuales de crecimiento anual (retornos a la… | Toda la desaceleración se atribuye a la productividad; con retornos de Psacharopoulos (1994): productividad +0,64 y -1,03 | `cardenas-2001-crecimiento-colombia` (Tabla 3, paneles A y B) | sí |
| Contribución de la productividad por década | +0,91 (1960s); +1,22 (1970s); -0,84 (1980s); -0,71 (1990s) | puntos porcentuales anuales | Con retornos de Núñez y Sánchez (2000) | `cardenas-2001-crecimiento-colombia` (Tabla 3) | sí |
| Participación del capital en el producto (alfa) | 0,3 | fracción | Supuesto de la descomposición; el stock sale de un inventario perpetuo con inversión desde 1925 | `cardenas-2001-crecimiento-colombia` (texto p. 11) | sí |
| Tasa de depreciación media ponderada del capital | 4,92 | % anual | 8 % maquinaria y muebles, 20 % transporte, 2 % vivienda y construcción | `cardenas-2001-crecimiento-colombia` (nota 9 al pie, p. 11) | sí |
| Retornos a la educación (Núñez y Sánchez 2000) | 13,4 (primeros 4 años); 10,1 (siguientes 4); 6,8 (más de 8 años) | % por año de escolaridad | Para armar el capital humano | `cardenas-2001-crecimiento-colombia` (nota 8 al pie y Tabla 2) | sí |
| Peso de la reasignación (correlación cuota de mercado-PTF) en la productividad agregada | 91,4 % antes de las reformas; 94,5 % después (el promedio de PTF de las plantas explica… | % de la PTF agregada, descomposición de sección cruzada | Casi toda la productividad agregada depende de que las plantas productivas tengan mayor cuota | `eslava-et-al-2004-reallocation` (Tabla 8, columnas 1-3, y texto sección 6 (p.…) | sí |
| Peso de la correlación cuota-demanda en la demanda agregada | 94,1 % antes; 86,2 % después (promedio 5,9 % y 13,8 %) | % del choque de demanda agregado | Tras las reformas la asignación depende menos de la demanda y más de la eficiencia | `eslava-et-al-2004-reallocation` (Tabla 8, columnas 4-6) | sí |
| Persistencia a 5 años (AR(1)) | 67 % de las plantas conserva su productividad inicial; 93 % su choque de demanda; 96 % su… | % de plantas | Mucho más persistente que en EE. UU.: calibrar la rigidez de la productividad de las empresas del motor | `eslava-et-al-2004-reallocation` (sección 5.2, Tabla 7) | sí |
| Tasa media anual de salida de plantas | 9 | % de plantas por año | Más baja que en EE. UU. según los autores; calibra la salida de empresas del motor | `eslava-et-al-2013-market-selection` (Tabla 1 (p. 41 del PDF; salida 0,09 y…) | sí |
| Ganancia de PTF promedio por mejor selección tras la rebaja arancelaria | +2,1 puntos logarítmicos (0,0207; t = 2,15) en 1992-1998 para todas las plantas; sin… | puntos log de PTF física (TFPQ) | Versión publicada (RED 2013, Tabla 6). Simulación dinámica con aranceles reales frente a los de 1984; solo los incumbentes de… | `eslava-et-al-2013-market-selection` (Versión publicada, Tabla 6 (p. 151 impresa,…) | sí |
| Pérdida de eficiencia asignativa por fricciones en el ajuste de factores | 20 a 25 puntos logarítmicos de productividad agregada | puntos log | El término cruzado real queda entre 20 y 25 puntos log por debajo del contrafactual sin fricciones; el efecto de la desregulación… | `eslava-et-al-2010-factor-adjustments` (sección 6, Figura 5 (texto p. 17 impresa, p.…) | sí |
| Elasticidad producto capital publico corto plazo | 0.083 | elasticidad | Capital público del gobierno central, corto plazo, corregido por sesgo de publicación | `f13-bom-ligthart-2014-capital-publico` (Resumen en IDEAS) | no |
| Elasticidad producto capital publico largo plazo | 0.122 | elasticidad | Mismo, largo plazo | `f13-bom-ligthart-2014-capital-publico` (Resumen en IDEAS) | no |
| Elasticidad producto capital publico promedio | 0.106 | elasticidad | Promedio de la muestra | `f13-bom-ligthart-2014-capital-publico` (Resumen en IDEAS) | no |
| Causas de la inflación moderada y sostenida | choques de reservas, choques agrícolas y de política, y falta de compromiso de las… | cualitativo | Metodología de estudio de eventos; no se halló costo de la inflación en periodos de inflación alta pero estable, según el resumen | `f16-echeverry-inflacion-moderada-1970-1991` (resumen (IDEAS)) | sí |
| Trabajadores con alta probabilidad de ser afectados a mediano plazo [Bolivia] | 54 | % | Promedio andino de 60 %; grupo más expuesto: 30 a 59 años con secundaria; servicios, comercio, agricultura y administrativos | `bid-fedesarrollo-automatizacion-andinos` (Valora Analitik, 2024-03-04) | parcial |
| Trabajadores con alta probabilidad de ser afectados a mediano plazo [Colombia] | 58 | % | Promedio andino de 60 %; grupo más expuesto: 30 a 59 años con secundaria; servicios, comercio, agricultura y administrativos | `bid-fedesarrollo-automatizacion-andinos` (Valora Analitik, 2024-03-04) | parcial |
| Trabajadores con alta probabilidad de ser afectados a mediano plazo [Ecuador] | 61 | % | Promedio andino de 60 %; grupo más expuesto: 30 a 59 años con secundaria; servicios, comercio, agricultura y administrativos | `bid-fedesarrollo-automatizacion-andinos` (Valora Analitik, 2024-03-04) | parcial |
| Trabajadores con alta probabilidad de ser afectados a mediano plazo [Perú] | 65 | % | Promedio andino de 60 %; grupo más expuesto: 30 a 59 años con secundaria; servicios, comercio, agricultura y administrativos | `bid-fedesarrollo-automatizacion-andinos` (Valora Analitik, 2024-03-04) | parcial |
| Empleos con potencial de automatización total [bajo] | 2 | % | De 8 a 14 % con potencial de aumento de productividad | `ilo-wb-wp121-genai-latam` (resumen) | parcial |
| Empleos con potencial de automatización total [alto] | 5 | % | De 8 a 14 % con potencial de aumento de productividad | `ilo-wb-wp121-genai-latam` (resumen) | parcial |

### Fisco, recaudo y deuda · 22 valores

| Mecanismo | Valor | Unidad | Contexto | Fuente y ubicación | ¿Colombia? |
|---|---|---|---|---|---|
| Situado fiscal (Ley 46 de 1971) | 13 % (1973), 14 % (1974) y 15 % desde 1975 de los ingresos ordinarios de la Nación; antes… | % de los ingresos ordinarios del gobierno nacional | Reparto 74 % educación primaria y 26 % salud; si los ingresos crecían más de 15 % sobre el promedio de tres años, el porcentaje… | `f02-junguito-rincon-2004-series-fiscales-1899-2003` (Sección sobre la administración Pastrana…) | sí |
| Carga tributaria | alrededor de 5 % del PIB durante la mayor parte del siglo XX; cerca de 14 % en 2003 | % del PIB | Según el resumen: sube tras las reformas de mediados de los noventa, que los autores describen como incompletas | `f02-junguito-rincon-2004-series-fiscales-1899-2003` (resumen (IDEAS)) | sí |
| Elasticidad de los ingresos tributarios al PIB | alrededor de 0,8 a mediados de los ochenta; por encima de 1 a finales de los noventa | elasticidad (log-log, mínimos cuadrados recursivos) | La elasticidad no es constante ni unitaria; la prueba de elasticidad unitaria no se rechaza, pero la de estabilidad sí | `f02-rincon-berthel-gomez-2003-balance-fiscal-estructural` (Gráfica 4, p. 17) | sí |
| Elasticidad de los ingresos tributarios al PIB, Box-Cox no restringido evaluado en las medias | 1.77 | elasticidad | Comparar con la estimación recursiva; el modelo doble-log no se rechaza al 1 % | `f02-rincon-berthel-gomez-2003-balance-fiscal-estructural` (Anexo 3, salida 1, p. 30) | sí |
| Elasticidad de las ventas internas de Ecopetrol respecto al PIB rezagado (η) | 1.91 | elasticidad | Componente cíclico de los excedentes financieros de Ecopetrol | `f02-rincon-berthel-gomez-2003-balance-fiscal-estructural` (Sección 5.1, p. 18) | sí |
| Elasticidad de las ventas externas de Ecopetrol respecto al precio de exportación (θ) | 1.44 | elasticidad | Idem | `f02-rincon-berthel-gomez-2003-balance-fiscal-estructural` (Sección 5.1, p. 18) | sí |
| Participación de las transferencias territoriales en los ingresos corrientes de la Nación, 1980 (κ) | 0.22 | fracción | 15 % de los ingresos corrientes como situado fiscal más 25 % del IVA a municipios (0,28 × 0,25 = 0,07); elasticidad resultante de… | `f02-rincon-berthel-gomez-2003-balance-fiscal-estructural` (Sección 5.2, p. 18) | sí |
| Reformas tributarias 1980-2003 | ocho: 1983, 1986, 1990, 1992, 1995, 1998, 2000 y 2003 | reformas | Según el resumen: la mayoría buscó aumentar el recaudo y sus efectos fueron transitorios, mientras el gasto fue inflexible a la… | `f16-sanchez-impuestos-reformas-tributarias-1980-2003` (resumen (IDEAS)) | sí |
| Elasticidad del impuesto a la renta ante el PIB nominal | promedio 1982-2003: 1,42; máximo 3,72 en 1987 (un año después de la reforma de 1986); por… | elasticidad | Las reformas de 1986 y 1995 la subieron y las de 1983 y 1992 la bajaron | `f16-sanchez-impuestos-reformas-tributarias-1980-2003` (Cuadro 3.1, p. 34) | sí |
| Elasticidad del IVA interno ante el PIB nominal | promedio 1981-2003: 1,31; en el año de la reforma: -1,12 (1983, la tarifa pasó de 6 % a… | elasticidad | Positiva todos los años salvo 1983 | `f16-sanchez-impuestos-reformas-tributarias-1980-2003` (Cuadro 3.2, p. 35) | sí |
| Elasticidad del impuesto de aduanas | sube de 0,33 en 1990 a 5,65 en 1992 y vuelve a los niveles de los ochenta en 1993 | elasticidad | Relativamente constante en los ochenta | `f16-sanchez-impuestos-reformas-tributarias-1980-2003` (texto de la sección 3.1, p. 35) | sí |
| Efecto de La Violencia en el recaudo local | -10,3 % en el recaudo tributario municipal y -2,8 puntos en la razón impuestos/ingresos… | %, puntos porcentuales | Diferencias en diferencias, 738 municipios (108 afectados y 630 de control), 1940-1953. El «10,3 %» del resumen es el coeficiente… | `f16-ricciulli-costo-fiscal-conflicto-la-violencia` (Tabla 3 (p. 16 del documento; pdf p. 20) y…) | sí |
| Deuda externa y crecimiento (especificación lineal) | un aumento de 5,6 puntos en la deuda externa como proporción del PIB se asocia con una… | puntos de deuda/PIB por punto de crecimiento | MC2E con variables instrumentales, Colombia 1970-2002; el resumen no da errores estándar | `f16-rubio-ojeda-montes-deuda-externa-1970-2002` (resumen (IDEAS)) | sí |
| Umbral de la curva de Laffer de la deuda externa | el efecto sobre el crecimiento es negativo a partir de 27,1 puntos del PIB | % del PIB | Especificación cuadrática; además, la inversión privada se asocia directamente con el flujo de endeudamiento privado e… | `f16-rubio-ojeda-montes-deuda-externa-1970-2002` (resumen (IDEAS)) | sí |
| Obligación de facturar en línea: ventas gravables reportadas | 7.4 | % en el primer año | Efecto de la obligación (intención de tratar) en el primer año; compras gravables +5,5 %, confirmado en el texto (la cifra de 6,5… | `bellon-2022-einvoicing-peru` (texto del artículo en PMC (introducción y…) | no |
| Adopción efectiva: ventas, compras y IVA reportados | más de 12 | % (estimación por variables instrumentales) | El resumen de PMC da «más de 5 %» en el primer año; el «más de 12 %» es el efecto de la adopción efectiva por variables… | `bellon-2022-einvoicing-peru` (texto del artículo en PMC (introducción)) | no |
| Efecto de ser elegible sobre abrir una cuenta bancaria | 14 | puntos porcentuales (+50 % relativo) | Regresión discontinua; 1.797 hogares elegibles y 1.766 no elegibles | `ipa-ingreso-solidario-2022` (nota, sección de resultados) | sí |
| Elasticidad de recaudo al PIB, resto de impuestos no petroleros (no cuotas) | 2022: 1.179; 2023: 1.174; 2024: 1.185; 2025: 1.175; 2026: 1.157 | elasticidad | Estimaciones del CARF de cada año; 2026 con MCO dinámico, datos de 1987 a 2025. Convergen a 1 cuando la brecha del producto es… | `h1-carf-documento-tecnico-elasticidades-recaudo-2026` (cuadro 1 (p. 4)) | sí |
| Elasticidad de recaudo al PIB rezagado, cuotas del impuesto de renta | 2022: 1.073; 2023: 1.092; 2024: 0.793; 2025: 1.054; 2026: 1.031 | elasticidad | 2024 con otra metodología (Engle y Yoo, 3 etapas). Las cuotas se pagan sobre la actividad del año anterior | `h1-carf-documento-tecnico-elasticidades-recaudo-2026` (cuadro 1 (p. 4)) | sí |
| Efecto de la factura electrónica sobre el recaudo de IVA (literatura regional) | mínimo: 4; máximo: 25 | % de aumento del recaudo de IVA | México: la tasa de evasión de IVA baja de 29,08 % (fines de 2013) a 16,40 % (2016). Fuente de segunda mano; efectos graduales y… | `h1-carf-documento-tecnico-recaudo-por-gestion-2022` (tabla 7 (p. 8); sección 2.2) | parcial |
| Reducción de las inflexibilidades presupuestales de Colombia con cuatro canales de flexibilización | antes: 95; después: 75 | % del presupuesto (aprox.) | Según Echeverry (2019, inédito): reformas constitucionales y legales, reducción de la deuda y del costo de endeudamiento… | `h1-wb-herrera-olaberria-2020-budget-rigidity` (recuadro 4.1 (p. 36 del libro, p. 52 del PDF)) | sí |
| Parte de la variación de los spreads soberanos que explica un solo componente principal | 64 | % | Panel extenso de CDS soberanos; los spreads se relacionan más con la bolsa y el mercado de alto rendimiento de EE. UU. que con… | `h7-longstaff-pan-pedersen-singleton-2011-riesgo-soberano` (Resumen (Crossref)) | no |

### Estado, capacidad y capital humano · 17 valores

| Mecanismo | Valor | Unidad | Contexto | Fuente y ubicación | ¿Colombia? |
|---|---|---|---|---|---|
| Respuesta de los indicadores a +20 % del presupuesto | Los indicadores que alcanzan la meta en 2030 pasan de 18 % a 20 %; los cuellos de botella… | % de indicadores | Con aumentos anuales reales de 5, 10, 15 y 20 % del presupuesto. Los indicadores que sí responden son pobreza monetaria… | `ppi-colombia-undp-2024` (p. 1, p. 4-5 y nota 12) | sí |
| Reasignar presupuesto frente a aumentarlo | La reasignación entre indicadores acelera más que un aumento general; la inflexibilidad… | cualitativo | Resultado complementario «disponible a pedido»; no se publicó la cifra | `ppi-colombia-undp-2024` (nota 12 de las notas finales (p. 9)) | sí |
| Complementariedad estrategica agencias estatales | 0.02 | elasticidad de las agencias propias respecto a las de los… | Pasar a los vecinos de la mediana (10) a la media (21) sube 1,5 % las agencias propias; solo respuesta directa | `f13-agjr-2015-capacidad-estatal-red` (Tabla 3, columna 3 (0,020, e.e. 0,003) y la…) | sí |
| Pobreza al subir capacidad a la mediana equilibrio parcial | -3 | puntos porcentuales | Llevar todos los municipios por debajo de la mediana hasta la mediana, sin respuesta de los demás; 57 % es efecto directo, 43 %… | `f13-agjr-2015-capacidad-estatal-red` (Introducción (p. 2366) y Tabla 5, panel Ia…) | sí |
| Pobreza al subir capacidad a la mediana equilibrio general | -11 | puntos porcentuales | Mismo experimento con las respuestas de equilibrio de la red; la fracción sobre la línea de pobreza mediana pasa de 57 % a 68 % | `f13-agjr-2015-capacidad-estatal-red` (Introducción (p. 2366) y Tabla 5, panel Ib…) | sí |
| Complementariedad estratégica de la capacidad estatal entre municipios vecinos (pendiente de la respuesta… | ≈0,02 (error estándar 0,003); entre columnas OLS, IV y GMM va de 0,016 a 0,022 | elasticidad: log de agencias propias frente a log de… | Pasar el número de agencias de un vecino de la mediana (10) al promedio (21) sube 1,5 % las agencias propias en el efecto… | `f13-agjr-2015-capacidad-estatal-red` (Tabla 3 (documento de trabajo NBER 19813, p.…) | sí |
| Contrafactual: llevar a la mediana todos los municipios por debajo de la mediana de capacidad (agencias… | Equilibrio general: agencias 10 → 20,6; calidad de vida 48,0 → 58,2; cobertura de… | mediana de cada indicador (índices y %) | Modelo lineal estimado por GMM en sistema. En el equilibrio parcial entre 43 % y 55 % del efecto viene del contagio entre vecinos;… | `f13-agjr-2015-capacidad-estatal-red` (Tabla 5, paneles I y II (AER 2015, p. 2389…) | sí |
| Matricula publica por recursos propios municipales | 0.097 | coeficiente (MCO; IV 0.498 a 0.687) | Aumento anual de la matrícula pública sobre la razón recursos propios/gasto educativo; el efecto de las transferencias por… | `f13-faguet-sanchez-2008-descentralizacion-educacion` (Tabla de resultados de Colombia (p. 33-34…) | sí |
| Asistencia escolar 12-17 rural por transferencia | 10.1 | puntos porcentuales (de 46,2 % a 56,3 %) | Efecto del programa; sin efecto en 8-11 años | `f13-attanasio-ifs-2005-familias-en-accion` (Tabla 1) | sí |
| Asistencia escolar 12-17 urbano por transferencia | 5.2 | puntos porcentuales (de 68,5 % a 73,7 %) | Efecto del programa | `f13-attanasio-ifs-2005-familias-en-accion` (Tabla 1) | sí |
| Matricula 14-17 por transferencia | 5 a 7 | puntos porcentuales | Programa en zona rural; efectos de 1 a 3 puntos en 8-13 años | `f13-attanasio-et-al-2010-familias-en-accion-escuela-trabajo` (Introducción y Tablas 4-5) | sí |
| Trabajo domestico ninos por transferencia | -10 a -13 | puntos porcentuales | Reducción del trabajo doméstico; el trabajo que genera ingreso casi no cambia | `f13-attanasio-et-al-2010-familias-en-accion-escuela-trabajo` (Introducción y sección de resultados) | sí |
| Retorno privado ano extra de escolaridad mundo | 9 | % por año (promedio global) | Muy estable por décadas | `f13-psacharopoulos-patrinos-2018-retornos-educacion` (Resumen) | no |
| Retorno privado america latina y caribe | 11.0 | % por año | Media regional, con 7,3 años de escolaridad | `f13-psacharopoulos-patrinos-2018-retornos-educacion` (Tabla 3) | no |
| Retorno privado colombia convergencia | 10 | % por año | Convergencia de 35 estimaciones desde 1965; la escolaridad media pasó de menos de 5 años en los 60 a más de 10 en 2013 | `f13-psacharopoulos-patrinos-2018-retornos-educacion` (Sección sobre Colombia y Figura 3) | no |
| Retorno privado colombia 2014 | 11.3 | % por año | Tenjo, Álvarez, Gaviria y Jiménez (2015) | `f13-psacharopoulos-patrinos-2018-retornos-educacion` (Tabla de países (apéndice)) | no |
| Efecto del vale en terminar octavo grado | 10 | puntos porcentuales | Tres años después de la lotería, los ganadores terminaron octavo grado unos 10 puntos más que los demás, sobre todo porque… | `f14-angrist-bettinger-kremer-vales-educativos-paces` (Resumen del artículo (AER 92(5):1535-1558)…) | sí |

### Justicia, detección y disuasión · 3 valores

| Mecanismo | Valor | Unidad | Contexto | Fuente y ubicación | ¿Colombia? |
|---|---|---|---|---|---|
| Efecto de subir la probabilidad de auditoría de 4 % a 100 % sobre el gasto no explicado | -8 | puntos porcentuales del gasto | Aldeas de Indonesia; el efecto cubre el monto total de los caminos. Mide la elasticidad de la fuga frente a la detección; patrón reservado de M3, no ancla | `olken-2007-monitoring-corruption` (NBER w11753, resumen (leído por WebFetch)) | no |
| Efecto de haber sido auditado antes sobre la corrupción posterior | -8 | % de la corrupción | Municipios de Brasil; auditorías aleatorias de fondos federales. | `avis-ferraz-finan-2018-audits` (NBER w22443, resumen (leído por WebFetch)) | no |
| Efecto de haber sido auditado antes sobre la probabilidad de una acción legal posterior | 20 | % de aumento | Mismo diseño. El modelo estima que la reducción de la corrupción viene sobre todo del temor a costos no electorales… | `avis-ferraz-finan-2018-audits` (NBER w22443, resumen (leído por WebFetch)) | no |

### Conflicto, territorio y choques de precios · 44 valores

| Mecanismo | Valor | Unidad | Contexto | Fuente y ubicación | ¿Colombia? |
|---|---|---|---|---|---|
| Violencia guerrilla ante caida precio cafe | 18 | % de ataques adicionales | Caída de 0,68 log puntos del precio interno del café (1997-2003); municipio cafetero medio (1,52 mil ha) frente a no cafetero:… | `f13-dube-vargas-2013-commodities-conflicto` (Versión publicada: introducción y texto de…) | sí |
| Violencia paramilitar ante caida precio cafe | 31 | % de ataques adicionales | Mismo choque: 0,02 ataques paramilitares más al año (versión publicada). El borrador de 2008 daba 6 a 7 % | `f13-dube-vargas-2013-commodities-conflicto` (Versión publicada: introducción y texto de…) | sí |
| Enfrentamientos ante caida precio cafe | 22 | % adicionales | Mismo choque: 0,10 choques más al año (versión publicada). El borrador de 2008 daba 7 a 8 % | `f13-dube-vargas-2013-commodities-conflicto` (Versión publicada: introducción y texto de…) | sí |
| Bajas ante caida precio cafe | 14 | % adicionales | Mismo choque: 0,27 muertes más al año, unas 1.013 muertes relacionadas con la guerra en las zonas cafeteras en los 7 años de la… | `f13-dube-vargas-2013-commodities-conflicto` (Versión publicada: introducción y texto de…) | sí |
| Violencia ante caida precio cafe con variable instrumental | guerrilla 6, paramilitares 9, enfrentamientos 9, bajas 6 | % adicionales | Misma caída de 0,68 log puntos, periodo 1988-2005, con el volumen exportado de los otros grandes productores como instrumento del… | `f13-dube-vargas-2013-commodities-conflicto` (Borrador de 2008, Tabla IV, panel B (no es de…) | sí |
| Ataques paramilitares por 10pct de precio panel conjunto | café −10 %: +5 %; petróleo +10 %: +1 % (productor medio) | % de ataques | Ataques paramilitares, columna (2) de la Tabla 2 de la versión publicada: los efectos del café son mayores que los del petróleo.… | `f13-dube-vargas-2013-commodities-conflicto` (Versión publicada: texto junto a la Tabla 2…) | sí |
| Elasticidad salario agricola precio cafe | 0.18 | elasticidad (log-log) diferencial | 1 % más en el precio real del café sube 0,18 % más el salario agrícola real en el municipio cafetero medio; la caída de 68 %… | `f13-dube-vargas-2013-commodities-conflicto` (Borrador de 2008, Tabla V (no cotejada con la…) | sí |
| Violencia paramilitar ante alza petroleo productores | 14 | % de ataques adicionales | Alza de 1,37 log puntos del precio del petróleo (1998-2005); municipio productor medio (0,083 cientos de miles de barriles… | `f13-dube-vargas-2013-commodities-conflicto` (Versión publicada: texto junto a la Tabla 2…) | sí |
| Violencia paramilitar ante alza petroleo oleoductos | sin cifra en %: coeficiente 0,150 (e.e. 0,079), significativo solo al 10 % | ataques paramilitares por municipio-año por (cientos… | El oleoducto salió del cuerpo del artículo publicado y solo está en el Online Appendix, con producción y oleoducto juntos… | `f13-dube-vargas-2013-commodities-conflicto` (Versión publicada, Online Appendix…) | sí |
| Elasticidad ingreso municipal petroleo productor | 0.04 | elasticidad | 1 % más en el precio del petróleo sube 0,04 % el ingreso de capital del municipio productor medio | `f13-dube-vargas-2013-commodities-conflicto` (Borrador de 2008, Tabla VI (no cotejada con…) | sí |
| Elasticidad ingreso municipal petroleo transporte | 0.17 | elasticidad | Igual, para el municipio medio con oleoducto | `f13-dube-vargas-2013-commodities-conflicto` (Borrador de 2008, Tabla VI (no cotejada con…) | sí |
| Enfrentamientos por caida 10pct precio otros cultivos | café 8, caña 17, banano 14, palma 14, tabaco 17 | % adicionales | Caída de 10 % en el precio del cultivo; el patrón (mano de obra intensiva = menos costo de oportunidad) se repite | `f13-dube-vargas-2013-commodities-conflicto` (Borrador de 2008, Tabla VII (no cotejada con…) | sí |
| Efecto coca posterior a 1994 | enfrentamientos +28, bajas +57 | % en el municipio cocalero medio | Control adicional por coca; no cambia el resultado central | `f13-dube-vargas-2013-commodities-conflicto` (Borrador de 2008, Tabla XI, panel B (no…) | sí |
| Café: choques armados | -0.712 | choques por municipio-año por unidad de (miles de ha… | Error estándar 0,246; 17.604 observaciones (978 unidades municipales × 18 años); con tendencias lineales por región y por… | `f13-dube-vargas-2013-commodities-conflicto` (Versión publicada, Tabla 2, columna 3 (p.…) | sí |
| Misma caída: ataques paramilitares | 0.31 | fracción adicional | Ídem (versión publicada). El borrador de 2008 daba 0,07 | `f13-dube-vargas-2013-commodities-conflicto` (Versión publicada, introducción) | sí |
| Alza de 137 % del precio del petróleo (1998-2005): ataques paramilitares en municipio productor promedio | 0.14 | fracción adicional | La versión publicada no da cifra para el municipio por donde pasa un oleoducto (el borrador de 2008 daba 0,13 para el productor y… | `f13-dube-vargas-2013-commodities-conflicto` (Versión publicada, introducción) | sí |
| Misma caída de 68 % del precio del café: choques armados | 0.22 | fracción adicional | Frente a municipios no cafeteros (versión publicada). El borrador de 2008 daba 0,08 | `f13-dube-vargas-2013-commodities-conflicto` (Versión publicada, introducción) | sí |
| Misma caída de 68 % del precio del café: muertes relacionadas con la guerra | 0.14 | fracción adicional | Frente a municipios no cafeteros (versión publicada). El borrador de 2008 daba 0,06 | `f13-dube-vargas-2013-commodities-conflicto` (Versión publicada, introducción) | sí |
| Efecto de la caída de 68 % del precio del café (1997-2003) en el municipio cafetero medio, frente a no… | guerrilla +18 %; paramilitares +31 %; combates +22 %; bajas +14 % (versión publicada) | % adicional de eventos | El mecanismo es el costo de oportunidad (menor salario). En el borrador de 2008 eran +4 %, +7 %, +8 % y +6 % (introducción) y +4… | `f13-dube-vargas-2013-commodities-conflicto` (Versión publicada: introducción y texto de…) | sí |
| Efecto del alza de 137 % del precio del petróleo (1998-2005) sobre ataques paramilitares | +14 % (municipio productor medio, versión publicada); sin porcentaje para el… | % adicional de eventos | Mecanismo de rapacidad: más ingreso municipal para disputar. El borrador de 2008 daba +13 % (productor) y +27 % (oleoducto); la… | `f13-dube-vargas-2013-commodities-conflicto` (Versión publicada: introducción y texto junto…) | sí |
| Elasticidad del ingreso municipal de capital respecto al precio del petróleo | 0.04 (productor); 0.17 (oleoducto) | % por % | El alza de 137 % dio 5 % y 23 % más ingresos | `f13-dube-vargas-2013-commodities-conflicto` (Borrador de 2008, Tabla VI (no cotejada con…) | sí |
| Municipios con presencia guerrillera, año 2002, base Rutas del Conflicto (RC) | 0.007 | fracción de 1.100 municipios | Cálculo en la verificación; RC se arma con masacres, por eso es mucho más baja que las demás | `osorio-2023-presencia-armados-siete-bases` (RCall.csv, columna Guerrilla) | sí |
| Similitud jaccard entre medidas de grupos armados especificos | 14.4 | % (índice de Jaccard) | Misma comparación con grupos específicos (FARC, ELN, AUC): la similitud cae a 14,4 %. | `osorio-2023-presencia-armados-siete-bases` (Resumen del artículo publicado…) | sí |
| Perdida de crecimiento por homicidios anos 80 | 2 | puntos porcentuales por año | Rubio (1995): los homicidios de los años 80 explican alrededor de 2 puntos de crecimiento anual perdido (con efecto por… | `f13-riascos-vargas-2011-violencia-crecimiento` (Sección 'Violence and economic growth in…) | sí |
| Perdida de crecimiento por conflicto anos 90 | 0.3 | puntos porcentuales por año | Vargas (2003): el aumento del conflicto desde finales de los 80 frenó el crecimiento per cápita 0,3 puntos en promedio en los 90… | `f13-riascos-vargas-2011-violencia-crecimiento` (p. 17) | sí |
| Elasticidad crecimiento a homicidios departamental | -0.037 | puntos de PIB por cada punto de crecimiento de la tasa de… | Querubín (2003), panel departamental con GLS: +10 puntos en la tasa de crecimiento de homicidios reduce el crecimiento del PIB… | `f13-riascos-vargas-2011-violencia-crecimiento` (p. 18) | sí |
| Desercion escolar por desviacion estandar de ataques FARC | -0.19 | puntos porcentuales | Una desviación estándar más de ataques de las FARC por 10.000 habitantes (2011-2014) implica 0,19 puntos menos de deserción tras… | `f13-prem-namen-vargas-capital-humano-paz` (Tabla 3, columna 1 (sección 5.1 del WP)) | sí |
| Aumento deforestacion municipios ex FARC | 0.12 | puntos porcentuales (0,23 desviaciones estándar) | Aumento diferencial tras el cese al fuego; se atenúa donde hay más capacidad estatal y se agrava con actividad intensiva en tierra | `f13-prem-saavedra-vargas-deforestacion-paz` (Tabla 2, columna 1 (sección 5.1 del WP)) | sí |
| Elasticidad luminosidad acceso a mercados | 0.25 | elasticidad | Una desviación estándar más de acceso a mercados se asocia con 25 % más densidad de luces nocturnas; cercana a 0,3 de Donaldson y… | `f13-prem-purroy-vargas-minas-desminado` (Tabla 5, columna 3) | sí |
| Crecimiento adicional por desminado humanitario 2013-2019 | 5.1 | % acumulado del PIB (0,7 % anual) | Sin el desminado las luces habrían sido 17 % menores en 2013-2019; con elasticidad PIB-luces de 0,3 (Henderson y otros, 2011)… | `f13-prem-purroy-vargas-minas-desminado` (Sección de contrafactual y conclusiones) | sí |
| homicidios_por_ano_observados_y_estimados | 1999: {'observados': 95, 'estimados': 124, 'ic95': [108, 152]}; 2000: {'observados': 187… | homicidios de sindicalistas por año (observados en la unión… | Subregistro anual = 1 - observados/estimados: 23%, 21%, 33%, 21%, 23%, 7%, 7%, 3%, 10% y 19%, coherente con los porcentajes del… | `hrdag-subregistro-homicidios-sindicalistas` (Cuadro 4, p. 23 del texto (p. 24 del PDF)) | sí |
| efecto_por_desviacion_estandar | 0.11 | líderes asesinados por 100.000 habitantes | Cada desviación estándar (0,325) de exposición a otros grupos armados en zonas antes dominadas por las FARC, tras el cese de… | `prem-et-al-matanza-lideres-sociales` (WP 289, Tabla 4 columna 1 (p. 34) y texto de…) | sí |
| probabilidad_de_algun_asesinato | 1.7 | puntos porcentuales | Aumento de 80% sobre la probabilidad previa, significativo al 10% | `prem-et-al-matanza-lideres-sociales` (WP 289, Tabla 4 columna 5 (coeficiente…) | sí |
| hallazgo_cualitativo | más asesinatos en municipios con fragmentación partidista intermedia, baja participación… | cualitativo | Los coeficientes están en la Tabla 2 del artículo (International Interactions 49(2): 237-267); no se pudo abrir el texto | `albarracin-et-al-lideres-sociales-orden-local` (resumen del conjunto de datos y script R) | sí |
| Tasa de homicidios | 77,5 (promedio 1987-1992); 36 (1981); 48 (1985); 80 (1990) | por 100.000 habitantes | Serie del estudio; la fuente de las notas (1) y (2) no se leyó. Comparación del mismo resumen: Brasil 24,6; México 20,6… | `f16-montenegro-posada-criminalidad-en-colombia` (resumen (IDEAS)) | sí |
| Actividad armada 1974-1978, modelo tobit espacial (tasa de actividad) | NBI 1,10***; cobertura primaria -2,59***; varianza de la educación 0,70***; cobertura de… | coeficientes (*** 99 %, ** 95 %, * 90 %) | N = 942 municipios, con dummies de año; el rezago espacial 0,22 es el efecto contagio entre municipios vecinos | `f16-sanchez-chacon-conflicto-estado-descentralizacion-1974-2002` (Cuadro 2, p. 27) | sí |
| Presencia de FARC, ELN y autodefensas 1985-2002, probit espacial (algunos coeficientes) | FARC / ELN / AUC: rezago temporal 1 0,1850*** / 0,1331*** / 0,1679***; transferencias… | coeficientes | N = 13.029 (FARC), 14.070 (ELN) y 5.203 (autodefensas, 1995-2002); R2 0,25; 0,35 y 0,16; el texto no dice si son efectos… | `f16-sanchez-chacon-conflicto-estado-descentralizacion-1974-2002` (Cuadro 3, p. 31) | sí |
| Tasa nacional de homicidios, trayectoria | poco más de 15 por 100.000 a mediados de los setenta; más de 50 a mediados de los… | por 100.000 habitantes | Resumen de la ficha | `f16-sanchez-nunez-determinantes-crimen-violento` (resumen (IDEAS)) | sí |
| Picos de homicidios urbanos | 380 en Medellín y 160 en Cali (con sus áreas metropolitanas) | por 100.000 habitantes | Resumen de la ficha; los microdatos del DANE dan 365 para Medellín en 1990 | `f16-sanchez-nunez-determinantes-crimen-violento` (resumen (IDEAS)) | sí |
| Persistencia de la tasa de homicidios (tasa rezagada) | 0,762; 0,704; 0,693; 0,645; 0,689; 0,636 (municipios, 1991-1998 y 1995-1998); 0,779… | coeficiente (significativo al 99 %) | Cuadro 2 (MCO, SPT y MC2E) y Cuadro 1; sirve de referencia para el coeficiente de persistencia del panel de homicidios, pero es… | `f16-sanchez-nunez-determinantes-crimen-violento` (Cuadros 1 y 2, p. 29) | sí |
| Difusión espacial (tasa de homicidios de los vecinos) | 0,175; 0,243; 0,179 | coeficiente (significativo al 99 %) | Modelos con rezago espacial (SPT y MC2E), municipios 1991-1998 y 1995-1998 | `f16-sanchez-nunez-determinantes-crimen-violento` (Cuadro 2, p. 29) | sí |
| Ejercicios econométricos | probabilidad de presencia guerrillera en el municipio en función de variables… | probabilidad | Según el resumen | `f16-cede-farc-eln-expansion-territorial` (resumen (IDEAS)) | sí |
| Difusión espacial (rho) | 0,1646** y 0,1711*** (1946-1950); 0,442***, 0,1753*** y 0,1779*** (1958-1963) | coeficiente probit | Efecto contagio entre municipios violentos; la violencia temprana eleva la tardía (0,3828***, 0,3722** y 0,447***) | `f16-chacon-dinamica-determinantes-la-violencia` (Cuadros 1.3 y 1.5) | sí |
| Signo del efecto de la cobertura sobre la violencia organizada | positivo en África; negativo en Irak |  | «La cobertura celular aumenta significativa y sustancialmente la probabilidad de conflicto violento» (resumen de Cambridge)… | `pierskalla-hollenbach-2013` (resumen) | no |

### Coca, minería ilegal y represión · 36 valores

| Mecanismo | Valor | Unidad | Contexto | Fuente y ubicación | ¿Colombia? |
|---|---|---|---|---|---|
| Efecto ingreso autoempleo rural coca | 0.29 | log puntos | Efecto en el ingreso por autoempleo rural de la región cocalera tras el cierre del puente aéreo (1994), años 1995-97, e.e. 0,16… | `f13-angrist-kugler-2008-coca-ingreso-conflicto` (Tabla 6, columna 3; texto de la sección de…) | sí |
| Efecto muertes violentas region cocalera | 0.2 | log puntos (orden de magnitud) | Orden de magnitud: en la columna 5 (sin productores medianos) el efecto de 1995 es cercano a 0,2 (0,24 sin ponderar, 0,18… | `f13-angrist-kugler-2008-coca-ingreso-conflicto` (Tablas 7 y 8; texto de la sección de…) | sí |
| Ingreso parcela coca tipica | 110000 | pesos por mes por media hectárea | Dato de Uribe (1997) citado por los autores para calibrar el tamaño del efecto | `f13-angrist-kugler-2008-coca-ingreso-conflicto` (Texto tras la Tabla 6 (calibración del…) | sí |
| Efecto del cierre del puente aéreo sobre la producción colombiana de hoja | +50 % de 1993 a 1994 | % | Tras los derribos aéreos de 1994 y la decisión de EE. UU. de 1993; el precio de la base cayó 50 % en general y hasta 80 % en… | `f13-angrist-kugler-2008-coca-ingreso-conflicto` (Figura 1 y texto, pp. 4-5) | sí |
| Efecto sobre la mortalidad en la región cocalera (sin productores medianos) | 1995: 0,236 (EE 0,131) sin ponderar y 0,183 (EE 0,103) ponderado, sin productores… | log puntos | Región cocalera, sin tendencias departamentales. En 1994 el efecto con productores medianos (col. 1, sin ponderar) es 0,123… | `f13-angrist-kugler-2008-coca-ingreso-conflicto` (Tabla 7, columnas 1 y 5, paneles A (sin…) | sí |
| Efecto de la aspersión aérea sobre la violencia | positivo y significativo en violencia total, turf wars y victimización de civiles… | cualitativo | Resumen del artículo; los coeficientes no se extrajeron todavía | `campos-nieto-matiz-schenoni-aspersion-violencia-panel` (Resumen del conjunto de datos; ver…) | sí |
| Mecanismo de la aspersión sobre la coca | reduce la coca sobre todo por desplazamiento; menos coca donde hay más presencia estatal… | cualitativo | Resumen del artículo; coeficientes en los archivos de resultados del paquete (modelresults031307complete.log), no extraídos | `dion-russler-2008-replicacion-coca-departamental` (Resumen y log de resultados) | sí |
| Efecto de reducir la parte de las regalías que vuelve al municipio minero | aumenta la minería ilegal (signo positivo; la magnitud no se extrajo) | cualitativo | Diferencias en diferencias con detección satelital | `romero-saavedra-2021-mineria-ilegal-reforma-replicacion` (Resumen del artículo en IDEAS (EER 138…) | sí |
| Elasticidad precio de la demanda mayorista de cocaína | 0.64 | adimensional | Calibración baseline, CEDE 2008-19 | `mejia-restrepo-2008-cede-2008-19-calibracion` (Tabla 2) | sí |
| Costo neto para Colombia por dólar que reciben los productores | 0.55 | USD por USD | Calibración baseline; para traficantes: 0,02 | `mejia-restrepo-2008-cede-2008-19-calibracion` (Tabla 2) | sí |
| Productividad de cocaína por hectárea | 4,25 kg/ha/año a 7,6 kg/ha/año | kg/ha/año | Datos de UNODC; antes y después de Plan Colombia | `mejia-restrepo-2008-cede-2008-19-calibracion` (Tabla 1) | sí |
| Elasticidad cocaina al consumidor respecto a erradicacion | 0.007 | % por cada 1 % más de ayuda de EE.UU. | Línea base del documento CEDE (dic-2009); promedio de robustez 0,011 % | `mejia-restrepo-2008-cede-2008-19-calibracion` (Introducción (resumen de resultados) y…) | sí |
| Elasticidad cocaina al consumidor respecto a interdiccion | 0.296 | % por cada 1 % más de ayuda de EE.UU. | Línea base; promedio de robustez 0,25 % | `mejia-restrepo-2008-cede-2008-19-calibracion` (Introducción y Tabla 6) | sí |
| Costo marginal por kg erradicacion documento cede | 163000 | dólares por kg de cocaína no llegada | Versión CEDE 2008-19; la versión publicada en JEBO 2016 da unos 940.000 dólares por kg con erradicación y 175.000 con… | `mejia-restrepo-2008-cede-2008-19-calibracion` (Introducción; resumen de la versión JEBO 2016) | sí |
| Costo marginal por kg interdiccion documento cede | 3700 | dólares por kg | Versión CEDE 2008-19 | `mejia-restrepo-2008-cede-2008-19-calibracion` (Introducción) | sí |
| Hectáreas de coca y producción potencial de cocaína, 2000 y 2006 | 163.000 ha (2000) a 80.000 (2006); 687.000 kg (2000) a 610.000 (2006) | hectáreas y kg por año | La coca cae a la mitad pero la producción potencial solo 11 %: sube el rendimiento por hectárea | `mejia-restrepo-2008-cede-2008-19-calibracion` (introducción) | sí |
| Costo marginal para EE. UU. de reducir 1 kg de cocaína en el mercado minorista, subsidiando erradicación | 940000 | USD/kg | Plan Colombia, calibración del modelo | `mejia-restrepo-2008-cede-2008-19-calibracion` (Resumen del artículo (IDEAS y ScienceDirect)) | sí |
| Costo marginal para EE. UU. de reducir 1 kg de cocaína en el mercado minorista, subsidiando interdicción en… | 175000 | USD/kg | Plan Colombia, calibración del modelo | `mejia-restrepo-2008-cede-2008-19-calibracion` (Resumen del artículo) | sí |
| Hectáreas de coca que se reducen por hectárea asperjada (versión publicada) | 0.022 a 0.03 | ha de coca por ha asperjada | Regresión discontinua en la franja de 10 km con Ecuador y diferencias en diferencias condicionales | `mejia-restrepo-rozo-2017-wber-aspersion` (Resumen del artículo (World Bank Economic…) | sí |
| Hectáreas de coca que se reducen por hectárea asperjada (versión de trabajo, julio 2014) | 0.02 a 0.065 | ha de coca por ha asperjada | Misma identificación; las cifras cambiaron en la versión publicada | `mejia-restrepo-rozo-2017-wber-aspersion` (Resumen y p. 1 del documento) | sí |
| Efecto de +10 puntos porcentuales en la probabilidad de aspersión de una celda | -0.35 a -0.65 | ha de coca por km² | Regresión discontinua difusa, años 2006, 2008 y 2010; la diferencias en diferencias da unos -0,2 | `mejia-restrepo-rozo-2017-wber-aspersion` (Tabla 2 y sección de costo-efectividad) | sí |
| Hectáreas que hay que asperjar por hectárea de coca eliminada | 15.4 a 50 | ha asperjadas por ha | Versión de trabajo | `mejia-restrepo-rozo-2017-wber-aspersion` (Sección de costo-efectividad) | sí |
| Costo directo para EE. UU. por hectárea asperjada | 750 | USD/ha | Cifra de Walsh et al. (2008). Por cada dólar de EE. UU., Colombia gasta unos 2,2 | `mejia-restrepo-rozo-2017-wber-aspersion` (Sección de costo-efectividad) | sí |
| Costo total de eliminar una hectárea de coca por aspersión | 37000 a 120000 | USD/ha | EE. UU. y Colombia; solo EE. UU.: 11.550-37.500. Una hectárea produce unos 6 kg de cocaína al año, que costarían 12.000 USD en la… | `mejia-restrepo-rozo-2017-wber-aspersion` (Sección de costo-efectividad) | sí |
| Elasticidad de la cocaína en mercados de consumo respecto a la coca cultivada | 0.004 | % por % (1 % menos de coca = 0,004 % menos de cocaína) | Citado de Mejía y Restrepo (2013) | `mejia-restrepo-rozo-2017-wber-aspersion` (Sección de costo-efectividad (nota 13)) | sí |
| Hectáreas asperjadas para reducir una hectárea de cultivo por año | 15.4 | hectáreas | Costo conjunto de unos 37.000 USD, de los cuales EE.UU. paga al menos 11.550 | `mejia-restrepo-rozo-2017-wber-aspersion` (discusión de costos) | sí |
| Costo marginal para EE.UU. de reducir 1 kg de cocaína en mercados minoristas con aspersión | 462000 | USD por kg | Frente a 181.000 para interdicción en Colombia | `mejia-restrepo-rozo-2017-wber-aspersion` (discusión de costos) | sí |
| Elasticidad de los homicidios respecto al valor del cultivo de coca del municipio | 0.125 | % por % | +10 % en el valor de la coca da +1,25 % en homicidios | `mejia-restrepo-2013-bushes-and-bullets` (Resumen (IDEAS 011934)) | sí |
| Elasticidad del desplazamiento forzado respecto al valor del cultivo de coca | 0.3 | % por % | +10 % da +3 % | `mejia-restrepo-2013-bushes-and-bullets` (Resumen) | sí |
| Elasticidad de los ataques insurgentes respecto al valor del cultivo de coca | 0.2 | % por % | +10 % da +2 % | `mejia-restrepo-2013-bushes-and-bullets` (Resumen) | sí |
| Elasticidad de los incidentes con minas respecto al valor del cultivo de coca | 0.1 | % por % | +10 % da +1 % | `mejia-restrepo-2013-bushes-and-bullets` (Resumen) | sí |
| Cadena de valor 2008 | hoja ~0,21 % del PIB; base ~0,35 %; cocaína ~0,7 % (rango 0,41-1 %) | % PIB | Valor de la producción en el origen; rendimiento de 5,5 t de hoja por ha, 1,3 kg de base por t de hoja, insumos químicos de 530… | `mejia-2016-brookings-plan-colombia-costos` (pp. 7-8) | sí |
| Efecto de la aspersión | 0,02 a 0,065 ha menos de coca por ha asperjada; costo 2.400 USD por ha asperjada; 57.150… | ha y USD | Con el supuesto de eficacia de 4,2 %: mide distinto que Mejía, Restrepo y Rozo (750 USD solo del lado de EE. UU.) | `mejia-2016-brookings-plan-colombia-costos` (pp. 8-9) | sí |
| Efecto de destruir un laboratorio | ≈ 3 ha menos de coca por laboratorio destruido | ha por laboratorio | Estudio en curso de Cote y Mejía (no publicado en la fecha) | `mejia-2016-brookings-plan-colombia-costos` (p. 12) | sí |
| Parte del aumento de la violencia en México atribuible a la caída de la oferta colombiana, 2006-2009 (versión… | 10 a 14 | % | La versión de trabajo daba 21,2 % y 46 % para 2006-2010 | `castillo-mejia-restrepo-2020-oferta-cocaina` (resumen) | sí |
| Trayectoria del cultivo de coca | 163.000 (2000); 80.000 (2004); 100.000 (2007); 48.000 (2012 y 2013); récord histórico en… | hectáreas | Cuatro fases: caída con Plan Colombia, estabilidad, segunda caída y auge desde 2014 | `f14-prem-vargas-mejia-2023-cultivos-ilicitos-y-anuncio-de-politica` (figura 1 y texto de la sección 2 del artículo) | sí |

### Tierra · 5 valores

| Mecanismo | Valor | Unidad | Contexto | Fuente y ubicación | ¿Colombia? |
|---|---|---|---|---|---|
| Costo de la tierra sin explotar | el lucro cesante por la tierra que permanece sin explotar reduce anualmente el… | % anual | estimación de los autores; el método no está en la nota | `ibanez-munoz-2011-persistencia-concentracion-tierra` (apartado 1) | sí |
| Efecto de la distribución de la tierra sobre la violencia, tras controles | no significativo (conclusión del autor) | cualitativo | ~2,5 millones de registros de predios del IGAC | `offstein-2005-gini-tierra-municipal-cede` (resumen en EconPapers (Documento CEDE 3267)) | sí |
| efecto_de_la_titulacion_comunal | la deforestación bajó dentro de los títulos después de titular, sobre todo en comunidades… | cualitativo | Diferencias en discontinuidades; el resumen no da el coeficiente | `romero-saavedra-titulacion-comunal` (resumen del conjunto de datos) | sí |
| Solicitud de credito hogares restituidos | 9 | % más probable | Efecto sobre aplicar a crédito | `f13-crowther-klymak-2022-restitucion-tierras` (Tabla 3, panel superior) | sí |
| Jornaleros hogares restituidos | 7.8 | % más probable | Sin efecto en trabajadores permanentes en el corto plazo | `f13-crowther-klymak-2022-restitucion-tierras` (p. 22) | sí |

### Política, elecciones y actores armados · 30 valores

| Mecanismo | Valor | Unidad | Contexto | Fuente y ubicación | ¿Colombia? |
|---|---|---|---|---|---|
| Efecto de alta presencia paramilitar sobre el voto de terceros partidos al Senado, 2002 (columna 4, sin… | 16.59 | puntos porcentuales | Error estándar 1,815; municipios sobre el percentil 75 de ataques paramilitares por mil habitantes 1997-2001 | `acemoglu-robinson-santos-2013-replicacion` (Tabla 3 (p. 28), columna 4; texto, p. 30) | sí |
| Mismo efecto en 2006 (columna 4) | 16.18 | puntos porcentuales | Error estándar 1,856 | `acemoglu-robinson-santos-2013-replicacion` (Tabla 3 (p. 28), columna 4; texto, p. 30) | sí |
| Mismo efecto en 2002 con controles interactuados con el año (columna 5) | 11.73 | puntos porcentuales | Error estándar 1,798 | `acemoglu-robinson-santos-2013-replicacion` (Tabla 3 (p. 28), columna 5; texto, p. 30) | sí |
| Mismo efecto en 2006 con controles (columna 5) | 7.99 | puntos porcentuales | Error estándar 1,604 | `acemoglu-robinson-santos-2013-replicacion` (Tabla 3 (p. 28), columna 5; texto, p. 30) | sí |
| Efecto por ataque paramilitar por mil habitantes sobre voto de terceros, 2002 (columna 1) | 42.22 | puntos porcentuales por unidad | Error estándar 5,944; 2006: 38,66 (5,478) | `acemoglu-robinson-santos-2013-replicacion` (Tabla 3 (p. 28), columna 1; texto, p. 30) | sí |
| Voto promedio de terceros partidos al Senado antes de 2001 | 0.25 | fracción | Referencia para la escala del efecto | `acemoglu-robinson-santos-2013-replicacion` (Tabla 2 (24,761 %); texto, p. 30) | sí |
| efecto de alta presencia paramilitar sobre la votación de terceros partidos al Senado en 2002 | 13.71 | puntos porcentuales | Alta presencia = ataques sobre el percentil 75 (1997-2005); error estándar 1,98; en 2006: 14,54 (e.e. 1,99); el voto medio de… | `acemoglu-robinson-santos-2013-replicacion` (Tabla 3, col. 4 (p. 55 del PDF de NBER)) | sí |
| efecto sobre la votación de terceros en la Cámara | 8 | puntos porcentuales (aproximado) | Tras el involucramiento político de las AUC; el texto lo da como cercano a 8 | `acemoglu-robinson-santos-2013-replicacion` (Tabla 4 (p. 56 del PDF) y texto que la sigue) | sí |
| efecto sobre la concentración de la votación de la lista ganadora en 2002 | 4.5 | puntos porcentuales (punto medio de 4 a 5) | Antes de 2001 la lista ganadora sacaba cerca de 30 %; el efecto desaparece en 2006 | `acemoglu-robinson-santos-2013-replicacion` (Tabla 6 (p. 58 del PDF) y texto) | sí |
| relación entre la votación de la lista en áreas paramilitares y la proporción de sus senadores arrestados | 1.38 | coeficiente | Error estándar 0,42 | `acemoglu-robinson-santos-2013-replicacion` (Tabla 8, col. 2 (p. 60 del PDF)) | sí |
| Efecto de la presencia paramilitar sobre el voto a terceros partidos en el Senado, 1994 | 10.04 | puntos porcentuales de voto a terceros partidos por cada… | columna (1): panel 1991-2006 con efectos fijos de municipio y de año, EE agrupados por municipio, N = 5.379; interacción con el… | `acemoglu-robinson-santos-2013-replicacion` (Tabla 3, col. (1)) | sí |
| Voto de Uribe y persistencia paramilitar (2003-2005) | 0.14 | coeficiente (EE 0,084): ataques paramilitares por 1.000… | corte transversal de 309 municipios con presencia paramilitar en 1999-2001; el coeficiente es marginalmente significativo; la… | `acemoglu-robinson-santos-2013-replicacion` (Tabla 6, col. (1)) | sí |
| Voto presidencial ganador zonas paramilitares 2006 | 10.86 | puntos porcentuales | Votación de Uribe en 2006 en zonas de alta presencia paramilitar frente a la de Pastrana en 1998 (año base); el texto dice que… | `acemoglu-robinson-santos-2013-replicacion` (Tabla 4, columna 4, fila «Paramilitary…) | sí |
| Efecto farc en elecciones | no robusto en el Senado; signo cambiante en la presidencial |  | Senado (Tabla 3): las interacciones de guerrilla van de -1,3 a +3,0 puntos y el texto las llama «marginalmente significativas… | `acemoglu-robinson-santos-2013-replicacion` (Tablas 3 y 4) | sí |
| caída de la actividad militar del gobierno tras las tres mayores derrotas de las FARC (efecto «Post») | -0.00121 | acciones por municipio-día | Error estándar 0,000131; media previa de 0,00211 por día, que cae a 0,00074 (alrededor de un tercio); efectos fijos por municipio | `fergusson-robinson-torvik-vargas-2016-need-for-enemies` (Tabla 3, panel (d), col. 1 (p. 1038)) | sí |
| caída adicional en municipios visitados por el Presidente (Consejos Comunales) | -0.00148 | acciones por municipio-día | Error estándar 0,000515. Los tres eventos son la muerte de Raúl Reyes, la muerte de Marulanda y el rescate de Ingrid Betancourt… | `fergusson-robinson-torvik-vargas-2016-need-for-enemies` (Tabla 3, panel (d), col. 1 (p. 1038)) | sí |
| efecto de la elección ajustada de un partido de izquierda excluido sobre eventos violentos de paramilitares | 1 | desviación estándar | Diseño de regresión discontinua; no hay efecto sobre la guerrilla ni cuando ganan la derecha u otros partidos nuevos | `fergusson-querubin-ruiz-vargas-2021-real-winners-curse` (resumen del artículo (metadatos de…) | sí |
| Efecto de la ayuda de EE. UU. por municipio con base sobre ataques paramilitares (MCO) | 0.15 | ataques por municipio-año por cada unidad de log de ayuda… | NBER WP 20213, columna (1); un 1 % más de ayuda eleva los ataques paramilitares en 0,0015 más en municipios con base, 1,5 % sobre… | `dube-naidu-2015-bases-bullets-ballots` (Tabla I (WP), columna 1; texto de la sección…) | sí |
| Ídem, forma reducida con la ayuda no latinoamericana | 1.116 | ataques por municipio-año (EE 0,429); guerrilla -0,971 (EE… | sin efecto significativo en ataques guerrilleros | `dube-naidu-2015-bases-bullets-ballots` (Tabla I (WP), columnas 7 y 9) | sí |
| Aumento medio anual de la ayuda de EE. UU. a Colombia | 92 | % por año, 1988-2005 | con el coeficiente MCO implica un aumento diferencial de 138 % de los ataques paramilitares en municipios con base | `dube-naidu-2015-bases-bullets-ballots` (texto de la sección de resultados) | sí |
| efecto de la ayuda de EE. UU. sobre los ataques paramilitares en municipios con base (MCO) | 0.0015 | ataques adicionales por cada 1 % más de ayuda | Equivale a 1,5 % por encima de la media de 0,103 ataques; con la ayuda creciendo 92 % anual en promedio entre 1988 y 2005… | `dube-naidu-2015-bases-bullets-ballots` (Tabla I, col. 1 (texto pp. 18-19 del PDF)) | sí |
| efecto de la ayuda sobre los ataques paramilitares (variables instrumentales) | 3 | % más de ataques por cada 1 % más de ayuda | En municipios con base frente a sin base; para ataques del gobierno: 2,6 % | `dube-naidu-2015-bases-bullets-ballots` (Tabla I, cols. 4-6 (texto p. 19 del PDF)) | sí |
| Efecto sobre ataques de guerrillas | no significativo | n/a | Descarta que el aumento paramilitar sea respuesta a una represión exitosa de la guerrilla | `dube-naidu-2015-bases-bullets-ballots` (cuadro I) | sí |
| Instrumento | ayuda militar de EE.UU. a países fuera de América Latina, por base | ln | Aislar el efecto de decisiones globales de EE.UU. (11-sep) de la guerra colombiana | `dube-naidu-2015-bases-bullets-ballots` (ecuaciones 2 y 3) | sí |
| Coeficiente de ln(ayuda de EE.UU.) por base sobre ataques paramilitares (VI) | 0.315 | ataques por municipio-año por unidad de ln | Error estándar 0,121; el efecto sobre ataques del gobierno es 0,297 (0,102); en MCO 0,150 (0,060) y 0,133 (0,060). El VI implica… | `dube-naidu-2015-bases-bullets-ballots` (cuadro I, columnas 1, 2, 4 y 5; texto de la…) | sí |
| Ataques del gobierno por 1pct de ayuda | 2.6 | % más en municipios con base | Misma especificación; cifra del texto (coeficiente IV de la columna 5: 0,297) | `dube-naidu-2015-bases-bullets-ballots` (Tabla I, columnas 4-6) | sí |
| Operaciones antinarcoticos por 1pct de ayuda | -7 | % (caen más en municipios con base) | El 7 % es la lectura de los autores en el texto; el coeficiente de la columna 5, panel B, es -1,372 (e.e. 0,338) en nivel de… | `dube-naidu-2015-bases-bullets-ballots` (Tabla V, panel B, columna 5) | sí |
| efecto de pecpar (compromiso preelectoral), logit condicional, modelo 3 | 3.619 | coeficiente (logit) | Error estándar 0,464. Pecext: 2,993 (ee 0,494). La definición exacta de ambas variables no se leyó; el resumen del artículo dice… | `h2-freudenreich-2016-formacion-de-gabinetes-presidenciales` (reestimación propia con la especificación de…) | parcial |
| efecto del número de partidos de la coalición (numpar), modelo 3 | -1.318 | coeficiente (logit) | ee 0,150. En el modelo 1: -1,050 (ee 0,130). Cada partido extra baja la probabilidad de esa alternativa | `h2-freudenreich-2016-formacion-de-gabinetes-presidenciales` (reestimación propia) | parcial |
| efecto de la minoría en la cámara alta (uppermin), modelo 3 | -1.559 | coeficiente (logit) | ee 0,400. Minority: -0,684 (ee 0,364). Medianparty: 0,920 (ee 0,338). Division: -0,637 (ee 0,169). Secfin (variable de la segunda… | `h2-freudenreich-2016-formacion-de-gabinetes-presidenciales` (reestimación propia; log-verosimilitud…) | parcial |

### Protesta, movimientos y tecnología de la movilización · 12 valores

| Mecanismo | Valor | Unidad | Contexto | Fuente y ubicación | ¿Colombia? |
|---|---|---|---|---|---|
| serie anual de luchas sociales de Colombia (CINEP) | 1970: 177; 1971: 539; 1975: 800; 1980: 364; 1991: 432; 1995: 304; 1999: 675; 2007: 1.016… | protestas por año | es la serie anual que faltaba para estimar persistencia: la suma por quinquenio reproduce los tableros del CINEP con diferencias… | `diaz-pabon-protesta-conflicto-replicacion` (DATACOL.tab, columna socialprotests (69…) | sí |
| persistencia anual de la protesta, AR(1) sobre log de luchas, 1976-2016 (cálculo del verificador) | ρ ≈ 0,86 (error estándar 0,09); 0,88 para 1991-2016; 0,37 para 1976-1990 | coeficiente adimensional | indicativo: mezcla persistencia con tendencia (la serie crece), por lo que sobrestima ρ; sin tendencia ni controles | `diaz-pabon-protesta-conflicto-replicacion` (verif-F19, DATACOL.tab; script en scratchpad) | sí |
| condiciones de la protesta civil contra armados | tres: comunidades autónomas (la migración les cuesta), ayuda extranjera canalizada por… | condiciones | resultado cualitativo-cuantitativo del artículo; los efectos estimados están en el texto completo (no leído) | `moreno-leon-2021-protesta-contra-armados` (resumen del artículo (Crossref)) | sí |
| distribución de umbrales de reclutamiento (fracción de vecinos activos al unirse) | aproximadamente uniforme entre 0 y 1, con picos locales en 0 y en 0,5 | fracción de vecinos | 87.569 usuarios y 581.750 mensajes de protesta entre el 25-abr y el 25-may-2011 (movimiento 15M de España); 98 % de los usuarios… | `gonzalez-bailon-2011-reclutamiento-15m` (texto del artículo (PMC3240992)) | no |
| efecto de la penetración de una red social en la protesta | +10 % de penetración de VK: +4,6 % en la probabilidad de una protesta y +19 % en el… | elasticidad | ciudades rusas, ola de protestas de 2011; la red reduce costos de coordinación más que difundir información crítica; efecto con… | `enikolopov-2020-vk-protesta` (resumen del artículo) | no |
| Condición del efecto | los móviles movilizan protesta solo en recesiones |  | Los móviles son «instrumentales» para la movilización masiva, pero solo en recesiones; el resumen de Crossref no menciona… | `manacorda-tesei-2020-celular-movilizacion` (resumen) | no |
| Efecto de Facebook sobre las protestas ciudadanas | positivo y considerable, sin magnitud extraída |  | «Significativo y de buen tamaño» según el resumen; además: sin efecto sobre cambio de régimen, democratización o gobernanza… | `fergusson-molina-facebook` (resumen) | no |
| Mismo cambio: confianza en el gobierno (borrador de 2019; el coeficiente -0,063 de la Tabla I también está en… | -6 | puntos porcentuales (media de 51 %); -9 en zonas rurales | La razón de IV es de -0,78 (Tabla 1, columna 2, segunda etapa) y no de -0,75; la versión de oct. de 2020 usa la forma reducida… | `guriev-melnikov-zhuravskaya-3g` (Tabla 1, columna 2) | no |
| Versión oct. de 2020: confianza en el gobierno nacional, por unidad de cobertura 3G (0 a 1) | -6.3 | puntos porcentuales (-9,1 en zonas rurales; media de 51 %) | Coeficiente -0,063 (error estándar 0,021) de la Tabla I; coincide con el borrador | `guriev-melnikov-zhuravskaya-3g` (Tabla I, panel A, columna 1 (versión de oct.…) | no |
| Versión oct. de 2020: confianza en el gobierno nacional, expansión media de 2008-2017 (0,39 de cobertura) | -2.5 | puntos porcentuales (-3,5 en zonas rurales) | -0,063 × 0,39 × 100; la misma expansión sube 1,4 puntos la percepción de corrupción (media de 77 %) y deja a 39 % de la población… | `guriev-melnikov-zhuravskaya-3g` (introducción y sección III (versión de oct.…) | no |
| Efecto sobre la confianza con internet sin censura, por unidad de cobertura 3G | -10.0 | puntos porcentuales | Coeficiente -0,100; el término cruzado con censura de internet es +0,105: el efecto neto con internet censurado es cercano a… | `guriev-melnikov-zhuravskaya-3g` (Tabla V, panel A, columna 1 (versión de oct.…) | no |
| Versión oct. de 2020: voto populista de derecha en Europa, por unidad de cobertura 3G | 8.6 | puntos porcentuales (+4,6 con la expansión media de una… | Izquierda: 6,7 por unidad (+3,6 en una década); populistas no clasificados -3,8 (no significativo); verdes y oposición no… | `guriev-melnikov-zhuravskaya-3g` (Tabla IX, columnas 1 y 2 (versión de oct. de…) | no |

### Medios · 5 valores

| Mecanismo | Valor | Unidad | Contexto | Fuente y ubicación | ¿Colombia? |
|---|---|---|---|---|---|
| proyectos que dicen que sus ingresos no cubren los costos | 75 | % | 34 municipios, 117 entrevistas y 164 encuestas | `flip-estudio-34-municipios-2025` (El Espectador, 27-oct-2025) | sí |
| desmovilizados de las FARC por los mensajes de tema familiar | 1000 | personas (más de) | los mensajes de unidad nacional no tuvieron efecto; el efecto se concentra tras derrotas inesperadas de la selección (señal… | `aparicio-jetter-parsons-iza-16054` (resumen (PDF p. 3), nota 10 de la p. 19…) | sí |
| coeficiente de partido del día anterior × periodo de campaña sobre desmovilizaciones por municipio-día | 0,0067 (error estándar 0,0013) en la columna 2, con efectos fijos y controles; 0,0045… | desmovilizados por municipio-día | media de la variable dependiente 0,0028; MCO sobre el panel completo 2003-2016 (columnas 1 a 4, 5.629.074 observaciones); en la… | `aparicio-jetter-parsons-iza-16054` (Tabla 2, columnas 1, 2, 4 y 6 (p. 20 impresa)) | sí |
| desmovilizaciones adicionales tras juegos al anochecer con mensajes de tema familiar | 17,6 (juegos al anochecer) frente a 4,2 (otros); 21,5 tras derrotas, unas siete veces el… | desmovilizados adicionales a nivel nacional | en el periodo de mensajes de unidad nacional los efectos son estadísticamente nulos | `aparicio-jetter-parsons-iza-16054` (Figura 3 y texto de la p. 24 impresa) | sí |
| efecto de una desviación estándar de mensajes (≈20 min diarios con cobertura plena) sobre muertes | -3 | % | además +1 % de retornados y -1 % de ataques a civiles y choques; más de una hora diaria: -15 % de muertes y +6 % de retornados | `armand-atwell-gomes-reach-of-radio` (introducción, p. 4 del documento de trabajo…) | no |

### Religión · 4 valores

| Mecanismo | Valor | Unidad | Contexto | Fuente y ubicación | ¿Colombia? |
|---|---|---|---|---|---|
| MIRA, Senado 2014 | más de 326.000 votos (2,26 %); sin escaño por el umbral de 3 % | votos y % | Cámara 2014: más de 411.000 votos, sobre el umbral | `rel-beltran-quiroga-2017-pentecostalismo-electoral` (Apartado sobre el MIRA) | sí |
| Umbral de votación para mantener personería | 2 % tras la reforma de 2003; 3 % de los votos válidos tras la reforma que cita el artículo | % de votos válidos | Obliga a fusionarse con partidos mayores; el artículo fecha la reforma del 3 % en 2012, dato no contrastado con la norma | `rel-beltran-quiroga-2017-pentecostalismo-electoral` (Apartado de la reforma política) | sí |
| Efecto de 1 desviación estándar menos de aranceles (0,038) en pentecostales per cápita | +6,1 puntos logarítmicos entre 1991 y 2000 (coeficiente 1,603) | log puntos | Equivale al 21 % de una desviación estándar del crecimiento pentecostal local; Brasil | `rel-costa-marcantonio-rocha-pentecostales-recesion` (Documento de OSF fechado 19-may-2022, Tabla…) | no |
| Efecto en el voto a candidatos pentecostales, elección de 2014 | +2 | puntos porcentuales de voto por desviación estándar | Mismo choque arancelario; Brasil | `rel-costa-marcantonio-rocha-pentecostales-recesion` (Documento de OSF fechado 19-may-2022…) | no |

### Confianza y dinámica de opinión · 2 valores

| Mecanismo | Valor | Unidad | Contexto | Fuente y ubicación | ¿Colombia? |
|---|---|---|---|---|---|
| Pib pc por confianza heredada efectos fijos | 23930.95 | dólares de PIB per cápita relativo a Suecia por unidad de… | Estimación completa con efectos fijos de país, PIB inicial y política | `f13-algan-cahuc-2010-confianza-heredada` (Tabla VI, columna 5) | no |
| regla de actualización de la opinión con confianza acotada | si /x_i − x_j/ < d, entonces x_i ← x_i + μ(x_j − x_i) | opinión en [0,1] | d es el umbral de confianza y μ la velocidad de convergencia; con d pequeño aparecen varios grupos de opinión | `deffuant-2000-confianza-acotada` (definición del modelo (de memoria; no…) | no |

### Difusión de tecnologías (Bass y contagio) · 20 valores

| Mecanismo | Valor | Unidad | Contexto | Fuente y ubicación | ¿Colombia? |
|---|---|---|---|---|---|
| forma del modelo | dN/dt = (p + q·N/m)(m − N) | adoptantes por periodo | p = innovación o influencia externa; q = imitación o contagio social; m = techo de adoptantes | `bass-1969-difusion-productos` (ecuación central del artículo) | no |
| coeficientes de Bass promedio de 213 aplicaciones | p = 0,03; q = 0,38 | por año | promedio general de productos y países; el valor viene de fuentes secundarias (la página de Wikipedia sobre el modelo de Bass… | `sultan-farley-lehmann-1990-meta-bass` (fuente secundaria; no verificado en el…) | no |
| Celular en Colombia, modelo de Mansfield (p=0) [q] | 0.38 | por año; índice de potencial | El segundo panel de la tabla da q=0,32 y N=103,23: la tabla del PDF está desordenada, con dos especificaciones sin rotular | `palacios-fenech-2013-difusion-latam` (Tabla III, p. 85) | parcial |
| Celular en Colombia, modelo de Mansfield (p=0) [N] | 108.96 | por año; índice de potencial | El segundo panel de la tabla da q=0,32 y N=103,23: la tabla del PDF está desordenada, con dos especificaciones sin rotular | `palacios-fenech-2013-difusion-latam` (Tabla III, p. 85) | parcial |
| Celular, promedio de nueve países [q] | 0.42 | por año; índice de potencial | El modelo de Bass dio resultados poco fiables, con parámetros no significativos o negativos | `palacios-fenech-2013-difusion-latam` (texto, p. 84) | parcial |
| Bass celular, Brasil [p] | 0.0011 | por año; % de población | Linealización de Bass; errores de ajuste de 0,2 % a 5,1 % | `gewehr-2019-bass-tic` (Figura 2) | no |
| Bass celular, Brasil [q] | 0.3029 | por año; % de población | Linealización de Bass; errores de ajuste de 0,2 % a 5,1 % | `gewehr-2019-bass-tic` (Figura 2) | no |
| Bass celular, Brasil [m] | 167 | por año; % de población | Linealización de Bass; errores de ajuste de 0,2 % a 5,1 % | `gewehr-2019-bass-tic` (Figura 2) | no |
| Bass celular, China [q] | 0.2642 | por año; % |  | `gewehr-2019-bass-tic` (Figura 2) | no |
| Bass celular, Sudáfrica [q] | 0.2572 | por año; % |  | `gewehr-2019-bass-tic` (Figura 2) | no |
| Bass celular, India [q] | 0.7395 | por año; % | p es cero: todo contagio | `gewehr-2019-bass-tic` (Figura 2) | no |
| Bass celular, Rusia [q] | 0.7857 | por año; % |  | `gewehr-2019-bass-tic` (Figura 2) | no |
| Bass internet, Brasil [p] | 0.0012 | por año; % | China 0,0003 / 0,4029 / 56; India 0,0002 / 0,2677 / 62; Rusia 0,0004 / 0,3110 / 104; Sudáfrica 0,0002 / 0,2788 / 135 (p, q, m) | `gewehr-2019-bass-tic` (Figura 3) | no |
| Bass internet, Brasil [q] | 0.3373 | por año; % | China 0,0003 / 0,4029 / 56; India 0,0002 / 0,2677 / 62; Rusia 0,0004 / 0,3110 / 104; Sudáfrica 0,0002 / 0,2788 / 135 (p, q, m) | `gewehr-2019-bass-tic` (Figura 3) | no |
| Bass internet, Brasil [m] | 58 | por año; % | China 0,0003 / 0,4029 / 56; India 0,0002 / 0,2677 / 62; Rusia 0,0004 / 0,3110 / 104; Sudáfrica 0,0002 / 0,2788 / 135 (p, q, m) | `gewehr-2019-bass-tic` (Figura 3) | no |
| Elasticidad de q/p respecto del Gini del ingreso | 12.6 | elasticidad (t de 3,90) | Sin estándares en competencia; con ellos el efecto simple es negativo (-2,7 a -3,5) | `van-den-bulte-stremersch-2004-contagio` (Tabla 2, modelo 3 del documento de trabajo) | no |
| Efecto del individualismo sobre ln(q/p) | -0.109 | por punto del índice (t de -1,79) | Masculinidad +0,277 (t de 5,35); distancia al poder +0,100 | `van-den-bulte-stremersch-2004-contagio` (Tabla 2, modelo 3 del documento de trabajo) | no |
| Reducción de la dispersión de precios de granos tras la telefonía móvil [bajo] | 10 | % | Resumen de EconPapers: el servicio móvil introducido entre 2001 y 2006 explica una reducción de 10 a 16 % de la dispersión de… | `aker-2010-niger-moviles` (resumen de EconPapers (DOI…) | no |
| Reducción de la dispersión de precios de granos tras la telefonía móvil [alto] | 16 | % | Resumen de EconPapers: el servicio móvil introducido entre 2001 y 2006 explica una reducción de 10 a 16 % de la dispersión de… | `aker-2010-niger-moviles` (resumen de EconPapers (DOI…) | no |
| Efecto de los móviles | reducción drástica de la dispersión de precios y eliminación del desperdicio, sin… |  | Casi cumplimiento de la ley de un solo precio | `jensen-2007-kerala-moviles` (resumen) | no |

### Choques naturales, sanitarios, migratorios y comerciales · 34 valores

| Mecanismo | Valor | Unidad | Contexto | Fuente y ubicación | ¿Colombia? |
|---|---|---|---|---|---|
| Sismo del Viejo Caldas (23-nov-1979) | 27.9 | USD millones de pérdidas | 27 muertos, 262 heridos, 485 viviendas destruidas; Manizales fue el municipio más afectado; el Decreto 2901 del 26-nov-1979 creó… | `ern-colombia-2004-desastres` (Anexo 1.2, terremoto de Manizales/Pereira…) | sí |
| Pérdidas de eventos menores 1971-1980 | 0.6 | % del PIB (último año del período) | Cultivos y viviendas, DesInventar; USD 167,8 millones | `ern-colombia-2004-desastres` (Tabla 2.12) | sí |
| Pérdidas de eventos menores 1981-1990 | 1.47 | % del PIB | USD 592,1 millones | `ern-colombia-2004-desastres` (Tabla 2.12) | sí |
| Pérdidas de eventos menores 1991-2000 | 1.52 | % del PIB | USD 1.466,7 millones; en 1971-2000 el acumulado fue USD 2.226,7 millones (2,3 % del PIB) | `ern-colombia-2004-desastres` (Tabla 2.12) | sí |
| Pérdida de producción en 1999 | 0.19 | % del PIB nacional | COP 283.855 millones; la reconstrucción compensa el efecto en el PIB nacional | `cepal-1999-eje-cafetero` (p. 76) | sí |
| Recursos aprobados para la reconstrucción | 0.6 | % del PIB | COP 892.000 millones; efecto neto sobre el déficit 0,4 % del PIB (déficit 1998: 3,9 %) | `cepal-1999-eje-cafetero` (p. 77) | sí |
| Distribución de daños: hábitat | 44 | % de los daños | Infraestructura 38 %, servicios sociales y administración pública 11 %, sectores productivos 7 %; dentro de hábitat, vivienda es… | `cepal-bid-2012-ola-invernal` (Cap. III) | sí |
| Efecto en el crecimiento del PIB de 2010 | -0.12 | puntos porcentuales | 4,31 % observado frente a 4,43 % sin el desastre; agricultura y minería las más golpeadas | `cepal-bid-2012-ola-invernal` (Cap. IV, Gráfico IV.2) | sí |
| Efecto sobre el PIB potencial | -0.4 | puntos porcentuales | Destruye 0,56 % del acervo de capital productivo; la reconstrucción lo revierte (modelo EGC del DNP) | `cepal-bid-2012-ola-invernal` (Cap. IV) | sí |
| Efecto en la inflación anual | 0.1 | puntos porcentuales | Alimentos perecederos subieron 11 % en 2010; hortalizas 15,3 % | `cepal-bid-2012-ola-invernal` (Cap. IV) | sí |
| Costo del Registro Único de Damnificados | 23275 | millones de COP | Decreto 4830 de 2010; «no es estadística oficial» | `cepal-bid-2012-ola-invernal` (Nota 11, cap. II) | sí |
| Efecto de El Niño en el crecimiento del PIB, Colombia (Martin 2016) | -0.76 | puntos porcentuales | Estimación histórica, BID | `cepal-2026-informe-especial-3-nino` (Cuadro 2) | sí |
| Efecto en el PIB con El Niño moderado (Andrian et al. 2024) | -0.5 | puntos porcentuales | Proyección para 2024; BID | `cepal-2026-informe-especial-3-nino` (Cuadro 2) | sí |
| Efecto en el PIB con El Niño fuerte (Andrian et al. 2024) | -0.6 | puntos porcentuales | Ídem | `cepal-2026-informe-especial-3-nino` (Cuadro 2) | sí |
| Efecto en el PIB con El Niño extremo (Andrian et al. 2024) | -0.9 | puntos porcentuales | Evento extremo = aumento de 2,25 °C en el índice Niño 3.4 (definición de la CEPAL; en el original de Andrian y otros el escenario extraordinario es de +2,5 °C, que es el que usan los motores) | `cepal-2026-informe-especial-3-nino` (Cuadro 2 y nota 2) | sí |
| Efecto en la inflación, Colombia (Martin 2016) | 1.2 | puntos porcentuales | Aproximado | `cepal-2026-informe-especial-3-nino` (Cuadro 2) | sí |
| Efecto en la inflación con El Niño moderado / fuerte / extremo (Andrian et al. 2024) | 1.7 | puntos porcentuales (2,3 y 3,3 para fuerte y extremo) | Proyección para 2024 | `cepal-2026-informe-especial-3-nino` (Cuadro 2) | sí |
| Respuesta acumulada de la inflación de alimentos (Abril-Salcedo et al. 2020) | 7.3 | puntos porcentuales entre los meses 5 y 9 | Relación no lineal con la anomalía del Niño | `cepal-2026-informe-especial-3-nino` (Cuadro 2) | sí |
| Pérdida del PIB por El Niño 2015 (Melo León et al. 2020) | 0.59 | % del PIB | Reducción de 0,6 pp del crecimiento en 2015-2016 | `cepal-2026-informe-especial-3-nino` (Cuadro 2) | sí |
| Respuesta acumulada de la inflación de alimentos a un El Niño fuerte | 7.3 | puntos porcentuales (≈730 puntos básicos) | Entre 5 y 9 meses después del choque; modelo de transición suave y funciones de impulso-respuesta generalizadas; 8 episodios… | `abril-salcedo-2020-nino-alimentos` (Resumen (Crossref)) | sí |
| Deforestación en la Amazonia colombiana, 2018 | 138176 | hectáreas | Baja a 98.256 en 2019 y sube a 109.302 en 2020 | `unidir-2025-farc-nino-amazonia` (p. 5) | sí |
| Caída de la producción en Colombia durante la epidemia | 31 | % en promedio durante los años de epidemia (2008-2011)… | Centroamérica -16 % en 2013 frente a 2011-12 y -10 % en 2013-14 frente a 2012-13; causas: baja rentabilidad o alza de insumos, y… | `avelino-2015-roya` (resumen del artículo) | sí |
| R0 inicial | 2.2 | razón | Intervalo de confianza 1,4-3,9 | `li-2020-wuhan-r0` (Resumen, NEJM 2020) | no |
| Efecto de 1 pp más de inmigrantes sobre los salarios informales urbanos | -10 | puntos porcentuales | Del resumen visto en búsqueda; con el aumento de 0,2 pp de 2017, los salarios urbanos habrían caído 2 pp | `caruso-2021-venezuela-spillovers` (Resumen (no verificado en texto)) | sí |
| Efecto de +1 pp de oferta laboral por migración sobre el salario por hora | -0.4 | % | Mayor caída en hombres, baja calificación e informales | `penaloza-pacheco-2022-mercado-laboral` (Resumen) | sí |
| Efecto sobre el empleo de baja calificación | -0.1 | puntos porcentuales | Equivale a −0,18 % del empleo promedio | `penaloza-pacheco-2022-mercado-laboral` (Resumen) | sí |
| Efecto de +1 pp en la participación de inmigrantes sobre el ingreso laboral per cápita | -1.0 | % | Mismo efecto sobre el ingreso total | `lombardo-2021-cedlas-290-exodo-distribucion` (Figura 2, § 4) | sí |
| Efecto de +1 pp sobre el Gini | 0.002 | puntos del índice | ≈0,4 % del Gini de 2013; aumento medio departamental de 3 pp ⇒ +0,006 | `lombardo-2021-cedlas-290-exodo-distribucion` (§ 5) | sí |
| Efecto de +1 pp sobre la pobreza monetaria | 0.5 | puntos porcentuales | Pobreza extrema +0,2 pp; más de 200.000 pobres nuevos con +1 pp | `lombardo-2021-cedlas-290-exodo-distribucion` (Tabla 2) | sí |
| Efecto de la regularización sobre el empleo de colombianos | no significativo | n/a | Solo sube el empleo formal de los venezolanos | `ibanez-bahar-rozo-regularizacion` (VoxDev (resumen de Rozo)) | sí |
| Efecto de la regularización sobre el bienestar de los migrantes | aumentos en consumo, ingreso y salud | n/a | Compara llegados antes y después del corte de elegibilidad en más de 2.000 encuestas | `ibanez-bahar-rozo-regularizacion` (Ibáñez y otros (2022), resumen) | sí |
| Aumento de importaciones bajo contingentes arancelarios desde EE.UU. por el TLC | 580 | % | Solo bienes bajo contingentes arancelarios, en kilos: el comercio generado en 2012-2017 equivale en promedio a 580 % de las… | `rojas-contreras-2022-tlc-gravedad` (sección de resultados (análisis ex post)) | sí |

**Balance:** 225 valores estimados con datos colombianos, 13 con muestras regionales y 46 de otros países o de teoría.

### e.2 Parámetros que calcularon los agentes sobre los datos (no son literatura)

Sirven como valores iniciales o como contraste, nunca como «efecto medido»: son ajustes propios, sin revisión de pares. Los de la ronda de huecos (H1 a H8) solo tienen autoverificación.

| Cálculo | Valor | Unidad | Contexto | Ficha |
|---|---|---|---|---|
| Bass celular 1994-2019: p (innovación) | 0.0011 | por año | Estimación propia F17: mínimos cuadrados no lineales sobre suscripciones por 100 hab., n=26, RMSE 5,9, t0=1993; q/p… | `wdi-colombia-api` |
| Bass celular 1994-2019: q (imitación) | 0.456 | por año | Misma estimación | `wdi-colombia-api` |
| Bass celular 1994-2019: m (potencial) | 123.9 | suscripciones por 100 hab. | Entrenado solo hasta 2008 da m=109,8 y un error de 13 puntos fuera de muestra: m se identifica mal antes del punto de… | `wdi-colombia-api` |
| Bass celular 1994-2024 [p] | 0.0055 | por año | Ventana completa, RMSE 10,7: el rebrote 2021-2024 deforma el ajuste; preferir 1994-2019 | `wdi-colombia-api` |
| Bass celular 1994-2024 [q] | 0.249 | por año | Ventana completa, RMSE 10,7: el rebrote 2021-2024 deforma el ajuste; preferir 1994-2019 | `wdi-colombia-api` |
| Bass celular 1994-2024 [m] | 152.2 | suscripciones por 100 hab. | Ventana completa, RMSE 10,7: el rebrote 2021-2024 deforma el ajuste; preferir 1994-2019 | `wdi-colombia-api` |
| Bass internet 1994-2024 [p] | 0.0025 | por año | RMSE 2,1. Con ventana 1994-2019: p=0,0015, q=0,324, m=67,1 (RMSE 1,0). Entrenado hasta 2012: m=72,4 y error fuera de… | `wdi-colombia-api` |
| Bass internet 1994-2024 [q] | 0.258 | por año | RMSE 2,1. Con ventana 1994-2019: p=0,0015, q=0,324, m=67,1 (RMSE 1,0). Entrenado hasta 2012: m=72,4 y error fuera de… | `wdi-colombia-api` |
| Bass internet 1994-2024 [m] | 77.2 | % de población | RMSE 2,1. Con ventana 1994-2019: p=0,0015, q=0,324, m=67,1 (RMSE 1,0). Entrenado hasta 2012: m=72,4 y error fuera de… | `wdi-colombia-api` |
| Bass banda ancha fija 2000-2024 [p] | 0.0066 | por año | RMSE 0,53. Entrenado hasta 2012 da m=10,3 y falla fuera de muestra (4,6): la saturación sube cuando llega la fibra | `wdi-colombia-api` |
| Bass banda ancha fija 2000-2024 [q] | 0.271 | por año | RMSE 0,53. Entrenado hasta 2012 da m=10,3 y falla fuera de muestra (4,6): la saturación sube cuando llega la fibra | `wdi-colombia-api` |
| Bass banda ancha fija 2000-2024 [m] | 17.5 | suscripciones por 100 hab. | RMSE 0,53. Entrenado hasta 2012 da m=10,3 y falla fuera de muestra (4,6): la saturación sube cuando llega la fibra | `wdi-colombia-api` |
| ajuste de Bass a los usuarios de internet 1994-2024 (cálculo propio) | p = 0,004; q = 0,24; m = 78 % | por año; % de la población | RMSE de 2,1 puntos; pico de adopción hacia 2011; p muy bajo indica oferta limitada, q menor que el 0,38 genérico… | `wdi-colombia-api` |
| persistencia de la aprobación, AR(1) trimestral sin suavizar | 0.943 | coeficiente | 1993T4-2021T4 (n = 112). Mensual sin suavizar: 0,954. En 2015-2021 baja a 0,35 (trimestral, n = 27) y 0,67 (mensual)… | `ead-aprobacion-presidencial-colombia-1994-2018` |
| persistencia trimestral de la aprobación (AR(1) simple) | 0.94 | coeficiente | Estimación propia por mínimos cuadrados, sin controles, n = 99, Colombia 1994-2018. Sobrestima la persistencia porque… | `ead-aprobacion-presidencial-colombia-1994-2018` |
| Crecimiento anual de la PTF a precios nacionales (rtfpna), derivado por el agente | +0,70 (1955-1979); -0,78 (1979-2000); +0,02 (2000-2023) | % anual, tasa logarítmica | Cálculo propio a partir de la hoja Data; no es cifra publicada por PWT. Contrastar con Cárdenas (2001): +1,01 y -0,95… | `pwt-11-0` |
| Elasticidad pobreza extrema ingreso medio 2002-2005 | -3.99 | elasticidad de arco (Δln tasa de pobreza / Δln… | CÁLCULO PROPIO con la serie PIP, tramo comparable 2002-2005 (extremos del tramo) | `f13-pip-colombia-pobreza-ingreso` |
| Elasticidad pobreza extrema ingreso medio 2008-2011 | -3.03 | elasticidad de arco (Δln tasa de pobreza / Δln… | CÁLCULO PROPIO, tramo 2008-2011 | `f13-pip-colombia-pobreza-ingreso` |
| Elasticidad pobreza extrema ingreso medio 2012-2024 | -1.63 | elasticidad de arco (Δln tasa de pobreza / Δln… | CÁLCULO PROPIO, tramo 2012-2024; el Gini pasó de 0,536 a 0,544 | `f13-pip-colombia-pobreza-ingreso` |
| Elasticidad pobreza moderada ingreso medio | -0.94, -1.03, -0.91 | elasticidad de arco (línea 8,30) en los tramos… | CÁLCULO PROPIO; la elasticidad cae con la línea y con el nivel de pobreza | `f13-pip-colombia-pobreza-ingreso` |
| persistencia anual de la protesta, AR(1) sobre log de luchas, 1976-2016 (cálculo del… | ρ ≈ 0,86 (error estándar 0,09); 0,88 para 1991-2016; 0,37 para… | coeficiente adimensional | indicativo: mezcla persistencia con tendencia (la serie crece), por lo que sobrestima ρ; sin tendencia ni controles | `diaz-pabon-protesta-conflicto-replicacion` |
| Inflexibilidad sobre gasto primario (derivada) | 2019: 88.2; 2020: 88.7; 2021: 85.9; 2022: 85.0; 2023: 84.7; 2024… | % del gasto primario del GNC | Derivación propia de hueco-1: (inflexibilidad total - intereses) / (100 - intereses), con los valores de este mismo… | `h1-carf-analisis-pgn-2027` |
| razón de Gamson media (cuota ministerial entre cuota de curules, partidos con ministro)… | 1.56 | razón | 1,56 con 10 de 13 ministros liberales (76,9 %; los otros 3 sin partido) frente a 49,2 % de la Cámara. Otros años: 1994… | `h2-bittencourt-2025-gabinetes-y-parlamentos-america-latina` |
| Condenados sobre procesados del núcleo de corrupción, por año de creación | 2010: 10.5; 2011: 8.7; 2012: 7.2; 2013: 10.6; 2014: 12.1; 2015: 9.9… | % de los procesados de la cohorte | Curva de maduración: en las cohortes de 2014 a 2017 el 10,9 % de los procesados ya está condenado; la cohorte de 2021… | `fgn-procesados-v3` |
| Homicidio (art. 103): condenados sobre procesados, cohortes 2010-2018 | minimo: 36.0; maximo: 39.6 | % de los procesados de la cohorte | Total 2010-2026 con agravantes: 220.535 procesados, 67.677 condenados y 10.761 absueltos (86,3 % de las decisiones de… | `fgn-procesados-v3` |
| Salto de sensor en cabeceras con suma 3×3 de DN entre 20 y 60 | 0.44 | razón mediana 2014 / 2013 (n = 171) | Controles: 1,03 en 2012-2013 y 1,00 en 2014-2015. 1.122 cabeceras de DIVIPOLA, suma de DN sin umbral en una ventana de… | `h4-li-2020-ntl-armonizada-dmsp-viirs-1992-2024` |
| Salto de sensor en cabeceras con suma 3×3 de DN entre 60 y 150 | 0.5 | razón mediana 2014 / 2013 (n = 479) | Controles: 1,00 en 2012-2013 y 1,08 en 2014-2015 | `h4-li-2020-ntl-armonizada-dmsp-viirs-1992-2024` |
| Salto de sensor en cabeceras con suma 3×3 de DN entre 150 y 400 | 0.78 | razón mediana 2014 / 2013 (n = 268) | Controles: 1,04 y 1,03 | `h4-li-2020-ntl-armonizada-dmsp-viirs-1992-2024` |
| Salto de sensor en cabeceras con suma 3×3 de DN mayor que 400 (ciudades grandes) | 1.0 | razón mediana 2014 / 2013 (n = 121) | Controles: 1,02 y 1,00. Las ventanas urbanas de Bogotá, Medellín, Cali, Barranquilla, Bucaramanga y Cúcuta cambian… | `h4-li-2020-ntl-armonizada-dmsp-viirs-1992-2024` |
| R² de log(valor agregado municipal) sobre log(1 + luz de la cabecera) | 0,44 (2013), 0,55 (2014) | R² entre 1.121 municipios | Pendiente 0,64 en 2013 y 0,71 en 2014; con umbral DN > 7, R² 0,44 y 0,47 y pendiente 0,41 y 0,37. La relación… | `h4-li-2020-ntl-armonizada-dmsp-viirs-1992-2024` |
| Pendiente de la lluvia de diciembre sobre el ONI de nov-ene, Riohacha | -61.1 | % de la media por °C del ONI (1981-2025, n = 45) | Correlación −0,38. Es el caso más sensible de diez sitios; la media de diciembre es de 26 mm | `h4-chirps-v3-latam-mensual-1981-2026` |
| Pendiente de la lluvia de diciembre sobre el ONI, Barranquilla y Cúcuta | −28,7 y −23,6 | % por °C (correlación −0,24 y −0,45) | Caribe y frontera oriental: El Niño seca, La Niña moja | `h4-chirps-v3-latam-mensual-1981-2026` |
| Pendiente de la lluvia de diciembre sobre el ONI, Medellín y Bogotá | −17,7 y −16,8 | % por °C (correlación −0,54 y −0,38) | Andes | `h4-chirps-v3-latam-mensual-1981-2026` |
| Pendiente de la lluvia de diciembre sobre el ONI, Leticia | 5.0 | % por °C (correlación +0,21) | Amazonia: el signo es contrario al de los Andes y el Caribe; con n = 45 solo /r/ mayor que 0,29 es significativo al 5… | `h4-chirps-v3-latam-mensual-1981-2026` |
| Salto de Plan Colombia, FY2000 frente a FY1999 (militar más policial-antinarcótica… | 3.2 | razón | 315,9 → 1.026,0 millones de USD corrientes; la de FY1999 frente a FY1998 es 2,8 (111,6 → 315,9); la de FY1997 frente a… | `h5-serie-derivada-ayuda-colombia-por-grupo` |
| Persistencia AR(1) de ln(ayuda militar más policial), exploratorio | 0.71 | coeficiente | obligaciones 1990-2025 (n = 35; e.e. 0,12; semivida cerca de 2 años); con la serie mixta 0,80 (e.e. 0,10); con… | `h5-serie-derivada-ayuda-colombia-por-grupo` |
| Media por régimen de calificación: las tres agencias con grado de inversión, ene-1998 a… | 528 | pb | Mediana 524; p10 290; p90 766; n = 418 días. Régimen previo a la pérdida del grado de Moody's (11-ago-1999); coincide… | `h7-bcrp-embig-colombia-diario-pd04715xd` |
| Media sin grado de inversión en ninguna agencia, 17-mar-2000 a 15-mar-2011 | 392 | pb | Mediana 359; p10 165; p90 686; n = 2.868. Solo 2000-2007: media 443; 2010-ene a 2011-mar: media 182. | `h7-bcrp-embig-colombia-diario-pd04715xd` |
| Media con las tres agencias en grado de inversión, 22-jun-2011 a 18-may-2021 | 202 | pb | Mediana 190; p10 143; p90 280; n = 2.585. | `h7-bcrp-embig-colombia-diario-pd04715xd` |
| Media desde que S&P pierde el grado (19-may-2021) hasta 3-sep-2026; solo Moody's lo… | 323 | pb | Mediana 319; p10 248; p90 403; n = 1.382. Confunde la pérdida del grado con el paro nacional de 2021, la retirada de la… | `h7-bcrp-embig-colombia-diario-pd04715xd` |
| Cambio del spread alrededor de rebajas de calificación frente a América Latina, a 1 día… | +9,9 pb en promedio (9 rebajas; signo esperado en 7 de 9) | pb | Diferencia entre el cambio de Colombia y el de EMBIG América Latina (PD04708XD) entre el día anterior y el siguiente. A… | `h7-bcrp-embig-colombia-diario-pd04715xd` |
| Cambio del spread alrededor de alzas de calificación frente a América Latina, a 1 día… | -5,3 pb en promedio (7 alzas; signo esperado en 7 de 7) | pb | A 5 y 20 días: -2,4 y -4,7 pb, con el signo esperado en 3 y 4 de 7. | `h7-bcrp-embig-colombia-diario-pd04715xd` |
| Sensibilidad del cambio diario del spread al cambio diario del rendimiento del Tesoro a… | -61.7 | pb por punto porcentual | Error estándar Newey-West 3,3; R2 0,117; n = 7.319 (1998-2026). Subperiodos: -83,6 (1998-2005), -66,6 (2006-2019)… | `h7-bcrp-embig-colombia-diario-pd04715xd` |
| Persistencia: AR(1) diario del logaritmo del spread | 0.9983 | coeficiente | Vida media de unos 416 días hábiles. Desviación estándar del cambio diario: 15,4 pb (1998-2005), 7,9 (2006-2019), 8,0… | `h7-bcrp-embig-colombia-diario-pd04715xd` |
| AR(1) mensual del logaritmo del spread | 0.945 | coeficiente | Error Newey-West 0,021; desviación del residuo 0,112; n = 241; 2006-2026. | `h7-bcrp-embig-colombia-mensual-pn01133xm` |
| Efecto de un punto de VIX sobre el spread de Colombia en cambios trimestrales, con el… | 7.96 | pb por punto de VIX | Error Newey-West 1,04; R2 0,44; n = 112 trimestres (1998-2026). 2006-2026: 6,46 (error 1,05), R2 0,64. Asociación, no… | `h7-fred-vixcls-indice-volatilidad-cboe` |
| AR(1) trimestral de la tasa de fondos federales, 1990-2026 | 0.964 | coeficiente | Error Newey-West 0,018; desviación del residuo 0,44 pp por trimestre; media 2,89 %. El motor usa rho = 0,92, sigma =… | `h7-fred-fedfunds-dff-tasa-efectiva-fondos-federales` |
| AR(1) trimestral del rendimiento del Tesoro a 5 años, 1990-2026 | 0.963 | coeficiente | Desviación del residuo 0,42 pp; media 3,77 %. 2000-2026: rho 0,940, sigma 0,38 pp, media 2,81 %. Rendimiento a 10 años… | `h7-fred-gs5-gs10-rendimiento-tesoro-mensual` |
| Razón entre la diócesis más y menos dotada de sacerdotes por habitante, 1980 | 7.1 | veces | Santa Rosa de Osos 3,56 por 10.000 frente a Montería 0,50; también Medellín 3,49, Sonsón-Rionegro 3,43 y Jericó 3,30… | `h8-catholic-hierarchy-estadisticas-por-diocesis` |
| Persistencia del patrón regional: correlación de sacerdotes por habitante entre 1980 y… | 0.754 | coeficiente de correlación | 0,844 entre 1990 y 2000; para parroquias por habitante 0,755 y 0,841 | `h8-catholic-hierarchy-estadisticas-por-diocesis` |
| Error de interpolar 1980 con 1976 y 1990 (sacerdotes por habitante), mediana del error… | 11.3 | % | 49 diócesis con las tres fechas; para parroquias por habitante 8,2 %; para 1990 con 1980 y 1999 los errores son 15,6 %… | `h8-catholic-hierarchy-estadisticas-por-diocesis` |

## f. La base de alianzas

`datos/alianzas_documentadas.json` trae **80 hechos distintos** de alianza o ruptura entre 1956 y 2026: 23 salen de unir un registro de cada archivo (o tres, en el acuerdo de 2016 y en la parapolítica agregada), 24 son solo de F12A y 33 solo de F12B. Cada hecho conserva su formato (actores tipados, objetivo, contraprestación, resultado, ruptura, nivel, evidencia, fuente y verificación) y suma `origen`, `ids_unidos`, `otras_fuentes` y, si las fichas no coincidían en la evidencia, `nota_union`. El respaldo de los delitos quedó en un solo campo, `respaldo_delito`: el de F12A se conserva y el `regla_delitos` de F12B se tradujo (`marcada` pasó a `sin_fallo_ni_informe_oficial`).

**Por tipo y década de inicio:**

| Tipo | 1950s | 1960s | 1970s | 1980s | 1990s | 2000s | 2010s | 2020s | Total | Nacional / regional / municipal |
|---|---|---|---|---|---|---|---|---|---|---|
| armado-política | — | 1 | — | 9 | 11 | 10 | 1 | 2 | 34 | 19 / 13 / 2 |
| territorial | — | — | — | 1 | 1 | 4 | — | 3 | 9 | 0 / 5 / 4 |
| electoral | 1 | — | 1 | — | 3 | 1 | — | 3 | 9 | 8 / 1 / 0 |
| legislativa | 1 | — | — | — | 2 | 3 | 2 | 2 | 10 | 10 / 0 / 0 |
| económico-política | — | 1 | 1 | — | 5 | 1 | 1 | 1 | 10 | 9 / 1 / 0 |
| social-política | — | — | — | — | — | — | 4 | — | 4 | 4 / 0 / 0 |
| mediática | — | — | — | — | 1 | — | 1 | — | 2 | 2 / 0 / 0 |
| religioso-política | — | — | — | — | — | — | 2 | — | 2 | 2 / 0 / 0 |
| **Total** | 2 | 2 | 2 | 10 | 23 | 19 | 11 | 11 | **80** | 54 / 20 / 6 |

**Por evidencia:** informe oficial 25; fallo 24; estudio 22; prensa verificada 9.

**Respaldo del delito** (solo cuenta para hechos ilícitos): no aplica 42; fallo 12; informe oficial 8; fallo citado en la consultoría de la CEV 8; sin fallo ni informe oficial 5; informe oficial parcial 2; fallo citado en un estudio 1; fallo citado en prensa 1; fallo parcial 1. Los 5 «sin fallo ni informe oficial» no deben entrar al motor como hecho judicial.

**Actores (hechos en que aparece cada tipo):** gobierno 59; armado paramilitar 36; partido 34; Congreso 23; fuerza pública 17; gremio 15; armado guerrillero 14; movimiento 12; narcotráfico 9; empresa 8; sindicato 6; externo 5; iglesias 4; medios 2.

**Pares de actores más frecuentes:** gobierno con partido 25; armado paramilitar con gobierno 25; Congreso con gobierno 20; armado paramilitar con fuerza pública 15; armado paramilitar con partido 14; Congreso con partido 11; gobierno con gremio 11; gobierno con movimiento 11.

**Ejemplos por tipo** (id · años · nivel · evidencia):

- Armado-política: `autodefensas-legales-decreto-3398-1965` · 1965-1989 · nacional · fallo; `convivir-1994-1997` · 1994-1997 · nacional · fallo; `pacto-de-ralito-2001` · 2001-2015 · nacional · fallo; `parapolitica-88-sentencias-aforados-2006-2022` · 1998-2022 · nacional · fallo; `acuerdo-final-farc-curules-2018-2026` · 2012-2026 · nacional · informe oficial.
- Territorial: `pacto-granadazo-tierralta-2000` · 2000-2011 · municipal · fallo; `alcaldes-ligados-a-paramilitares-1988-2015` · 1988-2015 · municipal · estudio; `citrep-paz-2022-2026` · 2022-2026 · regional · informe oficial.
- Electoral: `benidorm-sitges-plebiscito-1957` · 1956-1957 · nacional · estudio; `voto-en-zonas-paramilitares-elecciones-1994-2006` · 1994-2006 · nacional · estudio; `consultas-interpartidistas-2026` · 2026-2026 · nacional · informe oficial.
- Legislativa: `frente-nacional-1958-1974` · 1958-1974 · nacional · estudio; `constituyente-acuerdo-politico-1990` · 1990-1991 · nacional · estudio; `estatuto-oposicion-2018` · 2018-abierta · nacional · informe oficial.
- Económico-política: `pacto-internacional-cafe-1962-1989` · 1962-1989 · nacional · estudio; `comision-permanente-concertacion-1996` · 1996-abierta · nacional · informe oficial; `chiquita-banadex-auc-uraba-santa-marta-1997` · 1997-2004 · regional · fallo.
- Social-política: `paro-agrario-2013` · 2013-2014 · nacional · prensa verificada; `cumbre-agraria-2014` · 2014-2016 · nacional · informe oficial; `paro-nacional-2021` · 2019-2021 · nacional · informe oficial.
- Mediática: `television-privada-ley-335-1996` · 1996-1998 · nacional · informe oficial; `medios-concentracion-propiedad-2017` · 2010-abierta · nacional · estudio.
- Religioso-política: `plebiscito-2016-no-iglesias` · 2016-2016 · nacional · estudio; `mira-colombia-justa-libres-2018` · 2018-2026 · nacional · prensa verificada.

**Lo que la base no dice y hay que cuidar:**

- **Sesgo hacia lo que llegó a un juez.** De los hechos con respaldo de fallo, 20 involucran a paramilitares y 1 a guerrillas. La falta de fallo no prueba que el hecho no ocurrió; el simétrico político–armado insurgente debe mostrarse como hueco, no como cero.
- **Pocos hechos recientes.** 19 empiezan en 2013 o después; 11 siguen abiertos (entre ellos los procesos de la JEP, las mesas de paz desde 2022 y dos contratos gremiales) y 3 son de las elecciones de 2026, que no validan nada. Con menos de 8 familias en 2013-2025, la prueba en el tiempo de M8 no se puede hacer (sección 2.5 de la arquitectura).
- **Medios e iglesias casi no aparecen** (2 y 4 hechos). La sociedad civil aparece como movimiento en 12 hechos, varios de prensa.
- **Mezcla de clases.** El campo `tipo_alianza` todavía mezcla colusión ilícita, negociación legal de paz, coalición y concertación. Separar esas cuatro clases es la ola 2c de la arquitectura; esta unión no lo hace.
- **«Fallo» no siempre es un fallo sobre el hecho.** En `paz-total-ley-2272-2022` el fallo es el control de constitucionalidad de la ley; en `convenio-politico-debate-electoral-magdalena-2001`, `pacto-de-casanare-acc-alcaldias-2003` y `pacto-el-dificil-magdalena-2003` F12B decía «fallo» y la verificación de F12A no lo halló sobre el hecho, así que quedó «estudio» (ver `nota_union`).
- **Nombres.** Varios registros nombran gobiernos o personas. Antes de que un hecho entre al modelo pasa por la capa de anonimización (rol y periodo) que fija la arquitectura.

## g. Huecos y lo que implican para el diseño

### g.1 Los huecos que mandan

| Hueco | Qué falta | Qué implica para el diseño |
|---|---|---|
| **La fuga no se mide** | Ningún estudio colombiano da una tasa de fuga o de ejecución real; solo hay riesgo (ITEP, INTEGRA), percepción (WGI) y sanciones con subregistro (SIRI, multas de SECOP, hallazgos de la Auditoría General). Lo nuevo de H3 mide la detección, no la fuga: 136.632 procesos por corrupción desde 2010, con 84,5 % en indagación y 10,9 % de los procesados condenados en las cohortes maduras; no hay denominador de hechos ni llave al contrato o a la entidad. | M3 se queda con el embudo contable y la fuga como cota con su rango; la atribución a la corrupción sale en calidad baja. El embudo judicial calibra la probabilidad de detección y sanción de M6, no el tamaño de la fuga. La ola 2a debe buscar adiciones y suspensiones de SECOP II y hallazgos fiscales como medición independiente. |
| **Lo municipal de 1970-1987** | Solo hay eventos del CNMH (con subregistro), defunciones del DANE desde 1979, ejecuciones desde 1984, el panel de Ahmed y otros desde 1980, votos de concejo desde 1984 (Ortega Poveda), censos de 1973 y 1985 por IPUMS (geografía gruesa) y, desde 1976, sacerdotes y parroquias por diócesis. La población municipal empieza en 1985 (la de 1973-1984 hay que interpolarla), la lluvia en 1981 y las luces en 1992. | M4 municipal empieza en 1988 (paquetes de réplica) o en 1993 (CEDE); antes, solo nacional y departamental, como decidió la arquitectura (D6). Las tasas municipales de 1973-1984, si se usan, llevan la marca de interpoladas. |
| **Presencia armada contradictoria y fuerza sin territorio** | Siete bases de presencia coinciden poco (Jaccard de 0,287 agregado y 0,144 por grupo); en 2002 la fracción de municipios con guerrilla va de 18 % a 61 % según la base. El tamaño de los armados (H6) solo existe como estimaciones de prensa que se contradicen (el ELN de 2020 va de 2.450 a 5.400), sin ninguna de las FARC entre 1986 y 2001, y los registros administrativos doblan a la prensa; no hay efectivos del Estado ni de los armados por municipio, ni serie de la Policía. | El control queda latente, con tasas de registro por fuente y periodo con previo fuerte; cada prueba se hace contra una fuente que no entró a la estimación. El tamaño entra como banda, nunca como punto, y la contienda de Tullock o Hirshleifer de M4 necesita un supuesto de reparto territorial declarado. |
| **2006-2024 municipal sin panel armado** | Los paquetes abiertos llegan a 2005 (Ch y otros, a 2013); el panel del CEDE va por solicitud; hay que juntar CNMH, SIMCI, UCDP, RUV, Policía, resultados electorales del CEDE, FUT y CHIP, que registran distinto. H6 suma los choques entre armados con departamento (UCDP GED) y las desmovilizaciones del ELN con municipio (MinDefensa, desde 2002). | Se mantiene el control de datos de la semana 4: sin panel, M4 se queda en 33 departamentos con 2 o 3 estados. Las alertas de la Defensoría solo existen para 2017-2026: sirven para validar 2017-2024, no para inferir zonas en 1993-2012. |
| **Aprobación después de 2021** | La EAD 3.0 llega a 2021 (mensual y trimestral desde 1993); después solo hay dos anclas de LAPOP (2021 y 2023, en otra escala). Invamer se interrumpió en agosto de 2025 y Morning Consult es de pago. El «18 %» del patrón 29 no sale de ninguna serie: el mínimo de 2021 es 25,7 % (mayo). | La ecuación de aprobación de M5 se estima con la EAD de 1993-2014 y se prueba en 2015-2021, con los paros de 2019 y 2021 y la COVID (caídas de 6,8 y 13,7 puntos y un salto de 18,3); 2022-2026 queda sin validar, salvo el nivel con LAPOP. Hay que corregir el patrón 29. |
| **La «mermelada» y la coalición legislativa** | Los gabinetes por partido ya tienen fuente (PresCab 1958-2018, WhoGov 1966-2025), pero «sin partido» pesa 52 % a 76 % de los ministros en 2003-2010 y desde 2018; las declaraciones de gobierno u oposición ante el CNE (Ley 1909) no se abrieron; ninguna fuente abierta atribuye proyectos o recursos a congresistas. | La favorabilidad de T06 se calcula con la regla de curules de los partidos con ministro, no a mano, y cambia cuatro filas de T06 (los gobiernos de 1982-1986, 1998-2002, 2010-2014 y 2018-2022). El costo de las cuotas en la ejecución sigue como supuesto con rango; lo que se mide es el reparto (razón de Gamson). |
| **Opinión antes de 1996** | Ninguna encuesta de opinión abierta anterior a 1996 (Latinobarómetro empieza en 1996; BARCAS y WVS en 1997-1998). Solo V-Dem, censos y estadísticas vitales. | Confianza, legitimidad y normas de M6 son estados latentes en 1970-1995, con previos y sin validación propia. |
| **Medios y religión sin territorio** | No hay medios por municipio antes de 2026, ni afiliación religiosa municipal; la propiedad de medios llega a 2017 y la base de agresiones de la FLIP no está en línea. La Iglesia católica ya tiene sacerdotes y parroquias por diócesis desde 1950 (H8), pero sin lista de municipios por diócesis y año, y no hay nada equivalente para las iglesias no católicas. | Medios y religión entran a M7 como series nacionales (y departamentales donde haya encuesta); la dotación de la Iglesia entra como estructura lenta por diócesis, repartida a los municipios por población; como actores de M8 solo exploran, sin cifras. |
| **Contrabando, lavado y rentas por grupo** | Sin serie ni estimación pública verificada; las rentas de cada grupo armado no existen como dato. | El módulo ilegal se reduce a coca y oro; las rentas por grupo son contabilidad con supuestos, no hallazgos. |
| **Choques del 5-dic sin efecto colombiano** | Tecnología, migración, clima, desastres y epidemias tienen buenas series pero casi ningún efecto medido en Colombia sobre política, violencia o recaudo; los p y q de Bass solo tienen ajustes propios. Con CHIRPS (H4) ya se puede repartir El Niño y La Niña por municipio. | Cada choque mueve su serie; su efecto entra como intervalo ancho y marcado (regla 5 de la arquitectura), salvo las excepciones con estudio (ayuda militar de EE. UU., precios y conflicto, migración y salarios). La matriz choque × motor está en `docs/CHOQUES-MOTOR.md`. |
| **EMBI antes de 1998 y el mercado de deuda del motor** | El EMBIG de Colombia ya está de 1998 a 2026 (BCRP, diario) y la tasa de la Reserva Federal desde 1954 (FRED), pero no hay EMBI abierto de 1993-1997 ni spread corporativo colombiano (el «spreadPass» del motor). Contra el motor (H7): el término de la tasa de EE. UU. en el riesgo percibido tiene el signo contrario al observado (−62 pb por punto en cambios diarios); el AR(1) de la tasa es menos persistente que el real (0,92 frente a 0,964), y el tope de 4.000 pb es 3,7 veces el máximo observado. | El spread de M2 y M9 se calibra con 1998-2026; para 1970-1997, solo con las calificaciones desde 1993 y los incumplimientos de Reinhart y Rogoff. En el juego de parámetros aparte, probar el coeficiente de la tasa en cero con rango amplio y un factor de aversión al riesgo global (VIX), y usar la trayectoria observada de la tasa en la prueba de re-anclaje. |
| **Mapa base y municipios padre-hijo** | La población municipal ya está de 1985 a 2042 (H4), con 90 códigos en cero antes de existir el municipio y el quiebre de Riosucio en 2024. Faltan la tabla de municipios padre-hijo (no existe en abierto) y los polígonos históricos: geoBoundaries tiene un solo corte (2020) y sin código DANE. | Hay que armar la tabla de equivalencias en E0 antes de calcular tasas en los 90 municipios nuevos y en sus padres; la red de vecindad usa los límites de 2020 o de 2024. |
| **Rigidez antes de 2019 y evasión fuera de 2005-2019** | La rigidez por componente del CARF empieza en 2019; antes solo hay tres puntos del Banco Mundial con otra definición (68 % en 1990, 80 % en 2000 y 91 % en 2003-2006), porque el Marco Fiscal de Mediano Plazo y los anexos del PGN siguen bloqueados. La evasión de la DIAN cubre el IVA en 2005-2012 y 2015-2019 y la renta de sociedades en 2007-2012 y 2015-2019. Para 2024-2025 hay cuatro cifras oficiales de rigidez (83 %, 86,4 %, 89,6 % y 90,6 %), y la de 86,4 %, del MFMP, no se pudo abrir. | El patrón 8 no se sella con el 86,4 %: se reescribe con la definición del CARF (gasto total con intereses, 90,6 % en 2024). La rigidez de 2000-2018 se reconstruye con el PTE y se acepta si da de 87 % a 91 % en 2019-2025; la evasión se calibra con 2005-2012 y se valida con 2015-2019. |
| **Luces: corte de sensor en 2013-2014** | La serie armonizada conserva las ciudades, pero deja los pueblos de brillo medio en 0,44 a 0,50 de su nivel de 2013, y 187 de 1.122 cabeceras pasan de tener luz a no tenerla; la relación con el valor agregado municipal cambia (R² de 0,44 a 0,55). La alternativa (Chen y otros, 1992-2025) no se pudo probar: cada año pesa más de 50 MB. | Tratar 2013-2014 como cambio de sensor, con una corrección por tramo de brillo estimada contra el valor agregado municipal a ambos lados; probar Chen y otros antes de elegir la serie de la bóveda. |
| **Ayuda de EE. UU.: obligaciones frente a desembolsos** | La serie anual por cuenta de 1946-2026 ya está (H5), pero antes de 2001 solo hay obligaciones, que se corren de un año a otro; el crecimiento de 92 % anual de la ayuda en el estudio de Dube y Naidu no se reproduce (da 72 %), y no hay reparto municipal de la ayuda. | M1 usa la señal suave (asignado o desembolso) donde exista, y el patrón 24 se prueba con tres versiones de la serie (obligaciones, mixta y asignado). El agregado de Colombia (330 KB) hay que copiarlo ya al repositorio: la copia en S3 es de un contratista y USAID cerró. |

### g.2 Módulos que conviene simplificar

- **M2 y M9 Nación y zoom.** El spread se ancla en el EMBIG de 1998-2026 y en las calificaciones desde 1993; la tasa mundial de las pruebas de re-anclaje es la observada (fondos federales o Tesoro a 5 años), no el AR(1); la rigidez, con la serie del CARF y su definición escrita.
- **M3 Estado por dentro.** Embudo contable desde 2000 en la nación y desde 1984 en los municipios; la fuga como cota; PPI solo después de leer sus ecuaciones y pasar la prueba de recuperación. Para 1970-1999, solo agregados nacionales. El embudo judicial (2010-2026) calibra la detección, no la fuga.
- **M4 Territorio.** Empezar con 33 departamentos y 3 estados; el municipal solo desde 1988-1993, solo si pasa el control de la semana 4 y con la población de 1985-2042 como denominador. La tierra entra como estado lento con dos fotos (2014 y 2019) y el Gini nacional; el módulo ilegal, como coca y oro; el tamaño de los armados, como banda nacional por grupo.
- **M5 Política.** Elecciones con el CEDE; aprobación con la EAD (1993-2021); gabinetes con PresCab y WhoGov; protesta con CINEP hasta 2019 y ACLED desde 2018. Sin votaciones nominales antes de 2017, la disciplina de bancada no se modela.
- **M6 Normas y confianza.** Nacional y regional, anclado en Latinobarómetro, LAPOP, BARCAS y ECP desde 1996-2007; antes, latente. La evasión se calibra con la serie de la DIAN (2005-2012) y se valida con 2015-2019; los ítems de Latinobarómetro (11 oleadas) dan el lado de la opinión.
- **M7 Tendencias.** Series exógenas con escenarios; Bass solo para internet y celular (ajustes propios, nacionales); la Iglesia, como estructura lenta por diócesis; sin dinámica de opinión entre agentes.
- **M8 Alianzas.** Semáforo; multiplicador solo para el tipo político–armado contrainsurgente; la coalición de gobierno y la rivalidad entre armados se calibran con los gabinetes y con la UCDP. Medios, iglesias y sociedad civil, solo exploración.

### g.3 Supuestos que quedarán sin validar

- El tamaño de la fuga y su reparto entre fuga privada, política y armada.
- El costo en ejecución de las cuotas con que se compra la coalición: el reparto ya se mide, la pérdida de eficiencia no.
- Los pesos de la utilidad de las alianzas y cualquier alianza de medios, iglesias o sociedad civil.
- El control territorial municipal de 1970-1987, la equivalencia entre las siete bases de presencia armada y el reparto de la fuerza de los armados por municipio.
- La confianza, la legitimidad y las normas de 1970-1995.
- El efecto de la confianza en el crecimiento (Algan y Cahuc, peldaño 3) y de las redes sociales y el celular en la protesta (Enikolopov y otros; Manacorda y Tesei; peldaño 3).
- El efecto de la factura electrónica en el recaudo (solo hay evidencia de otros países, de +4 % a +25 % del recaudo de IVA, que resume el CARF) y de los garantes, el FMI, la OCDE, China y las calificadoras.
- Las tasas de falso positivo y falso negativo de la detección judicial: ya hay cotas (69,2 % de cifra oculta en los delitos con víctima, 53 % de archivos por no poder identificar al autor o a la víctima, 22,2 % de absoluciones entre las decisiones de fondo por corrupción), pero no el falso positivo de la condena.
- La aprobación presidencial de 2022-2026 y su respuesta a choques recientes.
- Los umbrales de movilización (Granovetter) y el contagio complejo para Colombia: solo hay anclas internacionales y una persistencia indicativa de la protesta (ρ ≈ 0,86).
- La función de daño de los desastres fuera de los cinco eventos y La Niña 2010-2011 que tienen valoración.
- El efecto de la migración venezolana sobre la violencia y el recaudo municipal.
- La relación entre luces y actividad en los pueblos a través del corte de sensor de 2013-2014.
- La disuasión de la justicia en Colombia: las anclas de auditoría y castigo son de Indonesia y Brasil.

## h. Plan de ingesta

Orden pensado para las etapas de la arquitectura: primero lo que piden E0 y E1 (series nacionales, embudo contable y territorio por departamento), después lo municipal y lo que exige registro. Los tamaños salen de las verificaciones; «filas» es el conteo que dio la API. Todo se descarga fuera del repositorio y en el repositorio solo entran los archivos procesados y su procedencia.

### h.1 Paso 0 · Base común (semana 1)

| Qué | Fuente o id | Tamaño | Acceso | Nota |
|---|---|---|---|---|
| Códigos y polígonos de municipio | `dane-divipola-municipios`, `h4-geoboundaries-col-adm2`, `h4-ocha-cod-ab-col` | 1.122 filas; el geojson de geoBoundaries pesa 210 MB | abierto | DIVIPOLA solo trae el corte de 2024, y geoBoundaries, un corte de 2020 sin código DANE (cruzar por geometría); la tabla de equivalencias a los límites de 1993 hay que armarla (no existe en abierto) |
| Población municipal | `f16-dane-proyecciones-poblacion-municipal-1985-1994`, `h4-dane-proyecciones-poblacion-municipal-1995-2004`, `h4-dane-proyecciones-poblacion-municipal-2005-2017-vp`, `h4-dane-proyecciones-poblacion-municipal-2018-2042-pped` | 41 MB el de 1985-1994; 1,2, 1,6 y 3,9 MB los otros | abierto | Encadenar por código: el código y el nombre cambian de columna y el encabezado empieza en la fila 12, 12 u 8; 90 códigos valen 0 antes de existir el municipio; Riosucio se parte en 2024 (Bajirá). 1973-1984 hay que interpolarlo |
| Cliente de datos.gov.co | `f15-datos-gov-co-socrata-api` | por consulta | abierto, sin token | API SODA; escapar el signo $ en bash; algunas fechas vienen DD/MM/AAAA; el RUV apila cortes mensuales |
| Catálogo de microdatos del DANE | `f15-dane-anda-nada-api` | metadatos | abierto | 582 estudios con descarga sin registro; los censos de 1973 y 1985 no tienen microdatos |
| API de series | `wdi-colombia-api`, `ilostat-colombia-api`, `f02-fmi-public-finances-modern-history-colombia`, `f15-banrep-suameca-api-rest`, `h7-bcrpdata-api-metadatos-condiciones`, `h7-fred-fedfunds-dff-tasa-efectiva-fondos-federales` | pequeñas | abierto | WDI, ILOSTAT, FMI (datamapper), Banco de la República (REST, sin documentar), BCRP (JSON con tipo text/html) y FRED (curl sin User-Agent de navegador) |

### h.2 Pasos 1 a 6 · Descarga y procesamiento por motor

| Paso | Motor | Fuente (id) | Tamaño aproximado | Acceso | Periodicidad de los datos |
|---|---|---|---|---|---|
| 1 | M1, M2 | `dane-cn-retropolacion-base-2015`, `dane-cn-anuales-base-2015`, `f16-dane-cuentas-nacionales-base-1975-1965-1995`, `dane-cn-base-1994` | 0,3 a 4,6 MB por archivo | abierto | anual |
| 1 | M2 | `pwt-11-0`, `f16-maddison-project-2023-colombia`, `ggdc-10-sector-2014`, `ggdc-etd-2023` | 5,8 MB y menos | abierto | anual; PWT y Maddison se revisan cada pocos años |
| 1 | M2 | `f02-junguito-rincon-2004-series-fiscales-1899-2003`, `f02-fmi-public-finances-modern-history-colombia`, `f02-dian-recaudo-anual-por-impuesto-1970-2026`, `f02-pte-ejecucion-pgn-2000-2026-precios-corrientes-y-constantes`, `f02-pte-rezago-presupuestal-pgn-2000-2025`, `f02-irc-calificacion-credito-historica-1993-2026`, `f02-irc-deuda-gnc-historico-mensual` | menos de 15 MB en total | abierto | anual y mensual; Junguito y Rincón es histórica (cerrada en 2003) |
| 1 | M2, M9 | `h7-bcrp-embig-colombia-diario-pd04715xd`, `h7-bcrp-embig-colombia-mensual-pn01133xm`, `h7-suameca-tes-cero-cupon-2003-2026`, `h7-fred-fedfunds-dff-tasa-efectiva-fondos-federales`, `h7-fred-gs5-gs10-rendimiento-tesoro-mensual`, `h7-fred-vixcls-indice-volatilidad-cboe` | pequeñas (7.480 días el EMBIG diario) | abierto; el EMBIG es de JPMorgan y el VIX de la CBOE: publicar agregados y coeficientes, no las series diarias | diaria y mensual; la H.15 en XML se retira en 2027 |
| 1 | M2, M3 | `h1-carf-analisis-pgn-2027`, `h1-carf-informe-congreso-2s-2026`, `h1-carf-documento-tecnico-recaudo-por-gestion-2022`, `h1-carf-documento-tecnico-elasticidades-recaudo-2026`, `h1-wb-herrera-olaberria-2020-budget-rigidity` | PDF de 0,8 a 2,6 MB | abierto | dos informes al año (abril y septiembre); los valores salen de los gráficos, leídos por la posición de las etiquetas |
| 1 | M1 | `f16-bm-pink-sheet-commodities-1960-2026`, `fnc-estadisticas-cafeteras`, `noaa-oni-enso`, `cow-trade-4-0`, `wits-comercio-bilateral-colombia`, `f15-dane-expo-1970-2026`, `f15-dane-impo-1970-2026` | COW 12,4 MB; EXPO 1970-1990 de 13 a 61 MB por paquete; el resto, pequeño | abierto | mensual (precios, ONI), anual (comercio) |
| 1 | M1 | `h4-chirps-v3-latam-mensual-1981-2026`, `h4-ideam-precipitacion-10min-datos-gov-co` | 550 archivos de 4 MB (unos 2,2 GB) para promediar por municipio | abierto; el servidor de CHIRPS responde 429 con 6 descargas en paralelo | mensual (CHIRPS); cada 10 minutos (IDEAM, agregar en el servidor) |
| 1 | M1 | `migracion-colombia-informe-venezolanos-2024`, `ungrd-emergencias-2019-2022`, `ins-covid-casos-positivos`, `oxcgrt-covid-politicas`, `crs-r48287-colombia-relaciones`, `wb-projects-api-colombia`, `idb-projects-dataset` | COVID 6,39 millones de filas; OxCGRT 43,8 MB; BID 17,5 MB | abierto | mensual (migración), continua (UNGRD, INS), anual |
| 1 | M1 | `h5-foreignassistance-country-csv`, `h5-foreignassistance-funding-csv`, `h5-foreignassistance-complete-csv`, `h5-foreignassistance-presupuesto-csv`, `h5-serie-derivada-ayuda-colombia-por-grupo` | country 2,4 MB; funding 22,1 MB; complete 3,75 GB (leer en flujo y guardar solo Colombia: 38.414 filas) | abierto (copia en S3 del contratista con curl; el portal pide navegador) | anual (año fiscal de EE. UU.); copiar ya el agregado de Colombia (330 KB) a `datos/` |
| 2 | M3 | `dnp-ejecuciones-presupuestales-territoriales-1984-1999`, `dnp-ejecuciones-presupuestales-territoriales-2000-2012`, `dnp-ciffit-fut-cuipo`, `f02-cgr-chip-presupuesto-gastos-historico-2008-2020` | 0,5 MB (xls binario: hace falta un lector propio), 5,7 MB, 11,3 MB; CHIP hasta 2,6 millones de filas por año (2020 parece incompleto) | abierto | anual; FUT y CUIPO trimestral |
| 2 | M3 | `dnp-idf-desempeno-fiscal`, `dnp-idi-desempeno-integral-2006-2017`, `dnp-mdm-municipal`, `funcion-publica-furag-mipg`, `funcion-publica-sigep-servidores` | 1,9 a 3,7 MB; FURAG 1,01 millones de filas | abierto | anual (con quiebres de método) |
| 2 | M3 | `dnp-mapa-inversiones-proyectos`, `dnp-sgr-proyectos-ejecucion`, `secop-ii-contratos-electronicos`, `secop-integrado`, `agr-auditorias-hallazgos` | SECOP II 5,75 millones de contratos (consultar filtrado por API); hallazgos 31.103 filas | abierto | diaria (SECOP), continua |
| 2 | M3 | `ppi-metodo-y-codigo`, `ppi-colombia-undp-2024` | código y PDF | abierto (licencia MIT) | leer las ecuaciones antes de portar |
| 2 | M3, M6 | `fgn-procesos-v3`, `fgn-procesados-v3`, `rama-judicial-movimiento-procesos-penal`, `dane-ecsc`, `policia-capturas-3jdh-nmwu`, `inpec-poblacion-intramural-ux6v-gpit` | Procesos 23,9 millones de filas y Procesados 16,6 millones: agregar en el servidor (API SODA) | abierto | continua (SPOA); anual (Rama Judicial, ECSC) |
| 3 | M4 | `cnmh-omc-sievcac-bases`, `cnmh-sievcac-datos-gov-co-api` | 16,7 MB; 157.001 casos de asesinato selectivo | abierto | cortes periódicos (último: 30-sep-2026) |
| 3 | M4 | `dane-eevv-defunciones-microdatos-1979-2022`, `mindefensa-policia-homicidio-municipal`, `ruv-desplazamiento-municipal-datos-gov-co` | zips anuales del DANE; RUV de 24,7 millones de filas (filtrar una sola fecha de corte) | abierto (los microdatos del DANE no se pueden redistribuir) | anual (DANE), diaria (Policía), mensual por cortes (RUV) |
| 3 | M4 | `osorio-2023-presencia-armados-siete-bases`, `f14-bazzi-et-al-2022-panel-conflicto-municipal`, `f14-ch-shapiro-steele-vargas-2018-impuestos-y-conflicto-municipal`, `acemoglu-robinson-santos-2013-replicacion`, `f13-agjr-2015-capacidad-estatal-red`, `f14-ahmed-johnson-vasquez-cortes-2025-titulacion-colectiva-y-ataques-1980-2012`, `ucdp-ged-26-1` | de 14 a 63 MB por paquete; UCDP 39,1 MB | abierto (Ch y otros prohíbe redistribuir) | cerrados (paquetes de réplica); UCDP anual |
| 3 | M4 | `simci-coca-municipal-2001-2024`, `mindefensa-aspersion-aerea-2003-2015`, `mindefensa-erradicacion-manual-2007-2026`, `mindefensa-incautaciones-cocaina-2010-2026`, `unodc-evoa-colombia-2023`, `upra-indice-informalidad-municipal-2014`, `upra-indice-informalidad-municipal-2019`, `urt-sentencias-ruta-individual` | de 12 a 16 MB los de MinDefensa; el resto, pequeño | abierto | anual (SIMCI en junio), diaria (MinDefensa), fotos (UPRA) |
| 3 | M4 | `cede-panel-municipal` | por confirmar | **solicitud** al CEDE | pedirlo ya (decisión D2) |
| 3 | M4 | `h4-dane-proyecciones-poblacion-municipal-area-sexo-edad`, `h4-li-2020-ntl-armonizada-dmsp-viirs-1992-2024`, `h4-chen-2021-npp-viirs-like-ntl-1992-2025`, `h4-dane-valor-agregado-municipal-2011-2024p` | población por sexo y edad de 42,8 a 131,6 MB por archivo; Li, un GeoTIFF mundial por año; Chen, de 68,5 a 185,6 MB por año; valor agregado, 2 MB | abierto | anual; el corte de sensor de 2013-2014 se corrige por tramo de brillo |
| 3 | M4, M8 | `mapping-militants-stanford`, `h6-nsa-v3-4-cunningham-gleditsch-salehyan`, `h6-arn-desmovilizados-por-grupo-y-anio`, `h6-minjusticia-desmovilizaciones-por-grupo-armado`, `h6-cow-nmc-v7-personal-militar-colombia`, `h6-ucdp-nonstate-conflict-261` | pequeños (ARN: 56.874 filas) | abierto | cerrados o anuales; el tamaño de los armados va como banda |
| 4 | M5 | `cede-resultados-electorales-1958-2023`, `cede-partidos-politicos-1958-2022` | 258 archivos; 9,3 MB los partidos | abierto (CC0); el DataHub exige un navegador real | por elección |
| 4 | M5 | `ead-aprobacion-presidencial-colombia-1994-2018`, `datosgov-senado-votaciones-plenaria`, `datosgov-camara-proyectos-de-ley`, `datosgov-corte-constitucional-sentencias`, `vdem-v16-country-year-colombia` | V-Dem 26,9 MB comprimido; el resto, pequeño | abierto | mensual y trimestral (EAD 3.0, hasta 2021), continua, anual (V-Dem) |
| 4 | M5 | `cinep-bdls-luchas-sociales`, `diaz-pabon-protesta-conflicto-replicacion`, `acled-colombia`, `ens-sislab-sindicalismo` | pequeños | tableros abiertos; microdatos del CINEP por **solicitud**; ACLED con **registro** | por periodo (CINEP, hasta 2019), diaria (ACLED) |
| 4 | M5, M8 | `h2-prescab-colombia-gabinetes-1958-2018`, `h2-whogov-4-0-gabinetes-1966-2025`, `h2-freudenreich-2016-formacion-de-gabinetes-presidenciales`, `h2-bittencourt-2025-gabinetes-y-parlamentos-america-latina`, `dpi-2020-database-of-political-institutions`, `h2-party-facts-2023` | PresCab, 35 KB (leer el XML: el xlsx está mal empaquetado); WhoGov, 82 MB el csv completo | abierto (CC0 en Dataverse; WhoGov por enlace directo, sin formulario) | cerrado (PresCab, hasta 2018) y anual (WhoGov, DPI) |
| 4 | M6 | `latinobarometro-microdatos`, `lapop-americasbarometer-colombia`, `dane-ecp-microdatos`, `barcas-microdatos-contrial`, `observatorio-democracia-uniandes`, `wvs-colombia-olas-1998-2012` | 1 a 11 MB por ronda u ola | abierto (WVS con registro) | anual (Latinobarómetro), bienal (LAPOP, ECP), por ola |
| 5 | M7 | `dane-cnpv-2018-microdatos`, `f15-dane-censo-1993-microdatos`, `f15-dane-censo-2005-microdatos`, `ipums-international-colombia`, `un-wpp-2024`, `barro-lee-escolaridad` | un zip por departamento: censo 1993 de 1,1 a 324 MB; censo 2018, Antioquia sola 361 MB | abierto (IPUMS con **registro**) | censal |
| 5 | M7 | `mintic-accesos-fijos-internet-municipio-trimestral`, `mintic-internet-fijo-proveedor-tecnologia-2016-2023`, `mintic-cobertura-movil-centro-poblado-2015-2023`, `mintic-listado-emisoras-2026-11`, `chat-comin-hobijn`, `worldbank-findex-colombia` | 2,8 millones de filas (internet fijo) y 0,4 millones (cobertura) | abierto | trimestral (MinTIC), cerrada (CHAT, 2008) |
| 5 | M7 | `rel-pew-religion-latinoamerica-2014`, `rel-pew-religion-latinoamerica-2024`, `rel-endr-2019-beltran-larotta`, `mom-colombia-rsf-fecolper`, `flip-agresiones-libertad-de-prensa` | pequeños | Pew con **registro**; base de la FLIP por **solicitud** | por encuesta |
| 5 | M7 | `h8-catholic-hierarchy-estadisticas-por-diocesis`, `h8-gcatholic-historial-limites-diocesis`, `h8-wikipedia-es-diocesis-territorio-municipios` | 78 páginas por diócesis (1.189 filas) | abierto para leer, sin licencia de datos: la compilación no se copia al repositorio | por edición del Annuario (irregular) |
| 5 | M8 | `datos/alianzas_documentadas.json`, `cev-consultoria-parapolitica-88-sentencias-2022`, `corteidh-up-455-integrantes-y-militantes-2022`, `pax-colombia-acuerdos-de-paz`, `kroc-pam-colombia-barometer-2025`, `ucdp-esd-apoyo-externo` | PA-X 3,6 MB; Kroc 31,3 MB | abierto | continua (PA-X, Kroc); cerrada (UCDP-ESD, 2017) |
| 6 | M0 | Los 284 valores de la sección e y los 21 paquetes de openICPSR de F14 | pequeños; algunos paquetes pasan de 500 MB (ParlaIbero 507 MB; Bahar y otros 1,6 GB) | openICPSR con **registro gratuito** | una vez; pasar al formato del banco (canal, rango, diseño, peldaño, cita literal) |

### h.3 Registros y solicitudes que hay que hacer ya

- **Por solicitud (12):** `cede-observatorio-municipal`; `cede-panel-municipal`; `cede-pachon-sanchez-2014-resultados-1958-2011`; `cinep-datapaz`; `ens-sinderh-violencia-antisindical`; `rel-mininterior-registro-entidades-religiosas`; `elca-uniandes`; `encuesta-bienal-culturas-bogota`; `f14-tundidor-2026-gini-de-tierra-y-analfabetismo-1950-1970`; `f16-cede-bases-historicas-1963-1984`; `google-trends`; `h2-cne-declaraciones-politicas-estatuto-de-oposicion`. Las que más pesan: el panel municipal del CEDE, los microdatos del CINEP (BDLS y Datapaz), la base de agresiones de la FLIP y el SINDERH de la ENS.
- **Con registro gratuito (35):** `conference-board-ted`; `f02-wider-grd-government-revenue-dataset`; `cerac-bdcc`; `igac-transacciones-inmobiliarias-2015-2023`; `vdem-vparty-v2`; `acled-colombia`; `dane-esales-2016-2017`; `rel-pew-religion-latinoamerica-2014`; `rel-pew-religion-latinoamerica-2024`; `ipums-international-colombia`; `pela-elites-parlamentarias-latinoamericanas`; `f14-acemoglu-fergusson-robinson-romero-vargas-2020-falsos-positivos`; `f14-perilla-prem-purroy-2023-minas-antipersonal-y-paz`; `f14-garbiras-diaz-montenegro-2024-vigilancia-ciudadana-de-elecciones`; `f14-camacho-conover-2011-manipulacion-del-sisben`; `f14-londono-velez-avila-mahecha-2021-evasion-del-impuesto-al-patrimonio`; `f14-uribe-castro-2019-expropiacion-de-la-iglesia-y-conflicto-siglo-xix`; `f14-duran-guerra-espana-2026-carretas-y-transporte-siglo-xix`; `f14-bucheli-2025-cartel-del-cafe-colombia-brasil-1930-1940`; `f14-astorga-2024-desigualdad-de-ingreso-latinoamerica-1920-2011`; `f14-bleakley-2010-erradicacion-de-la-malaria-1955`; `f14-cosar-guner-tybout-2016-dinamica-de-empresas-y-apertura-comercial`; `f14-eslava-fieler-xu-2018-eslabonamientos-de-insumos-y-calidad`; `f14-pellegrina-gafaro-2022-comercio-y-productividad-agricola`; `f14-allen-atkin-cantillo-hernandez-2024-camioneros-y-costos-de-transporte`; `f14-bahar-cowgill-guzman-2023-emprendimiento-de-refugiados-venezolanos`; `f14-rozo-moya-ibanez-2023-regularizacion-de-migrantes-y-pandemia`; `f14-miller-pinto-vera-hernandez-2013-regimen-subsidiado-de-salud`; `f14-angrist-bettinger-kremer-vales-educativos-paces`; `f14-attanasio-kugler-meghir-2011-jovenes-en-accion`; `f14-londono-velez-rodriguez-sanchez-2020-ser-pilo-paga`; `gtd-global-terrorism-database`; `wvs-colombia-olas-1998-2012`; `emdat-public`; `h4-eog-viirs-vnl-anual-v2`.
- **De pago (20; Van den Bulte y Stremersch salió el 10-dic, porque su versión de trabajo es abierta):** no se compran sin decisión de Edwin; de los artículos se busca antes la versión de trabajo abierta. `steiner-1998-colombia-income-drug-trade`; `albertus-kaplan-2013-land-reform-counterinsurgency`; `acim-egm-ecar`; `kantar-ibope-media-colombia`; `lapop-colombia-serie-2004-2018`; `f13-bom-ligthart-2014-capital-publico`; `f13-knack-keefer-1997-capital-social`; `f13-ravallion-2001-crecimiento-desigualdad-pobreza`; `f13-dollar-kraay-2002-crecimiento-y-pobres`; `f13-centola-macy-2007-contagio-complejo`; `tarrow-poder-en-movimiento`; `abril-salcedo-2020-nino-alimentos`; `caruso-2021-venezuela-spillovers`; `delgado-prieto-2024-informalidad`; `h2-morning-consult-global-leader-approval`; `h7-uribe-yue-2006-country-spreads`; `h7-kaminsky-schmukler-2002-calificaciones-y-riesgo-pais`; `h7-longstaff-pan-pedersen-singleton-2011-riesgo-soberano`; `h8-annuario-pontificio-lev-y-digital`; `h8-lev-annuarium-statisticum-ecclesiae`.
- **Sin ficha propia, por derecho de petición o correo:** microdatos de la EAM antes de 1992 (DANE), adjudicación de baldíos por municipio (ANT), Registro Público de Entidades Religiosas (MinInterior), DesInventar municipal (UNGRD u OSSO), la serie histórica de pie de fuerza por fuerza (MinDefensa), la tabla de municipios padre-hijo (DANE) y el documento CEDE 2006-33 con la rigidez de 1994-2003 (Universidad de los Andes). La serie de ayuda de EE. UU. de 1970-1999 ya no hay que pedirla: está abierta (H5).

### h.4 Bloqueos técnicos conocidos

- **Desafíos anti-bot:** Banco de la República (PDF y series históricas, con captcha) y MinHacienda (MFMP) con Radware; repositorio de Uniandes; DataHub del CEDE (prueba de trabajo); Registraduría (403); contraloria.gov.co y corteidh.or.cr (403); openICPSR (403 a curl); ForeignAssistance.gov (Cloudflare: usar la copia en S3 o un navegador real); la API de Liferay del CARF (403: los PDF se bajan por su nombre). Se abren con un navegador real o se piden por correo; nunca se elude la protección.
- **Servidores que cortan o limitan:** FRED corta la conexión con un User-Agent de navegador (usar el de curl); CHIRPS responde 429 con 6 descargas en paralelo; Catholic-Hierarchy se lee con pausa de 2,5 s; la API de SUAMECA no está documentada y puede cambiar; la H.15 de la Reserva Federal en XML se retira en 2027.
- **Certificados:** el micrositio del CNMH tiene el certificado revocado para Windows (curl con `--ssl-no-revoke`) y el sitio de la URT lo tiene mal configurado.
- **Trampas de datos que ya se pagaron:** el RUV apila cortes mensuales; la columna de paramilitares del CEDE en el paquete de Osorio vale 1 en todos los municipios en 1993-2002 y 2011-2017; las fichas del PTE dicen millones y las cifras están en miles de millones; varios conjuntos de la Contraloría se truncan en 100.000 filas; la última fila del CSV de sentencias de la URT es un total.
- **Trampas nuevas de la ronda de huecos:** en Víctimas V3 de la Fiscalía el año y el mes del hecho vienen intercambiados, y Procesados y Víctimas pierden el cero inicial del código DANE; la etapa del proceso no es la condena (la condena sale de Procesados); el WDI y COW NMC miden distinto el pie de fuerza desde 1995 (no mezclarlos); el conjunto de «desmovilización individual» de MinDefensa solo trae el ELN; en ForeignAssistance.gov el objetivo «Economic» incluye el INCLE, así que se agrupa por cuenta; el porcentaje católico del Annuario es por bautismo y la etiqueta del año es la edición menos uno; el panel de Bittencourt infla el tamaño de las cámaras y la fila de 2023 del DPI trae 85 curules; en 2019-2021 el gráfico del CARF no rotula el FEPC (vale 0); el archivo xlsx de PresCab está mal empaquetado.

### h.5 Actualización

- **Cada mes:** precios (Pink Sheet, café), ONI, recaudo mensual de la DIAN, cortes del RUV, migración, MinDefensa y SECOP si se usan en vivo, EMBIG (BCRP), fondos federales, TES y lluvia (CHIRPS).
- **Cada año:** cuentas nacionales y PIB departamental, recaudo anual, ejecución del PGN, IDF y MDM, coca de SIMCI (junio), UCDP (mediados de año), V-Dem, WGI, Latinobarómetro, ACLED y CNMH (por corte), informes del CARF (abril y septiembre), WhoGov y DPI, ForeignAssistance.gov, la ECSC, el SPOA de la Fiscalía y el valor agregado municipal.
- **Por ronda o por elección:** LAPOP y ECP (bienales), resultados electorales del CEDE, censos y ediciones del Annuario Pontificio.
- **Cerradas, se bajan una vez:** paquetes de réplica, Junguito y Rincón, EAD 3.0 (2021), PresCab (2018), NSA (2011), CHAT (2008), UCDP-ESD (2017), Freedom House FOTP (2017).
- Cada actualización deja una copia fechada, compara totales con la versión anterior y registra en la procedencia los cortes de método.

## Anexo. Cómo se unieron el catálogo y las alianzas

**Catálogo.** Se unieron fichas que describen la misma fuente:

- automáticamente: mismo `id`, mismo nombre normalizado, mismo enlace directo de datos, mismo conjunto de datos.gov.co (código de 4+4 caracteres), mismo archivo o mismo DOI de Harvard Dataverse u openICPSR;
- a mano, tras revisar los pares candidatos por URL, DOI y parecido de nombre: el mismo estudio en versión de trabajo y de revista con su paquete de réplica (por ejemplo Angrist y Kugler; Mejía y Restrepo; Acemoglu, Robinson y Santos), las fichas parciales de una misma base consultable (WDI, ILOSTAT, V-Dem, LAPOP, Latinobarómetro, WVS, ECP) y los portales repetidos.

No se unieron tablas distintas que comparten la portada de un portal: el PTE, la DIAN, las cuentas nacionales por base, el ICFES y la UPRA tienen una ficha por tabla. En cada unión manda la ficha mejor verificada (accesible antes que solo página, y luego la de más parámetros); se suman módulos, usos, variables y parámetros sin repetir; la cobertura se amplía al mínimo y al máximo; las notas de las demás fichas se conservan con su origen; y `verificado.como` dice qué fichas se unieron y en qué estado estaban.

**Ronda de huecos.** Las 122 fichas de H1 a H8 se unieron con las mismas claves automáticas y una revisión a mano de los pares candidatos (misma URL, mismo DOI o nombre parecido). Quedaron 96 fuentes nuevas y 26 fichas de hueco absorbidas en 20 grupos. Regla nueva: si un grupo contiene una fuente que ya estaba en el catálogo de 776, conserva su id aunque el contenido lo ponga la ficha nueva, mejor verificada o de una versión más reciente; así no se rompe ninguna referencia. Mandan en el contenido la EAD 3.0 y el DPI 2023 (versiones nuevas) y las fichas nuevas de ForeignAssistance.gov, la ECSC y Mapping Militants (mejor verificadas). No se unieron, por ser archivos o documentos distintos: las cuatro ediciones de los informes del CARF al Congreso, los archivos de población del DANE, los CSV de ForeignAssistance.gov, el EMBIG diario y el mensual, y las series de SUAMECA con su API. Grupos con fichas de hueco (id que queda · fichas): `wdi-colombia-api` · 10; `f15-banrep-suameca-api-rest` · 3; `dnp-mapa-inversiones-proyectos` · 2; `ucdp-ged-26-1` · 4; `mindefensa-policia-homicidio-municipal` · 2; `medicina-legal-homicidios-y-desaparecidos` · 2; `dpi-2020-database-of-political-institutions` · 3; `ead-aprobacion-presidencial-colombia-1994-2018` · 3; `datosgov-cne-ingresos-cuentas-claras-2019` · 2; `datosgov-consejo-estado-perdida-investidura-1991-2022` · 2; `dube-naidu-2015-bases-bullets-ballots` · 5; `lapop-americasbarometer-colombia` · 6; `dane-ecsc` · 2; `mapping-militants-stanford` · 8; `foreignassistance-gov-datos` · 2; `h2-prescab-colombia-gabinetes-1958-2018` · 2; `h4-li-2020-ntl-armonizada-dmsp-viirs-1992-2024` · 2; `h4-chirps-v3-latam-mensual-1981-2026` · 2; `h8-catholic-hierarchy-estadisticas-por-diocesis` · 2; `h8-gcatholic-historial-limites-diocesis` · 2.

**Fuentes no encontradas o sin el dato buscado (9), al final del catálogo con `marca`:** `mision-empleo-2021` (Misión de Empleo (DNP, 2020-2021)); `pgn-iga-gobierno-abierto` (IGA: Índice de Gobierno Abierto de la Procuraduría); `igac-atlas-distribucion-propiedad-rural-2012` (Atlas de la distribución de la propiedad rural en Colombia); `internews-iea-colombia-2023` (Evaluación del ecosistema de información); `f15-mapa-regalias-portal-no-resuelve` (Mapa Regalías (Sistema General de Regalías)); `f16-guzman-et-al-2006-indice-la-violencia` (Guzmán y otros (2006)); `h5-usaid-explorer-greenbook` (USAID Foreign Aid Explorer y Greenbook); `h7-bancomundial-api-gem-gfd-sin-spread-soberano` (Banco Mundial API v2); `h7-fred-ice-bofa-y-ocde-colombia-no-utiles` (FRED: spreads ICE BofA de mercados emergentes). Ninguna está en una columna vertebral. La ficha de Invamer, que una verificación dio por no encontrada y otra por solo página, quedó unida como «solo página». Tres son de la ronda de huecos y llevan una marca propia: el Explorer de USAID, que ya no responde (su contenido sigue en ForeignAssistance.gov), y dos búsquedas del EMBI sin resultado (Banco Mundial y FRED), que se guardan para no repetirlas.

**Alianzas.** Los 23 grupos unidos (base, la ficha de F12A):

Pacto de Ralito (2001); acuerdo de Santa Fe de Ralito (2002-2003); pacto de Granada o Tierralta (2000); cumbre de Caramelo (2003); pacto de Chivolo (2000); pacto de El Canito (2000); proyecto Urabá Grande (2000-2001); zona de distensión del Caguán (1998-2002); acuerdos de La Uribe y la UP (1984); pagos de una bananera a las AUC (1997-2004); Proceso 8000 (1994-1996); Las Tangas (1990-1991); Acdegam en Puerto Boyacá (1982); pacto de Casanare (2003); pacto de El Difícil (2003); pacto de Barranco de Loba (2003); autodefensas con amparo legal (1965-1989); parapolítica agregada (tres registros: estrategia de 1998, agregado y 88 sentencias); Convivir (1994-1997); Ley 2272 de 2022; acuerdo de 2016 con las FARC (tres registros, con inicio en 2012, 2016 y 2017); convenio electoral del Magdalena (2001); violencia contra la Unión Patriótica ante la Corte IDH (1984-2016). Los dos últimos no estaban en el anexo B de la arquitectura, y la estrategia de las AUC de 1998 se sumó a la parapolítica agregada. Quedan como posibles familias, sin unir porque no son el mismo hecho: la paz con el M-19, el EPL, el PRT y el Quintín Lame (1989-1991) y el acuerdo político con el M-19 (1990); el macrocaso 06 de la JEP y la sentencia de la Corte IDH sobre la UP.

