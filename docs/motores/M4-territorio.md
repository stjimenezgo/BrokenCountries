# M4 · Territorio: control y favorabilidad

> 5-dic-2026 · Rama `contrafactuales-pnd`. Especificación del motor M4 a partir de `docs/ARQUITECTURA-MOTOR.md` (secciones 2.1 a 2.8 y 4.1 a 4.5), `docs/CHOQUES-MOTOR.md` con `datos/matriz_choques.json`, `docs/FUENTES-MOTOR.md` con `datos/catalogo_fuentes.json`, las fichas temáticas T12 y T14 y las secciones 11 y 12 de las fichas de plan. En la matriz de choques y en el catálogo, M4 reúne tres módulos: `territorio`, `ilegal` y `tierra` (este último lo comparte con M2 para la distribución). No cambia código. Los mismos datos, en `datos/motores/M4.json`.
>
> **Qué cambió frente a la orientación del arquitecto, porque lo pide la evidencia:** (1) los choques entran una sola vez: por la favorabilidad neta de cada armado frente al Estado, o moviendo un componente que ya está en ella, salvo los que tienen su propia ecuación (el sanitario en la salida del dominio; la ayuda, la aspersión, el anuncio y el choque andino en la contienda de la coca; la demanda en el precio); (2) las transiciones son un logit multinomial sobre siete estados conjuntos (los tres de control, con el tipo de armado en disputa y dominio), y el logit anidado queda como variante; (3) el previo del vacío usa solo la entrada de un rival tras la salida de las AUC, porque las razones de la salida de las FARC caen en la bóveda y las de los sucesores miden la reentrada del mismo tipo; (4) la ayuda de EE. UU. lleva un coeficiente por tipo armado, relativo al Estado, sin decidir de antemano quién responde; (5) los canales con datos dentro de 1993-2012 (El Niño y La Niña, oro, protesta contra armados) se estiman en la cadena, y los que empiezan después de 2012 (drones, cobertura, migración venezolana, pandemia) quedan sin cifra para no gastar la bóveda; (6) el desplazamiento se genera desde la violencia y no como un pulso aparte; (7) los votos coaccionables son una exposición, no un efecto, para no usar dos veces el estudio que calibra M8; (8) la red de capacidad estatal la calcula M3 y M4 la lee, para no aplicar dos veces el derrame entre vecinos.
>
> **Corregido el 5-dic-2026** con los hallazgos de tres verificaciones independientes (matemática; evidencia; choques y acople). La sección «Verificación», al final, dice qué se hizo con cada uno. Lo que cambió de fondo: la cadena estima solo la favorabilidad neta de cada armado frente al Estado, con su escala fija; cada choque entra por un solo canal; los arranques son los de la cadena de 7 estados; la salida de un armado quita masa antes de las transiciones; el contrafactual no da valores negativos; la red de capacidad la calcula M3; M4 da el precio de la coca en escenarios; y el contrato dice qué entradas no tienen productor.

## Qué resuelve

Responde Q8a: quién disputa el control de cada departamento (E1) o municipio (E3) y cómo lo mueven las tendencias y los choques, con mapas por subregión de la probabilidad de dominio estatal, disputa y dominio armado por tipo, y la favorabilidad de controlar de cada actor, que es lo que pidió Edwin. Aporta a Q2a (cuánto pesaron los precios, la ayuda de EE. UU., Venezuela, el clima y la tecnología en la violencia y la coca), a Q2b (los armados como grupo que presiona), a Q3 (cómo la capacidad estatal, que M3 calcula con su red de municipios, cambia el control) y a Q7 (una medida no es robusta si sube la violencia). Lo hace con una cadena oculta de tres estados de control, con el tipo de armado en la disputa y el dominio, cuyas transiciones dependen de la favorabilidad neta de cada armado frente al Estado; de los estados salen la violencia por responsable, la coca, el desplazamiento, la tierra abandonada, el recaudo local y los votos coaccionables. Calidad esperada: baja a media, porque no hay verdad externa del control.

**Escala:** 33 departamentos con 2 o 3 estados en E1; unos 1.100 municipios con los límites de 1993 en E3, solo si pasa el control de datos de la semana 4; salida pública por las 16 subregiones PDET y el resto; acople con las 6 regiones del zoom. **Paso:** Anual. Es el séptimo del paso anual: lee lo que ese año ya calcularon M1, M7, M5, M8, M3 y M6, y corre antes de M2. Municipal desde 1993 (versión departamental desde 1970, decisión D6). Estima con 1993-2012 y valida con 2013-2024.

## Estado

| Símbolo | Qué es | Unidad | Rango | Valor inicial y su fuente |
|---|---|---|---|---|
| $Z_{i,t}$ | Estado de control coercitivo latente de la unidad i: Estado dominante (E), disputa (D) o armado dominante (A). En D y A lleva el tipo del armado que encabeza: insurgente (I), contrainsurgente o sucesor (C) o criminal (O) | categórico (7 estados conjuntos) | E, D_I, D_C, D_O, A_I, A_C, A_O | No se observa: se infiere con la ecuación M4.14 |
| $\pi_{i,t}(s,k)$ | Probabilidad filtrada (en la historia) o propagada (en un escenario) de cada estado conjunto; π^arm = 1 − π(E) es la de disputa o dominio armado | fracción | [0, 1]; suman 1 | 1988-1992 filtrada con las bases de presencia (`osorio-2023-presencia-armados-siete-bases`) y las acciones bélicas del CNMH (`cnmh-sievcac-datos-gov-co-api`). La versión departamental arranca en 1970 con los eventos del CNMH, que tienen subregistro fuerte en los setenta (54 masacres en toda la década) |
| $\text{Vac}_{k,i,t}$ | Vacío: parte de la unidad que dejaron, en los últimos L_V años, los armados distintos de k y que el Estado no ocupó | fracción de la unidad | [0, 1] | 0 en el arranque |
| $H_{i,t}$ | Hectáreas de coca (con tope en el área apta de la unidad) | ha | 0 a 261.386 en el total nacional (2024) | 136.918 ha en 164 municipios en 2001 (`simci-coca-municipal-2001-2024`, serie revisada; el informe de 2003 publicó 144.800). Antes de 2001 solo hay series nacionales de EE. UU. (`incsr-colombia-estadisticas-1992-2000`), con un corte de método en 1999 que no se encadena sin factor de enlace |
| $q_t$ | Fracción de la tierra cultivable que controlan los productores de coca (submódulo de Mejía y Restrepo); se deriva del área y de L, que no tiene respaldo directo | fracción | 0,23 a 0,34 (1999-2000) y 0,12 a 0,17 (2005-2006) según L; 0,52 en 2024 con L = 500.000 es extrapolación fuera del estudio (cálculo propio); tope 0,6 | 0,323 en 1999-2000 y 0,164 en 2005-2006 con L = 500.000 (Mejía y Restrepo, Tabla 1, p. 52, con el área de UNODC en su versión de 2009: 161.700 y 82.000 ha; `mejia-restrepo-2008-cede-2008-19-calibracion`) |
| $A^{oro}_{i,t}$ | Área de explotación de oro de aluvión sin autorización: dato, no lo genera M4; sirve para validar el signo de la violencia en las unidades auríferas desde 2018 | ha | 59.255 a 69.198 ha ilícitas en 2018-2020 (EVOA); 88.860 en 2025 según las Bases del PND 2026 (DNP, otra fuente) | 59.255 ha ilícitas en 2018 (EVOA, `minenergia-evoa-oro-aluvion`, que solo cubre 2018-2020); antes de 2018 solo la exposición aurífera fija de M1 |
| $T^{ab}_{i,t}$ | Tierra abandonada o despojada acumulada, neta de la restitución | ha | 1,2 a 10 millones en el total nacional según la estimación (ocho bases y métodos distintos, no un intervalo estadístico) | 0 en 1985; se acumula con la ecuación M4.28. Ocho estimaciones del total en CNMH (2016), Tabla 49, p. 329 (`cnmh-2016-tierras-y-conflictos-rurales`) |
| $w^{y}_{i,t}$ | Cuña de cada salida y (violencia, coca, desplazamiento, recaudo local): la parte que el modelo no explica; para el control, la innovación del filtro ν (M4.31) | la de cada salida | sin tope (ν suma 0) | Lo observado menos lo modelado en la corrida base (regla 1 de la arquitectura); en la prueba de estructura se congela en su promedio de 1993-2012 |

La favorabilidad no es un acervo: se recalcula cada año con M4.1 a M4.5 a partir de los componentes de la tabla que va con M4.3. La capacidad estatal tampoco es un estado de M4 por ahora: la propia la calcula M3 (M3.18) y M4 la lee (M4.16); la red de AGJR entre municipios queda asignada a M4 y está por restaurar (integración del 5-dic). Las dimensiones administrativa (desempeño municipal, desempeño fiscal, predial, ejecución) y electoral (quién gobierna) del vector de control son datos observados, no estados del modelo; las banderas de autoridad étnica y zona de silencio son datos fijos o lentos.

## Ecuaciones

Notación: i es la unidad (departamento en E1, municipio con los límites de 1993 en E3); t, el año; s ∈ {E, D, A} el estado de control; k, j ∈ {I, C, O} el tipo de armado (insurgente, contrainsurgente o sucesor, criminal); a, el actor (E es el Estado). Los estados conjuntos son E, D_k y A_k. Glosario de símbolos que podrían confundirse: π_{i,t}(·) es la probabilidad de cada estado y π^arm_{i,t} = 1 − π_{i,t}(E) la de disputa o dominio armado; π⋆_{i,t}(v) es la probabilidad suavizada del EM; Vac es el vacío (no la violencia); V_{p,i,t} es la violencia letal del responsable p e ι_p su intensidad; Dsp son las personas desplazadas (no el estado D); m es solo el multiplicador de M8; Π^apt_t es la fracción del territorio apto para la coca en disputa o dominio armado (nacional) y Π^s_{r,t} la fracción de la población de la región r del zoom en el estado s; una Δ de un contrafactual es siempre la diferencia con la corrida base de la misma semilla.

### M4.1 · Componentes en unidades comparables

$$
z_{c,i,t} = \frac{x_{c,i,t} - \bar{x}_{c}}{\max\big(s_{c},\ \varepsilon\big)}, \qquad \bar{x}_{c},\ s_{c}\ \text{agrupados en unidades y años de 1993-2012}
$$

Cada componente de la favorabilidad (renta potencial de la coca, presupuesto, presencia del Estado…) se pasa a unidades comparables: se le resta su promedio y se divide por su desviación, calculados juntando todas las unidades y todos los años de 1993-2012 (así los componentes fijos, como la rugosidad, tienen desviación). Un componente sin datos en esa ventana (drones, desde 2018; cobertura de MinTIC, desde 2015) no se estandariza: entra como exploración con su escala declarada. La coca municipal de 1993-2000 se enlaza con la departamental con un factor explícito. En escenarios, z se recorta a ±4. *Tipo: identidad · peldaño 1.*

### M4.2 · Favorabilidad descriptiva de cada actor

$$
\tilde{F}_{a,i,t} = \frac{1}{\lvert B_a \rvert}\sum_{c \in B_a} z_{c,i,t} \;-\; \frac{1}{\lvert K_a \rvert}\sum_{c \in K_a} z_{c,i,t}, \qquad \tilde{F}^{pub}_{a,i,t} = \frac{\tilde{F}_{a,i,t} - \text{media}(\tilde{F}_{a})}{\text{de}(\tilde{F}_{a})}
$$

Para cada actor se promedia lo que le da controlar la unidad (B_a) y se resta el promedio de lo que le cuesta (K_a), con pesos iguales fijados por regla. Como la diferencia de dos promedios tiene una desviación menor que 1, el mapa se publica reestandarizado (media 0 y desviación 1 entre unidades y años): está en desviaciones estándar. Es el mapa por actor que pidió Edwin, también el del Estado, y es la favorabilidad que reciben M8 y el atlas: no estima nada. *Tipo: regla · peldaño 1.*

### M4.3 · Favorabilidad de los que disputan el control

$$
F_{a,i,t} = \sum_{c} \beta_{a,c}\, z_{c,i,t} + G_{a,i,t}, \qquad a \in \{E, I, C, O\}
$$

Para el Estado y los tres tipos armados, la favorabilidad es la suma pesada de sus componentes más los términos de los choques externos (G): así, cada choque cambia lo que le conviene a cada actor. La cadena solo ve la diferencia entre cada armado y el Estado (M4.5), así que la F de cada actor no se estima por separado: se estiman los pesos de esa diferencia. *Tipo: dinámica · peldaño 2.*

**Componentes de la favorabilidad por actor** (lo que pidió Edwin; los datos son peldaño 1, los pesos se estiman en peldaño 2):

| Actor | Lo que le da controlar ($B_a$) | Lo que le cuesta ($K_a$) | Datos |
|---|---|---|---|
| Estado | Recaudo potencial (base del predial y valor agregado, con el índice de cumplimiento local de M6), votos de la coalición, infraestructura que proteger (oleoductos, vías), legitimidad (de M6) | Despliegue: distancia a la capital, rugosidad del terreno y área | FUT y CHIP, IGAC, Registraduría, MinDefensa; presencia y capacidad de M3 |
| Gobierno local y maquinarias | Presupuesto capturable (SGP, SGR, regalías), contratos, votos | Competencia electoral y control fiscal | FUT, CHIP, SECOP, Registraduría (`cede-panel-municipal`) |
| Oposición (un rol, no una ideología) | Votos y alcaldías alcanzables | Riesgo de violencia política | Registraduría, MOE (`moe-mapas-riesgo-electoral`) |
| Organizaciones civiles y étnicas | Tierra, autonomía (resguardos y consejos comunitarios), servicios | Violencia selectiva y cooptación | ANT, CINEP, Somos Defensores; titulación colectiva 1980-2012 (`f14-ahmed-johnson-vasquez-cortes-2025-titulacion-colectiva-y-ataques-1980-2012`) |
| Medios | Audiencia (población conectada) | Amenaza armada y mercado | FLIP, MinTIC, Media Ownership Monitor |
| Iglesias | Fieles y mediación | Competencia religiosa | Latinobarómetro, Pew, sacerdotes por diócesis (H8) |
| Armados I, C y O (los mismos componentes para los tres; los pesos se estiman por tipo en E3) | Renta potencial de la coca (aptitud × rendimiento × conversión a cocaína × precio en finca; sin el área sembrada, para no cerrar un lazo que la estimación no ve), oro (exposición × precio), presupuesto capturable (SGP), base de extorsión (valor agregado o luces), corredores (frontera, ríos, costa), votos coaccionables en año electoral, cambio político local (gana la alcaldía por margen estrecho una fuerza antes excluida: sin alcaldías previas en el municipio y nunca en la coalición de gobierno nacional; el peso se estima por tipo con signo libre y el patrón reservado 28 lo prueba) | Presencia y capacidad del Estado (de M3), educación (costo de reclutar, de M7), resistencia civil (protestas contra armados; sin productor todavía) | `simci-coca-municipal-2001-2024`, `f16-bm-pink-sheet-commodities-1960-2026`, `h4-dane-valor-agregado-municipal-2011-2024p`, `h4-li-2020-ntl-armonizada-dmsp-viirs-1992-2024`, Registraduría; aptitud de M1; M3 y M7 |

Solo el Estado y los tres tipos armados disputan el control en la cadena (M4.6 a M4.9). Para los demás actores la favorabilidad es una salida descriptiva (M4.2) y la utilidad que usan los agentes de M8. Las organizaciones civiles y étnicas entran además como costo de los armados, por la protesta y las autonomías (choque de ideas y movimientos). Los vecinos no son un componente: entran una sola vez, por el rezago espacial (M4.10). Cada variable tiene un solo canal: si es componente, su choque la mueve con el mismo peso y no lleva otro coeficiente.

### M4.4 · Suma de los choques

$$
G_{a,i,t} = G^{tec}_{a,i,t} + G^{ter}_{a,i,t} + G^{ide}_{a,i,t} + G^{nat}_{a,i,t} + G^{mig}_{a,i,t} + G^{eco}_{a,i,t}
$$

Seis familias de choque entran por la favorabilidad, cada una con su término en la sección de choques. La sanitaria no: actúa solo en la salida del dominio armado (M4.8) y en el precio en finca (M4.24), porque su mecanismo es propio del estado de dominio. Ningún choque mueve a la vez un componente z y un término G: un efecto, un canal. Un término apagado vale cero; uno sin evidencia entra como intervalo marcado o como exploración sin cifra. Cada término lleva su propio peldaño. *Tipo: identidad · peldaño 1.*

### M4.5 · Favorabilidad neta: lo que la cadena identifica

$$
N_{k,i,t} = F_{k,i,t} - F_{E,i,t} = \sum_{c} \delta_{k,c}\, z_{c,i,t} + G_{k,i,t} - G_{E,i,t}, \qquad \delta_{k,c} = \beta_{k,c} - \beta_{E,c}, \qquad k \in \{I, C, O\}
$$

Cuánto más le conviene controlar la unidad al armado de tipo k que al Estado. Es lo único que entra a las transiciones, así que la cadena estima los δ (tres por componente) y fija F_E = 0: la favorabilidad estimada de cada armado es relativa al Estado, y un efecto común a todos los actores se cancela. *Tipo: identidad · peldaño 1.*

### M4.6 · Transiciones entre estados vecinos

$$
\Pr\big(Z_{i,t}=v \mid Z_{i,t-1}=u\big) = \frac{\exp(\eta_{u \to v,i,t})}{\sum_{w \in \mathcal{V}(u)} \exp(\eta_{u \to w,i,t})}, \quad \eta_{u \to u}=0, \quad \mathcal{V}(E)=\{E, D_k\},\ \mathcal{V}(D_k)=\{E, D_k, A_k, D_j\},\ \mathcal{V}(A_k)=\{D_k, A_k\}
$$

Cada año una unidad solo puede pasar a un estado vecino: del dominio estatal a la disputa, de la disputa a uno de los dos dominios o a otro armado en disputa, y del dominio armado a la disputa. La probabilidad es un logit multinomial; quedarse es la referencia. Se aplica a la probabilidad que queda después de las salidas de los armados (M4.11). *Tipo: decisión · peldaño 2.*

### M4.7 · Índices hacia el armado

$$
\eta_{E \to D_k} = \alpha_{ED} + \gamma_k + N_{k,i,t} + \rho^{+}\big(\bar{W}^{arm}_{i,t-1} - \bar{W}^{arm}_{\circ}\big) + \beta_V\,\text{Vac}_{k,i,t}, \qquad \eta_{D_k \to A_k} = \alpha_{DA} + N_{k,i,t} + \rho^{+}\big(\bar{W}^{arm}_{i,t-1} - \bar{W}^{arm}_{\circ}\big)
$$

La entrada de un armado y su paso a dominio comparten el efecto de la favorabilidad neta, con coeficiente fijo en 1 (β⁺ ≡ 1 fija la escala: N y sus pesos solo se identifican juntos), y el del contagio de los vecinos (ρ⁺), medido como desvío frente a la fracción media de vecinos armados de 1993-2012 (W̄°), para que apagar el contagio no cambie el nivel. El vacío solo empuja la entrada. El multiplicador de M8 no entra aquí: actúa en la pérdida del dominio (M4.8). *Tipo: dinámica · peldaño 2.*

### M4.8 · Índices hacia el Estado

$$
\eta_{D_k \to E} = \alpha_{DE} - \beta^{-} N_{k,i,t} - \rho^{-}\big(\bar{W}^{arm}_{i,t-1} - \bar{W}^{arm}_{\circ}\big), \qquad \eta_{A_k \to D_k} = \alpha_{AD} - \beta^{-} N_{k,i,t} - \rho^{-}\big(\bar{W}^{arm}_{i,t-1} - \bar{W}^{arm}_{\circ}\big) - \beta_S\,\overline{\text{Rig}}_t - \ln m^{T}_{k,i,t}
$$

El Estado recupera una unidad en disputa, o abre la disputa donde domina un armado, con más probabilidad cuanto menor sea la favorabilidad neta del armado (β⁻ ≥ 0 se estima) y cuanto menos armados estén los vecinos. Durante una pandemia, las reglas sanitarias que imponen los armados donde dominan bajan la salida del dominio (β_S, con el rigor medio del año; exploración). ln m^T es el multiplicador de M8 (M8.20), en log de momios: resta en la pérdida del dominio, así que con μ_T > 0 el armado contrainsurgente aliado con un actor político local pierde menos el dominio, que es el sentido que le da M8 (integración del 5-dic: antes sumaba, con el signo contrario). Existe solo con M8 prendido, se acota en ±2,303 (m entre 0,1 y 10), actúa sobre los momios frente a quedarse y solo corre en exploración. *Tipo: dinámica · peldaño 2.*

### M4.9 · Reemplazo del armado en la disputa

$$
\eta_{D_k \to D_j} = \alpha_{rep} + \gamma_j - \gamma_k + N_{j,i,t} - N_{k,i,t}, \qquad j \neq k
$$

En una unidad en disputa, el tipo armado que encabeza puede cambiar por un rival, más si al rival le conviene más la unidad (F_j − F_k = N_j − N_k). Así entran las guerras entre armados sin una ecuación aparte. α_rep tiene un previo N(−3, 1), porque el reemplazo es raro; su neutro es «sin reemplazo» (α_rep → −∞), y esa variante se publica. *Tipo: dinámica · peldaño 2.*

### M4.10 · Rezago espacial

$$
\bar{W}^{arm}_{i,t-1} = \sum_{j} w_{ij}\,\pi^{arm}_{j,t-1}, \qquad \pi^{arm}_{j,t-1} = 1 - \pi_{j,t-1}(E), \qquad \sum_{j} w_{ij} = 1, \qquad \bar{W}^{E}_{i,t-1} = 1 - \bar{W}^{arm}_{i,t-1}
$$

Fracción de los vecinos (por límites y corredores: ríos, vías, fronteras y costas) que el año anterior estaba en disputa o bajo dominio armado; la del Estado es su complemento, así que es un solo regresor, y ρ⁺ y ρ⁻ se distinguen porque actúan en filas distintas de la matriz de transición. Una unidad sin vecinos (isla) toma el valor de su departamento. El contagio no distingue el tipo de armado: la versión por tipo (vecinos del mismo k) es una variante. *Tipo: identidad · peldaño 1.*

### M4.11 · Salida de un armado y vacío

