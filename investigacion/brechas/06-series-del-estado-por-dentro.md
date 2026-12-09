# Brecha 06 · Series del Estado por dentro: ejecución territorial y anterior a 2000, rigidez, obra terminada y fuga

> Agente `hueco-6` · 5-dic-2026 · Rama `contrafactuales-pnd` · Alimenta M3 (embudo contable, θ_cap, ν, ω), M2 (rigidez) y los patrones 8 y 12 de la arquitectura. Descargas en `trabajo-local/inv/hueco-6/`; scripts en `.../inv/scripts-hueco-6/`.
>
> **Límite de esta corrida.** La cuota de búsquedas web se agotó antes de empezar (200 por turno, compartida con los demás agentes): no hubo ningún `WebSearch`. Todo se abrió por URL directa, por las API abiertas (datos.gov.co, Crossref) o con descargas (`curl`). Lo que exigía buscar queda marcado «sin dato» con su ruta (sección 8). Los sitios del BID rechazaron `curl` (403) y `WebFetch` (403 y 503).

## 1. Resultado en diez líneas

1. **La ejecución territorial ya tiene serie homogénea de 2009 a 2019 y una segunda de 2023 a 2025.** El CHIP histórico de la Contraloría (`i4a7-qxuj`) trae apropiación definitiva, compromisos, obligaciones y pagos de inversión de unos 1.100 municipios. El CUIPO de 2023-2025 trae la apropiación en otra tabla (`d9mu-h6ar`, «Programación de Gastos»): **la afirmación de M3 de que «CUIPO no trae apropiación» es falsa** (M3, debilidad 5).
2. **Compromisos sobre apropiación de inversión municipal: 0,80 a 0,90 en 2009-2019 (media 0,854, administración central) y 0,90 a 0,93 en 2023-2025.** El 0,72 «medio» del cuadro 1.2 de la síntesis 04 es un supuesto más bajo que todo lo observado. El 0,556 es una lectura del SGR a mitad de bienio, no del territorio en general.
3. **El SGR es presupuesto bienal y su razón sube dentro del bienio:** 0,564 a fin del primer año de 2017-2018, 0,729 al tercer trimestre de 2018, y 0,835 a fin de 2016 (cierre del bienio 2015-2016). El 0,556 de 2012-2014 no se puede comparar con el 0,85-0,90 del PGN sin decir en qué punto del bienio se midió.
4. **El gradiente de capacidad no es el que supone M3.** Por grupo de la MDM, compromiso/apropiación no sube con la capacidad: en 2016-2019 los grupos G4 y G5 (los de menor dotación) ejecutan igual o más que G1 y Ciudades. La cola baja (decil 10 de municipios) sí es peor en G1-G2. θ_cap necesita otra especificación, o puede salir con signo cero.
5. **La nación no ejecuta más que el territorio en 2023-2025.** Inversión de departamentos y municipios: obligación/apropiación de 0,82 a 0,86. Inversión del PGN: 0,71, 0,57 y 0,64 (T13). Antes sí se cumplía en el tramo de compromiso (PGN 0,93-0,98 frente a 0,80-0,90 en 2009-2017).
6. **El «85-90 %» de la nación y el 76,8 % de T13 no chocan: miden periodos distintos de la misma serie.** Obligación/apropiación de inversión del PGN: 0,854 en 2007-2017 (0,850 solo con recursos de la Nación), 0,777 en 2000-2018, 0,656 en 2000-2006 y 0,768 en 2000-2024 (T13). Con el PGN entero (con deuda) es 0,915 en 2000-2018.
7. **Rigidez: no hay serie por componente antes de 2019, pero sí un indicador mínimo observable del PTE para 2000-2025** (personal, transferencias e intereses sobre funcionamiento, intereses e inversión). Su nivel queda 13 puntos debajo del CARF y su correlación con él es 0,57 en siete años: sirve para la forma (máximo de 2003-2005, mínimo de 2012-2015, repunte desde 2016), no para sellar un nivel. El patrón 8 se sella solo con la definición del CARF (H1).
8. **Antes de 2000 sigue sin haber serie.** El DNP y la Contraloría no publican en abierto apropiación contra compromiso de la nación para 1970-1999. Los cuatro puntos aislados de T13 (≈0,49, 0,48) son coherentes con la tendencia 2000-2017 (pagos/apropiación de inversión: 0,60 en 2000-2006 y 0,71 en 2007-2017), pero no la prueban.
9. **Fuga: ninguna estimación colombiana identificada da una tasa.** Lo más cercano son dos diseños sobre donantes de campaña y contratos que miden probabilidades y sobrecostos, no pesos desviados (sección 6). La base abierta de la Tienda Virtual no trae precio unitario ni cantidad: no permite replicar a Bandiera, Prat y Valletti (2009). La fuga sigue como rango de sensibilidad (0,02-0,06-0,14).
10. **Quedaron sin abrir:** el informe original de la CGR sobre obras inconclusas, BID (2018), la evaluación PIMA del FMI, la revisión del gasto del Banco Mundial, Echeverry-Fergusson-Querubín (2004), la Comisión del Gasto (2017) y los casos del PAE (sección 8).

## 2. Ejecución territorial

### 2.1 Qué es cada fuente y cómo se agregó

