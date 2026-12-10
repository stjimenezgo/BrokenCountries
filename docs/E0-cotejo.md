# E0 · Cotejo de los patrones con su fuente primaria (9-dic)

> 9-dic-2026 · Rama `contrafactuales-pnd` · Pendiente 2 de la sección 5 de `docs/E0.md`. Se cotejaron con el original 59 de los 66 criterios de `datos/patrones.json` que estaban «por verificar»: los de M4 (patrones 16 a 19, 22 y 28), M11 (31 a 39) y M2 y M5 (3, 6, 8 y 29). Después se volvió a sellar.

## Resultado

| | Criterios |
|---|---|
| Cotejados | 59 |
| Verificados tal cual | 45 |
| Verificados con corrección (cifra, texto o periodo) | 14 |
| Siguen por verificar | 7: el 16.a y el 27.c, y cinco de contexto de los patrones 12 y 21, que no cuentan |

**Sello nuevo:** 126 criterios verificados de 37 patrones (antes eran 68 de 24). Huella SHA-256 `1b426ac53acc233c0b52de6ef07440a91b2d46bb17507e9513c6da261e4e3aea`, sellado el 9-dic-2026. La huella anterior (`0cf0d515…`) queda en `historial`. `guarda` sigue «pendiente» (D9).

## Cómo se hizo

1. Tres agentes bajaron las fuentes primarias, cada una en su carpeta de `trabajo-local/cotejo/` (fuera de git). Para cada criterio anotaron el valor de la fuente, el lugar exacto, una cita literal y un veredicto.
2. Claude revisó cada veredicto contra los PDF descargados. Volvió a extraer los textos con su propia herramienta y rehízo los cálculos de razones y cocientes: el reparto de FOGAFIN, el crédito sobre el PIB con el PIB del Banco Mundial y la cartera de diciembre, y la PTF de la PWT. Las decisiones quedaron en `aplicar_cotejo.py` (fuera del repositorio): verificar, corregir o dejar, con una «base» que dice qué se leyó y dónde.
3. Cada criterio lleva su base en `patrones.json`. Esa base dice que el cotejo lo hizo un agente, que Claude lo revisó y que falta la auditoría humana. Esta revisión no es la auditoría de 30 cotejos del banco de efectos (`docs/AUDITORIA-30.md`): esa es otra muestra y la hace una persona.

## Las 14 correcciones

| Criterio | Antes | Ahora | Por qué |
|---|---|---|---|
| 34.b | Cota superior de 13,2 % del PIB (crisis de 1982) | 5,0 % | El 13,2 % (y el 10,2 % neto) era la fila de **Brasil 1994** en la Tabla 2 de Laeven y Valencia (2018), leída de una extracción del PDF con las filas desalineadas. En orden de lectura, Colombia 1982 da 5,0 bruto y 5,0 neto, igual que Honohan y Klingebiel (2000) y Laeven y Valencia (2008). La tolerancia del patrón 34 pasó a la del 33 (×0,5 a ×2), porque el intervalo «de 5,0 a 13,2» ya no existe. Se corrigió en M11, su copia, ECUACIONES y ARQUITECTURA. |
| 22.a | 0,11 por 100.000 | 0,14 | El 0,11 era del documento de trabajo (HiCN 289). La versión publicada (Quarterly Journal of Political Science 17(3), 2022; no el JEEA) da 0,418 × 0,325 = 0,14. |
| 22.b | Menos asesinatos donde hay capacidad estatal | … donde hay capacidad judicial y electoral | Con la presencia militar sale lo contrario: más asesinatos cerca de las bases (Tabla 3). |
| 18.b | El petróleo sube la violencia | … sube los ataques paramilitares | En la Tabla 2 publicada solo es significativo en los ataques paramilitares. |
| 16.b y 16.c | FARC «presentes» en 10 % y 29 % | FARC con actividad armada (acciones y ataques) | Sánchez y Chacón miden actividad, no presencia, sobre bases que no son públicas. Con el CNMH el 29 % no se reproduce: da de 22,5 % a 46,1 % según qué hechos se cuenten. |
| 17.c | Rezago espacial del ELN | Rezago espacial en la ecuación del ELN | En las dos versiones del estudio la fila dice «rezago espacial FARC» en las tres columnas, y en el Cuadro 4 los autores usan rezagos cruzados. Puede ser el contagio desde las FARC: la regresión simulada debe probar las dos lecturas. |
| 19.a | ~160 mil ha «hacia 2000» | 163,3 mil ha en 2000 | UNODC-SIMCI, informe de 2002, Tabla 6. |
| 19.f | Sin cifra | 261,4 mil ha en 2024 | UNODC-SIMCI, informe de junio de 2026. |
| 37.a | Caídas en 2009, 2016-2017, 2020 y 2023-2024 | Caídas de la razón en 2009, 2018 y 2021-2024; frenazos del crédito real en 2016-2017 | En 2020 la razón crédito/PIB **sube** (+5 puntos) porque cae el PIB. Claude recalculó la razón con otra fuente del PIB y dio lo mismo. |
| 38.b | La mora «se estabiliza» en 2024 | Toca techo en el primer semestre y baja en el segundo | 5,79 % en marzo y 5,25 % en diciembre de 2024. |
| 6.f | «Reprogramaciones» de la deuda de los ochenta | Sin reprogramación formal: cuatro refinanciaciones con dinero nuevo (1985-1991) | Junguito y Rincón (2004), FMI (1989, citado por Caselli y otros 2021), Reinhart y Rogoff. S&P sí cuenta parte de esos años como incumplimiento, así que la clasificación es discutible. |
| 8.b | Inflexibilidad de ~45 % de los ingresos corrientes | Transferencias territoriales obligatorias de ~45 % (1999-2001) | Es lo que la Ley 60 transfería a las regiones, no la rigidez total (que era ~80 % del gasto primario en 2000). M2 debe compararlo con sus transferencias. |
| 29.a | Luna de miel y desgaste (1994-2026) | … en cinco de siete mandatos (1994-2021) | En los dos mandatos de Uribe la aprobación termina más arriba de donde empezó. La serie de Invamer Poll termina en mayo de 2021. |