$$
\text{Sal}_{j,i,t} = X_{j,t}\big[\pi_{i,t-1}(D_j) + \pi_{i,t-1}(A_j)\big], \qquad \pi^{pre}_{i,t}(E) = \pi_{i,t-1}(E) + \sum_{j}\text{Sal}_{j,i,t}, \qquad \pi^{pre}_{i,t}(D_k) = (1 - X_{k,t})\,\pi_{i,t-1}(D_k), \qquad \pi^{pre}_{i,t}(A_k) = (1 - X_{k,t})\,\pi_{i,t-1}(A_k), \qquad \text{Vac}_{k,i,t} = \big(1 - p^{Est}_{i,t}\big)\min\Big(1,\ \sum_{\ell=1}^{L_V}\sum_{j \neq k}\text{Sal}_{j,i,t-\ell}\Big)
$$

Cuando un tipo armado se desmoviliza (X_j es la fracción que sale ese año, según los registros de la ARN), su masa sale de la disputa y del dominio antes de las transiciones y la unidad queda sin armado (estado E). Durante los L_V años siguientes sube el riesgo de que entre un rival, salvo en la medida en que llegue el Estado (p^Est, de M3, de 0 a 1): el vacío es la parte vaciada que el Estado no ocupó, con tope 1, y β_V es el aumento de los momios de entrada de un rival por cada año que dura. La masa no se reparte de una vez entre el Estado y los rivales, porque esa entrada es justo la que mide el vacío: se contaría dos veces. Con L_V = 0 la suma está vacía y no hay vacío. *Tipo: regla · peldaño 2.*

### M4.12 · Observación con tasa de registro y atribución

$$
y_{f,k',i,t} \mid (s,k) \sim \text{BN}\Big(r_{f,\tau(t)}\,\max\big(\mu_{f,s},\ \varepsilon\big)\,A_f(k' \mid k)\,e_{f,i,t},\ \kappa_f\Big), \qquad \sum_{k'} A_f(k' \mid k) = 1, \qquad \Pr\big(y^{bin}_{f,i,t}=1 \mid s,k\big) = 1 - \exp\big(-r_{f,\tau(t)}\,\mu_{f,s}\,e_{f,i,t}\big)
$$

Lo que registra cada fuente de inferencia depende del estado latente, de cuánto registra esa fuente en ese periodo (r), del tamaño de la unidad (e: el área para los conteos de acciones bélicas y 1 para las bases de presencia) y, cuando la fuente nombra al responsable, de una matriz de atribución con error (A_f: la fila de cada tipo verdadero suma 1, con un previo concentrado en la diagonal fijado en `patrones.json`). Los conteos son binomiales negativos (BN, con dispersión κ_f), no Poisson; las bases binarias se leen como «al menos un reporte». En 1993-2012 hay dos clases de observable: acciones bélicas del CNMH y bases de presencia, más las anomalías de la MOE de 2010-2012 si se consiguen. Las alertas de la Defensoría empiezan en 2017: solo sirven para propagar y validar. *Tipo: observación · peldaño 1.*

### M4.13 · Previo de las tasas de registro

$$
\ln r_{f,\tau} \sim \mathcal{N}\big(\ln \bar{r}_{f,\tau},\ \sigma_r^{2}\big), \qquad r_{f,\tau_{ref}} \equiv 1
$$

Solo el producto de la tasa de registro por la emisión se identifica: por eso la tasa del periodo de referencia de cada fuente vale 1 y las demás se miden contra ella, con un previo fuerte cuyo centro (la razón entre periodos) se fija antes de estimar según lo que se sabe de cada fuente (el corte de método de ViPAA en 1998, el cambio de cobertura de UCDP en 1999). Sin ese previo, la cadena reproduciría cualquier mapa cambiando la tasa. *Tipo: regla · peldaño 1.*

### M4.14 · Filtro (historia) y propagación (escenario)

$$
\pi_{i,t} \propto \big(\pi^{pre}_{i,t} P_{i,t}\big) \odot \Lambda_{i,t}, \qquad \Lambda_{i,t}(s,k) = \prod_{g}\Big(\prod_{f \in g} p\big(y_{f,i,t} \mid s,k\big)\Big)^{\omega_g}; \qquad \text{escenario: } \pi_{i,t} = \pi^{pre}_{i,t} P_{i,t}
$$

En la historia, la probabilidad de cada estado se actualiza con lo que registran las fuentes ese año (Λ es la verosimilitud de esos registros en cada estado). Las fuentes comparten sesgos de registro (las zonas de silencio): por eso se agrupan, y cada grupo g pesa con un exponente ω_g = 1/n_g, con n_g el número efectivo de fuentes del grupo fijado en `patrones.json`, para no contar varias veces la misma información. En un escenario o en un contrafactual no hay registros: la probabilidad solo se propaga con las transiciones del año (P). *Tipo: identidad · peldaño 1.*

### M4.15 · Estimación por EM con campo medio

$$
\mathcal{Q}(\Theta) = \sum_{i,t}\sum_{u,v}\xi_{i,t}(u,v)\ln P_{\Theta}\big(v \mid u, X_{i,t}\big) + \sum_{i,t}\sum_{v}\pi^{\star}_{i,t}(v)\sum_{f}\omega_{g(f)}\ln p_{\Theta}\big(y_{f,i,t} \mid v\big) + \ln p(\Theta)
$$

El algoritmo alterna dos pasos: con los parámetros del momento calcula, para cada unidad y año, la probabilidad suavizada de cada estado (π⋆) y de cada transición (ξ) usando todo el periodo; después elige los parámetros que mejor explican esas probabilidades, sumando los previos de todos (p(Θ): tasas de registro, α_rep, β_V, ρ± y pesos δ). El rezago espacial usa las probabilidades de la iteración anterior (campo medio), así que no es un EM exacto: se registra la verosimilitud de cada iteración para ver si deja de subir. En el paso M se impone el orden de las emisiones (presencia: μ_E ≤ μ_D ≤ μ_A; combates máximos en D) para anclar los nombres de los estados. *Tipo: regla · peldaño 2.*

### M4.16 · Capacidad estatal: la lee de M3

$$
c_{i,t} = s^{M3}_{i,t}, \qquad \mathbf{p}^{Est}_{i,t} = \mathbf{PE}^{M3}_{i,t} = \Big(\frac{s_{i,t}}{100},\ \frac{I^{\text{ef}}_{i,t}}{\text{pob}_{i,t}}\Big)
$$

M4 lee la capacidad propia y la presencia efectiva de M3 (M3.20), que ya llegan en fracción: cada una de sus dos partes entra como un componente de la favorabilidad del Estado, con su peso estimado (M4.1 estandariza cada componente). Integración del 5-dic: la red de Acemoglu, García-Jimeno y Robinson no la calcula hoy ningún motor, porque M3.18 la dejó para M4 y esta ecuación la dejaba para M3. Queda asignada a M4, porque la pendiente (0,016 a 0,022 por vecino) está medida en agencias: hay que restaurar la versión anterior, ln c = a + φ·Ω·ln c, con la matriz de vecinos del paquete de AGJR declarada, su radio espectral publicado, φ·ρ(Ω) ≤ 0,9 en cada corrida y un puente fijado por M0 entre la capacidad de M3 y las agencias. Hasta entonces corre con φ = 0 (neutro), y M2 no tiene de dónde leer su capacidad en red. *Tipo: identidad · peldaño 1.*

### M4.17 · Violencia letal por responsable

$$
\mathbb{E}\big[V_{k,i,t}\big] = \psi_V\,\iota_k\,\frac{\text{pob}_{i,t}}{10^{5}}\big[\pi_{i,t}(D_k) + \omega_A\,\pi_{i,t}(A_k)\big]\big(1 + \lambda_d\,A^{dr}_t\big), \qquad \mathbb{E}\big[V_{E,i,t}\big] = \psi_V\,\iota_E\,\frac{\text{pob}_{i,t}}{10^{5}}\sum_{k}\pi_{i,t}(D_k)
$$

Las muertes que causa cada tipo armado salen de la probabilidad de que dispute o domine la unidad, y las de agentes del Estado, de la disputa. ψ_V fija el nivel e ι es la intensidad de cada responsable: no es su parte del total, sino la intensidad por unidad de ocupación que reproduce el reparto de HRDAG (ι_k proporcional a la parte de k entre su ocupación media de 1985-2012 ponderada por población, normalizado para que la suma de ι por la ocupación sea 1). Los drones suben la letalidad de los armados según su adopción (λ_d, exploración; A^dr de M1). Los demás choques llegan aquí solo a través de los estados. *Tipo: dinámica · peldaño 4.*

### M4.18 · Homicidios totales y violencia documentada

$$
h_{i,t} = \frac{10^{5}}{\text{pob}_{i,t}}\sum_{p \in \{E,I,C,O\}} V_{p,i,t} + h^{fondo}_{i,t}, \qquad V^{doc}_{p,i,t} = \bar{r}^{doc}\,V_{p,i,t}, \qquad V^{CNMH}_{p,i,t} = \bar{r}^{CNMH}\,V_{p,i,t}
$$

La tasa de homicidios es la violencia del conflicto más un fondo que no viene de él (delincuencia y diferencias de registro), que es la cuña de esta salida: los picos de 1991 y 2002 del patrón 15 la prueban (si la cuña explica más de la mitad de la variación, la violencia baja de calidad). r̄^doc es lo que documenta la integración de 44 fuentes de HRDAG (0,554 de lo estimado); el CNMH solo documenta menos (r̄^CNMH, de 0,2 a 0,3, intervalo marcado), y con ese factor se compara el modelo con el CNMH. *Tipo: identidad · peldaño 1.*

### M4.19 · Desplazamiento

$$
\mathbb{E}\big[\text{Dsp}_{i,t}\big] = \min\!\left(\text{pob}_{i,t},\ \psi_D\,\text{pob}_{i,t}\left(\frac{v^{arm}_{i,t}}{\bar{v}^{arm}}\right)^{\varepsilon_D}\right), \qquad v^{arm}_{i,t} = \frac{10^{5}}{\text{pob}_{i,t}}\sum_{p} V_{p,i,t}, \qquad \text{Dsp}_{i,t} = 0\ \text{si}\ \bar{v}^{arm} = 0
$$

El desplazamiento sale de la violencia armada de la unidad y no de un pulso aparte: con ε_D = 0,63, duplicar la violencia multiplica el desplazamiento por 1,55. v̄^arm es una constante de la corrida base (la violencia media de 1993-2012), que no se recalcula en cada corrida; si vale 0 no hay desplazamiento, y el desplazamiento nunca pasa de la población. ψ_D fija el nivel con el RUV (patrón 20). *Tipo: dinámica · peldaño 4.*

### M4.20 · Producción de coca

$$
Q_t = c_t\,y_t \sum_{i} H_{i,t}
$$

La producción potencial de cocaína es el área por el rendimiento de la hoja (y, en toneladas de hoja por hectárea y año) por la conversión de hoja a cocaína (c, en kilos por tonelada de hoja); las dos son tecnología que da M1, no parámetros fijos. Entre 2000 y 2006 el área cayó a la mitad y la producción solo 11 %, porque subió el rendimiento. *Tipo: identidad · peldaño 1.*

### M4.21 · Contienda por la tierra cultivable

$$
q_t = \min\!\left(q_{max},\ \frac{\theta_L\, n_p\, z_t}{\theta_L\, n_p\, z_t + \Gamma^{er,ef}_t}\right), \qquad \Gamma^{er,ef}_t = \max\!\Big(\varepsilon,\ \Gamma^{er}_t - 10^{-6}\,c_{asp}\big(\text{Asp}^{base}_t - \text{Asp}_t\big)\Big)\exp\!\big(-\phi_{coc}\,\text{Mov}^{coc}_t\big), \qquad \sum_{i} H_{i,t} = q_t L
$$

La fracción de la tierra cultivable que controlan los productores sale de una contienda entre el gasto de los n_p productores (z cada uno) y el del Estado contra la producción (Γ^er, de Colombia y EE. UU.), en la que el productor es 3,36 veces más eficiente. Con n_p ≈ 2,3 la forma reproduce las dos fotos del estudio (cálculo propio: 2,29 antes y 2,32 después del Plan Colombia). En un contrafactual, un cambio de la aspersión cambia el gasto por su costo (2.400 USD por hectárea; el 10⁻⁶ pasa a millones de USD, la unidad de Γ), y la movilización cocalera baja la erradicación efectiva. q tiene tope (0,6) y el gasto, piso. La forma de razón es la de Grossman y Mejía; la exacta se porta de Mejía y Restrepo (2016) antes de usarla. *Tipo: dinámica · peldaño 4.*

### M4.22 · Gasto de los productores y control armado

$$
z_t = \bar{z}\left(\frac{\Pi^{apt}_t}{\bar{\Pi}^{apt}}\right)^{\phi_q}\big(1 + \theta_{an}\,\text{An}_t\big)\exp\!\big(s_{and}\,(S^{and}_t - 1)\big), \qquad \Pi^{apt}_t = \frac{\sum_{i} \text{apt}_i\,\pi^{arm}_{i,t}}{\sum_{i} \text{apt}_i}, \qquad \text{An}_t = \sum_{\ell=1}^{3}\mathbf{1}\big[\text{anuncio en } t-\ell\big]
$$

El gasto de los productores en la contienda crece con el territorio apto para la coca que los armados disputan o dominan (φ_q, el libre de la coca; Π̄^apt es su promedio de 1993-2012 en la corrida base). El anuncio de 2014 (una decisión propia) sube el gasto durante los tres años siguientes, sin acumularse (θ_an, exploración): entra aquí y no en la aptitud, porque el reparto municipal se normaliza y ahí no movería el total. El cierre de la oferta andina sube el gasto desde 1994 en un escalón permanente (S^and vale 1 desde 1994 en la historia): s_and se fija para que la contienda reproduzca el salto del área de 1993 a 1994; en la historia ya está dentro de z̄ y solo pesa en el contrafactual «sin cierre del puente aéreo». z no depende directamente del precio de la coca: el precio llega por la renta armada (M4.25, M4.3 y Π^apt); un canal directo sería una variante sin evidencia. *Tipo: dinámica · peldaño 4.*

### M4.23 · Reparto municipal y aspersión

$$
H^{0}_{i,t} = q_t L\,\frac{\text{apt}_i\,\pi^{arm}_{i,t}\,u_{i,t}}{\sum_{j} \text{apt}_j\,\pi^{arm}_{j,t}\,u_{j,t}}, \qquad u_{i,t} = \exp\!\big(-B^{nm}_{r(i),t} - \beta_{dev}\,\tilde{x}^{dev}_{i,t} + \beta_{M,c}\,\tilde{x}^{M}_{i,t}\big), \qquad H_{i,t} = \min\!\left(\bar{H}_i,\ q_t L\,\frac{\max\big(0,\ H^{0}_{i,t} - \kappa_{asp}\,\text{Asp}_{i,t}\big)}{\sum_{j}\max\big(0,\ H^{0}_{j,t} - \kappa_{asp}\,\text{Asp}_{j,t}\big)}\right)
$$

Las hectáreas de cada unidad salen del total nacional, repartido según la aptitud, el control armado (π^arm = 1 − π(E)) y la disposición a sembrar (u): el freno no monetario de M6 (B^nm, en logit, por región del zoom; con B^nm = 0 no cambia nada), los proyectos de desarrollo alternativo (β_dev, exploración) y los migrantes (β_M,c, intervalo sin evidencia). Estos términos y la aspersión solo reubican la coca: el total lo fija la contienda (M4.21). La aspersión resta localmente de 0,02 a 0,065 ha por hectárea asperjada, y lo asperjado se desplaza a otra parte (Dion y Russler, `dion-russler-2008-replicacion-coca-departamental`). Ninguna unidad pasa de su área apta (H̄_i); si el denominador es casi 0, H vale 0 y se avisa. *Tipo: regla · peldaño 2.*

### M4.24 · Cocaína al consumidor y precios de la coca

$$
\Delta \ln Q^{cons}_t = \epsilon_{er}\,\Delta \ln\big(\Gamma^{er,EEUU}_t + \varepsilon\big) + \epsilon_{in}\,\Delta \ln\big(\Gamma^{in,EEUU}_t + \varepsilon\big), \qquad p^{may}_t = p^{may}_{ref}\left(\frac{Q_t}{Q_{ref}}\right)^{-1/b} e^{S^{dem}_t}, \qquad p^{finca}_t = s_f\,p^{may}_t\,\exp\!\big(-\beta_{S,c}\,\overline{\text{Rig}}_t/100\big)
$$

Cuánto baja la cocaína que llega a los países consumidores cuando sube 1 % el gasto de EE. UU. contra la producción (erradicación) o contra el tráfico (interdicción): 0,007 % y 0,296 % en la versión CEDE de 2009 (con la cofinanciación fija del estudio, 1 % más de ayuda es 1 % más de gasto total). En escenarios M4 es dueño del precio: el mayorista sigue a la producción con la elasticidad de la demanda b (supone que la incautación es una fracción constante de la producción) y a un choque de demanda externa (S^dem, exploración); el de la finca es una fracción fija del mayorista (s_f), que en una pandemia cae con el rigor y se recupera cuando el rigor baja (β_S,c, exploración). ref es el último año observado; en la historia los precios son los que transmite M1. *Tipo: dinámica · peldaño 4.*

### M4.25 · Rentas ilegales

$$
R^{coca,pot}_{i,t} = \text{apt}_i\,y_t\,c_t\,p^{finca}_t, \qquad R^{coca}_{i,t} = H_{i,t-1}\,y_t\,c_t\,p^{finca}_t, \qquad R^{oro}_{i,t} = \text{oro}_i\,p^{oro}_t\,\exp\!\big(\theta_{oro}\,T^{oro}_t\big)
$$

La renta potencial de la coca (aptitud × rendimiento × conversión × precio en la finca) es el componente de la favorabilidad armada: no usa el área sembrada, que depende del control, para no cerrar un lazo que la estimación no ve (la aptitud y el precio no dependen del control). La renta realizada, con el área del año anterior, es una salida para M2 y M8. La del oro es la exposición aurífera fija por el precio internacional; la técnica de la minería mecanizada (T^oro) no tiene serie ni efecto medido (θ_oro, exploración). Entran a la favorabilidad en logaritmo, ln(1 + R). *Tipo: identidad · peldaño 1.*

### M4.26 · Recaudo local en el contrafactual

$$
R^{loc,cf}_{i,t} = R^{loc,obs}_{i,t}\,\exp\Big(\zeta\,\Delta\pi^{arm}_{i,t} + \sum_{k}\zeta_k\,\Delta\pi_{i,t}(A_k)\Big), \qquad \Delta\pi = \pi^{cf} - \pi^{base}
$$

Si en un contrafactual sube la probabilidad de disputa o dominio armado frente a la corrida base de la misma semilla, el recaudo local cae cerca de 9,8 % por unidad de probabilidad (−10,3 puntos de log; dato de La Violencia, 1940-1953, con otra variable de tratamiento: pasar de un indicador de violencia a una probabilidad de control es un supuesto). La diferencia por tipo (ζ_k) no tiene estudio fuera del patrón reservado 26 y entra como intervalo; con ese intervalo ζ + ζ_C ≤ 0, así que esta ecuación no puede dar el signo positivo que el patrón 26 pide para el dominio contrainsurgente. En escenarios, el recaudo observado es la trayectoria base que fija el escenario. *Tipo: dinámica · peldaño 2.*

### M4.27 · Exposición electoral y presupuestal

$$
\text{VC}_{k,d,t} = \sum_{i \in d}\pi_{i,t}(A_k)\,\text{Elec}_{i,t}, \qquad \text{VD}_{k,d,t} = \sum_{i \in d}\pi_{i,t}(D_k)\,\text{Elec}_{i,t}, \qquad B^{cap}_{k,g,t} = \sum_{i \in g}\pi_{i,t}(A_k)\,B_{i,t}
$$

Cuántos electores y cuánto presupuesto territorial quedan en unidades bajo dominio (o en disputa) de cada tipo armado, por departamento d (M5 lo lee como fracción del voto: VC sobre el total de electores del departamento) y por grupo de municipios g (para M3). Es una exposición, no un efecto: lo que hace en el voto lo mide M8 (patrón 25) y lo que hace en la plata, M3 (la fuga armada como cota). Elec es el censo electoral de la Registraduría en la historia y la población en edad de votar de M7 en escenarios. *Tipo: identidad · peldaño 1.*

### M4.28 · Tierra abandonada

$$
T^{ab}_{i,t} = T^{ab}_{i,t-1} + f_{sub}\,\kappa_{ab}\,\bar{h}\,\text{Dsp}_{i,t} + \big(\beta_{inu}\,\text{Inu}_{i,t} + \beta_{bon}\,\tilde{B}_{i,t}\big)\big(1 - \text{tit}_i\big) - \text{Rest}_{i,t}
$$

Cada persona desplazada declara abandono de tierra con probabilidad 0,0054, y el predio medio de quien tenía tierra es de 13,2 ha (supone un predio por declarante). Esa cuenta da un piso declarado: 0,77 millones de ha en 1985-2026, por debajo de la estimación más baja del total (1,2 millones). El subregistro (f_sub) no tiene medición: entra como intervalo, de 1,57 a 13,1, lo que va del piso a las ocho estimaciones del CNMH. La restitución (Rest: hectáreas con orden de restitución, dato de la URT y decisión propia) resta. Las inundaciones donde no hay título (β_inu) y las bonanzas de precios (β_bon) podrían empujar el despojo: son exploración sin cifra. *Tipo: identidad · peldaño 1.*

### M4.29 · Seguridad, crimen y extorsión para el zoom

$$
S_{r,0} = \min\!\Big(1{,}2,\ \max\big(0{,}05,\ \text{sec}^{cfg}_r + \kappa_s\,(\Pi^{E}_{r,t_a} - \Pi^{E}_{r,2010})\big)\Big), \qquad K_{r,0} = 1{,}3 - S_{r,0}, \qquad X_{r,t} = \chi\,\max\big(0,\ \Pi^{arm}_{r,t} - \Pi^{arm}_{r,2010}\big), \qquad \Pi^{s}_{r,t} = \frac{\sum_{i \in r}\text{pob}_{i,t}\,\pi_{i,t}(s)}{\sum_{i \in r}\text{pob}_{i,t}}
$$

El ancla de seguridad de cada región del zoom en el año de arranque t_a parte del valor de Steven (`sec` de `src/config.js`, de 0,45 a 0,80) y suma un término aditivo con el cambio de la fracción de la población bajo dominio estatal frente a 2010, dentro de los límites de `src/model.js` (0,05 a 1,2). M4 no reemplaza la dinámica del zoom: solo cambia su ancla (sec₀), hacia la que el zoom sigue moviendo la seguridad con su propio gasto. El crimen inicial sigue la regla de Steven (1,3 menos la seguridad). La extorsión suma un costo a las empresas proporcional al aumento del dominio o la disputa armada. κ_s y χ no tienen medición: en neutro valen 0, y con el ancla en 2010 el zoom queda idéntico. *Tipo: regla · peldaño 5.*