| Fuente | Cobertura | Qué trae | Cómo se usó |
|---|---|---|---|
| CHIP histórico, «Presupuesto de Gastos Ordinarios Histórico» (CGR, `i4a7-qxuj`) [1] | 2008-2020, trimestral, ≈26,5 millones de filas | Apropiación definitiva, compromisos, obligaciones y pagos por entidad, cuenta, vigencia y recurso; 1.100 municipios y sus entes descentralizados | Cuenta `2.3*` (inversión), vigencia «Vigencia Actual», trimestre 4 (acumulado del año). Agregado por año y por municipio con SoQL; unido a los grupos de la MDM de 2016 [4] |
| CUIPO, «Programación de Gastos» (CGR, `d9mu-h6ar`) [2] | 2023-2026, trimestral | Apropiación inicial y definitiva por entidad, cuenta (la inversión va en `2.99` «Consolidación»), BPIN y ámbito | Apropiación definitiva de `2.99`, vigencia actual, diciembre de 2023, 2024 y 2025, por ámbito (departamentos A438, municipios A439, Bogotá A440) |
| CUIPO, «Ejecución de Gastos» (CGR, `4f7r-epif`) [3] | 2023-2026, trimestral | Compromisos, obligaciones y pagos; incluye la fuente de financiación (por ejemplo SGP propósito general libre inversión) pero no la apropiación | Cuenta `2.3` exacta (nivel de inversión). Las filas repiten el gasto en 4-5 niveles de cuenta: sumar `2.3*` sin filtrar da cuatro o cinco veces la apropiación |
| SGR, gastos histórico (CGR, `wtyw-nhcv`) [5] y regalías (MinHacienda, `g4qj-2p2e`) [6] | 2016-2018; 2025-2026 | Presupuesto bienal del SGR con compromisos y pagos; recursos aprobados a proyectos | Razón por trimestre |
| MDM (DNP, `nkjx-rsq7`) [4] | 2016-2020 | Grupo de dotaciones iniciales (Ciudades y G1 a G5) por municipio | Grupos de 2016 fijos hacia atrás, como hace M3 |

**Definición usada.** Compromisos (o pagos) sobre apropiación definitiva de inversión, con corte a diciembre y solo vigencia actual (sin reservas ni cuentas por pagar). Dos cortes: **administración central** (entidades con código CHIP que empieza en `21`, como Zipaquirá, Soacha, Chía, Funza y Mosquera; es una inferencia del patrón de códigos, el conjunto de datos no la documenta) y **todas las entidades** (incluye institutos, empresas de servicios y entes descentralizados). El CHIP histórico trae solo municipios: no encontré gobernaciones.

### 2.2 Serie 2009-2019: compromisos sobre apropiación de inversión municipal

Tabla 1. Administración central municipal, por grupo de la MDM (grupos de 2016 aplicados hacia atrás). Cálculo propio sobre [1] y [4].

| Año | Total | Ciudades (13) | G1 | G2 | G3 | G4 | G5 | Pagos/apropiación (total) | Apropiación (billones corrientes) |
|---|---|---|---|---|---|---|---|---|---|
| 2009 | 0,845 | 0,901 | 0,789 | 0,792 | 0,795 | 0,835 | 0,829 | 0,732 | 34,8 |
| 2010 | 0,839 | 0,891 | 0,796 | 0,799 | 0,777 | 0,825 | 0,811 | 0,644 | 38,4 |
| 2011 | 0,860 | 0,886 | 0,839 | 0,854 | 0,823 | 0,847 | 0,845 | 0,722 | 41,3 |
| 2012 | 0,801 | 0,845 | 0,747 | 0,778 | 0,788 | 0,800 | 0,807 | 0,703 | 40,0 |
| 2013 | 0,814 | 0,881 | 0,778 | 0,765 | 0,770 | 0,758 | 0,770 | 0,676 | 53,6 |
| 2014 | 0,844 | 0,883 | 0,803 | 0,832 | 0,813 | 0,824 | 0,841 | 0,713 | 55,8 |
| 2015 | 0,886 | 0,889 | 0,881 | 0,899 | 0,895 | 0,886 | 0,862 | 0,768 | 59,2 |
| 2016 | 0,862 | 0,911 | 0,820 | 0,830 | 0,826 | 0,829 | 0,851 | 0,776 | 53,3 |
| 2017 | 0,861 | 0,909 | 0,816 | 0,822 | 0,832 | 0,834 | 0,853 | 0,765 | 62,9 |
| 2018 | 0,881 | 0,902 | 0,854 | 0,868 | 0,877 | 0,874 | 0,879 | 0,778 | 68,2 |
| 2019 | 0,897 | 0,911 | 0,862 | 0,893 | 0,912 | 0,921 | 0,912 | 0,796 | 72,9 |

Media 2009-2019 del total: **0,854** (mínimo 0,801 en 2012; máximo 0,897 en 2019); pagos/apropiación: media 0,734. Todas las entidades (misma definición): 0,831; 0,831; 0,826; 0,767; 0,792; 0,807; 0,846; 0,797; 0,795; 0,808; 0,855 (media 0,814; apropiación de 107,9 a 162,5 billones corrientes). **No usar 2008** (apropiación en cero) **ni 2020** (el conjunto llega solo al tercer trimestre).

Medianas municipales (administración central; p10 = decil inferior):

| Año | Ciudades | G1 | G2 | G3 | G4 | G5 |
|---|---|---|---|---|---|---|
| 2012 | 0,840 (p10 0,75) | 0,751 (0,48) | 0,770 (0,58) | 0,780 (0,62) | 0,811 (0,63) | 0,842 (0,62) |
| 2016 | 0,882 (0,78) | 0,807 (0,63) | 0,814 (0,66) | 0,823 (0,63) | 0,847 (0,62) | 0,862 (0,68) |
| 2019 | 0,918 (0,87) | 0,908 (0,81) | 0,921 (0,80) | 0,925 (0,80) | 0,932 (0,84) | 0,938 (0,84) |

### 2.3 Serie 2023-2025: CUIPO (departamentos, municipios y Bogotá)

Tabla 2. Inversión, vigencia actual, corte de diciembre, billones corrientes. Apropiación definitiva de `2.99` en [2]; compromisos, obligaciones y pagos de `2.3` en [3]. Cálculo propio.

