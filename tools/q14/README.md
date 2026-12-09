# Q14: cobertura celular y violencia municipal (2015-2020, con la validación de 2021-2024 sellada)

> 8-dic-2026 · Rama `contrafactuales-pnd` · Motor M4 (ecuación M4.35). Responde la pregunta 14 de Edwin («¿medimos ya con datos colombianos el efecto de la cobertura celular en la violencia?»: sí, se estima con 2015-2020 y se valida con 2021-2024). El diseño, los riesgos y lo que se publica están en `docs/motores/M4-territorio.md`, sección «Cobertura celular y violencia (pregunta 14, 8-dic)». Esta carpeta guarda el código, la especificación registrada, el resultado de 2015-2020 y la copia de los datos con que se estimó.

**Estado.** Peldaño 2 (panel municipal colombiano) con identificación débil, **sin validar**. Con 2015-2020 la llegada del 4G a la cabecera no cambia la violencia de forma distinguible de cero; el intervalo descarta efectos grandes, pero no fija un signo. **La violencia de 2021 en adelante no se descargó ni se miró:** la validación está sellada y la abre quien guarda el sello (sección 5), no quien construye.

## 1. Qué hay aquí

| Archivo | Qué es |
|---|---|
| `consultas.py` | Las consultas a datos.gov.co (SoQL), compartidas por las dos descargas. El filtro de años va dentro de la consulta |
| `bajar_estimacion.py` | Descarga los datos de la estimación: cobertura móvil 2015-T4 a 2023-T3 (el tratamiento, que no es un resultado) y violencia, población y coca **solo hasta 2020**. Un `assert` verifica que no se coló ningún año posterior |
| `estimar_2015_2020.py` | La estimación: efectos fijos, Sun y Abraham, Callaway y Sant'Anna, Poisson, prueba de adelantos y tratamiento continuo. Escribe `resultado_2015_2020.json` y `evento_*.png` |
| `preregistrar.py` | Escribe `preregistro.json` (especificación, predicciones para 2021-2024 y SHA-256 de los guiones). Se corrió una vez, antes de abrir 2021-2024 |
| `bajar_validacion.py` | **NO se ha corrido.** Verifica el sello y descarga la violencia de 2021-2024 con las mismas consultas. Exige `--abrir-2021-2024` |
| `preregistro.json` | La especificación y lo que se predice, fijados con datos de 2020 o antes |
| `resultado_2015_2020.json` | El resultado registrado de la estimación (todos los estimadores y variantes) |
| `evento_hom.png`, `evento_cnmh.png` | Estudios de evento de homicidios y de casos del CNMH |
| `datos/` | Copia de los datos con que se estimó, con su licencia (sección 3) |

## 2. Cómo se corre

Los guiones leen y escriben junto a sí mismos (`datos/`, `resultado_2015_2020.json`, `evento_*.png`). Para no pisar el resultado registrado, **córralos en una copia de trabajo** y no aquí:

```text
cp -r tools/q14 trabajo-local/q14        # la carpeta trabajo-local/ es la de trabajo de cada quien y no está en el repositorio
cd trabajo-local/q14
python estimar_2015_2020.py              # con los datos de datos/ que ya vienen aquí; unos 13 minutos
```

Para regenerar los datos desde la fuente en vez de usar la copia (la cobertura de MinTIC se baja un trimestre por consulta, con una pausa de 0,5 segundos entre páginas, así que tarda):

```text
cd trabajo-local/q14
rm -r datos                              # o cámbiele el nombre
python bajar_estimacion.py               # escribe datos/*.csv; solo violencia <= 2020
python estimar_2015_2020.py
```

Los datos de datos.gov.co se actualizan: una descarga nueva puede diferir de la copia de `datos/`, que es la que produjo el resultado registrado (sus huellas, abajo). Los resultados (`resultado_2015_2020.json`) dependen de esa copia.

Dependencias (las instaladas en el equipo de trabajo el 8-dic-2026): Python 3.11, `pandas` 3.0, `numpy` 2.4, `scipy` 1.17, `statsmodels` 0.14, `matplotlib` 3.10 (solo para las figuras) y `requests` 2.33 (solo para descargar). Los guiones no instalan nada.

## 3. De dónde sale cada dato y su licencia