### M4.30 · Agregación

$$
Y_{g,t} = \frac{\sum_{i \in g}\text{pob}_{i,t}\,y_{i,t}}{\sum_{i \in g}\text{pob}_{i,t}}, \qquad g \in \{\text{subregión PDET},\ \text{departamento},\ \text{región del zoom}\}
$$

Las salidas municipales se promedian con pesos de población (o se suman, si son conteos) a las 16 subregiones PDET y el resto (salida pública), a los 33 departamentos (validación) y a las 6 regiones del zoom (acople). *Tipo: identidad · peldaño 1.*

### M4.31 · Historia más diferencia

$$
y^{cf}_{i,t} = y^{obs}_{i,t}\,\frac{\hat{y}_{i,t}(\Theta,\ \text{palanca}') + \varepsilon}{\hat{y}_{i,t}(\Theta,\ \text{palanca}) + \varepsilon}, \qquad y^{cf,ad}_{i,t} = \max\Big(0,\ y^{obs}_{i,t} + \hat{y}_{i,t}(\Theta,\ \text{palanca}') - \hat{y}_{i,t}(\Theta,\ \text{palanca})\Big), \qquad \pi^{cf}_{i,t} \propto \max\big(0,\ \pi^{cf,pre}_{i,t} P^{cf}_{i,t} + \nu_{i,t}\big), \qquad \nu_{i,t} = \pi_{i,t} - \pi^{pre}_{i,t} P_{i,t}
$$

La respuesta a «¿y si…?» es lo observado más la diferencia entre dos corridas con los mismos parámetros, las mismas cuñas y la misma semilla: una con la palanca cambiada y otra sin cambiarla. Para conteos y hectáreas (violencia, desplazamiento, coca, tierra) la forma principal es proporcional, que no da valores negativos; la aditiva, recortada en 0, se publica como sensibilidad, y si el Δ cambia de signo entre las dos no se publica cifra (regla 1 de la arquitectura). Después de aplicar el Δ, las hectáreas se reescalan para que sumen q·L. Para el control, la cuña es la innovación del filtro (ν: cuánto movieron las fuentes la probabilidad ese año; suma 0): el contrafactual propaga con sus propias transiciones, suma ν, recorta en 0 y renormaliza; en la corrida base reproduce la historia filtrada. *Tipo: identidad · peldaño 1.*

## Reacción a los choques

La forma general es la de `docs/CHOQUES-MOTOR.md` (sección 1.1): cada choque suma un término con su canal, su exposición local y su rezago. En M4 la variable que reacciona es la favorabilidad neta de cada armado frente al Estado (M4.5), así que un choque cambia primero lo que le conviene a cada actor y de ahí las transiciones, la violencia, la coca y lo demás. Hay tres maneras de entrar, y cada variable usa una sola: como término G con su coeficiente; moviendo un componente z que ya está en la favorabilidad (renta de la coca, oro, protesta, educación, legitimidad), con el peso de ese componente; o, si el mecanismo no es de favorabilidad, en su propia ecuación (el sanitario en la salida del dominio; la ayuda, la aspersión, el anuncio y el choque andino en la contienda de la coca; la demanda en el precio).

$$
N_{k,i,t} = \sum_{c}\delta_{k,c}\,z_{c,i,t}\big(S_{t-\ell}\big) + \sum_{q}\sum_{c}\beta_{k,q,c}\;g_{c}\big(S_{q,t-\ell},\ \text{exposición}_i\big)
$$

S es el estado del choque (precio, ayuda, adopción de una tecnología, protesta, fase de El Niño, flujo migratorio), g el canal y ℓ el rezago. Sin estudio, el término no es cero (regla 5): entra como intervalo simétrico tan ancho como el mayor efecto medido de su clase, o, si ninguna fuente mide un efecto de esa clase, como exploración sin cifra. Un ancho medido en la violencia se traduce al coeficiente por inversión numérica con la cadena (no se copia como si fuera un logit). El valor neutro, que apaga el término, solo se usa para la huella y la prueba de neutralidad. Las siete familias le llegan a M4. La clase de cada término importa: la separación de factores de Q2a apaga solo los exógenos; los propios (anuncio de 2014, aspersión, restitución) se mueven con las palancas.

| Familia | Cruces de la matriz (solidez) | Con cifra | Sin cifra | Clase |
|---|---|---|---|---|
| Tecnología | `tecnologia.ilegal` (alta), `tecnologia.territorio` (baja), `tecnologia.tierra` (baja, fuera de M4) | Renta potencial de la coca con el rendimiento y la conversión de M1 (estimado) | Drones en el control y en la letalidad, cobertura celular, técnica minera (exploración) | exógeno en la llegada; semiendógeno en la adopción |
| Terceros | `terceros.territorio` (alta), `terceros.ilegal` (alta), `terceros.tierra` (baja), `terceros.estado` (alta, por M3) | Ayuda × base, tres coeficientes (estimado); aspersión local y su costo, erradicación e interdicción (anclas); escalón andino (derivado) | Anuncio de 2014, refugio en Venezuela, desarrollo alternativo (exploración) | semiendógeno; propio el anuncio y la aspersión; exógeno el choque andino |
| Ideas y movimientos | `ideas_movimientos.territorio` e `.ilegal` (baja); `.tierra` (baja, fuera de M4) | Educación, autonomías por grupo y momento, cambio político local (estimados); legitimidad (si hay serie) | Protesta contra armados (hasta tener los microdatos del CINEP), movilización cocalera (exploración) | semiendógeno |
| Natural | `natural.territorio` (media), `natural.ilegal` (baja), `natural.tierra` (baja) | El Niño y La Niña × exposición local (estimable; si no, intervalo) | Desastres súbitos, rentas de la sequía, despojo por inundación (exploración) | exógeno |
| Sanitario | `sanitario.territorio` (media), `sanitario.ilegal` (baja) | — | Reglas armadas en la pandemia, precio de la coca en el aislamiento (exploración) | exógeno |
| Migratorio | `migratorio.territorio` (media), `migratorio.tierra` (media); migratorio × ilegal sin entrada | Exposición por enclave (dato de M1); tierra del desplazamiento interno (contable, que genera M4) | Efecto en el control y en la coca (intervalos); subregistro de la tierra (intervalo) | exógeno; semiendógeno el desplazamiento interno; propia la restitución |
| Económico externo | `economico_externo.territorio` (alta), `economico_externo.ilegal` (media); económico externo × tierra sin entrada | Café y petróleo (libres, patrón 18), oro (estimado), precio de la cocaína con la elasticidad b (ancla) | Demanda externa de cocaína, bonanza en el despojo (exploración) | exógeno; semiendógena la cocaína |

En total son 34 términos de choque en las 7 familias (la lista sale de las secciones de abajo). Con cifra o estimables en la cadena, 16: renta potencial de la coca, ayuda × base, aspersión local, costo de la aspersión en la contienda, erradicación e interdicción, escalón andino, educación, autonomías, legitimidad (si hay serie), cambio político local, El Niño y La Niña, tierra del desplazamiento, café, petróleo, oro y precio de la cocaína. Con intervalo marcado, 2: migración en el control (β_M) y en la coca (β_M,c); además pasan a intervalo β_N si la cadena no lo identifica y, dentro del término de la tierra, el subregistro (f_sub). Exploración sin cifra, 16: drones en el control y en la letalidad, cobertura, técnica minera, anuncio de 2014, refugio en Venezuela, desarrollo alternativo, protesta contra armados, movilización cocalera, desastres, rentas de la sequía, despojo por inundación, las dos de la pandemia, demanda externa de cocaína y bonanza en el despojo.

Cruces de los módulos de M4 que no tenían término (la regla 5.1 pide exploración marcada, no ausencia) y qué se hizo con cada uno:

| Cruce | Qué se hizo |
|---|---|
| `tecnologia.tierra` (baja) | Fuera de M4: la tecnificación y el uso de la tierra son de M2 (salto agrícola de M1.21); M4 no tiene variable de uso de la tierra. |
| `tecnologia.ilegal`, oro (alta en la coca) | θ_oro en la renta del oro (M4.25), exploración; el área de oro ilegal es dato (EVOA, 2018-2020) y M4 no la genera. |
| `terceros.tierra` (baja) | β_dev en la disposición a sembrar (M4.23), exploración; la verificación externa de la reforma rural no tiene término en M4 (iría a M3 y M6). |
| `ideas_movimientos.tierra` (baja) | Fuera de M4: las tomas de tierras son protesta (M5) y la respuesta agraria es una regla (M1); en M4 solo mueven la favorabilidad descriptiva de las organizaciones campesinas (M4.2). |
| `natural.tierra` (baja) | β_inu en la tierra abandonada (M4.28), exploración. |
| `natural.ilegal` (baja) | β_seq en la favorabilidad armada (rentas de la sequía), exploración; el clima en el rendimiento de la coca sería de M1. |
| `migratorio.tierra`, restitución (media) | La restitución entra como dato observado de la URT (decisión propia) en M4.28; M4 no la genera, así que ya no la valida. |
| sanitario × tierra (sin entrada en la matriz) | Sin término: la pandemia movería la titulación y la restitución, que en M4 son dato o palanca (M10); exploración sin cifra. |
| migratorio × ilegal (sin entrada) | β_M,c en el reparto de la coca (M4.23), intervalo de ±0,50 (CHOQUES 5.2). |
| económico externo × tierra (sin entrada) | β_bon en la tierra abandonada (M4.28), exploración. |

### Tecnología

$$
G^{tec}_{k,i,t} = \beta_{dr}\,A^{dr}_t\,\pi^{arm}_{i,t-1} + \beta_{cob}\,\text{cob}_{i,t}; \qquad y_t,\ c_t \to R^{coca,pot}_{i,t}\ (\text{M4.25}); \qquad \lambda_d \to V\ (\text{M4.17}); \qquad \theta_{oro} \to R^{oro}\ (\text{M4.25})
$$

- **Canal:** El rendimiento de la hoja y su conversión a cocaína (tecnología que da M1, dueño de su ley) suben la producción y la renta potencial con la misma área; la renta potencial es un componente de la favorabilidad armada y usa su peso (δ_k,coca), sin coeficiente aparte. Los drones bajan el costo de controlar donde ya hay armados (β_dr, con la adopción de M1 entre 0 y 1 y la presencia armada del año anterior como exposición local) y suben la letalidad (λ_d, en M4.17). La cobertura celular puede subir o bajar la violencia según quién coordine mejor. La técnica de la minería mecanizada podría subir la renta del oro (θ_oro). La tecnificación agrícola no tiene término en M4: es del uso de la tierra, que lleva M2.
- **Clase:** exógeno en la llegada (rendimiento, drones, cobertura, técnica minera); semiendógeno en la adopción por los armados.
- **Rezago:** mismo año.
- **Parámetros:**
  - y_t, c_t (de M1): sin cifra. Unidad: t de hoja por ha y año; kg de cocaína por t de hoja. Entrada de M1: g_y = 0,039 por año en 2014-2022 sin el salto, Δ_y = 0,284 en 2023 y c de 1,22 a 1,26 (ver la tabla de parámetros).
  - δ_k,coca: sin cifra. Unidad: logit por desviación estándar de ln(1 + renta potencial). Estimado en la cadena (coca municipal desde 2001; departamental en 1993-2000, con factor de enlace).
  - β_dr: sin cifra. Unidad: logit por (adopción × presencia armada del año anterior). Sin evidencia: exploración (61 ataques efectivos en 2024 y 333 en 2025, UNMAS, `unmas-colombia-drones-2026`; datos solo desde 2018).
  - λ_d: sin cifra. Unidad: aumento relativo de la letalidad por unidad de adopción. Sin evidencia: exploración (forma de la matriz `tecnologia.territorio`).
  - β_cob: sin cifra. Unidad: logit por fracción de cobertura. Sin evidencia: exploración, signo desconocido (más violencia en África, Pierskalla y Hollenbach 2013; signo contrario en Irak). Sin la magnitud extraída no se puede fijar el ancho; al extraerla pasa a intervalo simétrico con el rango duplicado (peldaño 3), como pide la matriz.
  - θ_oro: sin cifra. Unidad: log de la renta por unidad del índice de técnica. Sin evidencia: exploración (EVOA: +16,8 % de área ilícita en 2018-2020, sin separar la técnica del precio).
- **Cruces:** tecnologia.ilegal, tecnologia.territorio, tecnologia.tierra (fuera de M4: la lleva M2). **Solidez:** alta en la coca (rendimiento en peldaño 1); baja en drones, cobertura y técnica minera.
- **Se valida con:** tec-coca-rendimiento-2014-2023 (la producción reproduce de 4,7 a 8,5 t/ha con la serie de M1); tec-drones-armados-2018-2025 (solo el signo, cuando el canal tenga cifra).
- **Calibra o ancla, no valida:** 2000-2006: área −50 % y producción −11 % (UNODC, citado por Mejía y Restrepo): es la foto que ancla el submódulo de coca, no una prueba; ter-plan-colombia-1999-2008 (calibración, según la matriz).

### Terceros

$$
G^{ter}_{k,i,t} = \beta^{A}_{k}\Big[\ln\Big(1 + \frac{A_t}{\bar{A}}\Big) - \ln 2\Big]\text{base}_i + \beta_{ven,k}\,\text{front}_i\,\big(1 - K_t\big), \quad k \in \{I, C, O\}; \qquad \Gamma^{er},\ \text{Asp} \to q\ (\text{M4.21}); \qquad s_{and},\ \theta_{an} \to z\ (\text{M4.22}); \qquad \beta_{dev} \to u\ (\text{M4.23})
$$

- **Canal:** La ayuda militar y antinarcótica de EE. UU. cambia la favorabilidad de cada tipo armado frente al Estado cerca de las bases: tres coeficientes, uno por tipo, relativos al Estado, porque un efecto común a los cuatro actores no se identifica. Es el efecto directo dada la presencia estatal; el que pasa por M3 va aparte, y el patrón 24 compara el efecto total simulado. La ayuda entra centrada en su media de 1993-2012 (Ā), y una ayuda de cero no da un logaritmo infinito. El gasto contra la producción entra a la contienda de la coca, y la aspersión la mueve por su costo; el cierre de la oferta andina (1993-1994) sube el gasto de los productores en un escalón; el anuncio de 2014 (decisión propia que la matriz pone aquí porque salió de la mesa con garantes) lo sube durante tres años; los proyectos de desarrollo alternativo podrían bajar la disposición a sembrar (cruce terceros.tierra). El refugio en Venezuela sube la favorabilidad en la frontera mientras está abierta (1 − K, con K el cierre de M1). La certificación no tiene término propio: las cuatro determinaciones de incumplimiento (1996, 1997, 2025 y 2026) vinieron con exención de interés nacional (4 de 4; IC 95 %: 0,40 a 1,00) y la ayuda antinarcótica está exenta por ley.
- **Clase:** semiendógeno (ayuda, gasto contra la droga, refugio, desarrollo alternativo); exógeno para Colombia (choque andino); propio (anuncio de 2014 y aspersión): los propios se apagan con las palancas, no en la separación de factores de Q2a.
- **Rezago:** mismo año (ayuda y aspersión); escalón desde 1994 (choque andino); de 1 a 3 años, sin acumularse (anuncio de 2014).
- **Parámetros:**
  - β^A_k: sin cifra. Unidad: logit por (desvío del log de la ayuda × base). Estimado en la cadena, tres coeficientes relativos al Estado; Dube y Naidu (2015, versión NBER) solo valida (patrón 24): 0,150 (e.e. 0,060) con MCO y 0,315 (0,121) con VI en ataques paramilitares, sin efecto en guerrilla.
  - κ_asp: 0,02 · 0,026 · 0,065 (bajo · central · alto). Unidad: ha de coca por ha asperjada. Ancla (Mejía, Restrepo y Rozo 2017): extremos de la versión de trabajo; 0,026 es el punto medio del rango publicado (0,022-0,03), no un valor del estudio; identificación local a 10 km de la frontera con Ecuador.
  - c_asp: 2.400. Unidad: USD por ha asperjada. Ancla (Mejía 2016, Brookings, pp. 8-9; igual a 750 USD de EE. UU. por 1 + 2,2 de Colombia en Mejía, Restrepo y Rozo).
  - ε_er: −0,019 · −0,007 · −0,001 (bajo · central · alto). Unidad: % de cocaína por % del gasto de EE. UU. (erradicación). Ancla (Mejía y Restrepo, versión CEDE de 2009); bajo = media de 238 comprobaciones más una desviación; alto con la razón de costos de la versión de revista.
  - ε_in: −0,42 · −0,296 · −0,006 (bajo · central · alto). Unidad: % de cocaína por % del gasto de EE. UU. (interdicción). Ancla (Mejía y Restrepo, versión CEDE de 2009); bajo = media de 238 comprobaciones más una desviación; alto con la razón de costos de la versión de revista.
  - s_and: 0,056 · 0,13 · 0,45 (bajo · central · alto). Unidad: log del gasto de los productores. Derivado (cálculo propio con la contienda): reproduce el exceso del área sobre la tendencia en 1994, el salto del área del INCSR (+12,6 %) o el +50 % de hoja de Angrist y Kugler si todo fuera área.
  - θ_an: sin cifra. Unidad: fracción de gasto adicional por año de anuncio. Sin evidencia: exploración. El anuncio es de 2014, después del corte: no se puede estimar sin gastar la bóveda, y su único estudio (Mejía, Prem y Vargas 2023) es el patrón reservado 23, que solo prueba el signo y la interacción con los armados.
  - β_ven,k: sin cifra. Unidad: logit por (frontera × apertura). Sin evidencia: exploración, un coeficiente por tipo (el ELN tiene de 6.000 a 8.000 combatientes en la frontera en 2026, `venezuela-armados-documentos`).
  - β_dev: sin cifra. Unidad: log del peso de la unidad por (proyectos de desarrollo alternativo normalizados). Sin evidencia: exploración (665 proyectos geocodificados de AidData en 1994-2014, `aiddata-colombia-aims-geocodificada`; sin efecto medido).
- **Cruces:** terceros.territorio, terceros.ilegal, terceros.tierra, terceros.estado (llega por M3). **Solidez:** alta.
- **Se valida con:** patrón 24 (Dube y Naidu 2015; efecto total simulado); patrón 23 y ter-anuncio-sustitucion-coca-2014 (el mismo episodio: signo y orden de magnitud); ter-glifosato-2015-2026 (signo); ter-cierre-usaid-2025 (signo).
- **Calibra o ancla, no valida:** ter-plan-colombia-1999-2008 y ter-puente-aereo-peru-1994 (anclaje del submódulo de coca y del escalón andino, según la matriz).

### Ideas y movimientos

$$
G^{ide}_{k,i,t} = -\sum_{g,m}\beta_{et,g,m}\,\text{aut}^{g,m}_{i,t}; \qquad \text{protesta, educación, legitimidad y cambio político local: componentes de } N \text{ con su peso } \delta; \qquad \Gamma^{er,ef}_t \propto \exp\big(-\phi_{coc}\,\text{Mov}^{coc}_t\big)\ (\text{M4.21})
$$

- **Canal:** Los movimientos nuevos llegan al territorio por cuatro vías, cada una una sola vez. (1) La protesta contra los armados, la educación (de M7) y la legitimidad del Estado son componentes de la favorabilidad, con su peso: por tipo y con signo libre en la protesta y la educación (la protesta contra un armado puede proteger de su rival, Moreno León 2017), y común a los tres tipos en la legitimidad, que es un componente del Estado. (2) Las autonomías étnicas reconocidas entran por grupo (comunidades negras e indígenas) y por momento (solicitud y reconocimiento del título colectivo), con signo libre: la titulación colectiva subió los ataques paramilitares donde se solicitó para comunidades negras, y donde se reconoció a indígenas y campesinos hubo menos ataques (Ahmed, Johnson y Vásquez-Cortés). Es el efecto directo dada la protesta. (3) El cambio político local (una fuerza antes excluida gana la alcaldía por poco) es un componente de los armados. (4) La movilización cocalera baja la erradicación efectiva. Ninguna de estas entradas tiene hoy productor en el contrato (ver Entradas): sin ellas, el canal no corre en escenarios.
- **Clase:** semiendógeno (la idea llega de afuera; su adopción depende del país).
- **Rezago:** mismo año (protesta, autonomías y elecciones locales); año anterior (legitimidad); meses, dentro del año (movilización cocalera).
- **Parámetros:**
  - δ_k,prot: sin cifra. Unidad: logit por desviación estándar de ln(1 + protestas). Exploración sin cifra hasta tener los microdatos del CINEP de 1988-2010 (4.106 protestas contra armados en 714 municipios); signo libre por tipo.
  - δ_k,edu: sin cifra. Unidad: logit por desviación estándar. Estimado en la cadena (escolaridad de M7).
  - β_et,g,m: sin cifra. Unidad: logit por autonomía. Estimados en la cadena (titulación colectiva de 1980-2012), cuatro coeficientes con signo libre.
  - δ_leg: sin cifra. Unidad: logit por desviación estándar. Estimable si el dueño de la legitimidad (M6 o M7) da serie desde 1993; si no, exploración sin cifra (no cero).
  - δ_k,cpl: sin cifra. Unidad: logit por victoria estrecha. Estimado por tipo con signo libre; el patrón reservado 28 lo prueba.
  - φ_coc: sin cifra. Unidad: log de la erradicación efectiva por unidad de movilización (de 0 a 1). Sin evidencia: exploración (marchas cocaleras de 1996, de 50.000 a 200.000 personas según la fuente; no hay serie).
- **Cruces:** ideas_movimientos.territorio, ideas_movimientos.ilegal, ideas_movimientos.tierra (fuera de M4: la lleva M5). **Solidez:** baja.
- **Se valida con:** ide-minga-2020 (signo); ide-paros-2013 (signo en la erradicación efectiva); patrón 28 (reservado).
- **Calibra o ancla, no valida:** ide-marcha-contra-farc-2008 e ide-marchas-cocaleras-1996: la matriz los pone como calibración, pero con δ_prot y φ_coc en exploración no calibran nada en M4; quedan como eventos descriptivos.

### Natural

$$
G^{nat}_{k,i,t} = \beta_{N}\,\text{ONI}_t\,\widetilde{\text{ex}}_i + \beta_{seq}\,\text{ONI}^{+}_t\,\text{am}_i, \qquad G^{nat}_{E,i,t} = \beta_{des}\,\text{Des}_{i,t}, \qquad \beta_{inu} \to T^{ab}\ (\text{M4.28})
$$