| Año | Ámbito | Apropiación | Compromisos | Obligaciones | Pagos | Comp./aprop. | Oblig./aprop. | Pagos/aprop. |
|---|---|---|---|---|---|---|---|---|
| 2023 | Departamentos | 36,1 | 31,9 | 29,6 | 28,6 | 0,886 | 0,821 | 0,793 |
| 2023 | Municipios | 88,2 | 81,8 | 76,1 | 73,7 | 0,927 | 0,863 | 0,835 |
| 2023 | Bogotá | 19,5 | 19,1 | 19,1 | 16,6 | 0,977 | 0,977 | 0,853 |
| 2024 | Departamentos | 39,9 | 35,4 | 33,3 | 32,2 | 0,887 | 0,835 | 0,807 |
| 2024 | Municipios | 96,0 | 86,8 | 82,8 | 80,5 | 0,904 | 0,863 | 0,838 |
| 2024 | Bogotá | 22,1 | 21,2 | 21,2 | 19,3 | 0,960 | 0,960 | 0,874 |
| 2025 | Departamentos | 48,3 | 43,4 | 39,8 | 38,8 | 0,899 | 0,824 | 0,804 |
| 2025 | Municipios | 115,9 | 105,5 | 97,7 | 95,2 | 0,910 | 0,843 | 0,822 |
| 2025 | Bogotá | 24,6 | 24,3 | 24,3 | 21,6 | 0,986 | 0,986 | 0,876 |

Totales (tres ámbitos): comp./aprop. 0,924 (2023), 0,908 (2024), 0,917 (2025); oblig./aprop. 0,869 en 2024 y 0,857 en 2025.

**Salvedades.** (i) La apropiación y la ejecución salen de dos árboles de cuentas distintos (`2.99` y `2.3`) de la misma familia CUIPO: la razón es plausible (coincide en nivel con el CHIP de 2019 y con el 0,876 de compromisos del SGP de propósito general de 2024 que usa T14), pero no es una razón por línea. (ii) Bogotá reporta obligaciones iguales a compromisos. (iii) Es autorreporte. (iv) Las cifras de 2025 están a diciembre; no se comprobó que sean definitivas.

### 2.4 SGR: presupuesto bienal

Tabla 3. Compromisos y pagos sobre apropiación definitiva del presupuesto de gastos del SGR (CHIP-SGR, `wtyw-nhcv`) [5]; cálculo propio.

| Corte | Apropiación (billones corrientes) | Comp./aprop. | Pagos/aprop. | Nota |
|---|---|---|---|---|
| Dic. 2016 (cierre del bienio 2015-2016) | 17,3 | 0,835 | 0,649 | Una sola foto de 2016 |
| Dic. 2017 (fin del primer año de 2017-2018) | 12,3 | 0,564 | 0,255 | Solo cuenta de inversión `2.3.0*`: 0,565 |
| Sep. 2018 (tercer trimestre del segundo año) | 15,4 | 0,729 | 0,368 | El cuarto trimestre de 2018 trae 1.291 filas y 3,0 billones: captura incompleta, se descarta |
| 2025-2026 (MinHacienda, `g4qj-2p2e`) | 57,9 de presupuesto de inversión | 0,779 de recursos aprobados a proyectos | n. d. | 23.043 proyectos; es aprobación, no compromiso |

Lectura: el 0,556 que usa T14 («compromiso de recursos territoriales de inversión en 2014, por prensa») coincide con la lectura de diciembre del primer año de un bienio (0,564), y el cierre de bienio queda en 0,78-0,84. Hay que fechar en qué punto del bienio se mide antes de comparar con el PGN, que es anual.

### 2.5 Lo que las series dicen sobre los mecanismos de M3

- **Ciclo político local (patrón 14, ν).** La razón cae en el primer año de cada periodo local y sube al final: 0,860 (2011) → 0,801 (2012), −5,9 puntos; 0,886 (2015) → 0,862 (2016), −2,4 puntos; máximos en 2015 (0,886) y 2019 (0,897). Es el mismo signo que la caída de proyectos nuevos de regalías de T13, pero aquí es compromiso sobre apropiación de todo el gasto de inversión. Sirve para estimar ν con datos de 2009-2019 (no de 2000-2015: 2000-2008 no tiene apropiación en este conjunto).
- **Capacidad (θ_cap).** En compromiso/apropiación, Ciudades supera a los demás grupos en 2009-2014 (0,85-0,90 frente a 0,75-0,85); desde 2016 G4 y G5 igualan o superan a G1-G3 (2016-2018: G5 0,85-0,88 frente a 0,82-0,88 de G1 a G4); en 2019 los grupos de abajo son los más altos (G4 0,921). La dotación inicial de la MDM no predice el primer tramo del embudo. Hipótesis (sin probar aquí): los municipios pequeños ejecutan sobre todo transferencias con destino fijado y presupuestan poco por encima de lo que reciben; los grandes presupuestan más recursos propios, vigencias futuras y adiciones que luego no comprometen. Por eso conviene estimar θ_cap sobre obligación/compromiso o pagos/apropiación y juzgar el resultado fuera de muestra con el CUIPO de 2023-2025, como ya prevé M3.
- **Calidad del dato.** En el CHIP los pagos superan a las obligaciones en todos los años (por ejemplo 2019, todas las entidades: pagos/apropiación 0,723 frente a 0,583 de obligaciones/apropiación): el campo «obligaciones» está subreportado. M3 no debe usarlo para el tramo r^o territorial antes de 2020.

## 3. Ejecución nacional: la serie del PTE, recalculada

Recalculé con el libro de ejecución del PTE (`2-1-a-ejecucion-pgn-2000-2026-precios-corrientes`, cuadros 2, 3 y 4) [7]. Razones de la inversión del PGN sobre apropiación (sin unidades monetarias: son razones).