Todos son de datos.gov.co (Colombia), y los cinco declaran **Creative Commons Atribución-CompartirIgual 4.0 (CC BY-SA 4.0)** en su ficha pública (`https://www.datos.gov.co/api/views/<id>.json`, campo `license`, consultado el 8-dic-2026). Las tablas de `datos/` son extractos agregados (conteos y sumas por municipio y año, o el panel de cobertura sin las columnas que no se usan): son material adaptado y quedan bajo la misma licencia, con la atribución de la fila.

| Id | Qué es | Entidad que atribuye | Archivo en `datos/` | Filtro |
|---|---|---|---|---|
| `9mey-c8s8` | Cobertura móvil por tecnología, departamento y municipio por proveedor (el tratamiento) | MinTIC | `mintic_cp_trimestre_proveedor.csv.gz` | 2015-T4 a 2023-T3; no es un resultado |
| `m8fd-ahd9` | Homicidio (Policía Nacional) | Ministerio de Defensa Nacional | `homicidios_muni_anio_hasta2020.csv` | `fecha_hecho` de 2010 a 2020 (2010-2014 solo para la línea base) |
| `sysu-pezb` | SIEVCAC, casos de asesinatos selectivos | Centro Nacional de Memoria Histórica | `cnmh_muni_anio_hasta2020.csv` | `a_o` de 2003 a 2020 |
| `acs4-3wgp` | Detección de cultivos de coca (hectáreas) | Ministerio de Justicia y del Derecho (Observatorio de Drogas) | `coca_muni_anio_hasta2020.csv` | 2010 a 2020; control |
| `nudc-7mev` | Estadísticas en educación por municipio (población de 5 a 16 años como proxy de población) | Ministerio de Educación Nacional | `poblacion_5_16_men_hasta2020.csv` | 2011 a 2020; control |

Por qué se incluyen: la licencia de las cinco es abierta y clara, no hay datos personales (son agregados por municipio y año) y pesan 3,4 MB en total, menos que el tope de 5 MB que se fijó. La copia es útil porque estas tablas se actualizan y el resultado registrado salió de estas filas. Quien prefiera no llevarlas puede borrar `datos/` y correr `bajar_estimacion.py`.

Huellas SHA-256 de la copia (para comprobar que son las que produjeron el resultado):

```text
e333f3ea161125d841af1c5a851ff591059da95e754f3f523dffcd3c9d936e79  datos/cnmh_muni_anio_hasta2020.csv
a4cf4635a9ca7d3ad232fdb84d2106cbf404792bb810ae5eb741615b451ffc99  datos/coca_muni_anio_hasta2020.csv
6f79949800b0849e1a8513fd987ad3c3dd0030cba7c03214f54ef208c23d5e1d  datos/homicidios_muni_anio_hasta2020.csv
9a3a6d49efbd7d7ca921fd31d8932a1c65cd05a1663f57244644354455d2d672  datos/mintic_cp_trimestre_proveedor.csv.gz
f7478f1be5716f2745fd84938e50a5955b51f847536bdfdc99d8aef9404b419f  datos/poblacion_5_16_men_hasta2020.csv
```

## 4. El resultado de 2015-2020

Muestra principal: 741 municipios y 4.446 observaciones (de 1.102 con cabecera observada; 361 ya tenían 4G en 2015-T4 y se reportan aparte; 25 no la tenían en 2020 y son el control). Tratamiento: primer año en que la cabecera tiene 4G de cualquier operador en el cuarto trimestre. Intervalos de 95 %, errores agrupados por departamento (31 a 33 conglomerados).

| Resultado | Efectos fijos | Sun y Abraham | Callaway y Sant'Anna | Poisson | Adelantos −2 y −3 (p) |
|---|---|---|---|---|---|
| Homicidios | +1,3 % (−3,5 a +6,5) | +5,1 % (−6,5 a +18,1) | +2,1 % (−8,7 a +14,1) | −1,0 % (−8,0 a +6,6) | 0,59 |
| Asesinatos selectivos (CNMH) | −0,6 % (−4,3 a +3,2) | −4,4 % (−12,5 a +4,4) | −3,3 % (−9,5 a +3,4) | +12,7 % (−20 a +59) | 0,60 |

