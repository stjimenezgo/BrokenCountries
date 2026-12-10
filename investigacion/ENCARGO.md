# Encargo común: contrafactuales de los planes de desarrollo (1970–2026)

Léelo entero antes de empezar. Aplica a todo agente que escriba en `investigacion/` o `datos/`.

## La pregunta (Edwin, 5-dic-2026)

Análisis contrafactuales de los Planes Nacionales de Desarrollo (PND) de Colombia desde 1970:
- por qué esos planes, la plata pública que los respaldó y los funcionarios que la ejecutaron no lograron que funcionaran;
- verlo **desde adentro** del Estado y ver cómo **fuerzas exógenas y grupos de presión** cambiaron el resultado. «Fuerzas exigentes» se lee en los dos sentidos: choques externos, y actores que exigen y presionan: gremios, sindicatos, movimientos, grupos armados, narcotráfico, acreedores, EE.UU. y las cortes;
- el valor de la institucionalidad y su eficacia para coordinar;
- las carencias del marco de juego: Constitución, leyes, decretos y regulaciones;
- los motivos de quienes construyen y viven en Colombia pero deciden saltarse las reglas;
- con escenarios de **favorabilidad política** y **gobernabilidad**, las medidas eficaces para **aumentar la riqueza y distribuirla mejor**, en escenarios de **cooperación y confianza**.

## Qué se construye con lo que investigues

Una extensión de *Broken Countries* (este repo). Es un modelo por agentes y trimestral de una Colombia estilizada; ver `README.md` y `docs/MODELO.md`. La extensión tiene tres partes:
1. **Contrafactuales por plan.** Para cada PND: lo que pasó (línea base), y lo que habría pasado si cambiaba X. Esto exige que X sea una palanca o un parámetro del modelo con una magnitud justificada.
2. **Mecanismos nuevos.** Ejecución del gasto, fuga o corrupción, confianza, cumplimiento de normas, gobernabilidad, rigidez presupuestal, capacidad territorial, conflicto y economía ilegal, y ahorro de bonanzas.
3. **Escenarios:** favorabilidad política × gobernabilidad × confianza. Sobre ellos se buscan las medidas que funcionan en la mayoría de escenarios (medidas robustas).

### Palancas que ya existen (`src/config.js`)
`corpTax` (renta empresas), `vat`, `payrollTax` (parafiscales), `royalty`, `tariff`, `regulation` (trámites 0–1), `competition` (autoridad de competencia, % PIB), `minWage` (mínimo/salario de mercado), gasto en % PIB: `transfers`, `infra`, `education`, `security`, `health`, `fire`, `enforcement` (DIAN); `monetization`; `pledge` (pignorar regalías) y `cac`. Parámetros: `P.inflexibleSpending`, `P.targetRevenue`, `P.initialDebtGDP`, etc.

### Mecanismos propuestos (nombres provisionales; puedes proponer otros)
| Clave | Qué es |
|---|---|
| `ejecucion` | Fracción de cada peso de gasto que se vuelve bien público (0–1), nacional y territorial por separado |
| `fuga` | Fracción que se pierde por corrupción, captura o sobrecostos. Depende de control, transparencia y «mermelada» |
| `confianza` | Confianza interpersonal e institucional (0–1). Afecta costos de transacción, crédito, moral tributaria y conflicto |
| `cumplimiento` | Norma social de cumplir las reglas: «vivos», rebeldes y arrogantes (García Villegas), sanción social y legitimidad |
| `gobernabilidad` | Apoyo en el Congreso, aprobación y fragmentación. Fija la probabilidad de aprobar reformas y su costo clientelista |
| `rigidez` | Fracción inflexible del gasto: pensiones, SGP, deuda, rentas con destinación específica |
| `capacidadTerritorial` | Eficiencia de municipios y departamentos que ejecutan el gasto descentralizado |
| `conflicto` / `ilegal` | Intensidad del conflicto, coca, minería ilegal y control territorial armado |
| `ahorroBonanza` | Fracción de una bonanza de commodities que se ahorra (fondos de estabilización) |
| `estabilidadReglas` | Ya existe como volatilidad de política: cambiar impuestos seguido sube el costo de capital |
| `justicia` | Cumplimiento de contratos y seguridad jurídica |
| `tierra` | Formalización, catastro y predial rural |

### Taxonomía de causas (usa estas claves para que los planes sean comparables)
`diseno` (metas sin instrumentos, lista de deseos) · `financiacion` (plata insuficiente o que no siguió al plan) · `ejecucion` (capacidad, contratación, obras inconclusas) · `coordinacion` (nación-territorio, entre entidades) · `institucional_legal` (normas que estorban o faltan) · `politico_gobernabilidad` (coaliciones, clientelismo, reformas hundidas) · `incumplimiento_reglas` (evasión, informalidad, corrupción) · `conflicto_ilegalidad` · `choque_externo` · `grupo_de_presion`. Cada causa lleva `origen`: `interno` o `externo`.

## Reglas de evidencia