| Año | Comprom./aprop. | Oblig./aprop. | Pagos/aprop. | PGN con deuda: oblig./aprop. | PGN sin deuda: oblig./aprop. |
|---|---|---|---|---|---|
| 2000 | 0,803 | 0,732 | 0,548 | 0,907 | 0,886 |
| 2001 | 0,915 | 0,659 | 0,627 | 0,903 | 0,860 |
| 2002 | 0,856 | 0,562 | 0,517 | 0,890 | 0,841 |
| 2003 | 0,979 | 0,667 | 0,635 | 0,919 | 0,876 |
| 2004 | 0,952 | 0,651 | 0,615 | 0,895 | 0,870 |
| 2005 | 0,940 | 0,672 | 0,647 | 0,917 | 0,886 |
| 2006 | 0,927 | 0,651 | 0,618 | 0,908 | 0,874 |
| 2007 | 0,883 | 0,795 | 0,698 | 0,929 | 0,910 |
| 2008 | 0,974 | 0,867 | 0,749 | 0,930 | 0,936 |
| 2009 | 0,933 | 0,855 | 0,737 | 0,902 | 0,909 |
| 2010 | 0,936 | 0,797 | 0,705 | 0,864 | 0,884 |
| 2011 | 0,947 | 0,840 | 0,657 | 0,941 | 0,935 |
| 2012 | 0,943 | 0,861 | 0,680 | 0,949 | 0,935 |
| 2013 | 0,952 | 0,889 | 0,709 | 0,919 | 0,941 |
| 2014 | 0,960 | 0,876 | 0,728 | 0,932 | 0,920 |
| 2015 | 0,968 | 0,875 | 0,728 | 0,939 | 0,926 |
| 2016 | 0,971 | 0,865 | 0,728 | 0,910 | 0,928 |
| 2017 | 0,981 | 0,877 | 0,716 | 0,949 | 0,941 |
| 2018 | 0,969 | 0,779 | 0,769 | 0,876 | 0,906 |

Medias de la inversión: 2000-2006: 0,910 / 0,656 / 0,601; **2007-2017: 0,950 / 0,854 / 0,712**; 2000-2018: 0,936 / 0,777 / 0,674. Con solo recursos de la Nación (cuadro 3), obligación/apropiación de inversión 2007-2017 = **0,850** y 2000-2018 = 0,765; con recursos propios, 0,871 en 2007-2017. No recalculé 2019-2025 (la distribución de columnas del cuadro 5 exige otra lectura); para esos años valen las cifras de T13 (0,71, 0,57 y 0,64 en 2023-2025; 0,768 en 2000-2024).

**Reconciliación del patrón 12.** El «la nación ejecuta cerca de 85-90 %» corresponde a obligación/apropiación de inversión del PGN en 2007-2017 (0,854; máximo 0,889 en 2013) y a la meta de 0,85 de TX-1. El 76,8 % de T13 es la media 2000-2024, que arrastra 2000-2006 (0,656) y 2019-2025. El «87 % nacional» frente al 55,6 % del SGR compara obligación anual del PGN con compromiso de un presupuesto bienal en otro punto del ciclo (sección 2.4).

## 4. Antes de 2000

**No apareció serie de apropiación contra compromiso de la nación para 1970-1999 en fuentes abiertas.**

- El libro del PTE empieza en 2000 [7]. El archivo del DNP de ejecuciones de departamentos de 1984-2005 (42 cuentas por departamento, millones corrientes; lo abrí) trae ingresos y gastos ejecutados (formación bruta de capital e inversión social), **sin apropiación** [19]. Los de municipios (1984-1992 y 1993-1999) tienen el mismo formato según el catálogo del repositorio; el de 1993-1999 se descargó (HTTP 200) pero no lo abrí.
- Junguito y Rincón (2004), Borrador 318 del Banco de la República [8], reconstruye series fiscales de 1899 a 2003 en base de caja (operaciones efectivas de caja), no de ejecución presupuestal; solo para 1960-1963 usan ejecución. Su fuente para 1905-1979 es el *Informe Financiero del Contralor*: ahí está la serie, en papel. El texto no cuantifica la rigidez: la califica («una de las mayores inflexibilidades del manejo presupuestal»).
- Puntos aislados ya recogidos en las fichas (sin re-verificar en el original): 42,7 % de gastos más reservas de inversión de 1979 en reservas (ficha 1978); «49,4 centavos por peso» ejecutado en los ochenta y rezago de 1,1 % del PIB en 1990 (plan 1990, cap. V); pago de 48 % de la apropiación de inversión en 1999 (T13).
- **Continuidad con la serie del PTE.** Pagos sobre apropiación de inversión: ≈0,49 (1980s), 0,48 (1999) frente a 0,548 (2000), 0,601 (media 2000-2006) y 0,712 (media 2007-2017). Los cuatro puntos y la serie dibujan una tendencia creciente, que respalda (sin probarla) la advertencia de la síntesis 01: en los planes de 1970-1999 la ejecución pudo ser mucho más baja que en 2007-2017, y no estar medida. Es una hipótesis con tres anclas.

**Ruta para cerrarlo (requiere biblioteca).** *Informe Financiero* de la Contraloría General de la República, 1970-1999 (Biblioteca Luis Ángel Arango y biblioteca de la CGR); *Cuenta General del Presupuesto y del Tesoro*; informes del DNP al Congreso sobre ejecución del PND (Sinergia, desde 1991); Comisión de Racionalización del Gasto y de las Finanzas Públicas (1997), que Junguito y Rincón mencionan.

## 5. Rigidez y patrón 8

**Una sola definición.** Se recomienda la de H1 [9]: inflexibilidad del gasto total del GNC con intereses, según el CARF (2024: 90,6 %; 2019-2025: de 87,3 a 90,6 %, media 89,1 %). Las otras cifras de 2024-2025 son otras definiciones o versiones: 89,6 % (CARF, abril de 2025, misma serie antes de revisión), 88,4 % (derivada sobre gasto primario), 83 % (comunicado 11 del CARF, «gasto actual»), 86,4 % (MFMP 2025, no se abrió) y 93,7 % (Bases de 2026, sobre el PGN; no se abrió). El 93,7 % no se reproduce con una definición simple del PTE: **(funcionamiento + servicio de la deuda) / total del PGN da 80-86 % en 2019-2026** (83,3; 85,8; 82,7; 80,2; 80,3; 80,9; 84,7; 84,7 %), así que la distancia entre 83 y 94 % se explica por qué se cuenta como rígido (vigencias futuras, FEPC, bonos pensionales, deuda de entidades) y por la base (PGN o GNC), no por un error de una fuente.

