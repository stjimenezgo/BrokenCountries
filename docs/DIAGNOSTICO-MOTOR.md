# Diagnóstico del motor actual (5-dic-2026)

Para decidir si el motor de *Broken Countries* se refina o se rehace para responder las preguntas de Edwin. Hechos medidos sobre el código de `main` 03de00f.

## Qué es

- **Paso:** trimestral. La interfaz corre 40 trimestres y el Monte Carlo 32.
- **Año base:** una Colombia de hoy:
  - PIB de $1.600 billones;
  - deuda de 55 % del PIB;
  - recaudo de 22,5 %;
  - desempleo de 10,5 %;
  - informalidad cercana a 53 %;
  - pobreza de 33 %.
- **Empresas:** unas 124 tras el filtro de viabilidad, en 5 sectores:
  - agro, manufactura y tecnología son transables, en Cournot nacional contra importaciones;
  - servicios va en Cournot por región;
  - minería toma el precio internacional.
  Cada empresa:
  - tiene su propia productividad;
  - elige su informalidad (ahorro frente a costo esperado de que la detecten);
  - paga el costo de uso del capital (Hall-Jorgenson) y traslada utilidades;
  - entra, sale o se muda al país vecino;
  - cabildea por barreras de entrada, lo que produce captura regulatoria.
- **Regiones:** 6. Cada una tiene índices de infraestructura, capital humano, seguridad, salud y bomberos que convergen a lo que el gasto sostiene (con raíz cuadrada). También tiene crimen en forma reducida, epidemias, incendios, migración interna y un índice de demanda transitorio.
- **Gobierno:** un solo jugador con 16 palancas y 3 interruptores. Cuando no hay financiamiento hay recortes, puente del multilateral o emisión.
- **Deuda:** prestamistas heterogéneos (locales, globales, hedge funds, buitres) con mandatos por calificación. Los acompañan:
  - riesgo logit común;
  - spread de equilibrio y colchón de mercado;
  - default, reestructuración, cláusulas CAC, holdouts y buitres.
- **Política:** aprobación = 0,45 + 0,33·tanh(x), con x lineal en desempleo, pobreza, inflación, crecimiento, gasto, crimen, paros, alzas de impuestos, recortes y default. Elecciones cada 16 trimestres con umbral de 40 %. Hay estallido con aprobación bajo 25 % o pobreza 10 puntos arriba durante 2 trimestres.
- **Choques aleatorios:** precio de commodities y tasa mundial (AR(1)), epidemias, incendios y paros.
- **Código:** módulos ES sin compilación, unas 2.600 líneas. Semillas deterministas. Sitio estático (GitHub Pages) con juego isométrico y laboratorio (Chart.js). Sin pruebas: ahora existe `tools/regresion.js`, una huella del modelo original.

## Lo que vale la pena conservar

1. **La microestructura de mercados:** Cournot con costos heterogéneos, informalidad óptima, costo de uso del capital, traslado de utilidades, relocalización y captura regulatoria (Estructura-Conducta-Desempeño).
2. **El mercado de deuda soberana** con prestamistas heterogéneos, el precipicio del grado de inversión y los buitres.
3. **La transparencia:** cada supuesto está en `src/config.js` y documentado en `docs/MODELO.md`.
4. **La metodología:** paquetes de política con Monte Carlo («tasa de países quebrados») y ablación.
5. **El juego y el laboratorio** como interfaz.

## Lo que limita las respuestas (medido)

| # | Limitación | Evidencia |
|---|---|---|
| L1 | **No es un modelo de crecimiento.** El mercado crece a tasa fija (`P.gM` = 0,65 %/trim) y la demanda lineal es inelástica en equilibrio (elasticidad ≈ 0,55 con P ≈ 1,05). El PIB se mide a precios del modelo, no a precios constantes | Prueba con todas las empresas 10 % más productivas (semilla 1, 12 trimestres): precios entre −5 y −7 %, PIB +1,6 % (casi todo minería), **desempleo de 10,2 % a 11,3 %**. No puede responder «cuánto más rico sería Colombia» |
| L2 | **No tiene historia.** Solo hay un año base moderno: sin cambio estructural (el agro pesaba ~25 % del PIB en 1970 y hoy 10 %), sin urbanización ni transición demográfica, sin trayectorias históricas de choques | `createWorld` siempre calibra con `DEFAULT_POLICY` y los objetivos de `P` |
| L3 | **No tiene actores políticos.** Un solo gobierno; la política es una fórmula de aprobación. No hay Congreso, coaliciones, oposición, cortes, medios, iglesias, sociedad civil ni grupos armados. Nadie se alía ni negocia, y las reformas se aplican al instante | `updateApproval`, `setPolicy` |
| L4 | **No tiene capacidad estatal.** Cada peso de gasto se vuelve bien público, sin cadena de ejecución, fuga, burocracia ni gobiernos territoriales. La rigidez presupuestal es un 2,3 % fijo | `execSpending`, `reach()` en `updateRegions` |
| L5 | **No tiene territorio ni conflicto armado.** El crimen es un índice regional en forma reducida. No hay economía ilegal. Seis regiones son muy gruesas para el control territorial, que en Colombia es municipal | `updateRegions` |
| L6 | **No tiene hogares ni distribución.** No hay distribución del ingreso ni Gini; la pobreza es una fórmula lineal | `updateApproval` |
| L7 | **No tiene normas ni confianza.** La informalidad es pura optimización de costos: no hay norma social, legitimidad, confianza ni «vivos» | `chooseInformality` |
| L8 | **No está validado.** Parámetros plausibles, no estimados (advertencia del propio autor). No hay calibración contra series ni análisis de sensibilidad | `docs/MODELO.md` §14 y §17 |

## Lo que Edwin quiere responder

1. Por qué no funcionaron los planes nacionales de desarrollo desde 1970, con la plata pública y los funcionarios que los ejecutaron, **visto por dentro**.
2. Cómo cambiaron el resultado las fuerzas exógenas y los grupos que presionan.
3. El valor de la institucionalidad y su eficacia para coordinar.
4. Las carencias del marco de juego: Constitución, leyes, decretos y regulaciones.
5. Los motivos de quienes deciden saltarse las reglas.
6. Escenarios de favorabilidad política y gobernabilidad.
7. Medidas para aumentar la riqueza y distribuirla mejor, en escenarios de cooperación y confianza.
8. **(Nueva, 5-dic)** Un conjunto de modelos que interactúen según las tendencias de la sociedad y la disputa por el **control del territorio**: Estado, políticos de oposición, grupos civiles, medios, grupos religiosos y armados. **Pueden aliarse.**

## Restricciones y activos

- Debe correr en el navegador, como sitio estático sin compilación, y sin interfaz en Node para los experimentos.
- Debe ser explicable: cada regla con su fuente. Neutral: el modelo no conoce ideologías.
- **En curso:** investigación de 15 planes, 14 temas y 5 bloques de datos 1970-2025, con verificación adversarial. Ver `investigacion/ENCARGO.md`; los resultados llegan a `investigacion/` y `datos/`.
- **Datos públicos candidatos:**
  - Banco Mundial (WDI y WGI), Penn World Table y Maddison;
  - Banco de la República y DANE;
  - panel municipal del CEDE (Uniandes), CERAC, SIMCI/UNODC y Registraduría;
  - Latinobarómetro, LAPOP y la Encuesta de Cultura Política del DANE.
- Huella de regresión: `node tools/regresion.js`.