- **Cada cifra con su fuente** (URL o referencia completa), año y unidad. No inventes. «Sin dato» es una respuesta válida y mejor que una cifra dudosa.
- Distingue **dato oficial** (DANE, BanRep, DNP, MinHacienda, Contraloría), **estimación académica** y **opinión**. Señala los cortes metodológicos de las series, por ejemplo la pobreza del DANE antes y después de 2002 y de 2018.
- Prometido **frente a** logrado: separa la meta del plan de lo que se cumplió.
- Dinero redondeado, siempre con moneda y año: «$12 billones de 2023», «USD 1.200 millones». Prefiere % del PIB cuando compares épocas.
- **Neutralidad**: el mismo rasero para todos los gobiernos. Separa hechos de interpretaciones y presenta las lecturas en disputa. El modelo no conoce ideologías.
- **Personas**: no acuses a nadie. Un caso de corrupción se menciona solo con fallo judicial o informe oficial (Contraloría, Procuraduría, Fiscalía), con el estado del proceso. Prefiere hablar de instituciones y casos antes que de nombres.
- Si una búsqueda no rinde tras 3 intentos, marca «sin dato» y sigue. Gasta el esfuerzo en lo que más pesa.
- Idioma de lo que escribes: **español con tildes completas**.

## Herramientas y archivos

- Web: `WebSearch` (modo `standard`; `extended` solo para lo difícil o muy reciente) y `WebFetch`. Si no los ves, cárgalos con `ToolSearch` («select:WebSearch,WebFetch»). Si un sitio rechaza la descarga, busca otra copia: repositorio.banrep.gov.co, colaboracion.dnp.gov.co, Fedesarrollo, SciELO, Cepal o el FMI.
- PDFs y datos: descárgalos con `curl -sL` a **tu propia carpeta** `trabajo-local/inv/<tu-etiqueta>/` y léelos con `Read` (con `pages` en los PDF largos). Si procesas descargas con Python, usa `python -I` y deja tus scripts fuera de esa carpeta. **No instales nada** (nada de `pip`).
- APIs abiertas útiles: Banco Mundial `https://api.worldbank.org/v2/country/COL/indicator/<ID>?format=json&per_page=200` y FRED `https://fred.stlouisfed.org/graph/fredgraph.csv?id=<ID>`.
- **Escribe solo los archivos que te asignan.** No toques `src/`, `docs/`, ni archivos de otros agentes. No hagas `git commit` ni `git push`.
- Saltos de línea LF y UTF-8 sin BOM.

## Formato de las fichas de plan (`investigacion/pnd/<id>-<slug>.md`)

```
# <periodo> · <presidente> · «<nombre del plan>»
> Norma: … · Ficha de investigación · Confianza general: alta|media|baja

## 1. El plan en una página
## 2. Lo que heredó (situación al empezar)
## 3. Diagnóstico y apuesta del plan
## 4. Metas: prometido frente a logrado        (tabla: meta | prometido | logrado | cumplimiento | fuente)
## 5. La plata: cuánto, de dónde, a qué se fue y cuánto se ejecutó
## 6. Por dentro: quién lo ejecutó, cómo se coordinó nación-territorio, la cadena plan→presupuesto→contrato→obra
## 7. Fuerzas internas: política, gobernabilidad, conflicto, captura y grupos de presión
## 8. Fuerzas externas: choques, su magnitud y su efecto
## 9. El marco de juego: normas que ayudaron, estorbaron o faltaron
## 10. Quién se saltó las reglas y por qué
## 11. Por qué no funcionó (y qué sí): causas jerarquizadas con su mecanismo y su evidencia
## 12. Contrafactuales propuestos             (pregunta | palanca o mecanismo | cambio y magnitud | supuesto | efecto esperado | fuente de la magnitud)
## 13. Indicadores del periodo                (año a año si hay: crecimiento, inflación, desempleo, pobreza, Gini, déficit y deuda del GNC, recaudo, inversión pública, homicidios)
## Fuentes                                    (numeradas; las citas del texto van como [n])
## Verificación                               (la llena el verificador)
```

## Formato de las fichas temáticas (`investigacion/temas/<id>-<slug>.md`)

Hallazgos con evidencia y fuente; **mecanismos para el modelo**, cada uno con variable, elasticidad o parámetro, rango bajo-central-alto y fuente; carencias o fallas con la norma o institución responsable; medidas con evidencia de impacto y su calidad (experimental, cuasiexperimental, observacional u opinión); series útiles con URL; fuentes numeradas; y una sección final «Verificación» que llena el verificador.

## Agregado del 5-dic: choques externos e ideas nuevas (requisito de Edwin)

Las ecuaciones de cada motor deben **reaccionar a choques externos**, no solo a precios y tasas. Edwin nombró tres:
- **Avances tecnológicos:** celular, internet, redes sociales, pagos digitales, factura electrónica, semillas y técnicas agrícolas, técnicas petroleras, rendimiento de la coca, drones, automatización e IA, energías renovables.
- **Influencias de terceros:** EE.UU. (ayuda, certificación, extradición, Plan Colombia, preferencias comerciales y TLC), Venezuela (refugio de armados, comercio, migración), garantes y mediadores, FMI, OCDE y la banca multilateral, calificadoras, China, carteles extranjeros, redes religiosas y ONG extranjeras, plataformas y medios globales.
- **Nuevos movimientos sociales que cambian lo que piensa la sociedad local:** estudiantes, feminismos, ambientalismo y consultas populares, movimientos étnicos y de víctimas, auge evangélico y sus contramovimientos, anticorrupción, el estallido de 2019-2021, nuevas identidades políticas.

Agrega también los **choques naturales y sanitarios**: El Niño y La Niña, terremotos, avalanchas, pandemias y epidemias.

Busca, para cada uno:
- series o eventos históricos con los que se pueda mover y validar el modelo;
- estudios que midan su efecto, idealmente en Colombia;
- un modelo de difusión con parámetros cuando aplique: Bass para tecnologías, umbrales de Granovetter o contagio complejo de Centola para ideas y movilización.