**Indicador mínimo del PTE, 2000-2025** (cálculo propio, propuesta de proxy): (gastos de personal + transferencias + intereses) / (funcionamiento + intereses + inversión), en apropiaciones del PGN, sin amortizaciones.

| Año | Proxy (%) | Transferencias (% de la base) | Intereses (% de la base) | Personal (% de la base) | CARF (% del gasto total GNC) |
|---|---|---|---|---|---|
| 2000 | 76,6 | 43,2 | 18,1 | 15,3 | n. d. |
| 2003 | 78,8 | 43,0 | 21,7 | 14,1 | n. d. |
| 2005 | 78,0 | 47,9 | 17,7 | 12,4 | n. d. |
| 2009 | 69,7 | 43,6 | 14,3 | 11,8 | n. d. |
| 2012 | 68,2 | 44,3 | 11,2 | 12,7 | n. d. |
| 2013 | 67,7 | 43,4 | 11,5 | 12,8 | n. d. |
| 2015 | 69,3 | 44,4 | 11,3 | 13,6 | n. d. |
| 2017 | 75,5 | 49,6 | 12,2 | 13,7 | n. d. |
| 2018 | 77,2 | 49,0 | 13,4 | 14,8 | n. d. |
| 2019 | 75,7 | 50,4 | 11,3 | 14,0 | 90,0 |
| 2020 | 80,3 | 58,3 | 10,4 | 11,6 | 90,1 |
| 2022 | 72,8 | 48,5 | 12,2 | 12,1 | 88,0 |
| 2024 | 74,5 | 49,5 | 13,4 | 11,7 | 90,6 |
| 2025 | 77,8 | 51,4 | 14,1 | 12,3 | 89,7 |

**Qué vale y qué no.** (i) Correlación con el CARF en 2019-2025: **0,57** (n = 7); brecha media de nivel: 13,4 puntos (el CARF cuenta vigencias futuras, bonos y deuda de entidades que el proxy no ve; usa otra base). **No sirve para sellar el nivel del patrón 8.** (ii) Sí muestra la forma de 2000-2018: la carga de intereses cae de 18-22 % de la base (2000-2005) a 10-11 % (2012-2015) y el peso de las transferencias sube de 43 a 50 % hacia 2017-2020; el proxy toca fondo en 2012-2013 (67,7-68,2) y se recupera desde 2016. Coincide con el relato «pendular» de Herrera y Olaberría (2020) sobre Echeverry (2019), recogido en H1 («de 95 % a cerca de 75 %», luego de vuelta). (iii) Falta pensiones y salud por separado: están dentro de «Transferencias» en el PTE (hojas C11 a C13 por sector, o el Anexo al mensaje presidencial, sin abrir).

**No se abrió** Echeverry, Fergusson y Querubín (2004), «La batalla política por el presupuesto de la nación: inflexibilidades o supervivencia fiscal», Documento CEDE 2004-01, Universidad de los Andes (cita completa tomada de [8]; el repositorio de Uniandes no estaba entre las URL que pude abrir); tampoco el informe final de la Comisión del Gasto y la Inversión Pública (2017) ni los MFMP (bloqueo Radware).

## 6. Obra terminada y fuga

### 6.1 Obras inconclusas (patrón 12)

- Cifras vigentes (de T13, de prensa): 2.039 proyectos y $16,2 billones (dic-2021); 1.753 y $15,2 billones (jul-2023); 1.795 y $21,1 billones (ene-2024). **No encontré el informe original de la Contraloría**: no hay conjunto en datos.gov.co (búsqueda en el catálogo por «obras inconclusas» y «elefantes blancos» sin resultados) y no pude buscar su URL. Sigue sin saberse si $21,1 billones es valor del proyecto o lo comprometido.
- **BID (2018), *Mejor gasto para mejores vidas*** (la «ineficiencia de 4,8 % del PIB»): `publications.iadb.org` devuelve 403 y `flagships.iadb.org` 503, con `curl` y con `WebFetch`. La cifra queda **sin verificar**; no se cita en esta nota como dato. M3 ya la deja como chequeo de coherencia sin peso, y contiene la fuga.
- **PIMA del FMI y revisión del gasto del Banco Mundial**: no pude buscarlos (sin cuota de búsqueda) ni conozco una URL directa; `infrastructuregovernance.imf.org` no resolvió. Sin dato.
- Lo que sí hay de «obra que funciona» es el avance físico-financiero del SGR (T13: la plata va 6 puntos adelante de la obra; 6,5 % de los proyectos de 2012-2019 siguen «en ejecución») y nada equivalente para el PGN ni para los municipios. Nadie publica en abierto qué parte de lo pagado termina en obra que funciona.

### 6.2 Estimaciones de fuga identificadas

Tabla 4. Ninguna da una tasa de desvío de la inversión pública colombiana.