## Lo verificado con salvedad

- **16.e:** la cifra de 31.671 desmovilizados es de la OACP, citada por la ONU y el CNMH. El número de actos colectivos (37, 38 o 39) solo aparece en fuentes secundarias y no se fija.
- **17.a a 17.d:** el Cuadro 3 publica estrellas de significancia, no errores estándar. La tolerancia del patrón 17 («dentro del intervalo publicado») no se podía aplicar como estaba escrita. El 10-dic Edwin decidió: el mismo signo y significancia al 1 %.
- **18.a:** la Tabla 2 publicada es de 1988-2005. La comparación con datos simulados de 1994-2005 es la de D6.
- **28.a:** el resumen dice «una desviación estándar»; el texto da de 64 % a 92 % según la especificación.
- **29.b:** el 18 % es la ola del 18 al 22 de mayo de 2021. Durante el paro (28 de abril a 3 de mayo) una submuestra dio 17 %.
- **36.a:** el 62 % de 2010 sale solo de la serie del informe de 2023. El informe de 2010 no se pudo abrir.
- **8.c, 29.a y 29.b:** las copias del MFMP 2025 y de Invamer son espejos de Valora Analitik (el original estaba bloqueado o ya no se publica).

## Lo que queda

1. ~~**Recuento de la regla 4.5 en M4 (D6).**~~ (aplicado el 10-dic: β_c y β_p son rangos de sensibilidad y M4 queda con 3 libres; con los criterios de 2006-2012 tampoco llegarían a tres) El patrón 18 tiene hoy dos criterios verificados, uno por libre (18.a para β_c y 18.b para β_p). Hasta que se agreguen los criterios de 2006-2012 con el panel observado, ninguno llega a tres. Según la especificación de M4, los dos pasan entonces a rango de sensibilidad.
2. ~~**Tolerancia del patrón 17**~~ (decidido el 10-dic): no hay intervalo publicado; Edwin eligió (a), el mismo signo y significancia al 1 % con la misma regresión sobre datos simulados, que es lo que el cuadro sí publica. Se descartó (b), ±50 % del coeficiente. Cambió el sello.
3. ~~**Tolerancia del patrón 34**~~ (decidido el 10-dic): queda en ×0,5-×2 de 5,0 %, la regla del 33.
4. ~~**Catálogo**~~ (hecho el 9-dic): en `laeven-valencia-2018-banking-crises` se corrigieron el costo (5,0 bruto y neto), la pérdida de producto (47,0 % y no 19,4 %, que es de China 1998) y la mora pico (4,1 % y no 16,0 %, que es de Brasil 1994). En `prem-et-al-matanza-lideres-sociales`, el efecto de la versión publicada (0,14). En `h1-carf-documento-tecnico-recaudo-por-gestion-2022`, que la DIAN revisó la evasión del IVA de 2009 y 2010 (26,1 y 24,9).
5. ~~**16.a** (8 % en 1974-1978, contexto) y **27.c** (catálogo de alianzas de 83 hechos, calibración)~~ (verificados el 10-dic). 16.a: Sánchez y Chacón (2005), p. 4: 91 municipios, «un poco mas del 8%» (así en el original). 27.c: 80 hechos distintos de 1956-2026 en `datos/alianzas_documentadas.json` (de 105 registros; la cota era de unos 83). Cambió el sello.