**Lo que dice:** con 2015-2020 no se distingue un efecto de cero; el intervalo descarta efectos grandes en la cabecera (más de +18 % o menos de −12 %), pero no fija un signo. Un resultado falla: los casos del CNMH atribuidos a agentes del Estado no pasan la prueba de adelantos (p = 0,03). El tratamiento continuo (fracción de centros poblados con 4G) es exploratorio y no se lee como hallazgo. Los riesgos de identificación (selección del despliegue, registro, cambios de definición del panel de 2021, pocas cohortes, derrames) están en el documento de M4. No se publica un signo ni una cifra puntual como «efecto de la cobertura».

## 5. El sello de 2021-2024 (decisión D9)

- **Qué está sellado.** Los resultados de violencia (homicidios y eventos del CNMH) de 2021 en adelante, la población y la coca de 2021-2024. `preregistro.json` guarda la especificación, lo que se predice (prueba primaria de intensidad: la fracción de centros poblados con 4G) y el criterio: se confirma si el coeficiente cae en el intervalo registrado y no es positivo y significativo al 5 %; se refuta si es positivo y significativo; si el intervalo de validación contiene todo el registrado, no concluye. El resultado se publica tal cual salga, también si contradice.
- **Quién lo guarda y lo abre.** Edwin o Steven (el autor del motor actual), nunca quien construye. Quien construye no corre `bajar_validacion.py`.
- **Cómo se verifica.** `bajar_validacion.py` comprueba contra `preregistro.json` los SHA-256 de `estimar_2015_2020.py`, `consultas.py` y `bajar_estimacion.py` antes de bajar nada, de modo que la especificación no pudo cambiar después de ver los datos. Los cuatro guiones que registra `preregistro.json` están aquí **byte a byte como se registraron**: no se cambió ninguna ruta ni ninguna línea al pasarlos al repositorio (los guiones ya usaban rutas relativas a su propia carpeta y no traían ninguna ruta de la carpeta de trabajo de quien los construyó). Huellas al 8-dic-2026:

```text
17bfb6f85957c454de27231785705c5daa52c0357409f8ec21dad6a6622d9144  estimar_2015_2020.py
530fbb44556c2d813a04029614711775d9326a8a9024aeafb7499117ec079487  consultas.py
acabe9bd305c8855710a068c7650b42ae9a5b98827649eb9e28e179c92734233  bajar_estimacion.py
9bc3493cda74c49ee340f563d21c6ecfc32ccbf2ea99b4ea9354fc9daae4187e  bajar_validacion.py
a4db498bc7832059a3f94c458b655dab74fa763c5ba88eedf0dbf696fa2ac660  preregistrar.py
f60df791cca992dc19b497ce0aa98624b9a75e575d968218240413baaba32da1  preregistro.json
fb93f2ccb23d336e77f5304d1516f2ec8fc05a0d33a8b5740a5d215966929ef7  resultado_2015_2020.json
```

  `bajar_validacion.py` no puede contener su propio hash en el registro, y `preregistro.json` y `preregistrar.py` tampoco se verifican solos: por eso las huellas de arriba deben entregarse **aparte, a quien guarda el sello**, antes de abrir nada. Un commit en una rama no es un sello (lo puede reescribir quien lo hizo).
- **Pasos para quien abra 2021-2024:** están en `preregistro.json`, clave `pasos_para_quien_abra_2021_2024`. Resumen: verificar las huellas, correr `python bajar_validacion.py --abrir-2021-2024` en una copia de trabajo (escribe `datos_validacion/`, que **no debe subirse al repositorio** hasta que se decida), armar el panel 2015-2024 con el mismo código, estimar la prueba primaria, aplicar el criterio tal cual y registrar el resultado aunque contradiga. Cualquier análisis adicional se rotula «posterior al sello».
- **Las bóvedas.** La estimación abre 2015-2020 (y 2013-2014, para la prueba de selección) de los homicidios municipales de la Policía y de los asesinatos selectivos del CNMH, y la coca municipal de esos años como control: esas series quedan «vistas» para las demás pruebas de M4 en 2015-2020. Solo 2021-2024 sigue ciega.

## 6. Qué falta

La población total municipal (para tasas), las fechas reales de despliegue de las antenas (el panel es de cobertura declarada por trimestre), un instrumento que no dependa de dónde instala el operador, las otras tablas del CNMH (acciones bélicas, masacres, desplazamiento), los efectos sobre vecinos y una validación con otra fuente de violencia. Detalle en el documento de M4.