| Estudio | Qué mide | Cifra que se pudo leer | Uso en M3 |
|---|---|---|---|
| Bandiera, Prat y Valletti (2009), *AER* 99(4): 1278-1308 [11] | Desperdicio «activo» (con beneficio para el decisor) y «pasivo» en compras de bienes estandarizados de entes públicos de Italia, con un experimento de política | El desperdicio pasivo es **83 %** del desperdicio total estimado (resumen del *AER*, confirmado en Crossref) | Peldaño 3 (otro país). Método: dispersión de precios de bienes homogéneos. Solo da el reparto activo/pasivo, no la tasa en Colombia |
| Gallego, Prem y Vargas (2020), «Inefficient Procurement in Times of Pandemia» (SSRN 3600572; preprint OSF `js8by`) [12] | SECOP de contratos de gobiernos locales de enero a abril de 2020 (357.875 contratos, USD 4.500 millones); diferencias en diferencias por riesgo de corrupción del municipio | +1 desviación estándar de riesgo de corrupción: +1,2 puntos porcentuales en la probabilidad de un contrato directo con sobrecosto (50 % de la media) y +2,4 puntos en prórrogas (92 % de la media); ≈ +1 punto en la probabilidad de un contrato a un donante de campaña. Alertas de sobrecosto de la Contraloría: media de 0,12 por municipio | Probabilidades, no pesos. Sirve para el *riesgo* de sobrecosto por municipio; no para φ. Es un preprint de 2020 (en ese texto aparece citada la nota de La Silla Vacía: más de 40 % de 48 contratos con sobreprecio, muestra de prensa) |
| Gulzar, Rueda y Ruiz (2021), *AJPS* 65(4): 932-946 [13] | Regresión discontinua sobre los límites de aportes de campaña en municipios colombianos | Límites más laxos aumentan los contratos a donantes del elegido y empeoran su calidad: más probabilidad de sobrecosto. Las magnitudes no estaban en el resumen y no abrí el texto | Es el estudio más cercano a «lo que cuesta repartir contratos a quien financia»; mide donantes, no cuotas de coalición |
| Ruiz (2017), «The Power of Money» (manuscrito inédito citado en [12]) [14] | Consecuencias de elegir a un político financiado por donantes | **No lo encontré**: ni en Crossref ni en el repositorio citado | Sin dato |
| Fergusson y otros (2023) | Estudiantes inexistentes en la nómina | Ya usado (3,5 % de la cuenta de nómina de transferencias) | Ya está en M3 |

**Nota de identificación.** «The Real Winner's Curse» (Fergusson, Querubín, Ruiz y Vargas, SSRN 2912915) **no** trata de contratos ni de donantes: mide cómo la elección ajustada de partidos de izquierda excluidos sube los ataques paramilitares. Quien lo cite como el estudio de Ruiz sobre donantes se equivoca de artículo.

**Tienda Virtual y Acuerdos Marco.** El consolidado abierto de la Tienda Virtual (`rgxm-mmea`, 169.444 órdenes) [17] trae el total por orden, el proveedor y la descripción de los ítems en un texto libre, **sin precio unitario ni cantidad**; con eso no se puede replicar la dispersión de precios de Bandiera, Prat y Valletti. La réplica exigiría la base por ítem de cada Acuerdo Marco (Colombia Compra Eficiente), que no encontré en datos.gov.co.

**Pérdida por cuotas (H06).** Sigue sin estimación causal. El efecto de Gulzar, Rueda y Ruiz es el vecino más cercano, y mide la influencia de los donantes, no las cuotas parlamentarias. La regla 5 de la arquitectura (intervalo simétrico) no cambia.

## 7. Qué corrige o completa

| Documento | Qué cambia |
|---|---|
| `sintesis/04-medidas-y-escenarios.md`, cuadro 1.2 (ejecución territorial: 0,876 / 0,72 / 0,556) | El 0,72 «medio» es un supuesto más bajo que lo observado. Compromisos/apropiación de inversión municipal: 0,80-0,90 en 2009-2019 (media 0,854) y 0,89-0,93 en 2023-2025. Propuesta de niveles: alto 0,90 (2019; 2023-2025), medio 0,85 (media 2009-2019), bajo 0,77-0,80 (2012; todas las entidades 0,767). El 0,556 pasa a parámetro aparte del SGR, con perfil bienal 0,56 → 0,78-0,84 |
| `docs/motores/M3-estado-por-dentro.md`, debilidad 5 | «CUIPO no trae apropiación» es falso: `d9mu-h6ar` la trae (2023-2026). El CHIP histórico la trae de 2009 a 2019. Corregir también la ventana de θ_cap y ν: la muestra empieza en **2009**, no en 2000 (2008 tiene apropiación cero). El campo de obligaciones del CHIP está subreportado antes de 2020 |
| M3, θ_cap | Con compromiso/apropiación el gradiente por grupo MDM es plano o negativo: la regla de rechazo 2 («θ_cap no le gana al nulo») puede activarse. Probar la especificación sobre pagos/apropiación y sobre la cola baja |
| M3, ν y patrón 14 | Hay serie para estimar y validar: −5,9 y −2,4 puntos en el primer año del periodo local (2012, 2016) |
| Arquitectura, patrón 12 | Partir en cuatro: (a) nación 0,854 de obligación/apropiación de inversión 2007-2017 (sellable con el PTE, medias 2000-2006 y 2019-2025 aparte); (b) territorio por separado (sección 2); (c) obras inconclusas y (d) BID siguen sin fuente primaria abierta |
| Patrón 12, «la nación ejecuta más que el territorio» | Cierto en compromiso hasta 2017 (0,93-0,98 frente a 0,80-0,90); **falso en obligación 2023-2025** (territorio 0,82-0,86 frente a 0,57-0,71 de la nación) |
| Arquitectura, patrón 8 | Definición única del CARF (H1). El proxy del PTE da la forma de 2000-2018, no el nivel |
| `sintesis/03-contrafactuales.md`, TX-1 | El 0,85 de la meta es la media de 2007-2017 de obligación/apropiación de inversión (0,854; 0,850 con solo recursos de la Nación): correcto. El «máximo observado 0,89 (2013)» también (0,889). La advertencia «antes de 2000 no hay serie» se mantiene |
| `sintesis/01-por-que-no-funcionaron.md` (sesgo de datos antes de 2000) | Se mantiene con respaldo parcial: pagos/apropiación de inversión ≈0,49 (1980s) y 0,48 (1999) frente a 0,71 (2007-2017). La subestimación de la ejecución como causa en 1970-1999 es plausible, no probada |
| Conclusión «se firma, pero no se entrega» | Ahora hay evidencia territorial del tramo «se firma» (compromisos 0,80-0,93). El tramo «se entrega» sigue sin medida en el territorio: solo existe el avance físico de los proyectos del SGR (T13) |

## 8. Lo que queda sin dato, con la ruta