- **Canal:** El Niño y La Niña cambian la lluvia y el ingreso agrícola local (un costo de oportunidad, como el café); la exposición se normaliza (1 en la unidad más sensible) y se fija con CHIRPS de 1981-2012, sin tocar la bóveda. La sequía de El Niño (ONI⁺, la parte positiva) abre rentas armadas de la deforestación en la Amazonia (β_seq; am es la exposición amazónica). Los desastres súbitos destruyen infraestructura del Estado y bajan su favorabilidad (β_des, en la del Estado). Donde no hay título, la inundación puede empujar el despojo (β_inu). El efecto del clima en el rendimiento de la coca sería de M1 (Wright 2017, sin coeficiente extraído). La firma de eventos por fase de ENSO la da M1 (emergencias por municipio); en M4 entra por Des e Inu.
- **Clase:** exógeno.
- **Rezago:** mismo año.
- **Parámetros:**
  - β_N: −0,75 · — · 0,85 (bajo · central · alto). Unidad: logit por °C del ONI en la unidad más expuesta. Estimable en la cadena con CHIRPS y el ONI; si no se identifica, intervalo sin evidencia derivado de ±0,24 log de violencia en el primer año con un evento fuerte (1,5 °C), el mayor efecto medido de un choque de oferta en Colombia (Angrist y Kugler).
  - β_seq: sin cifra. Unidad: logit por (°C positivos del ONI × exposición amazónica). Sin evidencia: exploración (deforestación amazónica de 98.256 a 138.176 ha en 2018-2019, `unidir-2025-farc-nino-amazonia`).
  - β_des: sin cifra. Unidad: logit por desastre, en la favorabilidad del Estado. Sin evidencia: exploración (`ungrd-emergencias-2019-2022`).
  - β_inu: sin cifra. Unidad: ha por (emergencia por inundación × fracción sin título). Sin evidencia: exploración (supuesto de la matriz `natural.tierra`; López-Uribe y Sánchez 2024 solo para 1914-1946).
- **Cruces:** natural.territorio, natural.ilegal, natural.tierra. **Solidez:** media.
- **Se valida con:** nat-nina-2021-2023; nat-nino-2023-2024; nat-avalancha-mocoa-2017; nat-avalancha-salgar-2015; todavía no: nat-nino-2026 y nat-sismo-choco-2026 esperan a que cierre el año (un evento del año en curso no valida).

### Sanitario

$$
\eta_{A_k \to D_k} = \dots - \beta_{S}\,\overline{\text{Rig}}_t\ (\text{M4.8}), \qquad p^{finca}_t = s_f\,p^{may}_t\,\exp\!\big(-\beta_{S,c}\,\overline{\text{Rig}}_t/100\big)\ (\text{M4.24})
$$

- **Canal:** Donde dominan, los armados imponen sus propias reglas sanitarias, y eso baja la salida del dominio armado durante la emergencia: entra en esa transición y no en la favorabilidad, porque solo vale en el estado de dominio. El mercado de la coca podría caer durante el aislamiento y recuperarse cuando baja el rigor; eso no está verificado (el resumen de la UNODC de 2021 cita el deterioro por la pandemia entre los factores del aumento de 2021 sin cuantificarlo, y la cifra de área de 2020-2021 no mide precios), así que es exploración. Rig es el promedio anual del rigor semanal; se prueba su sensibilidad a correrlo una o dos semanas.
- **Clase:** exógeno.
- **Rezago:** dentro del año (promedio anual del rigor semanal).
- **Parámetros:**
  - β_S: sin cifra. Unidad: logit por punto de rigor. Sin evidencia: exploración (reglas armadas contra la COVID en 11 de 32 departamentos, HRW 2020).
  - β_S,c: sin cifra. Unidad: log del precio en finca por 100 puntos de rigor. Sin evidencia: exploración; la parálisis del mercado está sin verificar.
- **Cruces:** sanitario.territorio, sanitario.ilegal (sanitario × tierra: sin término propio; ver los cruces sin término). **Solidez:** media en el territorio; baja en la coca.
- **Se valida con:** san-covid-19-2020-2022 (signo).

### Migratorio

$$
G^{mig}_{k,i,t} = \beta_{M}\,\tilde{x}^{M}_{i,t}, \qquad \tilde{x}^{M}_{i,t} = \frac{F^{V}_{i,t}/\text{pob}_{i,t}}{\max_{j,\tau}\big(F^{V}_{j,\tau}/\text{pob}_{j,\tau}\big)}; \qquad \beta_{M,c} \to u\ (\text{M4.23}); \qquad \text{Dsp} \to T^{ab}\ (\text{M4.28})
$$

- **Canal:** La llegada de venezolanos por municipio la da M1 (F^V_m,t, con su pulso de subida y de bajada); M4 solo la normaliza (1 en la unidad y el año más expuestos) y no recalcula el flujo. Su efecto en el control y el reclutamiento no tiene evidencia y entra como intervalo; también su efecto en la coca (reclutamiento de migrantes por economías ilegales), que solo reubica la coca porque el total lo fija la contienda. El desplazamiento interno no es un choque: lo genera M4 con la violencia (M4.19) y su tierra se cuenta en M4.28, para no contar la violencia dos veces.
- **Clase:** exógeno (flujo venezolano); semiendógeno (desplazamiento interno); propio (restitución).
- **Rezago:** mismo año.
- **Parámetros:**
  - β_M: −1,13 · 0 · 1,28 (bajo · central · alto). Unidad: logit en la unidad más expuesta (exposición normalizada = 1). Sin evidencia: intervalo derivado de ±0,24 log de violencia en el primer año (el mayor efecto de un choque de oferta medido en Colombia, Angrist y Kugler, como fija CHOQUES 5.2), por inversión numérica con los arranques de la cadena.
  - β_M,c: −0,5 · 0 · 0,5 (bajo · central · alto). Unidad: log del peso de la unidad en el reparto de la coca. Sin evidencia: intervalo de ±0,50, el ancho que fija CHOQUES 5.2 para migratorio × ilegal (Angrist y Kugler).
  - f_sub: 1,57 · — · 13,1 (bajo · central · alto). Unidad: razón. Sin evidencia: intervalo del subregistro de la tierra abandonada, del piso declarado a las ocho estimaciones del CNMH (2016), Tabla 49.
- **Cruces:** migratorio.territorio, migratorio.tierra; migratorio × ilegal sin entrada en la matriz, con intervalo (β_M,c). **Solidez:** media.
- **Se valida con:** ter-venezuela-frontera-2015-2022 (signo); RUV 2013-2024: el rebrote del desplazamiento (con las cuñas congeladas).
- **Calibra o ancla, no valida:** mig-desplazamiento-interno-1985-2026 y mig-exodo-venezolano-2015-2024 (anclaje en la matriz; en M4 el desplazamiento sale de la violencia).

### Económico externo

$$
G^{eco}_{k,i,t} = -\beta_c\,\widetilde{\ln p}^{\,caf}_t\,\text{caf}_i + \beta_p\,\widetilde{\ln p}^{\,pet}_t\,\big(\text{prod}_i + \kappa_{ol}\,\text{ole}_i\big); \qquad p^{oro}_t \to R^{oro}\ (\text{componente}); \qquad S^{dem}_t \to p^{may}\ (\text{M4.24}); \qquad \beta_{bon} \to T^{ab}\ (\text{M4.28})
$$

- **Canal:** Costo de oportunidad (si cae el café, cae el salario rural y reclutar sale más barato) y rapacidad (si sube el petróleo, hay más renta que capturar), con el mismo coeficiente para los tres tipos armados. La tilde indica el logaritmo del precio menos su promedio de 1993-2012; prod va en cien mil barriles diarios y ole en cientos de km, las unidades de Dube y Vargas. El oro (exposición × precio) es un componente de la favorabilidad armada con su peso: su choque de precio lo mueve, sin otro coeficiente. La cocaína entra por la renta de la coca y por su precio, que en escenarios es de M4 (M4.24), con un choque de demanda externa sin evidencia. Una bonanza podría subir el precio de la tierra y el despojo (β_bon).
- **Clase:** exógeno (café, petróleo, oro); semiendógeno (cocaína).
- **Rezago:** mismo año.
- **Parámetros:**
  - β_c: 0 · — · 0,25 (bajo · central · alto). Unidad: logit por (log del precio × mil ha). Libre, patrón de calibración 18.
  - β_p: 0 · — · 0,84 (bajo · central · alto). Unidad: logit por (log del precio × unidad de exposición). Libre, patrón de calibración 18, si el patrón llega a tres criterios independientes por libre; si no, rango de sensibilidad.
  - κ_ol: 0,349. Unidad: razón (cien mil barriles diarios por cien km). Cálculo propio con Dube y Vargas, Tabla IV A (0,281 / 0,805).
  - δ_k,oro: sin cifra. Unidad: logit por desviación estándar de ln(1 + renta del oro). Estimado en la cadena; prueba de signo con Idrobo, Mejía y Tribín-Uribe (2014), que no está en el catálogo.
  - S^dem: sin cifra. Unidad: log del precio mayorista. Sin evidencia: exploración (0 en la base; en escenarios lo fija M10).
  - β_bon: sin cifra. Unidad: ha por (índice de bonanza × fracción sin título). Sin evidencia: exploración (CHOQUES 5.2: sin efecto de la clase).
- **Cruces:** economico_externo.territorio, economico_externo.ilegal; económico externo × tierra sin entrada en la matriz, como exploración (β_bon). **Solidez:** alta en el territorio; media en la coca y el oro.
- **Se valida con:** patrón 18 después de 2012: eco-caida-petroleo-2014-2016 (signo); eco-precio-oro-2024-2025 y tec-oro-aluvion-2018-2020 (solo el signo de la violencia en las unidades auríferas); todavía no: eco-petroleo-ormuz-2026 espera a que cierre el año.
- **Calibra o ancla, no valida:** eco-caida-cafe-1997-2003 y eco-auge-petrolero-2002-2008 (los episodios de Dube y Vargas); eco-ruptura-pacto-cafetero-1989 y eco-bonanza-petrolera-2010-2014 hasta 2012: con la misma regresión sobre los datos observados, son los criterios independientes que el patrón 18 necesita (se agregan a `patrones.json` antes de sellar).

## Parámetros

«Libre» se ajusta a un patrón de calibración (tope de la arquitectura: 5); «estimado» sale de la cadena con su propia muestra (1993-2012) y se juzga fuera de muestra; «ancla» viene del banco con su rango y no se ajusta; «rango de sensibilidad» se recorre y se publica aparte; «derivado» es un cálculo propio con el modelo a partir de un dato; «fijo» es una normalización; «sin evidencia» es intervalo marcado o exploración sin cifra. Bajo · central · alto siguen al estudio; donde dice «—» no hay cifra. El neutro es el valor que apaga el mecanismo; en ψ_V y ψ_D no hay neutro, porque el modo neutro entrega la historia observada.