| Hueco | Estado | Ruta |
|---|---|---|
| Ejecución nacional 1970-1999 | Sin dato abierto | *Informe Financiero* de la CGR; Cuenta General del Presupuesto y del Tesoro; Biblioteca Luis Ángel Arango; Comisión de Racionalización del Gasto (1997) |
| Ejecución territorial 2000-2008 | Sin apropiación en datos abiertos (el CHIP histórico trae 2009 en adelante con apropiación; el DNP 2000-2012, solo ejecución) | Archivos FUT originales del CHIP/Contaduría; DNP, ejecuciones 2000-2012 (formato corto) sin apropiación |
| Ejecución de departamentos 2009-2019 | El CHIP histórico trae solo municipios | Conjunto de gobernaciones del CHIP en datos.gov.co (no localizado); CUIPO desde 2023 sí los trae |
| Ejecución territorial 2020-2022 | Hueco entre CHIP (hasta 2020 incompleto) y CUIPO (desde 2023) | CUIPO anterior a 2023 (no está en el catálogo consultado) |
| Rigidez por componente 1990-2018 | Proxy del PTE; sin serie por componente | Echeverry, Fergusson y Querubín (2004); Echeverry (2019, inédito); Anexo al mensaje presidencial (pensiones, salud); MFMP con navegador |
| Informe original de obras inconclusas (CGR) | Sin abrir | Contraloría General de la República, «Diagnóstico Nacional de Elefantes Blancos y Obras Inconclusas» (2021, 2023, 2024) |
| BID (2018), PIMA, revisión del gasto del Banco Mundial | Sin abrir | Pendiente de una corrida con búsqueda web; BID bloquea a clientes automáticos |
| Precios unitarios de Acuerdos Marco | No replicable con el consolidado abierto | Base por ítem de cada Acuerdo Marco de Colombia Compra Eficiente |
| Casos del PAE con fallo o informe oficial | No buscado (sin cuota) | Contraloría, Procuraduría y Fiscalía; solo con fallo o informe oficial, según el encargo |
| Magnitudes de Gulzar, Rueda y Ruiz; paper de Ruiz (2017) | Sin leer / no encontrado | Texto completo de *AJPS* 65(4) |

## Fuentes

1. Contraloría General de la República, «Presupuesto de Gastos Ordinarios Histórico» (CHIP), datos.gov.co, `i4a7-qxuj`, https://www.datos.gov.co/d/i4a7-qxuj (API SoQL: `https://www.datos.gov.co/resource/i4a7-qxuj.json`). Consulta del 5-dic-2026. Dato oficial, autorreporte.
2. Contraloría General de la República, «OVCF - CUIPO - Programación de Gastos», `d9mu-h6ar`, https://www.datos.gov.co/d/d9mu-h6ar. Periodos 2023-2026.
3. Contraloría General de la República, «OVCF - CUIPO - Ejecución de Gastos», `4f7r-epif`, https://www.datos.gov.co/d/4f7r-epif.
4. DNP, Medición de Desempeño Municipal, grupos de dotaciones iniciales (2016-2020), `nkjx-rsq7`, https://www.datos.gov.co/api/views/nkjx-rsq7/rows.csv?accessType=DOWNLOAD.
5. Contraloría General de la República, «Presupuesto de Gastos del Sistema General de Regalías (SGR) Histórico», `wtyw-nhcv`, https://www.datos.gov.co/d/wtyw-nhcv.
6. Ministerio de Hacienda y Crédito Público, «Ejecución Presupuestal de Regalías», `g4qj-2p2e`, https://www.datos.gov.co/d/g4qj-2p2e.
7. Ministerio de Hacienda y Crédito Público, Portal de Transparencia Económica, ejecución del PGN 2000-2026 a precios corrientes, https://www.pte.gov.co/documents/d/pte/2-1-a-ejecucion-pgn-2000-2026-precios-corrientes-a-30-de-noviembre?download=true (cuadros 2 a 5). Dato oficial.
8. Junguito, R. y Rincón, H. (2004), «La política fiscal en el siglo XX en Colombia», Borradores de Economía 318, Banco de la República, https://www.banrep.gov.co/docum/ftp/borra318.pdf. Estimación académica.
9. Nota `investigacion/fuentes/H1-hueco.md` (agente `hueco-1`): rigidez del CARF 2019-2027, cuatro cifras de 2024-2025 y Herrera y Olaberría (2020), https://hdl.handle.net/10986/33571.
10. Fichas y síntesis del repositorio: `temas/T13-del-plan-a-la-obra.md`, `temas/T14-descentralizacion-y-territorio.md`, `sintesis/03-contrafactuales.md` (TX-1), `sintesis/04-medidas-y-escenarios.md` (1.2), `docs/ARQUITECTURA-MOTOR.md` (patrones 8, 12 y 14), `docs/motores/M3-estado-por-dentro.md`, `pnd/1978-plan-de-integracion-nacional.md`, `pnd/1990-la-revolucion-pacifica.md`.
11. Bandiera, O., Prat, A. y Valletti, T. (2009), «Active and Passive Waste in Government Spending: Evidence from a Policy Experiment», *American Economic Review* 99(4): 1278-1308, DOI 10.1257/aer.99.4.1278, https://www.aeaweb.org/articles?id=10.1257/aer.99.4.1278. Estimación académica (Italia).
12. Gallego, J., Prem, M. y Vargas, J. F. (2020), «Inefficient Procurement in Times of Pandemia» (versión anterior: «Corruption in the Times of Pandemia», SSRN 3600572, DOI 10.2139/ssrn.3600572), preprint https://osf.io/js8by/download (DOI 10.31235/osf.io/js8by). Estimación académica, sin revisión de pares en esta versión.
13. Gulzar, S., Rueda, M. R. y Ruiz, N. A. (2021), «Do Campaign Contribution Limits Curb the Influence of Money in Politics?», *American Journal of Political Science* 65(4): 932-946, DOI 10.1111/ajps.12596 (resumen vía Crossref). Cuasiexperimental (regresión discontinua).
14. Ruiz, N. A. (2017), «The Power of Money. The Consequences of Electing a Donor Funded Politician», manuscrito inédito, citado en [12]. No localizado.
15. Echeverry, J. C., Fergusson, L. y Querubín, P. (2004), «La batalla política por el presupuesto de la nación: inflexibilidades o supervivencia fiscal», Documento CEDE 2004-01, Universidad de los Andes. Cita tomada de [8]. No abierto.
16. Fergusson, L., Querubín, P., Ruiz, N. A. y Vargas, J. F., «The Real Winner's Curse», SSRN 2912915, DOI 10.2139/ssrn.2912915 (violencia paramilitar y elecciones ajustadas; no trata de contratos).
17. Agencia Nacional de Contratación Pública, «Tienda Virtual del Estado Colombiano - Consolidado», `rgxm-mmea`, https://www.datos.gov.co/d/rgxm-mmea.
18. Metadatos de artículos: API de Crossref, https://api.crossref.org/works/10.1257/aer.99.4.1278 y los DOI de [12], [13] y [16].
19. DNP, ejecuciones presupuestales de departamentos 1984-2005 (abierto) y de municipios 1993-1999 (descargado, sin abrir), `colaboracion.dnp.gov.co/CDT/Desarrollo%20Territorial/` (archivos `Copia de EjecucionesPresupuestales...xls`).