| Símbolo | Qué es | Neutro | Bajo | Central | Alto | Unidad | Fuente | Peldaño | Rol |
|---|---|---|---|---|---|---|---|---|---|
| $\beta_c$ | Costo de oportunidad: precio del café × intensidad cafetera en la favorabilidad de los tres tipos armados (un solo coeficiente) | 0 | 0 | — | 0,25 | logit por (log del precio × mil ha de café) | Objetivo, con la misma regresión de efectos fijos sobre el panel simulado: Dube y Vargas (2013; cifras del borrador de 2008, marcadas «borrador» hasta cotejar la versión de revista; `f13-dube-vargas-2013-commodities-conflicto`). Con el panel de 1988-2005, Tabla IV B (con VI): −0,198 (e.e. 0,073) ataques guerrilleros, −0,057 (0,022) paramilitares, −0,285 (0,086) choques y −0,868 (0,364) muertes por municipio-año por (mil ha × log del precio); con un panel de 1994-2005, Tabla II: −0,141 (0,077), −0,048 (0,021), −0,261 (0,070) y −0,918 (0,309); no se mezclan. La columna de muertes cuenta solo si es significativa en la versión de revista (en la Tabla III del borrador, con VI, no lo es). +4 % a +9 % en el municipio cafetero medio con la caída de 0,68 log de 1997-2003. Rango previo por regla: de 0 al doble del mayor valor piloto del modelo de juguete (0,125, con β⁺ = 1) | 4 | libre · patrón de calibración 18 |
| $\beta_p$ | Rapacidad: precio del petróleo × exposición petrolera compuesta (producción + κ_ol × oleoducto) en la favorabilidad de los tres tipos armados | 0 | 0 | — | 0,84 | logit por (log del precio × cien mil barriles diarios) | Objetivo: Dube y Vargas, Tabla IV A (panel de 1988-2005): producción (cien mil barriles diarios) × log del precio 0,805 (e.e. 0,139) y oleoducto (cientos de km) × log del precio 0,281 (0,113); +13 % (municipio productor medio) y +27 % (con oleoducto) de ataques paramilitares con el alza de 1,37 log de 1998-2005. Con κ_ol fijado con su cociente, el petróleo deja un solo criterio: β_p sigue libre solo si el patrón 18 llega a tres criterios independientes por libre (con la misma regresión sobre los datos observados de 2006-2012); si no, pasa a rango de sensibilidad de 0 a 0,84. Rango previo por regla: hasta el doble del mayor valor piloto (0,418) | 4 | libre · patrón de calibración 18 (condicionado: ver la cuenta) |
| $\psi_V$ | Escala de la violencia letal del conflicto por unidad de ocupación (disputa o dominio) ponderada por intensidad | — | — | — | — | muertes por 100.000 habitantes por unidad de ocupación ponderada | Se calibra para que el total y la forma de la serie anual de HRDAG de 1985-2012 cuadren (`hrdag-jep-cev-subregistro-1985-2018`; el total publicado, 813.707 muertes de 777.852 a 852.756, es de 1985-2018 y toca la bóveda: se recalcula con 1985-2012 con la serie anual del paquete verdata, por descargar). Los picos de homicidios del patrón 15 (85,9 por 100.000 en 1991 y 70,4 en 2002) no lo calibran: prueban la cuña del fondo. Sin neutro: en el modo neutro M4 entrega la historia observada con sus cuñas | 4 | libre · patrón de calibración 15 (HRDAG) |
| $\psi_D$ | Escala del desplazamiento a violencia armada media | — | — | — | — | personas desplazadas por habitante y año | Se calibra con el RUV de 1994-2012 con un solo corte (31-oct-2026): año del pico (2002) ±2, su concentración en las zonas de expansión contrainsurgente y el nivel del pico, 810.350 en la tabla nacional e29y-pi4y (que no está en el catálogo; la suma municipal de `ruv-desplazamiento-municipal-datos-gov-co` da 816.111 con el corte de 30-sep-2026), con tolerancia de ±10 %, mayor que la revisión entre cortes (765.738 en el corte de oct-2018: +5,8 %). El criterio de nivel se agrega al patrón 20 en `patrones.json`. Sin neutro: en el modo neutro M4 entrega la historia observada con sus cuñas | 4 | libre · patrón de calibración 20 |
| $\phi_q$ | Elasticidad del gasto de los productores de coca al territorio apto que los armados disputan o dominan | 0 | 0 | — | 2 | adimensional | Sin evidencia previa: rango por regla. Objetivo: los giros de la coca de 1994-2012 (año y nivel del pico hacia 2000; mínimo de 2012) con la misma serie con que se calcula q (INCSR de 1992-2000 y SIMCI revisada desde 2001, con factor de enlace en 1999; `incsr-colombia-estadisticas-1992-2000`, `simci-coca-municipal-2001-2024`). Exige una serie anual de Γ^er de 1994-2012, que hoy no está (solo dos fotos): sin ella, φ_q vuelve a su neutro (regla 3 de la sección 4.5) | 4 | libre · patrón de calibración 19 |
| $\kappa_{ol}$ | Peso del oleoducto frente a la producción en la exposición petrolera compuesta | — | — | 0,349 | — | razón (cien mil barriles diarios por cien km) | Cálculo propio: 0,281 / 0,805 (Dube y Vargas, Tabla IV A); vale con la producción en cien mil barriles diarios y el oleoducto en cientos de km (con km el oleoducto pesaría 100 veces más). Al fijarlo con el cociente de los dos coeficientes que el patrón quiere reproducir, el petróleo deja un solo criterio | 2 | parte del patrón 18 (mismo estudio, mismo rol) |
| $\alpha_{ED}$ | Intercepto de la entrada de un armado de cada tipo desde el dominio estatal | — | −4,04 | −2,76 | −2,25 | logit (por tipo) | Arranque del EM, no previo: probabilidad anual de entrada de 0,05 a 0,24 (mediana 0,16) entre bases y grupos (cálculo propio de T12 con `osorio-2023-presencia-armados-siete-bases`), repartida entre los tres tipos: α_ED = ln[(p/3)/(1 − p)]. Incluye error de medida, así que sobrestima la entrada latente. Esas tasas usan ViPAA de 1988-2017 e Indepaz de 2008-2017, que tocan la bóveda: se recalculan con 1993-2012 antes de estimar | 2 | estimado (EM, 1993-2012) |
| $\alpha_{DE},\ \alpha_{DA}$ | Interceptos de salida de la disputa hacia el Estado y hacia el dominio armado | — | — | −0,48 | — | logit | Arranque: la «disputa» de la base de López persiste 0,47 al año (cálculo propio de T12); como esa base no distingue qué armado encabeza, seguir en disputa incluye el reemplazo, y el resto se reparte por igual entre las dos salidas (regla de arranque, sin evidencia). Con α_rep = −3 da −0,48 y la fracción estacionaria en disputa o dominio armado es 0,54; si 0,47 fuera la permanencia con el mismo tipo, −0,67 y 0,55 (cálculo propio, `recalculo.py`) | 2 | estimado (EM, 1993-2012) |
| $\alpha_{AD}$ | Intercepto de la salida del dominio armado hacia la disputa | — | — | −0,94 | — | logit | Sin evidencia directa: las bases miden presencia, no dominio. Arranque: la persistencia de la presencia guerrillera en CERAC-Restrepo (0,72; cálculo propio de T12) como cota inferior de la permanencia en dominio, es decir, P(A→D) = 0,28 | 2 | estimado (EM, 1993-2012) |
| $\alpha_{rep}$ | Intercepto del reemplazo del tipo armado dentro de la disputa | — | −4 | −3 | −2 | logit | Previo N(−3, 1), supuesto de diseño: el reemplazo es raro (38 díadas-año de combate entre armados en UCDP no estatal, `h6-ucdp-nonstate-conflict-261`, y los cambios de responsable en el CNMH). Con −3 el reemplazo es de 4 % al año. Bajo y alto son ±1 desviación del previo. Neutro: sin reemplazo (α_rep → −∞), una variante que se publica | 2 | estimado (EM) con previo de diseño |
| $\gamma_C,\ \gamma_O$ | Interceptos de los tipos contrainsurgente y criminal frente al insurgente (γ_I = 0) | 0 | — | 0 | — | logit | Arranque en 0 | 2 | estimado (EM, 1993-2012) |
| $\beta^{+}$ | Efecto de la favorabilidad neta en las transiciones hacia el armado | — | — | 1 | — | fijo (escala) | Fijo en 1 para identificar la escala: la favorabilidad neta y sus pesos solo se identifican juntos (con β⁺·s y δ/s la verosimilitud no cambia). Los coeficientes de choque quedan así en logit de la transición hacia el armado | 2 | fijo (normalización) |
| $\beta^{-}$ | Efecto de la favorabilidad neta en las transiciones hacia el Estado, relativo al de las transiciones hacia el armado | 0 | — | — | — | razón (β⁻/β⁺, con β⁺ = 1) | Estimado, con β⁻ ≥ 0; arranque en 1. Un choque que entra por la favorabilidad actúa hacia el Estado multiplicado por β⁻ | 2 | estimado (EM, 1993-2012) |
| $\rho^{+}$ | Contagio de los vecinos hacia el armado (desvío frente a la fracción media de vecinos armados) | 0 | — | — | — | logit por fracción de vecinos | Estimado con previo semi-normal N⁺(0, 1), supuesto de diseño. No se usa a Sánchez y Chacón (2005) como previo: es el patrón reservado 17. Con ρ⁺ = ρ⁻ ≥ 2 la cadena de campo medio tiene dos equilibrios (casi todo Estado o casi todo armado; desde 1,5 con la entrada baja; cálculo propio): se publica el ρ crítico de cada corrida y se prueba la estabilidad antes de cada contrafactual | 2 | estimado (EM, 1993-2012) con previo de diseño |
| $\rho^{-}$ | Consolidación de los vecinos hacia el Estado | 0 | — | — | — | logit por fracción de vecinos | Estimado con previo semi-normal N⁺(0, 1), como ρ⁺. Se distingue de ρ⁺ porque actúa en otras filas de la matriz de transición | 2 | estimado (EM, 1993-2012) con previo de diseño |
| $\beta_V$ | Vacío: riesgo extra de entrada de un rival por cada año de vacío completo | 0 | 0,59 | 1,08 | 1,57 | logit por año de vacío completo | Previo descriptivo: logaritmo de las razones de riesgo de entrada de un rival tras la salida de las AUC: 1,8 (CERAC-Restrepo) y 4,8 (ViPAA), entrada de las FARC en 2008 donde no estaban en 2005 (cálculo propio de T12); central, su media geométrica (2,94). Se excluyen las razones de los sucesores (2,1 y 4,7), que miden la reentrada del mismo tipo (contrainsurgente o sucesor), no un rival, y las de la salida de las FARC (2014-2017), que caen en la bóveda. Con la entrada de 0,16 repartida en tres tipos, ln 2,94 da una razón de 2,66 por año y de 2,43 en tres años (el logit no es proporcional). Prem y otros (2022, versión de trabajo) solo valida (patrón 22) | 4 | estimado (EM) con previo descriptivo |
| $L_V$ | Ventana del vacío | 0 | 2 | 3 | 5 | años | Regla: las ventanas de la tabla de vacíos de T12 (2005 → 2008 y 2014 → 2017, tres años; 2005 → 2010, cinco). El 2 no sale de ninguna ventana: es el bajo por regla. Con L_V = 0 no hay vacío | 5 | supuesto · rango de sensibilidad |
| $\beta^{A}_{k}$ | Ayuda de EE. UU. × base militar en la favorabilidad de cada tipo armado, relativa al Estado (tres coeficientes) | 0 | — | — | — | logit por (desvío del log de la ayuda × base) | Estimado en la cadena con las tres versiones de la serie de ayuda (obligaciones, mixta y asignado; `h5-serie-derivada-ayuda-colombia-por-grupo`): tres coeficientes, uno por tipo armado, relativos al Estado, porque un efecto común a los cuatro actores se cancela. La ayuda entra como ln(1 + A/Ā) − ln 2, con Ā la media de 1993-2012: vale 0 en la media y es finita con ayuda cero. Es el efecto directo dada la presencia estatal. Dube y Naidu (2015; cifras de la versión NBER WP 20213, por cotejar con la publicada) solo valida (patrón 24): 0,150 (e.e. 0,060) con MCO y 0,315 (0,121) con VI en ataques paramilitares, sin efecto en guerrilla (`dube-naidu-2015-bases-bullets-ballots`) | 2 | estimado (EM, 1993-2012) |
| $\delta_{k,c}$ | Pesos de los componentes en la favorabilidad neta de cada tipo armado frente al Estado (δ = β_k,c − β_E,c; los β_a,c de M4.3 no se identifican por separado) | 0 | — | — | — | logit por desviación estándar del componente | E3: tres pesos por componente, estimados en la cadena con previo N(0, 1) (supuesto de diseño); F_E se fija en 0. E1: pesos iguales de la regla M4.2 con una sola escala estimada. El número efectivo de coeficientes se reporta después de estos recortes | 2 | estimado (E3) · regla con escala (E1) |
| $\delta_{k,coca}$ | Peso de la renta potencial de la coca (aptitud × rendimiento × conversión × precio en finca) en la favorabilidad neta armada | 0 | — | — | — | logit por desviación estándar de ln(1 + renta potencial) | Es uno de los δ. Estimado en la cadena con la coca municipal desde 2001 (`simci-coca-municipal-2001-2024`) y la departamental en 1993-2000. Con la renta potencial, que no depende del control (aptitud × precio), ni la estimación ni la simulación cierran el lazo control → coca → control; la variante con la renta realizada se estima con el área predicha y publica la ganancia del lazo | 2 | estimado (EM, 1993-2012) |
| $\delta_{k,oro}$ | Peso de la renta del oro (exposición × precio) en la favorabilidad neta armada | 0 | — | — | — | logit por desviación estándar de ln(1 + renta del oro) | Es uno de los δ. Estimado en la cadena (el oro se multiplicó por 4,4 entre 2000 y 2010). Idrobo, Mejía y Tribín-Uribe (2014), Peace Economics, Peace Science and Public Policy 20(1), queda como prueba de signo (más homicidios y masacres); solo se leyó el resumen y no está en el catálogo: hay que darlo de alta o quitar la cita | 2 | estimado (EM, 1993-2012) |
| $\beta_N$ | El Niño y La Niña × sensibilidad local de la lluvia (normalizada) en la favorabilidad armada | 0 | −0,75 | — | 0,85 | logit por °C del ONI en la unidad más expuesta | Estimable con CHIRPS (`h4-chirps-v3-latam-mensual-1981-2026`; la exposición se fija con 1981-2012) y el ONI (`noaa-oni-enso`). Si la cadena no lo identifica, intervalo sin evidencia (bajo y alto): el que mueve ±0,24 log la violencia de la unidad más expuesta el primer año con un evento fuerte (1,5 °C), por inversión numérica con los arranques de la cadena (−1,13 a +1,28 logit; cálculo propio que se repite con los parámetros estimados). El 0,24 es el mayor efecto medido en Colombia de un choque de oferta en toda la población (Angrist y Kugler, Tabla 7, 1995); el 0,40 de su Tabla 8 es solo rural. Dube y Vargas no fija el ancho: es patrón de calibración | 2 | estimado; si no se identifica, sin evidencia (intervalo) |
| $\delta_{k,prot}$ | Peso de la protesta contra los armados en el costo de controlar | 0 | — | — | — | logit por desviación estándar de ln(1 + protestas) | Es uno de los δ. Estimable con las protestas contra armados de 1988-2010 (4.106 en 714 municipios; Moreno León 2021, `moreno-leon-2021-protesta-contra-armados`) si llegan los microdatos del CINEP; mientras tanto, exploración sin cifra. Signo libre por tipo: en 1988-2005 los combatientes atacan menos a quien protesta contra su enemigo (Moreno León 2017, Latin American Politics and Society 59(4): 3-25, citado en la nota de ese id). Hoy ningún motor produce la protesta contra armados por unidad | 5 | sin evidencia (exploración) hasta estimarlo |
| $\delta_{k,edu}$ | Peso de la escolaridad (costo de reclutar) en la favorabilidad neta armada | 0 | — | — | — | logit por desviación estándar | Es uno de los δ. Estimado en la cadena con la escolaridad por cohorte y departamento de M7 | 2 | estimado (EM, 1993-2012) |
| $\beta_{et,g,m}$ | Autonomías étnicas reconocidas, por grupo (comunidades negras e indígenas) y momento (solicitud y reconocimiento del título colectivo) | 0 | — | — | — | logit por autonomía | Cuatro coeficientes con signo libre, estimados en la cadena con la titulación colectiva de 1980-2012: la de comunidades negras subió los ataques paramilitares donde se solicitó, y donde se reconoció a indígenas y campesinos hubo menos ataques (`f14-ahmed-johnson-vasquez-cortes-2025-titulacion-colectiva-y-ataques-1980-2012`). Es el efecto directo dada la protesta (que la autonomía también sube, +1,9 % por autonomía según Moreno León 2021). El registro de títulos no tiene productor en el contrato (propuesta: M1 lo transmite) | 2 | estimado (EM, 1993-2012) |
| $\delta_{leg}$ | Peso de la legitimidad del Estado en la favorabilidad neta (común a los tres tipos) | 0 | — | — | — | logit por desviación estándar | Estimable si el dueño de la legitimidad (M6 o M7) da serie desde 1993 (antes de 1996 no hay encuestas abiertas); si no, exploración sin cifra, no cero (regla 5) | 2 | estimado si hay serie; si no, exploración |
| $\delta_{k,cpl}$ | Cambio político local: victoria por margen estrecho de una fuerza antes excluida | 0 | — | — | — | logit por victoria estrecha | Exposición por función: gana la alcaldía por margen estrecho una fuerza sin alcaldías previas en el municipio que nunca ha estado en la coalición de gobierno nacional, medida con la Registraduría y los datos de coaliciones, no con la codificación de Fergusson, Querubín, Ruiz y Vargas (2021), que es el patrón reservado 28. Peso por tipo con signo libre: limitarlo al tipo contrainsurgente con ese estudio haría que un patrón reservado fije la estructura | 2 | estimado (EM, 1993-2012) |
| $\mu_{f,s}$ | Tasa de emisión de cada fuente de inferencia en cada estado | — | — | — | — | eventos por unidad de exposición | Estimadas, con piso ε y con el orden de las emisiones impuesto en el paso M (presencia: μ_E ≤ μ_D ≤ μ_A; combates máximos en D) para anclar los nombres de los estados | 1 | estimado (EM, 1993-2012) |
| $A_f(k' \mid k)$ | Matriz de atribución con error de cada fuente que nombra al responsable (cada fila suma 1) | — | — | — | — | probabilidad | Previo de Dirichlet concentrado en la diagonal, fijado en `patrones.json` antes de estimar (supuesto de diseño, sin evidencia numérica). El sesgo de atribución (en el catálogo de alianzas, 33 episodios con fallo involucran paramilitares y 5 guerrillas) solo lo absorbe en parte | 5 | estimado con previo de diseño |
| $\kappa_f$ | Dispersión de la binomial negativa de cada fuente de conteo | — | — | — | — | inverso de la sobredispersión | Estimada en la cadena; con κ → ∞ vuelve a Poisson | 1 | estimado (EM, 1993-2012) |
| $\omega_g$ | Peso de cada grupo de fuentes correlacionadas en la verosimilitud | — | — | — | — | exponente (1/n_g) | Supuesto de diseño sin evidencia numérica: 1/n_g, con n_g el número efectivo de fuentes del grupo, fijado en `patrones.json` antes de estimar; se recorre entre 1/n (fuentes que repiten la misma información) y 1 (independientes) | 5 | supuesto · rango de sensibilidad |
| $\bar{r}^{doc}$ | Fracción de la violencia letal del conflicto que documenta la integración de fuentes de HRDAG | — | 0,512 | 0,554 | 0,597 | fracción registrada | Cálculo propio con HRDAG: 450.665 muertes documentadas e imputadas frente a 813.707 estimadas en 1985-2018 (`hrdag-jep-cev-subregistro-1985-2018`, introducción y Tabla 2); el rango combina el intervalo del numerador (436.747-464.585) y el del denominador (777.852-852.756). No es la fracción del CNMH. Se recalcula con 1985-2012 para no tocar la bóveda | 1 | patrón de calibración 15 (HRDAG; el mismo rol que con ψ_V e ι) |
| $\bar{r}^{CNMH}$ | Fracción de la violencia letal del conflicto que documenta el CNMH | — | 0,2 | — | 0,3 | fracción registrada | Sin evidencia directa: el CNMH (¡Basta Ya!, 2013) contó 220.000 muertes en 1958-2012, 0,27 de las 813.707 de HRDAG en 1985-2018, con periodos distintos (T12). Intervalo marcado; se recalcula con el SIEVCAC de 1985-2012 (`cnmh-sievcac-datos-gov-co-api`) frente a HRDAG del mismo periodo | 5 | sin evidencia (intervalo) |
| $\bar{r}_{f,\tau}$ | Centro del previo de la tasa de registro de cada fuente de inferencia y periodo, relativo al periodo de referencia | — | — | — | — | razón frente al periodo de referencia (que vale 1) | Sin evidencia numérica todavía. Se fija en `patrones.json` antes de estimar, con la documentación de cada fuente: corte de ViPAA en 1998, cambio de cobertura de UCDP en 1999, la columna paramilitar del CEDE se excluye (vale 1 en todos los municipios en 1993-2002 y 2011-2017). Solo cuenta la razón entre periodos: el nivel lo absorbe μ | 5 | supuesto de diseño |
| $\sigma_r$ | Ancho del previo de las tasas de registro | — | 0,1 | 0,25 | 0,5 | desviación estándar del logaritmo | Supuesto de diseño, sin evidencia: la arquitectura pide un previo fuerte sin dar la cifra | 5 | supuesto · rango de sensibilidad |
| $\theta_L$ | Eficiencia relativa del productor frente al Estado en la contienda por la tierra | — | 2,2 | 3,36 | 3,7 | adimensional | Mejía y Restrepo (2016), JEBO 126(A): 255-275; cifras de la versión CEDE 2008-19 (dic-2009): Tabla 2 (3,36) y Tabla 5 (2,95 ± 0,75; rango = ±1 DE entre 238 comprobaciones, no IC de 95 %) (`mejia-restrepo-2008-cede-2008-19-calibracion`) | 4 | ancla |
| $b$ | Elasticidad-precio de la demanda mayorista de cocaína | — | 0,475 | 0,64 | 0,765 | elasticidad (valor absoluto) | Mejía y Restrepo, Tabla 2 (0,64) y Tabla 5 (0,62 ± 0,145; ±1 DE entre 238 comprobaciones). Entra en el precio mayorista de M4.24 | 4 | ancla |
| $\epsilon_{er}$ | Elasticidad de la cocaína que llega al consumidor al gasto de EE. UU. contra la producción (erradicación) | 0 | −0,019 | −0,007 | −0,001 | % de cocaína por % del gasto de EE. UU. (erradicación) | Mejía y Restrepo, Tablas 3 y 6 de la versión CEDE de 2009 (0,007; 0,011 ± 0,008 entre 238 comprobaciones: el bajo es la media más una desviación): la fuente la da por 1 % más de ayuda de EE. UU. (unos 4,6 millones de USD al año); con la cofinanciación fija del estudio (Colombia paga 0,586 de la erradicación), es lo mismo que 1 % más de gasto total. La versión de revista (JEBO 2016) cambia el costo por kilo de 163.000 a 940.000 USD; el alto (−0,001) sale de esa razón de costos (cálculo propio, que supone igual línea base). Peldaño 4 (modelo calibrado, como en T12); la matriz dice 2 | 4 | ancla |
| $\epsilon_{in}$ | Elasticidad de la cocaína que llega al consumidor al gasto de EE. UU. contra el tráfico (interdicción) | 0 | −0,42 | −0,296 | −0,006 | % de cocaína por % del gasto de EE. UU. (interdicción) | Mejía y Restrepo, Tablas 3 y 6 de la versión CEDE de 2009 (0,296; 0,25 ± 0,17 entre 238 comprobaciones: el bajo es la media más una desviación), por 1 % más de ayuda de EE. UU. (Colombia paga 0,329 de la interdicción). La versión de revista cambia el costo por kilo de 3.700 a 175.000 USD; el alto (−0,006) sale de esa razón de costos (cálculo propio). Peldaño 4 (como en T12); la matriz dice 2 | 4 | ancla |
| $L$ | Tierra potencialmente cultivable de coca | — | 475.000 | 500.000 | 700.000 | ha | Mejía y Restrepo (rango de sus comprobaciones); viene de Grossman y Mejía, sin respaldo directo | 5 | rango de sensibilidad |
| $\bar{z}$ | Gasto de cada productor contra el Gobierno en la línea base | — | — | 26 | — | millones de USD por año | Mejía y Restrepo, pp. 22-25 (Tablas 3 y 6), según T12 P9.1; el periodo exacto no está en la nota. Como la línea base es posterior a 1994, ya incluye el escalón andino | 4 | ancla (referencia) |
| $n_p$ | Número de productores que compiten con el Estado en la contienda | — | 1 | 2,3 | — | productores | Derivado (cálculo propio): con θ_L = 3,36, z̄ = 26 y el gasto del Plan Colombia de la Tabla 1, la contienda reproduce q con 2,29 productores en 1999-2000 (gasto de 420 millones de USD) y 2,32 en 2005-2006 (567 + 465). El 1 es la lectura de un solo productor de T12. Las fotos usan el área de UNODC en su versión de 2009; antes de calibrar φ_q, n_p se recalcula con la serie revisada que usa φ_q (INCSR y SIMCI), para que q y φ_q salgan de la misma serie. Por verificar en Mejía y Restrepo (2016), cuya forma exacta no está en el repositorio | 4 | rango de sensibilidad (derivado) |
| $q_{max}$ | Tope de la fracción de la tierra cultivable que controlan los productores | — | — | 0,6 | — | fracción | Supuesto de seguridad sin evidencia: por encima del 0,55 que da el área máxima observada (261.386 ha, 2024) con L bajo | 5 | supuesto |
| $s_f$ | Parte del precio mayorista que recibe la finca | — | 0,04 | — | 0,053 | fracción | Mejía y Restrepo, calibración con UNODC: precio en la finca de 1.540 y 1.811 USD/kg frente al mayorista de 38.250 y 34.290 USD/kg en los países consumidores, antes y después del Plan Colombia (cálculo propio de la razón; `mejia-restrepo-2008-cede-2008-19-calibracion`) | 1 | ancla |
| $s_{and}$ | Escalón andino: aumento del gasto de los productores colombianos desde el cierre del puente aéreo (1994) | 0 | 0,056 | 0,13 | 0,45 | log del gasto | Derivado (cálculo propio con la contienda y q de 1993 = 39.700/500.000): el gasto que reproduce el exceso del área sobre su tendencia en 1994 (+5,2 %), el salto del área del INCSR de 1993 a 1994 (+12,6 %, de 39.700 a 44.700 ha) o, si todo fuera área, el +50 % de producción de hoja de Angrist y Kugler (2008, Figura 1 y pp. 4-5; `f13-angrist-kugler-2008-coca-ingreso-conflicto`). El +50 % es de hoja y no de área: por eso no es el central. Peldaño 4 porque sale de la contienda calibrada | 4 | entrada (derivada) |
| $\kappa_{asp}$ | Hectáreas de coca menos por hectárea asperjada en la misma unidad | 0 | 0,02 | 0,026 | 0,065 | ha por ha asperjada | Mejía, Restrepo y Rozo (2017), World Bank Economic Review 31(2): 0,022 a 0,03 en la versión publicada (resumen) y 0,02 a 0,065 en la de trabajo, que da los extremos (`mejia-restrepo-rozo-2017-wber-aspersion`). El central (0,026) es el punto medio del rango publicado, no un valor del estudio. La identificación es local, a 10 km de la frontera con Ecuador | 2 | ancla |
| $c_{asp}$ | Costo de una hectárea asperjada (Colombia y EE. UU.) | — | — | 2.400 | — | USD por ha asperjada | Mejía (2016), Brookings, pp. 8-9 (`mejia-2016-brookings-plan-colombia-costos`); igual a 750 USD de EE. UU. por 1 + 2,2 dólares de Colombia por dólar de EE. UU. en Mejía, Restrepo y Rozo. Mueve el gasto de la contienda cuando un contrafactual cambia la aspersión | 1 | ancla |
| $\zeta$ | Caída del recaudo local por unidad de probabilidad de disputa o dominio armado | 0 | −0,205 | −0,103 | −0,001 | log del recaudo | Ricciulli (2020), Documento CEDE, Tabla 3, p. 16 (coeficiente −0,103, e.e. 0,052, que es −9,8 % y no −10,3 %; La Violencia, 1940-1953, 108 municipios tratados de 738) (`f16-ricciulli-costo-fiscal-conflicto-la-violencia`). Otro conflicto, otra época y otra variable de tratamiento: se publica con la marca de época | 2 | ancla |
| $\zeta_k$ | Diferencia por tipo armado en el recaudo local | 0 | −0,103 | 0 | 0,103 | log del recaudo | Sin evidencia: el único estudio por tipo (Ch, Shapiro, Steele y Vargas 2018) es el patrón reservado 26. Ancho = ζ. Con este intervalo ζ + ζ_C ≤ 0: M4.26 no puede dar el signo positivo que pide el patrón 26 (fallo previsto, que se reporta) | 5 | sin evidencia (intervalo) |
| $\varepsilon_D$ | Elasticidad del desplazamiento a la violencia armada | 0 | 0,31 | 0,63 | 0,72 | log por log | Cálculo propio sobre la UARIV dentro de departamento y año (tabla departamental dyjp-uwwh, que no está en el catálogo): 0,63 en 1990-2008 (e.e. 0,047; alto = su IC de 95 %); el bajo es 0,31 de 2009-2019 (e.e. 0,041), que muestra el desacople desde 2009 pero toca la bóveda: se reemplaza por la estimación de 2009-2012. Desplazamiento y homicidios salen del mismo registro de declaraciones: hay sesgo al alza. Descriptivo, no causal (matriz `migratorio.territorio`) | 4 | rango de sensibilidad (cálculo propio descriptivo) |
| $\kappa_{ab}$ | Personas con abandono de tierra declarado por persona desplazada | 0 | — | 0,00538 | — | personas por persona | Cálculo propio: 58.040 / 10.784.227, con las tablas nacionales de la UARIV asax-zfyb (hecho 11) y e29y-pi4y (corte 31-oct-2026), que no están en el catálogo (el id municipal `uariv-ruv-cifras-victimas-por-hechos-municipal` da 52.445 y 9.967.220). Por año va de 0 a 0,0177 (1999). Está subregistrado: el subregistro va en f_sub | 1 | estimado (cálculo propio, contable) |
| $f_{sub}$ | Subregistro de la tierra abandonada declarada | 1 | 1,57 | — | 13,1 | razón | Sin evidencia: lo que va del piso declarado (0,77 millones de ha en 1985-2026) a las ocho estimaciones del total (1,2 a 10 millones de ha; mediana de 4,45, que daría 5,8) en CNMH (2016), Tabla 49, p. 329 (`cnmh-2016-tierras-y-conflictos-rurales`). La Tabla 49 fija el ancho del intervalo, así que no se usa para validar | 5 | sin evidencia (intervalo) |
| $\bar{h}$ | Predio medio de los desplazados que tenían tierra | — | — | 13,2 | — | ha por predio | Ibáñez y Muñoz (2011), apartado 1 (`ibanez-munoz-2011-persistencia-concentracion-tierra`); supone un predio por persona declarante | 1 | ancla |
| $\iota_C,\ \iota_I,\ \iota_E,\ \iota_O$ | Intensidad de la violencia letal de cada responsable por unidad de ocupación | — | — | — | — | razón (normalizada) | Se calibran para que el reparto nacional de la corrida base reproduzca el de HRDAG de 1985-2012 (ι_k = parte_k / ocupación media_k, normalizado). Arranque, con ocupaciones iguales: las partes de la Tabla 13 con subregistro, con los «múltiples» (0,05) repartidos en proporción: contrainsurgentes 0,479 (paramilitares 0,46), insurgentes 0,292 (FARC-EP 0,23, ELN 0,03 y otras guerrillas 0,02), agentes del Estado 0,146 (0,14) y criminales 0,083 (otros grupos 0,08). Las de 1985-2018 tocan la bóveda: se recalculan con 1985-2012 | 1 | patrón de calibración 15 (HRDAG) |
| $\omega_A$ | Violencia en el dominio armado frente a la disputa | 1 | 0 | 1 | 2 | razón | Sin evidencia: el patrón 21 no cuenta y no hay otro estudio. El central es el neutro (sin diferencia) | 5 | rango de sensibilidad |
| $\chi$ | Costo de extorsión para las empresas del zoom por unidad de aumento del dominio o la disputa armada | 0 | 0 | — | 0,015 | costo por unidad de producto | Sin evidencia. El tope es el costo del robo que Steven supuso en `src/config.js` (crime.theft = 0,015), que tampoco es medido | 5 | sin evidencia (exploración) |
| $\kappa_s$ | Respuesta del ancla de seguridad del zoom al cambio de la población bajo dominio estatal | 0 | — | — | — | índice de seguridad por fracción de la población | Sin evidencia: exploración. La regla anterior (seguridad proporcional a la fracción bajo dominio estatal) equivale, cerca de 2010, a κ_s = sec_r / Π^E_r,2010; se usa solo como referencia de escala, no como cifra | 5 | sin evidencia (exploración) |
| $\beta_M$ | Migración venezolana por enclave en la favorabilidad armada | 0 | −1,13 | 0 | 1,28 | logit en la unidad más expuesta (exposición normalizada = 1) | Sin evidencia: intervalo derivado de ±0,24 log de violencia en la unidad más expuesta el primer año (el mayor efecto de un choque de oferta medido en Colombia, Angrist y Kugler, como fija CHOQUES 5.2), por inversión numérica con los arranques de la cadena; en logit no es simétrico. Por este canal la violencia no puede subir más de 0,8 log (cálculo propio). Se recalcula con los parámetros estimados | 5 | sin evidencia (intervalo) |
| $\beta_{M,c}$ | Migración venezolana en la disposición a sembrar coca (reclutamiento por economías ilegales) | 0 | −0,5 | 0 | 0,5 | log del peso de la unidad en el reparto de la coca | Sin evidencia: intervalo de ±0,50, el ancho que fija CHOQUES 5.2 para migratorio × ilegal (Angrist y Kugler). Solo reubica la coca | 5 | sin evidencia (intervalo) |
| $g_y$ | Crecimiento del rendimiento de la hoja de coca sin saltos | 0 | 0 | 0,039 | 0,066 | log por año | Historia: ln(6,4/4,7)/8 = 0,039 en 2014-2022, sin el salto de 2023 (cálculo propio; 4,7 t/ha en 2014 de `unodc-simci-coca-2020-2021` y 6,4 en 2022 de `unodc-simci-coca-2023`). El 0,066 de antes era la media de 2014-2023 y ya traía el salto: sumarle Δ_y daba 11,8 t/ha en 2023 frente a 8,5. Hacia adelante, sin evidencia: de 0 a 0,066. La ley y su techo son de M1 (dueño del rendimiento), que debe adoptar esta separación | 1 | entrada (de M1) |
| $\Delta_y$ | Salto del rendimiento de la hoja en 2023 | 0 | — | 0,284 | — | log | ln(8,5/6,4) en 2022-2023 (`unodc-simci-coca-2023`; el +33 % es 0,284 en logaritmo, no 0,33). La UNODC lo tiene en revisión. El salto de la cocaína potencial por hectárea cosechada fue de +37 % (7,8 a 10,7 kg/ha) | 1 | entrada (de M1) |
| $c_t$ | Conversión de hoja a cocaína | — | 1,22 | — | 1,26 | kg de cocaína por t de hoja | Cálculo propio: 7,8/6,4 (2022) y 10,7/8,5 (2023) con `unodc-simci-coca-2023`; los factores de conversión de la UNODC son de 2003-2004, así que el salto medido es de hoja. Tecnología de M1 | 1 | entrada (de M1) |
| $\beta_{dr}$ | Drones armados en la favorabilidad armada, con la adopción de M1 por la presencia armada del año anterior | 0 | — | — | — | logit por (adopción × presencia armada) | Sin evidencia: exploración. Datos solo desde 2018: 61 ataques efectivos en 2024 y 333 en 2025, 63 % en Nariño, Cauca y Valle (`unmas-colombia-drones-2026`). La adopción (de 0 a 1) es una curva de Bass de M1 | 5 | sin evidencia (exploración) |
| $\lambda_d$ | Drones armados en la letalidad del dominio y la disputa | 0 | — | — | — | aumento relativo de la letalidad por unidad de adopción | Sin evidencia: exploración (forma de la matriz `tecnologia.territorio`; las víctimas de las fuerzas militares por toda hostilidad subieron de 464 en 2023 a 938 en 2025, una correlación que no se lee como efecto del dron) | 5 | sin evidencia (exploración) |
| $\beta_{cob}$ | Cobertura celular en la violencia y el control | 0 | — | — | — | logit por fracción de cobertura | Sin evidencia: exploración, signo desconocido. Pierskalla y Hollenbach (2013) hallan más violencia en África, sin magnitud extraída (`pierskalla-hollenbach-2013`); en Irak el signo es el contrario. Al extraer la magnitud pasa a intervalo simétrico con el rango duplicado (peldaño 3), como pide la matriz; el panel de MinTIC empieza en 2015 (`mintic-cobertura-movil-centro-poblado-2015-2023`) | 5 | sin evidencia (exploración) |
| $\theta_{oro}$ | Técnica de la minería mecanizada de aluvión en la renta del oro | 0 | — | — | — | log de la renta por unidad del índice de técnica | Sin evidencia: exploración. EVOA da +16,8 % de área ilícita en 2018-2020 (`minenergia-evoa-oro-aluvion`), sin separar la técnica del precio; no hay serie de la técnica | 5 | sin evidencia (exploración) |
| $\theta_{an}$ | Anuncio de 2014: aumento del gasto de los productores de coca en los tres años siguientes | 0 | — | — | — | fracción de gasto adicional por año de anuncio | Sin evidencia: exploración. El anuncio es posterior al corte de 2012 y su único estudio (Mejía, Prem y Vargas 2023) es el patrón reservado 23: no puede fijar el ancho del intervalo. El patrón 23 solo prueba el signo y la interacción con los armados | 5 | sin evidencia (exploración) |
| $\beta_{ven,k}$ | Refugio en Venezuela: frontera × apertura, por tipo armado | 0 | — | — | — | logit por (frontera × apertura) | Sin evidencia: exploración (`venezuela-armados-documentos`); la apertura es 1 − K, con K el cierre de la frontera de M1 | 5 | sin evidencia (exploración) |
| $\beta_{dev}$ | Proyectos de desarrollo alternativo en la disposición a sembrar coca | 0 | — | — | — | log del peso de la unidad por unidad de exposición normalizada | Sin evidencia: exploración (665 proyectos geocodificados en 1994-2014, AidData, `aiddata-colombia-aims-geocodificada`; sin efecto medido) | 5 | sin evidencia (exploración) |
| $\beta_S$ | Pandemia: menos salida del dominio armado durante la emergencia | 0 | — | — | — | logit por punto de rigor (promedio anual) | Sin evidencia: exploración (`hrw-2020-covid-grupos-armados`: reglas armadas en 11 de 32 departamentos) | 5 | sin evidencia (exploración) |
| $\beta_{S,c}$ | Pandemia: caída del precio de la coca en la finca durante el aislamiento | 0 | — | — | — | log del precio por 100 puntos de rigor | Sin evidencia: exploración. La parálisis del mercado está sin verificar: la cifra de `unodc-simci-coca-2020-2021` (143.000 ha en 2020 y 204.000 en 2021) es de área, no de precio, y ese resumen cita el deterioro por la pandemia entre los factores del aumento de 2021 sin cuantificarlo | 5 | sin evidencia (exploración) |
| $\phi_{coc}$ | Movilización cocalera en la erradicación efectiva | 0 | — | — | — | log de la erradicación por unidad de movilización (de 0 a 1) | Sin evidencia: exploración. Mov^coc = asistentes sobre la población de los municipios con coca, sin serie (marchas cocaleras de 1996: de 50.000 a 200.000 personas según la fuente, nota F19) | 5 | sin evidencia (exploración) |
| $\beta_{des}$ | Desastres súbitos en la favorabilidad del Estado | 0 | — | — | — | logit por desastre | Sin evidencia: exploración (`ungrd-emergencias-2019-2022`) | 5 | sin evidencia (exploración) |
| $\beta_{seq}$ | Rentas de la sequía: El Niño × exposición amazónica en la favorabilidad armada | 0 | — | — | — | logit por (°C positivos del ONI × exposición) | Sin evidencia: exploración (deforestación amazónica de 138.176 ha en 2018 y 98.256 en 2019, `unidir-2025-farc-nino-amazonia`; Wright 2017 e Ibáñez y otros 2019 subirían el cruce a media) | 5 | sin evidencia (exploración) |
| $\beta_{inu}$ | Despojo por inundación donde no hay título | 0 | — | — | — | ha por (emergencia por inundación × fracción sin título) | Sin evidencia: exploración (supuesto de la matriz `natural.tierra`; López-Uribe y Sánchez 2024 lo miden solo para 1914-1946) | 5 | sin evidencia (exploración) |
| $\beta_{bon}$ | Despojo por bonanza de precios donde no hay título | 0 | — | — | — | ha por (índice de bonanza × fracción sin título) | Sin evidencia: exploración (CHOQUES 5.2: económico externo × tierra, sin efecto de la clase) | 5 | sin evidencia (exploración) |
| $S^{dem}$ | Choque de demanda externa de cocaína en el precio mayorista | 0 | — | — | — | log del precio | Sin evidencia: exploración. Vale 0 en la base; en escenarios lo fija M10 | 5 | sin evidencia (exploración) |

**Cuenta:** 5 libres (β_c, β_p, ψ_V, ψ_D, φ_q), dentro del tope de 5, con dos condiciones. (1) Regla 1 de la sección 4.5 (a lo sumo un libre por cada tres criterios independientes): el patrón 18 cuenta como un patrón; sus cuatro coeficientes del café salen de una misma regresión con un mismo choque, y con κ_ol fijado con el cociente de los dos del petróleo queda un solo criterio del petróleo, así que no llega a seis criterios independientes para β_c y β_p. Antes de sellar `patrones.json` se le agregan criterios independientes con la misma regresión sobre los datos observados de otros episodios (ruptura del pacto cafetero de 1989, con 1988-1993; bonanza petrolera de 2010-2012), que la matriz ya lista como eventos de calibración; si no se llega a tres por libre, β_p pasa a rango de sensibilidad y solo se ajusta β_c. ψ_V tiene la serie anual de HRDAG de 1985-2012 (el total y dos picos en años no vecinos); ψ_D, el año del pico, su concentración en las zonas de expansión contrainsurgente y el nivel del pico; φ_q, el año y el nivel del pico de la coca y el mínimo de 2012, si llega la serie anual de Γ^er. (2) Identificación: si más de un tercio de los libres no se identifica, vuelven al neutro. Los coeficientes estimados de la cadena son unos 60 a 80 en la versión municipal (unos 18 son tasas de registro atadas a su previo) y unos 10 en la departamental; con β⁺ fijo en 1 y la favorabilidad neta parametrizada por diferencias (δ, tres por componente), el número efectivo se publica después de esos recortes.

## Entradas y salidas

Contrato (`src/acople/contrato.js`): cada variable tiene un solo dueño. M4 es dueño de la violencia del conflicto, el control, la coca (con su precio en escenarios), el desplazamiento, la tierra abandonada y el recaudo local en el contrafactual; lee lo demás. Las filas que dicen «sin dueño», «sin productor» o «debe agregar» son las que el contrato todavía no cierra; su arreglo está en «Debilidades y alternativas».

**Entradas**

| Variable | Unidad | De qué motor viene | Cuándo |
|---|---|---|---|
| Precios reales del café, el petróleo y el oro, y precio por exposición | log del índice real (2000 = 100, deflactado con el MUV, como lo da M1); log por unidad de exposición | M1 | mismo año |
| Precio interno del café | log de pesos constantes por carga de 125 kg (como lo da M1) | M1 | mismo año |
| Precios de la coca en finca y de la cocaína mayorista (solo en la historia; en escenarios los calcula M4.24) | USD por kg | M1 | mismo año |
| Exposición fija por unidad: café (mil ha), producción de petróleo (cien mil barriles diarios) y oleoducto (cientos de km), oro, base militar, frontera, sensibilidad de la lluvia al ONI, exposición amazónica, aptitud para la coca, enclave migratorio | varias | M1 | fija |
| Ayuda militar y antinarcótica de EE. UU. (A) | millones de USD constantes | M1 | mismo año |
| Cierre de la frontera con Venezuela (K: la apertura del refugio es 1 − K); M1 manda también las exportaciones a Venezuela, que M4 no usa | 0 o 1 | M1 | mismo año |
| Certificación y exención (M1 las manda; M4 no las usa: no tienen término propio) | 0 o 1 | M1 | mismo año |
| ONI y emergencias por municipio (desastres e inundaciones) | °C; conteo | M1 | mismo año |
| Rendimiento de la hoja (y) y conversión a cocaína (c) | t de hoja por ha y año; kg por t de hoja | M1 (M1.32, el rendimiento); la conversión c no la entrega M1: queda como parámetro de M4 | mismo año |
| Adopción de drones por los armados y cobertura móvil | fracción | M1 | mismo año |
| Migración venezolana por municipio (F^V_m) | personas | M7 (dueño del total por departamento), repartido dentro de cada departamento con la exposición fija del enclave de M1 (s^V_m) | mismo año |
| Rigor de las medidas sanitarias (promedio anual) | índice de 0 a 100 | M1 (ya lo declara a M4) | mismo año |
| Eventos y calendario: fracción desmovilizada por tipo (X), anuncio de 2014, elecciones locales | fracción; fechas | M1 (ya lista a M4) | mismo año |
| Palancas antidrogas por unidad (hectáreas asperjadas y erradicadas) y restitución de tierras | ha | M1 (decisiones observadas) en la historia; M10 en escenarios | mismo año |
| Gasto contra la producción y contra el tráfico, Γ^er y Γ^in (Colombia y EE. UU.) | millones de USD | sin dueño (propuesta: M3, que hoy no lo calcula); dato de dos fotos (1999-2000 y 2005-2006) | mismo año |
| Presencia estatal efectiva y capacidad propia (M3.18 y M3.20) y fuga armada contable (una cota: M4 no la usa en la favorabilidad, que lleva el presupuesto capturable) | índice de 0 a 1 (s/100, como lo entrega M3); pesos de 2015 por habitante | M3 | mismo año |
| Transferencias por unidad (SGP, SGR, regalías) | pesos por habitante | M3 (M3.4; ya las entrega a M4); en la historia, el dato observado (FUT, CHIP) | mismo año |
| Disposición a incumplir de los cultivadores (inc, M6.19), que M4 pasa a su freno B^nm = logit inc_0 − logit inc_t por región del zoom; el índice de cumplimiento local no tiene productor | fracción (M4 la pasa a logit) | M6 | mismo año |
| Legitimidad del Estado | fracción | M6 (dueño de la legitimidad; ya lista a M4) | año anterior |
| Población por municipio, escolaridad, urbanización y población en edad de votar | personas; años; fracción | M7 | mismo año |
| Autonomías étnicas: solicitudes y reconocimientos de títulos colectivos por grupo | número | sin productor (M7 no las lleva; propuesta: M1 transmite el registro de la ANT) | mismo año |
| Multiplicador del riesgo de perder el dominio (M8.20; solo el tipo contrainsurgente aliado) | log de momios, ln m^T de M8.20 (solo exploración; en lo publicado no llega) | M8 | mismo año |
| Protestas contra actores armados por unidad | conteo | sin productor (M5 no la modela; propuesta: M5, con la forma de Moreno León 2021) | mismo año |
| Resultados electorales locales y censo electoral (quién gana y si es una fuerza antes excluida) | categorías; electores | dato que M4 lee (Registraduría) en la historia, porque M5 dice que la alineación local es de M4; M10 en escenarios | mismo año |
| Valor agregado de la unidad (base de extorsión) | log del valor agregado | M2 da el nacional y por sector; el reparto por unidad es dato (DANE municipal desde 2011, luces antes) | año anterior |
| Recaudo propio territorial observado (base de M4.26) | pesos | dato (FUT, CHIP); en escenarios, la trayectoria base del escenario (M10) | mismo año |
| Magnitudes, rangos, peldaño y procedencia | — | M0 | fuera del paso |
| Contrato, modos, escenarios y experimentos | — | M10 | fuera del paso |

**Salidas**

| Variable | Unidad | A qué motor va y cuándo |
|---|---|---|
| Probabilidad de cada estado de control por unidad y tipo (π) | fracción | M8 · año siguiente (por subregión); M10 · mapas por subregión |
| Población bajo dominio armado por tipo | fracción | M6 · año siguiente |
| Dominio armado por grupo de municipios | fracción de municipios | M3 · año siguiente |
| Tasa de homicidios | por 100.000 habitantes | M2 · mismo año; M5 · mismo año (cierre, paso 9); M10 · mismo año (paso 9) |
| Violencia letal por responsable (victimización armada) por departamento | por 100.000 habitantes | M7 · año siguiente |
| Favorabilidad por actor: descriptiva (todos los actores, reestandarizada) y neta de cada armado frente al Estado | desviaciones estándar (descriptiva); logit (neta) | M8 · año siguiente (por subregión; M8 declara cuál usa); M10 · mapas |
| Coca: hectáreas y producción potencial; renta realizada | ha; t de cocaína; USD | M2 · mismo año (renta, que M2 pasa a % del PIB); M1 · año siguiente (hectáreas, para la certificación); M8 · año siguiente (renta) |
| Renta del oro | índice (exposición × precio), no pesos | M8 · año siguiente |
| Precios de la coca en finca y de la cocaína (escenarios) y cocaína que llega al consumidor | USD por kg; % de cambio | M10 · escenarios y Q2b |
| Desplazamiento por municipio de origen | personas | M2 · año siguiente; M3 · año siguiente; M7 · año siguiente (pide origen y llegada: la llegada no la modela M4) |
| Tierra abandonada acumulada | ha | M2 · año siguiente |
| Recaudo propio territorial (observado en la historia; con su Δ en un contrafactual) | pesos | M3 · año siguiente |
| Presupuesto territorial bajo dominio armado, por tipo y grupo de municipios | pesos | M3 · año siguiente |
| Electores bajo dominio y en disputa, por tipo y departamento | electores y fracción del voto | M5 · año siguiente; M8 · año siguiente |
| Seguridad S_r0, crimen K_r0 y extorsión X_r por región del zoom | índices; costo por unidad de producto | M9 · mismo año |

## Cómo se calibra y cómo se valida

**Qué se estima, qué se calibra y qué se reserva.**

- **Se estima** la cadena oculta (M4.6 a M4.15) por EM con 1993-2012, solo con los observables de inferencia que cubren esa ventana: acciones bélicas y combates del CNMH, reportes de presencia de las bases y, si se consiguen, las anomalías electorales de la MOE de 2010-2012. Las alertas de la Defensoría empiezan en 2017: solo sirven para propagar y validar. Los de prueba (asesinatos selectivos y masacres, homicidios, desplazamiento, predial y formalización, coca) nunca entran a la estimación.
- **Se calibran** los cinco libres, cada uno con su patrón y sus datos hasta 2012 (el corte de M4). Un criterio con fecha posterior al corte es de validación aunque su patrón sea de calibración. Las cifras que vienen de borradores (Dube y Vargas, Dube y Naidu, Prem y otros) llevan la marca «borrador» hasta cotejar la versión de revista.
- **Se reservan** los patrones 17, 22, 23, 24, 26 y 28, la bóveda de 2013-2024 y la prospectiva de 2027-2028. Los previos de las tasas de registro, de la atribución y de los pesos de las fuentes, y los nulos, se fijan en `patrones.json`, y su huella la guarda un tercero antes de estimar (regla 7). Los arranques y las exposiciones que hoy tocan la bóveda (α_ED, ι, r̄_doc, exENSO) se recalculan con datos hasta 2012 antes de sellar.

| Patrón | Serie | Periodo |
|---|---|---|
| Cadena oculta (estimación por EM, no calibración) | Acciones bélicas del CNMH (`cnmh-sievcac-datos-gov-co-api`; cobertura por confirmar); presencia de las bases de Osorio (`osorio-2023-presencia-armados-siete-bases`: ViPAA desde 1998, CERAC-Restrepo, López en 1997-2005, CEDE solo guerrilla, UCDP estatal de `ucdp-ged-26-1` con su cambio de cobertura en 1999); anomalías de la MOE solo en 2010-2012 y si se consiguen (`moe-mapas-riesgo-electoral`: las series anteriores no se verificaron). Las alertas de la Defensoría (desde 2017) quedan fuera de la estimación | 1993-2012 municipal (1988-2012 para el patrón 18); departamental desde 1970. En 1993-2009 hay solo dos clases de observable: se publica cómo separan la disputa del dominio |
| Patrón 18 (β_c, β_p) | Dube y Vargas (2013; borrador de 2008, marcado hasta cotejar la versión de revista; `f13-dube-vargas-2013-commodities-conflicto`): Tabla IV (A, petróleo; B, café con VI) con la misma regresión de efectos fijos sobre el panel simulado de 1988-2005 (en el paquete de Osorio); la Tabla II solo con un panel de 1994-2005. Criterios independientes que se agregan antes de sellar: la misma regresión sobre los datos observados de 1988-1993 (ruptura del pacto cafetero de 1989) y de 2006-2012 (petróleo) | 1988-2012 |
| Patrón 15 (ψ_V e ι) | Serie anual de HRDAG de 1985-2012: total y reparto por responsable, recalculados sin 2013-2018 (`hrdag-jep-cev-subregistro-1985-2018`). Los homicidios del DANE (`dane-eevv-defunciones-microdatos-1979-2022`) y de UNODC vía WDI prueban la cuña del fondo en la prueba de estructura (picos de 1991 y 2002) | 1985-2012 (homicidios desde 1979) |
| Patrón 20 (ψ_D) | RUV por año de ocurrencia, un solo corte (31-oct-2026): tabla nacional e29y-pi4y, fuera del catálogo; la municipal es `ruv-desplazamiento-municipal-datos-gov-co`. Criterios: año del pico ±2, concentración en las zonas de expansión contrainsurgente y nivel del pico ±10 % (se agrega) | 1994-2012 |
| Patrón 19 (φ_q) | Coca SIMCI revisada (`simci-coca-municipal-2001-2024`) e INCSR (`incsr-colombia-estadisticas-1992-2000`), con factor de enlace en 1999; la misma serie para q. Requiere la serie anual de Γ^er, que hoy no está | 1994-2012 |
| Patrón 16 (sin libre: lo reproduce la cadena) | Fracción de municipios con actividad o presencia armada (bases de Osorio; CNMH) | 1988-2012 municipal; 1974-1992 departamental como prueba de estructura con cuñas congeladas |

| Prueba | Serie | Periodo | Criterio |
|---|---|---|---|
| Patrón 17 (reservado) | Sánchez y Chacón (2005), Cuadro 3 (`f16-sanchez-chacon-conflicto-estado-descentralizacion-1974-2002`) | 1985-2002 | El mismo probit espacial sobre la presencia simulada da rezago espacial (0,39 FARC; 0,31 ELN) y temporal (0,19; 0,13) dentro del intervalo publicado |
| Patrón 22 (reservado) | Prem, Rivera, Romero y Vargas (2022) (`prem-et-al-matanza-lideres-sociales`; versión de trabajo, por cotejar con la publicada) | 2011-2017 | Signo y orden de magnitud: más asesinatos de líderes donde salieron las FARC (+0,11 por 100.000 por desviación de exposición) y menos donde hay capacidad estatal |
| Patrón 23 (reservado) | Mejía, Prem y Vargas (2023) (`prem-vargas-mejia-2023-anuncio-coca`) | 2014-2018 | Signo y orden de magnitud: tras el anuncio de 2014, +0,30 ha de coca por 1.000 ha por desviación de aptitud (109 % de la media previa), más donde había armados |
| Patrón 24 (reservado) | Dube y Naidu (2015) (`dube-naidu-2015-bases-bullets-ballots`; versión NBER), con las tres versiones de la serie de ayuda | 1988-2005 | Signo del efecto total simulado (directo y por M3, con M3 acoplado): la ayuda sube los ataques paramilitares en los municipios con base y no mueve los guerrilleros |
| Patrón 26 (reservado) | Ch, Shapiro, Steele y Vargas (2018) (`f14-ch-shapiro-steele-vargas-2018-impuestos-y-conflicto-municipal`) | 1988-2013 | Signo: predial y formalización suben con dominio contrainsurgente y bajan con dominio insurgente. Con el intervalo de ζ_k, M4.26 no puede dar el primer signo: fallo previsto, que se reporta sin agregar parámetros |
| Patrón 28 (reservado) | Fergusson, Querubín, Ruiz y Vargas (2021) (`fergusson-querubin-ruiz-vargas-2021-real-winners-curse`) | 1997-2011 | Signo y orden de magnitud: cerca de una desviación estándar más de violencia contrainsurgente tras la victoria estrecha de una fuerza antes excluida, y nada en la guerrilla ni con otras fuerzas nuevas. La exposición se construye con la Registraduría y los datos de coaliciones, no con la codificación del estudio, y la tabla se extrae antes de sellar el criterio |
| Bóveda de transiciones | Transiciones inferidas con fuentes de 2013-2024 | 2013-2024 | Mejor puntaje de Brier que la persistencia y que la difusión espacial pura. Si no, M4 no se usa para Q8a |
| Fuente dejada fuera | Presencia armada de una fuente que no entró a la estimación | 2013-2024 | AUC de al menos 0,75 y al menos 0,05 sobre el mejor nulo (persistencia, difusión, regresión espacial tipo Sánchez-Chacón, bosque aleatorio tipo `f14-bazzi-et-al-2022-panel-conflicto-municipal`) |
| Verdad de campo | Eventos verificables e informes regionales de la Comisión de la Verdad, la JEP y el CNMH en dos departamentos, fuera de la estimación | 1993-2024 | Acierto en los dos departamentos |
| Validación espacial | Cinco pliegues por bloques de departamentos estratificados por región | 1993-2012 | Brier y AUC fuera del pliegue no peores que dentro en más que el error de bootstrap |
| Patrones 15, 19 y 20 después del corte | Homicidios cerca de 25 por 100.000 desde 2017; coca de 204, 230 y 253 mil ha en 2021-2023; rebrote del desplazamiento en 2018-2024 | 2013-2024 | Dentro de la tolerancia de cada patrón, con las cuñas congeladas (el pulso aislado falla: 1,9 y 3,9 veces en 2021 y 2025) |
| Eventos de choque de la matriz | eco-caida-petroleo-2014-2016, ter-glifosato-2015-2026, ter-cierre-usaid-2025, ter-venezuela-frontera-2015-2022, san-covid-19-2020-2022, ide-minga-2020, nat-nina-2021-2023, nat-nino-2023-2024, tec-coca-rendimiento-2014-2023, eco-precio-oro-2024-2025 (solo el signo de la violencia en las unidades auríferas) | 2013-2025 | Signo del cambio en el canal de cada choque. Los de 2026 (Ormuz, El Niño, sismo del Chocó, captura del gobernante venezolano) esperan a que cierre el año |
| Prospectiva | Zonas en disputa por subregión, registradas con huella al cerrar E3 | 2027-2028 | Se compara con datos oficiales, alertas de la Defensoría y mapas de la MOE; se publica el resultado |
| Propuestos (decide el arquitecto) | Mejía y Restrepo (2013), «Bushes and Bullets» (`mejia-restrepo-2013-bushes-and-bullets`): elasticidades de 0,125 (homicidios), 0,30 (desplazamiento) y 0,20 (ataques insurgentes) al valor de la coca | 1994-2008 | Signo y orden de magnitud, como patrón reservado nuevo |

**Qué haría rechazar el motor:**

- En E1 (por departamento): si no le gana a la persistencia en el puntaje de Brier de las transiciones de la bóveda, M4 no se usa para Q8a y Q8a se queda en el atlas descriptivo (compuerta 1).
- En E3 (por municipio): si no les gana a los nulos fuera de muestra, si el AUC contra la fuente dejada fuera es menor de 0,75 o de 0,05 sobre el mejor nulo, si falla la verdad de campo en uno de los dos departamentos o si no recupera los 6 reservados (con 6, el umbral binomial pide los 6), el territorio se queda en la versión departamental y Q8a en calidad baja (compuerta 3).
- Si después de calibrar el patrón 18 sale con el signo equivocado, el canal de precios no da cifra y queda como exploración. Si al sellar el patrón no tiene tres criterios independientes por libre, β_p pasa a rango de sensibilidad.
- Si una cuña explica más de la mitad de la variación de su salida o tiene tendencia, los contrafactuales de esa salida bajan un nivel de calidad.
- Si más de un tercio de los libres no se identifica (intervalo posterior de 90 % mayor que la mitad del rango previo), esos libres vuelven al neutro. φ_q vuelve al neutro si no llega la serie anual de Γ^er.
- Si los nombres de los estados cambian entre arranques o con el etiquetado más que lo que se fije en `patrones.json`, se publica la versión de 2 estados.
- Si un contrafactual cae en una zona con dos equilibrios (la prueba de estabilidad del campo medio), su resultado se marca «sujeto a histéresis» y no se publica como cifra para decidir.

## Modo neutro

Neutro para la huella y la prueba de neutralidad: todos los términos de choque en 0 (los de G, los coeficientes de choque de la contienda y del precio, el sanitario en la salida del dominio y los de exploración), sin multiplicador de M8 (m = 1), el recaudo local sin respuesta (ζ = ζ_k = 0) y el zoom sin cambio (κ_s = 0 y χ = 0). La estructura estimada de la historia (interceptos, pesos δ, contagio ρ±, vacío β_V) se queda en sus valores, porque no es un choque: sus neutros (ρ± = 0, β_V = 0, sin reemplazo) son para las pruebas de parsimonia, no para la huella. ψ_V y ψ_D no se apagan. En ese modo M4 entrega a M2, M3, M5, M6 y M7 la historia observada de cada año (violencia, coca, desplazamiento, tierra, recaudo local), con las cuñas año a año: no es cero violencia. A M8 no le entrega favorabilidad (M8 apagado) y al zoom no le cambia nada: el enganche 4 de `model.js` queda con la dinámica de seguridad propia de Steven y extorsión 0, así que `node tools/regresion.js` da idéntico. Las probabilidades de control π se siguen calculando como salida descriptiva (atlas).

## Artificios de cómputo

- EM (Baum-Welch) para una cadena oculta no homogénea de 7 estados conjuntos, con covariables en las transiciones, binomial negativa en las observaciones y previos en las tasas de registro, los pesos y el contagio (máximo a posteriori). Con el rezago espacial por campo medio es un pseudo-EM: se registra la verosimilitud de cada iteración y se avisa si deja de subir. Paso E con avance y retroceso: N × T × S² ≈ 1.100 × 25 × 49 ≈ 1,3 millones de operaciones por fuente. Paso M: logit multinomial ponderado por Newton (IRLS) con unos 60 a 80 coeficientes y unas 200.000 filas, con el orden de las emisiones impuesto. Estimado: segundos por iteración en Node y horas para 20 arranques de 200 a 500 iteraciones; se mide en E0. En la versión departamental (33 unidades), milisegundos por iteración.
- Rezago espacial por campo medio: la cadena acoplada exacta tiene 7^N estados y no se puede calcular. Los vecinos entran con sus probabilidades suavizadas de la iteración anterior. Antes de usarlo se corre la prueba de recuperación con datos sintéticos de parámetros conocidos.
- Estabilidad del campo medio antes de cada contrafactual: se itera desde «todo Estado» y desde «todo armado»; si llegan a equilibrios distintos, la salida se marca «sujeta a histéresis» y se publica el ρ crítico de la corrida. Con los arranques corregidos y W̄ centrado hay dos equilibrios desde ρ⁺ = ρ⁻ = 2 (1,5 con la entrada baja); sin centrar, la entrada baja da dos equilibrios desde 3 y la central lleva la disputa o el dominio armado a 0,94 con 2 (cálculo propio, `recalculo.py`).
- Arranques múltiples y nombres de los estados anclados por el orden de las emisiones (presencia E < D < A; combates máximos en D). Se publica cuánto cambian los mapas entre arranques y con otro etiquetado.
- Incertidumbre con la matriz de información de Louis (1982) y, para las conclusiones finales, 50 réplicas de bootstrap paramétrico.
- Inferencia indirecta para β_c y β_p: se simula el panel de 1988-2005, se corre la regresión de efectos fijos de Dube y Vargas sobre lo simulado y se minimiza la distancia a sus coeficientes (Tabla IV), ponderada por sus errores estándar (Nelder-Mead en dos dimensiones; unas 200 evaluaciones × 20 semillas; minutos). Con β⁺ fijo en 1, la escala con que se calibran es la misma con que se usan.
- Calibración de ψ_V (con ι), ψ_D y φ_q por mínimos cuadrados contra las series nacionales (búsqueda en una dimensión cada uno; segundos).
- Contienda de la coca en forma cerrada, con z dado (M4.22). Prueba de coherencia, no de validación: la respuesta simulada de la cocaína al consumidor a 1 % más de gasto de EE. UU. debe caer en el intervalo de ε_er y ε_in. Con z fijo, el área responde al gasto con elasticidad −(1 − q), de −0,68 a −0,84: si la prueba falla, z pasa a ser la mejor respuesta de los productores de Mejía y Restrepo (2016) al portar su forma exacta.
- Lazo coca–control: con la renta potencial en la favorabilidad, el lazo queda abierto en la estimación y en la simulación. La variante con la renta realizada se estima con el área predicha y publica la ganancia del lazo (radio espectral del jacobiano) en cada corrida.
- Filtro hacia adelante (historia) y propagación (escenarios): N × S² por año, más el paso de las salidas. Una corrida municipal de 1993 a 2040 debería tardar menos de 50 ms (estimado, por medir).
- Binomial negativa (Poisson-gamma) para las fuentes de conteo, la violencia y el desplazamiento, que tienen sobredispersión.
- Pruebas: puntaje de Brier, AUC, validación cruzada espacial en 5 pliegues, umbral binomial de los reservados (con 6 reservados hacen falta los 6).
- Variantes de estructura, todas publicadas: 2 o 5 estados (zonas de Kalyvas), logit anidado frente a plano, sin reemplazo entre armados, contagio por tipo, renta realizada en la favorabilidad, Tullock frente a Hirshleifer en la contienda, cuña aditiva o proporcional.
- Simulación de juguete (scripts `sim_m4.py`, `sim_m4b.py` y `sim_m4c.py` de la especificación, y `recalculo.py` de la corrección, en la carpeta de trabajo): con los arranques corregidos de la cadena de 7 estados (α_ED = −2,76; α_DE = α_DA = −0,48 con α_rep = −3; α_AD = −0,94) la fracción estacionaria en disputa o dominio armado es 0,54, la misma de la cadena de 3 estados con que se hicieron las primeras cuentas (0,27 y 0,64 con los extremos de la entrada); la memoria de la condición inicial cae a 5 % en unos 23 años (|λ₂| = 0,88); +4 % a +9 % de violencia en el municipio cafetero medio piden β_c de 0,035 a 0,125, y +13 % a +27 % en el petrolero piden β_p de 0,11 a 0,42, según la presencia de base (0,54 o 0,19); con la entrada de 0,16 repartida en tres tipos, β_V = ln 2,94 da una razón de entrada de 2,66 por año; para mover ±0,24 log la violencia de la unidad más expuesta el primer año, la favorabilidad neta tiene que moverse de −1,13 a +1,28 logit (de −0,20 a +0,28 en el equilibrio), y por ese canal la violencia no puede subir más de 0,8 log; con θ_L = 3,36, USD 26 millones por productor y n_p ≈ 2,3 la contienda reproduce las dos fotos de Mejía y Restrepo (un chequeo de coherencia, no una prueba: es la misma calibración); duplicar la violencia multiplica el desplazamiento por 1,55.

## Debilidades y alternativas

- No hay verdad externa del control: los estados se nombran por su perfil de emisión, y los observables de inferencia y de prueba comparten sesgos de registro (zonas de silencio). Mitigación: fuente dejada fuera, verdad de campo, pesos de los grupos de fuentes y sensibilidad al etiquetado. Alternativa: 2 estados (presencia o no) si los 3 no son estables entre arranques. En 1993-2009 solo hay dos clases de observable para separar la disputa del dominio.
- La versión departamental de E1 es gruesa: un departamento rara vez está dominado entero, y con unos 660 departamento-años solo caben unos 10 coeficientes. Con 2 o 3 estados y sin tipos de armado, son una escala para los pesos por regla de M4.2, los interceptos, β⁻, ρ y un coeficiente por término de choque con cifra (ayuda, renta de la coca y El Niño); café y petróleo son los libres, y lo demás queda en neutro o en exploración. Los patrones 18, 24 y 28 no se pueden probar por departamento: allí el 18 solo se pide en signo.
- El campo medio del rezago espacial puede sesgar el contagio y la persistencia, y con contagio fuerte (ρ ≥ 2) hay dos equilibrios: un choque transitorio puede dejar una zona en el otro régimen. Mitigación: previo de ρ, prueba de estabilidad y marca de histéresis. Alternativa: muestreo de Gibbs por bloques (mucho más caro).
- La atribución del tipo armado tiene sesgo: lo que se registra y llega a fallo depende de lo que se investigó (en el catálogo de alianzas, 33 episodios con fallo involucran paramilitares y 5 guerrillas). La matriz de atribución con error lo absorbe solo en parte.
- Lo que Edwin pidió sobre tecnología, terceros y movimientos sociales sale en buena parte sin cifra: drones, cobertura, técnica minera, pandemia, refugio en Venezuela, migración, el anuncio de 2014, el desarrollo alternativo y, sin los microdatos del CINEP, la protesta contra armados. Los canales cuyos datos empiezan después de 2012 no se pueden estimar sin gastar la bóveda (pregunta 1). Además, varias entradas de los movimientos (protesta contra armados, autonomías, legitimidad) no tienen hoy productor en el contrato: sin él, el canal no corre en escenarios.
- El submódulo de coca está calibrado con dos fotos (1999-2000 y 2005-2006); las versiones CEDE (2009) y JEBO (2016) difieren en los costos por kilo; la forma exacta de la contienda no está en el repositorio (la extracción perdió los símbolos griegos), n_p es derivado y L no tiene respaldo directo. Γ^er no tiene dueño ni serie anual, y la contienda por las rutas no se modela: la interdicción solo entra por la elasticidad reducida ε_in. El precio de la coca en escenarios supone una incautación constante, y z no responde al precio directamente.
- El vacío se identifica casi con un solo episodio (la salida de las AUC en 2003-2006) y con selección: los armados estaban en zonas valiosas. La reentrada del mismo tipo (los sucesores) no es vacío en la cadena (j ≠ k) y no se modela aparte.
- La ayuda de EE. UU. se identifica con 34 municipios con base, y el crecimiento de 92 % anual de la ayuda en Dube y Naidu no se reproduce con la serie oficial (72 %).
- El patrón 26 (predial por tipo) no se puede pasar con M4.26: con el intervalo de ζ_k el dominio contrainsurgente no sube el recaudo. Se reporta como fallo previsto, sin agregar parámetros. El patrón 16 no mueve ningún libre: lo reproduce la cadena, y antes de 1993 es solo una prueba de estructura.
- El desplazamiento se desacopla de los homicidios desde 2009 (la elasticidad cae de 0,63 a 0,31): sin un canal de confinamiento y amenazas, el modelo puede quedarse corto en el rebrote de 2018-2025.
- Roles por revisar en la procedencia (decide el arquitecto): HRDAG queda con un solo rol, patrón de calibración 15 (ψ_V, ι y r̄_doc), y hay que agregarlo a la fila del patrón 15 en la arquitectura; Mejía y Restrepo es solo ancla (la foto de 2000-2006 sale de la validación); la Tabla 49 del CNMH fija el ancho de f_sub (la matriz la marca como calibración); Moreno León (2021) figura como calibración, pero sus coeficientes serían la forma del conteo de protestas en M5 (ancla); Angrist y Kugler fija el ancho de β_M, β_M,c y β_N y la entrada del escalón andino; «Bushes and Bullets» no tiene rol y se propone como patrón reservado nuevo; Idrobo, Mejía y Tribín-Uribe (2014) no está en el catálogo; ε_er y ε_in son peldaño 4 aquí (modelo calibrado, como en T12) y 2 en la matriz.
- Contrato pendiente (lo cierra el coordinador en `src/acople/contrato.js`): dueño de la red de capacidad (se propone M3, como propone M3; M4 la lee y deja de entregarla a M2, que debe leer de M3 la capacidad y la fracción del experimento de la red, f^AG); dueño de Γ^er y Γ^in (propuesta: M3, con la cofinanciación de Mejía y Restrepo, 0,586 y 0,329); productor de la protesta contra armados por unidad (propuesta: M5) y del registro de autonomías étnicas (propuesta: M1); dueño de la legitimidad (M6 o M7) con M4 como lector; M1 debe agregar a M4 como lector del rigor, de los eventos y del calendario local, y una fila para el rendimiento y la conversión de la coca; un solo dueño del reparto de los migrantes (M1 o M7). M7 lista a M4 como lector de la capacidad de los medios, que M4 no usa. Lo que otros motores esperan de M4 y M4 no produce: combatientes por grupo (M8; propuesta: M8 los lee de datos, en banda), extorsión en pesos (M8), violencia contra la prensa (M7; es dato de la FLIP) y desplazamiento por municipio de llegada (M7; propuesta: M7 lo reparte con la matriz de origen y destino observada del RUV). El índice «conflicto» (homicidios / 90) no tiene lector y salió de las salidas.
- Faltan aristas en el diagrama: M5 → M4 (protestas contra armados; mismo año), M2 → M4 (valor agregado; año anterior), M4 → M1 (hectáreas de coca para la certificación; año siguiente), M4 → M7 (desplazamiento y victimización; año siguiente) y M4 → M10 (mapas). La arista M7 → M4 dice «frontera», pero la frontera es exposición fija de M1: M7 da población, escolaridad y migrantes por departamento. CHOQUES-MOTOR.md dice 66 cruces con evidencia y 18 sin ninguna; la matriz tiene 73 entradas al 5-dic y la página lista 11 cruces sin entrada (3 de M4).
- Alternativas que se publican como variantes y no como modelo: 2 o 5 estados (Kalyvas); logit anidado; sin reemplazo; contagio por tipo; Hirshleifer en la contienda; control continuo con un modelo de espacio de estados (filtro de Kalman) en vez de estados discretos; el bosque aleatorio de Bazzi y otros como rival, no como modelo.

## Preguntas para Edwin

1. **¿Medimos ya con datos colombianos el efecto de la cobertura celular en la violencia, o lo dejamos sin cifra hasta abrir la bóveda?**
   - Ejemplo: hoy la tecnología no mueve el control con cifra: los drones (61 ataques en 2024 y 333 en 2025) y la cobertura entran como exploración. El panel de MinTIC por centro poblado empieza en 2015, dentro de la bóveda (2013-2024): estimarlo ya obliga a reservar, por ejemplo, 2021-2024 para validar ese canal, y deja 2015-2020 para estimar.
   - Opciones: (a) estimarlo ya con 2015-2020 y validar con 2021-2024; (b) dejarlo como exploración y estimarlo después de abrir la bóveda, solo para escenarios hacia 2040; (c) no estimarlo.
   - Recomendación: (b): la bóveda queda limpia para todo M4; mientras tanto el canal se muestra marcado y sin cifra. Si Edwin necesita el canal antes de E3, (a).
2. **¿El mapa de favorabilidad de los armados se publica por subregión o solo queda en el laboratorio?**
   - Ejemplo: una subregión con coca, oro y frontera y poca presencia estatal saldría en el percentil 90 de favorabilidad armada. El dato de cada componente es público; el índice armado es una inferencia que puede leerse como «dónde le conviene a un armado» y estigmatizar, como los mapas municipales de la decisión D7.
   - Opciones: (a) publicar por subregión el índice de todos los actores, como el mapa de control; (b) publicar por subregión los componentes (coca, oro, frontera, presencia del Estado) y dejar el índice armado en el laboratorio; (c) solo laboratorio.
   - Recomendación: (b): da lo que Edwin pidió sin publicar un ranking de dónde conviene ser armado.

## Verificación

Tres verificadores independientes revisaron esta especificación el 5-dic-2026: uno de la matemática (con simulaciones de la cadena de 7 estados, del mapeo de los choques, de la biestabilidad y de la red), uno de la evidencia (los 62 parámetros contra el catálogo, T12, F04, F13, F14 y la matriz) y uno de los choques y el acople (los 18 cruces de la matriz y el contrato con M1 a M10). Hallaron 91 problemas, con repeticiones entre ellos: 14 de gravedad alta, 53 de gravedad media y 24 de gravedad baja. Las cifras nuevas se recalcularon con `recalculo.py` en la carpeta de trabajo de la corrección. Donde dice «aplicado en parte» o «trasladado», la fila dice por qué.

| Hallazgo | Lente | Gravedad | Qué se hizo |
|---|---|---|---|
| El anuncio de 2014 no tiene efecto: An_t es común y se cancela en Π^arm y en el reparto; la recursión compone la aptitud | matemática | alta | Aplicado: el anuncio entra en el gasto de los productores (M4.22) como pulso de 1 a 3 años que no se acumula; se documenta que la disposición a sembrar y la aspersión solo reubican la coca. |
| El flujo migratorio diverge antes del pico | matemática | alta | Aplicado: M4 ya no calcula el flujo; lee la llegada por municipio de M1, que tiene la subida, y la normaliza a [0, 1]. F_pico y λ_M salen de la tabla. |
| La Δ aditiva (M4.31) da hectáreas o conteos negativos y π que no suma 1 | matemática | alta | Aplicado: forma proporcional para magnitudes no negativas y aditiva recortada como sensibilidad, con la regla de signo de la arquitectura y el reescalado a q·L; para π, cuña de innovación ν que suma 0, recorte y renormalización. |
| Factores lineales (1 − β·Rig) y (1 − φ·Mov) pueden volverse negativos; Γ^er,ef no se usaba | matemática | alta | Aplicado: formas exponenciales, movilización normalizada a [0, 1] y Γ^er,ef dentro de la contienda (M4.21). |
| Solo se identifican diferencias: F_E y la escala de β⁺, β⁻ y β_a,c no | matemática | alta | Aplicado: β⁺ fijo en 1, β⁻ ≥ 0 estimado, δ_k,c = β_k,c − β_E,c con F_E = 0 (M4.5) y ayuda con tres coeficientes relativos al Estado; la favorabilidad del Estado para M8 sale de M4.2. |
| El vacío llega a 3 con un previo por ventana; etiqueta, rango y L_V inconsistentes | matemática | alta | Aplicado con otra forma: vacío con tope 1 sobre la suma de las salidas de los últimos L_V años, y la salida quita masa, así que no se repite. No se usó el promedio de la ventana porque dividiría por L_V el efecto anual y subestimaría la razón medida en la ventana. |
| Arranques de una cadena de 3 estados puestos en una de 7 | matemática | alta | Aplicado: α_ED = ln[(p/3)/(1 − p)] (−4,04 · −2,76 · −2,25); α_rep = −3 y α_DE = α_DA = −0,48 para que la disputa persista 0,47 contando el reemplazo (−0,67 si 0,47 fuera solo el mismo tipo); la estacionaria de 0,54 se recalculó con la cadena de 7 estados. |
| Coca, oro, educación, protesta, legitimidad y vecinos entran dos veces en F | matemática | alta | Aplicado: un solo canal por variable; el choque mueve el componente con su peso δ y salen β_coca, β_o, β_edu, β_R y β_leg como coeficientes aparte; los vecinos solo por ρ. |
| Las unidades de los coeficientes de choque dependen de β⁺ | matemática | media | Aplicado con β⁺ fijo en 1; se declara que hacia el Estado el choque actúa multiplicado por β⁻ y que β_c y β_p se calibran con esa misma escala. |
| El ancho de ±0,24 log de violencia se usó como si fuera un logit | matemática | media | Aplicado: intervalo del coeficiente por inversión numérica en el primer año (como el 1995 de Angrist y Kugler): −1,13 a +1,28 logit en la unidad más expuesta, techo de 0,8 log por ese canal; se repite con los parámetros estimados. |
| Biestabilidad del campo medio con ρ grande y ρ sin rango | matemática | media | Aplicado: previo N⁺(0, 1) para ρ±, ρ crítico por corrida, prueba de estabilidad antes de cada contrafactual y marca de histéresis. Recalculado: con W̄ centrado hay dos equilibrios desde ρ = 2 (1,5 con la entrada baja). |
| W̄ sin centrar; el neutro apaga estructura; 0/0 en M4.19 | matemática | media | Aplicado: W̄ centrado en su media de 1993-2012; el modo neutro apaga los choques y deja la estructura estimada; v̄ es constante de la corrida base y el desplazamiento vale 0 si v̄ = 0. |
| La salida de un armado (X) no quita masa de π | matemática | media | Aplicado con una variante: paso previo π^pre (M4.11 y M4.14) que retira la masa que sale y deja la unidad sin armado (E); el vacío sube después la entrada de rivales sobre esa masa. No se repartió de una vez entre el Estado y la disputa de los rivales, como sugiere el hallazgo, porque esa entrada es la que mide el vacío y se contaría dos veces. |
| Red de capacidad: Ω sin definir, margen de estabilidad corto, unidades | matemática | media | Trasladado al dueño: la red la calcula M3 (M3.18) y M4 la lee (M4.16); Ω de AGJR con su radio, φ·ρ(Ω) ≤ 0,9 y las unidades quedan como condiciones para quien la tenga. |
| La contienda no tiene número de productores; con Γ = 0, q = 1 | matemática | media | Aplicado: n_p ≈ 2,3 (2,29 y 2,32 en las dos fotos, recalculado), tope q_max = 0,6 y piso del gasto; la forma se verifica en Mejía y Restrepo (2016) antes de usarla. |
| S^and fraccional como exponente, sin forma temporal, al inicio de la ventana; Π̄ sin definir | matemática | media | Aplicado en parte: escalón permanente desde 1994 con s_and derivado de la contienda (0,056 · 0,13 · 0,45), dentro de z̄ en la historia; Π̄^apt definido. No se impuso +50 % al área: es producción de hoja, y el área del INCSR sube 12,6 % de 1993 a 1994. |
| g_y cuenta dos veces el salto; Δ_y en fracción; deriva sin tope | matemática | media | Aplicado: g_y = 0,039 en 2014-2022 (8 intervalos; el 0,034 del hallazgo divide por 9) y Δ_y = ln(8,5/6,4) = 0,284; la ley y su techo hacia adelante son de M1, de 0 a 0,066. |
| ln A_t falla con ayuda cero y depende de la unidad | matemática | media | Aplicado: ln(1 + A/Ā) − ln 2, con Ā la media de 1993-2012; base en [0, 1]. |
| Observación: independencia de las fuentes, Poisson, atribución sin símbolo, ln 0, r no identificada, e sin definir, Defensoría desde 2017 | matemática | media | Aplicado: matriz de atribución A_f, binomial negativa, exponentes ω_g por grupo de fuentes, piso de μ, tasa de referencia = 1, e definido y la Defensoría fuera de la inferencia. |
| m_k son partes nacionales usadas como intensidades y suman 0,96 | matemática | media | Aplicado: intensidades ι_k calibradas al reparto de HRDAG con la ocupación media; arranque con las partes repartidas (suman 1); m queda solo para M8. |
| La estandarización z es ambigua y falla sin datos en la ventana | matemática | media | Aplicado: media y desviación agrupadas de 1993-2012 con piso; los componentes sin ventana no se estandarizan; enlace explícito de la coca municipal; recorte a ±4 en escenarios. |
| Tierra abandonada por debajo de su contraste, sin salida y con un predio por declarante implícito | matemática | media | Aplicado: f_sub de 1,57 a 13,1 (sin evidencia), restitución observada que resta y la hipótesis declarada. |
| Seguridad del zoom: cociente sin cota y relación con la dinámica de Steven | matemática | media | Aplicado: ancla aditiva y acotada S_r0 con κ_s (exploración), K_r0 = 1,3 − S_r0 como en `src/model.js`; M4 solo cambia el ancla y en neutro el zoom no cambia. |
| ψ_V con dos objetivos distintos y con la cifra de 1985-2018 | matemática | media | Aplicado: ψ_V solo con la serie anual de HRDAG de 1985-2012; los picos de homicidios prueban la cuña del fondo. |
| El lazo renta de la coca ↔ control se estima abierto y se simula cerrado | matemática | media | Aplicado: la favorabilidad usa la renta potencial (aptitud × rendimiento × conversión × precio, que no depende del control); la realizada es salida; la variante con lazo se estima con el área predicha y publica su ganancia. |
| Aspersión y Γ^er sin conexión; Δ ln Γ con cero; b y θ_R sin ecuación | matemática | media | Aplicado en parte: en un contrafactual la aspersión mueve Γ^er por su costo (2.400 USD/ha) y se usa ln(Γ + ε); b entra en el precio (M4.24) y θ_R sale. No se escribió Γ^er = c_asp·Asp + c_man·Erad en nivel: el costo de la erradicación manual no tiene fuente y las anclas se calibraron con el gasto total del Plan Colombia. |
| El término sanitario no es parte de G y β_des está mal asignado; rezago de semanas | matemática | media | Aplicado: el sanitario actúa solo en la salida del dominio y en el precio (excepción declarada en M4.4); β_des en la favorabilidad del Estado; rigor como promedio anual con prueba de desfase. |
| Drones: conteo nacional, lineal y sin exposición local | matemática | media | Aplicado: adopción de M1 entre 0 y 1 por la presencia armada del año anterior; sigue como exploración. |
| El EM no incluye los previos ni garantiza monotonía | matemática | media | Aplicado: Q suma ln p(Θ); se declara pseudo-EM con campo medio y se registra la verosimilitud; orden de las emisiones impuesto. |
| ln m en dos etapas, sobre momios y con m = 0 posible | matemática | baja | Aplicado: una sola etapa (la salida del dominio, como M8.20), m entre 0,1 y 10, declarado sobre los momios. |
| W̄^arm + W̄^E = 1; contagio sin tipo; islas | matemática | baja | Aplicado: un solo regresor, variante por tipo y valor del departamento para las islas. |
| División por cero en M4.23 y sin tope por unidad | matemática | baja | Aplicado: H = 0 con aviso si el denominador es casi 0, y tope en el área apta. |
| Símbolos con dos significados y π^arm sin definir | matemática | baja | Aplicado: ι (intensidad), π⋆ (suavizada), Dsp, Vac, Π^apt, π^arm = 1 − π(E), Δ contra la corrida base, con glosario. |
| ζ: la caída es 9,8 %, no 10,3 % | matemática | baja | Aplicado, con el supuesto de traslado declarado. |
| Escalas de F̃ y F mezcladas | matemática | baja | Aplicado: F̃ reestandarizada en desviaciones estándar; la neta en logit. |
| α_rep sin previo ni neutro | matemática | baja | Aplicado: previo N(−3, 1), neutro «sin reemplazo» y variante publicada. |
| g_y y Δ_y cuentan dos veces el salto de la hoja | evidencia | alta | Aplicado (ver la fila de matemática); se citan los dos ids (el 4,7 de 2014 es de `unodc-simci-coca-2020-2021`) y se agrega la conversión de hoja a cocaína. |
| Mejía y Restrepo es ancla y también criterio de validación | evidencia | media | Aplicado: la foto de 2000-2006 pasa a anclaje; el chequeo de la erradicación implícita se rotula como coherencia, no como prueba. |
| El conteo de criterios del patrón 18 contradice la regla 1 | evidencia | media | Aplicado: el patrón cuenta como uno; se agregan criterios independientes antes de sellar, y si no llegan a tres por libre, β_p pasa a rango de sensibilidad. Conteo hecho también para ψ_V, ψ_D y φ_q. |
| HRDAG con dos roles (calibración y contable) | evidencia | media | Aplicado (opción A): HRDAG es patrón de calibración 15 para ψ_V, ι y r̄_doc, recalculado con 1985-2012; falta agregarlo a la fila del patrón 15 en la arquitectura. |
| m_k es fracción nacional usada como multiplicador por unidad; suma 0,96 | evidencia | media | Aplicado (ver la fila de matemática). |
| r̄_doc es la fracción de HRDAG, no la del CNMH | evidencia | media | Aplicado: r̄_doc de la integración de HRDAG con el rango ampliado (0,512 a 0,597) y r̄_CNMH nuevo, de 0,2 a 0,3, marcado sin evidencia. |
| ε_er y ε_in son por 1 % de ayuda de EE. UU. y de la versión CEDE | evidencia | media | Aplicado en parte: M4.24 se escribe con el gasto de EE. UU., como la fuente; con la cofinanciación fija del estudio, 1 % más de ayuda es 1 % más de gasto total, así que no se pierde el factor 2 que dice el hallazgo. Versión CEDE marcada, rango ±1 DE y alto con la razón de costos de JEBO. |
| κ_ol solo vale con cien mil barriles y cien km | evidencia | media | Aplicado: unidades escritas en κ_ol, β_p y la exposición; el petróleo deja un solo criterio. |
| ±0,24 en log de violencia usado como logit; 0,24 frente a 0,40 | evidencia | media | Aplicado: inversión numérica (ver matemática); bajo y alto de β_N en el JSON; el 0,40 es solo rural (daría +2,29 logit). |
| φ con una Ω de 6 vecinos no da la razón 3,7 de AGJR | evidencia | media | Trasladado al dueño (M3), con la cita de la Tabla 3 del NBER w19813 (p. 41) hasta cotejar el AER. |
| ε_D excluye la ruptura de 2009-2012 y está en el peldaño 1 | evidencia | media | Aplicado: bajo de 0,31 (por reemplazar con 2009-2012), peldaño 4 y la tabla dyjp-uwwh citada como fuera del catálogo. |
| κ_ab: id que no trae las cifras, sin intervalo, contraste perdido | evidencia | media | Aplicado en parte: se citan asax-zfyb y e29y-pi4y (fuera del catálogo), rol estimado y su dispersión anual; el subregistro va en f_sub. No se movió la Tabla 49 a validación: ahora fija el ancho de f_sub (un estudio, un rol). |
| ψ_D no se identifica con la fecha del pico; id equivocado | evidencia | media | Aplicado: nivel del pico ±10 % que se agrega al patrón 20, un solo corte y la tabla nacional e29y-pi4y. |
| Patrón 28: el efecto es de una fuerza excluida, no de cualquier oposición nueva | evidencia | media | Aplicado en parte: exposición por función (sin alcaldías previas y nunca en la coalición de gobierno nacional), construida sin el estudio; tabla por extraer. No se limitó al tipo contrainsurgente: el peso se estima por tipo con signo libre, porque limitarlo con el estudio haría que un patrón reservado fije la estructura. |
| β_et cambia de signo por grupo y puede contar dos veces con la protesta | evidencia | media | Aplicado: cuatro coeficientes por grupo y momento con signo libre; efecto directo dada la protesta. |
| MOE y Defensoría no cubren la ventana de estimación | evidencia | media | Aplicado: periodo real por observable, Defensoría solo para propagar y validar, y se publica cómo se separa la disputa del dominio con dos clases de observable. |
| Criterios de borradores (Dube y Vargas, Dube y Naidu, Prem y otros) | evidencia | media | Aplicado: marca «borrador»; panel de 1988-2005 con la Tabla IV o de 1994-2005 con la II, sin mezclar; la columna de muertes solo si es significativa en la versión de revista. |
| κ_asp deja fuera la versión de trabajo; central sin respaldo | evidencia | media | Aplicado: 0,02 · 0,026 · 0,065; el central no es valor del estudio; identificación local a la frontera. |
| q depende de L sin respaldo; vintages distintas; 0,52 de 2024 | evidencia | media | Aplicado: q derivado según L, 2024 marcado como extrapolación, vintage de cada serie declarada (las fotos son de UNODC 2009; n_p se recalcula con la serie revisada de φ_q), L en el peldaño 5. |
| β_cob: la regla 5.1 pide intervalo, no solo exploración | evidencia | media | Aplicado como explicación: sin la magnitud de Pierskalla y Hollenbach no hay ancho; queda en exploración y pasa a intervalo con rango duplicado (peldaño 3) al extraerla. |
| β_leg en 0 si M6 no da serie | evidencia | baja | Aplicado: exploración, no cero. |
| A^oro mezcla EVOA con otra fuente y empieza en 2018 | evidencia | baja | Aplicado. |
| La parálisis del mercado de la coca se da como hecho | evidencia | baja | Aplicado: «sin verificar»; la cifra de área no se usa como evidencia. |
| θ_R, b y L_V sin ecuación; rangos ±1 DE sin declarar | evidencia | baja | Aplicado: b en el precio, θ_R fuera, L_V en la suma y «±1 DE entre 238 comprobaciones» escrito. |
| S^and = 0,5 entra como exponente | evidencia | baja | Aplicado (ver la fila de matemática). |
| ζ: 9,8 %, otra época; el patrón 26 no se puede pasar | evidencia | baja | Aplicado: cifra, época y fallo previsto del patrón 26 declarados. |
| F_pico es la migración neta total del WDI | evidencia | baja | Aplicado como nota: el flujo ya no está en M4; lo corrige M1, su dueño. |
| «4 de 4» junta exenciones y ayuda exenta por ley | evidencia | baja | Aplicado, con el IC de 0,40 a 1,00. |
| Idrobo no está en el catálogo; Dion y Russler sin id | evidencia | baja | Aplicado: Idrobo marcado fuera del catálogo; id de Dion y Russler en M4.23. |
| β_R con el mismo signo para los tres armados | evidencia | baja | Aplicado: peso de la protesta por tipo con signo libre; se cita Moreno León (2017). |
| El previo de β_V es descriptivo (peldaño 4); la razón 4,7 es de sucesores | evidencia | baja | Aplicado: peldaño 4. La 4,7 ya no estaba en el previo; por la misma razón se quitó la de 2,1 (también de sucesores: reentrada del mismo tipo, que el vacío excluye). Previo nuevo: 0,59 · 1,08 · 1,57. |
| Arranques y exposiciones que tocan la bóveda | evidencia | baja | Aplicado: marcados y por recalcular con datos hasta 2012; exENSO con 1981-2012. |
| El precio de la coca tiene dos dueños y ninguna ecuación; b y θ_R huérfanos | choques y acople | alta | Aplicado: M4.24 da el precio en escenarios (b y la parte de la finca, s_f) y M1 lo transmite en la historia; se escribe por qué z no depende del precio directamente. |
| Γ^er y Γ^in no los entrega M3 ni nadie | choques y acople | alta | Aplicado en lo que toca a M4: sin dueño (propuesta: M3), dato de dos fotos; φ_q depende de la serie anual y vuelve al neutro sin ella; en un contrafactual la aspersión mueve el gasto por su costo. |
| El salto de la hoja se cuenta dos veces y M4 reescribe la ley de M1 | choques y acople | alta | Aplicado: y_t y c_t son entradas de M1, dueño de la ley; los valores corregidos van como entrada que M1 debe adoptar. |
| La red de capacidad tiene dos dueños y se aplica dos veces | choques y acople | alta | Aplicado: M4 deja de calcularla y la lee de M3 (M4.16), como propone M3; M2 debe leer de M3 la capacidad y f^AG. |
| Las entradas de ideas y movimientos no tienen productor | choques y acople | alta | Aplicado en lo que toca a M4: declaradas sin productor, con propuestas (protesta en M5; autonomías en M1); los resultados electorales locales los lee M4 como dato, porque M5 dice que son de M4, y en escenarios los fija M10. |
| Legitimidad, autonomías, Mov^coc e inc sin dueño, sin definir o sin regla de paso | choques y acople | media | Aplicado: M4 como lector de la legitimidad (M6 o M7), autonomías por grupo y momento, Mov^coc en [0, 1], Γ^er,ef conectada y disposición a sembrar = exp(−B^nm) por región. |
| G^mig duplica la ley de M1 y hay tres fuentes del reparto | choques y acople | media | Aplicado: M4 lee el reparto de M1 y pide un solo dueño del reparto (M1 o M7). |
| Cruces de la matriz sin término ni marca | choques y acople | media | Aplicado en parte: tabla de cruces sin término; exploración (β_dev, β_inu, β_seq, θ_oro, β_bon), intervalo (β_M,c), restitución como dato y los demás fuera de M4 con su motor. No se agregó la ecuación de solicitudes de restitución: sus cifras son patrones de validación en la matriz. |
| G^san sin definir; rebote ausente; G^nat_E sin término | choques y acople | media | Aplicado: sanitario en la salida del dominio y en el precio, que se recupera cuando baja el rigor (sin un rebote por encima del nivel previo, que no tiene evidencia: la parálisis misma está sin verificar); β_des en la favorabilidad del Estado; G^ter separa lo que es de F de lo que es de otras ecuaciones. |
| Doble entrada del mismo mecanismo en F | choques y acople | media | Aplicado (ver la fila de matemática). |
| β^A con cuatro coeficientes y β⁺ con la escala de β_a,c | choques y acople | media | Aplicado (ver la fila de matemática). |
| β_N y β_M no ejecutables: sin bajo y alto, sin conversión, descripción distinta; falta la coca de migratorio × ilegal | choques y acople | media | Aplicado: bajo y alto en el JSON, conversión por inversión, una sola descripción (mortalidad ante un choque de oferta) e intervalo de la coca (β_M,c). |
| ln m en la entrada, cuando M8.20 lo define en la pérdida del control | choques y acople | media | Aplicado: m pasa a la salida del dominio (M4.8), con el paso de subregión a unidad. |
| Entradas que su productor no declara (rigor, eventos, X, anuncio, ap, Elec, valor agregado, recaudo) | choques y acople | media | Aplicado: tabla de entradas reescrita con el productor real y lo que cada uno debe agregar; apertura = 1 − K; censo electoral; reparto del valor agregado; recaudo base. |
| Salidas que no calzan con sus lectores | choques y acople | media | Aplicado: tabla reescrita (M7 agregado; M6 solo la población bajo dominio; índice «conflicto» fuera; capacidad a M3; votos por departamento y como fracción; dominio por grupo para M3; renta en USD para M2); lo que M4 no produce queda declarado. |
| Eventos que no pueden validar | choques y acople | media | Aplicado: campo «calibra o ancla» aparte; fuera los de 2026, el escudo antidrones, el oro como validación del área, la captura en Venezuela y la restitución. |
| Falta la conversión de hoja a cocaína; unidades del rendimiento y del precio | choques y acople | media | Aplicado: c_t en M4.20 y M4.25, y unidades declaradas. |
| Drones: la letalidad no tiene dónde entrar; sin exposición local | choques y acople | media | Aplicado: λ_d en M4.17 (exploración) y exposición local en G^tec. |
| Rezagos de la matriz que no están en las ecuaciones | choques y acople | baja | Aplicado en parte: escalón andino, pulso del anuncio y actor en β_ven. No se alinea el rezago de la ayuda: M4 usa el mismo año (matriz `terceros.territorio`) y M3 el anterior (`terceros.estado`, un año presupuestal); son canales distintos con rezagos distintos. |
| Neutros incompletos y ψ con neutro 0 | choques y acople | baja | Aplicado: neutro en g_y y Δ_y, lista completa del modo neutro y ψ_V, ψ_D sin neutro. |
| L_V fuera de la suma; 9,8 %; ε_er frente a la contienda | choques y acople | baja | Aplicado: L_V en la suma, 9,8 % y prueba de coherencia de la contienda en los artificios. |
| Clase por término, efecto directo o total de la ayuda, términos en E1 | choques y acople | baja | Aplicado: clase por término en cada familia, efecto directo dado p^Est con el patrón 24 sobre el total, y términos de E1 en las debilidades. |
| Cuentas y referencias desactualizadas; aristas que faltan | choques y acople | baja | Aplicado: cuenta explícita de 34 términos, peldaño de ε para el arquitecto, conteos de CHOQUES con fecha y las cinco aristas que faltan. |

## Integración (5-dic-2026)

Cambios de contrato que hizo la integración de los motores (detalle en `docs/ECUACIONES-MOTORES.md` y `datos/ecuaciones_motores.json`):

- Unidades de los precios como las da M1.
- Rendimiento de la hoja: ya está en M1; la conversión a cocaína queda en M4.
- Migración por municipio: total de M7 por departamento repartido con el enclave de M1.
- M1 ya declara el rigor y los eventos a M4.
- La presencia de M3 ya llega en 0-1; las transferencias ya las entrega M3.
- El freno de la coca sale de la disposición a incumplir de M6; el índice de cumplimiento local no tiene productor.
- La legitimidad es de M6.
- El multiplicador de M8 llega en log de momios y resta en la pérdida del dominio (M4.8).
- M4.16: la presencia de M3 entra por sus dos partes (sin dividir otra vez por 100) y la red de AGJR queda asignada a M4, por restaurar.
- M10 lee los homicidios.