## Verificación

> Agente `hueco-6`, que es quien escribe la nota: **un verificador adversarial todavía no la ha revisado.** Cada cifra principal se contrastó con una segunda fuente o con una segunda lectura de la misma. Estado: «verificada» (otra fuente independiente coincide), «consistente» (otra lectura de los mismos datos coincide) o «parcial» (solo coincide el orden de magnitud).

| # | Cifra principal | Segunda fuente | Resultado | Estado |
|---|---|---|---|---|
| 1 | Obligación/apropiación de inversión del PGN, 2007-2017: **0,854** (solo Nación: 0,850) | (a) Los cuadros 3 y 4 del mismo libro (Nación y recursos propios) suman, año por año, los del cuadro 2 (2000: apropiación 7.621 contra 7.620, obligación 5.582 contra 5.582; 2007, 2013, 2017 y 2018 sin diferencias). (b) TX-1 (síntesis 03) trae «0,85 (media de 2007-2017)» y máximo observado 0,89 (2013), calculados por otro agente con T03. (c) T13 trae 76,8 % para 2000-2024; mi media 2000-2018 (0,777) y 2000-2006 (0,656) son compatibles con ella si 2019-2024 promedia ≈0,74 (resultado implícito, no comprobado) | Coincide con (a) y (b) | Verificada |
| 2 | Compromisos/apropiación de inversión municipal: **0,897 en 2019** (media 0,854 en 2009-2019, administración central) | (a) CUIPO 2023: 0,927 en municipios, con otro conjunto de datos y otro árbol de cuentas; (b) T14: 0,876 de compromisos del SGP de propósito general en 2024; (c) CUIPO 2024: 0,904 en municipios. No hay una segunda fuente del mismo año (el DNP no publica la razón) | Mismo nivel y misma banda en tres fuentes de otros años | Parcial (plausibilidad) |
| 3 | CUIPO 2024, municipios: **0,904** de compromisos/apropiación (0,863 de obligaciones) | (a) En la tabla de ejecución, el nivel `2.3` es igual a la suma de sus hijos de nivel 3, 5, 8 y 11 (86,8; 86,8; 86,8 y 86,7 billones), así que no hay doble conteo en ese nivel. (b) La apropiación de `2.99` (96,0 billones) pertenece a otro árbol: la razón no es por línea. (c) Bogotá reporta obligación = compromiso, señal de autorreporte | La razón es estable en los tres años (0,904 a 0,927) y concuerda con el CHIP de 2019 | Consistente |
| 4 | SGR: **0,564** a diciembre de 2017 (0,556 de 2012-2014 por prensa) | (a) El subconjunto de inversión `2.3.0*` da 0,565 (misma tabla). (b) El cierre del bienio 2015-2016 da 0,835 y el tercer trimestre de 2018, 0,729, de modo que la razón sube dentro del bienio. (c) MinHacienda, 2025-2026: recursos aprobados 45,1 de 57,9 billones (0,779, otra medida). La captura del cuarto trimestre de 2018 es incompleta y se descartó | Orden de magnitud y perfil bienal consistentes entre tres fuentes; los años no coinciden con la lectura de prensa | Parcial |
| 5 | Desperdicio pasivo = **83 %** del desperdicio estimado (Bandiera, Prat y Valletti) | (a) Página del *AER* (resumen y metadatos); (b) Crossref (mismo resumen, volumen 99, número 4, páginas 1278-1308, agosto de 2009) | Coinciden las dos lecturas | Verificada |
| 6 | Proxy de rigidez del PTE: correlación **0,57** y brecha de **13,4** puntos con el CARF (2019-2025) | La serie del CARF de H1, tabla 1 (90,0; 90,1; 87,9; 88,0; 87,3; 90,6; 89,7). Recalculé la correlación y la brecha con esos siete valores y el proxy de apropiaciones | Coincide; el nivel del proxy no sirve para sellar el patrón 8 (lo dice la propia nota) | Consistente |

**Lo que no se verificó y no debe citarse como dato:** 4,8 % del PIB del BID; $21,1 billones de obras inconclusas (solo prensa, como en T13); magnitudes de Gulzar, Rueda y Ruiz; el 93,7 % de las Bases de 2026; el 86,4 % del MFMP.

**Trampas de lectura que quedan.** (i) El CHIP histórico mezcla municipios y entes descentralizados; la restricción a la administración central (código `21`) se infirió. (ii) Las apropiaciones agregadas del CHIP saltan de 150,6 a 120,5 billones entre 2015 y 2016 (todas las entidades): hay cambios de cobertura; las razones son más estables que los niveles. (iii) Valores corrientes: no compare los billones entre años sin deflactar. (iv) El grupo de la MDM es de dotaciones iniciales de 2016, no de desempeño, y se aplicó hacia atrás.
