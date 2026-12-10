"""Escribe preregistro.json: especificación y predicciones fijadas con datos <= 2020, más los SHA-256 de los guiones.
Se corre UNA vez, después de estimar_2015_2020.py y antes de que nadie abra 2021-2024. No lee nada de 2021 en adelante."""
import hashlib
import json
import os

AQUI = os.path.dirname(os.path.abspath(__file__))


def sha(n):
    with open(os.path.join(AQUI, n), "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()


R = json.load(open(os.path.join(AQUI, "resultado_2015_2020.json"), encoding="utf-8"))
res = R["resultados"]


def ic(y, clave="evento_SA"):
    a = res[y][clave]["att_post_todos_los_l"]
    return {"coef_log": a["coef"], "ic95_log": a["ic95"], "pct": a["pct"], "ic95_pct": a["pct_ic95"]}


def cont(y, nom="f4"):
    r = res[y]["tratamiento_continuo_todos_los_municipios_universo"][nom]
    return {"coef": r["coef"], "ic95": r["ic95"]}


pre = {
    "pregunta": "14 (proyecto BrokenCountries, motor M4): efecto de la llegada de la cobertura móvil 4G sobre la violencia municipal en Colombia",
    "fecha_registro": "2026-12-08",
    "regla_de_validacion": "Se estima con 2015-2020 y se valida con 2021-2024. Los resultados de violencia (homicidios, eventos del CNMH) de 2021 en adelante no se descargaron ni se miraron: las consultas SoQL de bajar_estimacion.py filtran fecha_hecho < 2021-01-01 y a_o <= 2020, y el guion verifica con assert que no se coló ningún año posterior. La cobertura (tratamiento) sí se bajó hasta 2023-T3 porque no es un resultado.",
    "datos": {
        "tratamiento": "datos.gov.co 9mey-c8s8 (MinTIC, cobertura móvil por proveedor y centro poblado), 2015-T4 a 2023-T3, panel completo por trimestre hasta 2021-T1 (incluye filas sin cobertura) y solo filas con alguna cobertura desde 2021-T2 (cambio de formato)",
        "homicidios": "datos.gov.co m8fd-ahd9, suma de `cantidad` por municipio-año; solo fecha_hecho < 2021-01-01; panel 2015-2020, 2010-2014 solo para línea base",
        "cnmh": "datos.gov.co sysu-pezb (SIEVCAC, casos de asesinatos selectivos), casos y víctimas por municipio-año y presunto responsable; solo a_o <= 2020",
        "controles": "MEN nudc-7mev (población de 5 a 16 años como proxy de población) y UNODC acs4-3wgp (hectáreas de coca); solo <= 2020",
    },
    "unidad_y_ventana": "municipio-año, 2015-2020; universo = 1.102 municipios con cabecera observada en 2015-T4 (se excluyen 18 áreas no municipalizadas y 94343)",
    "tratamiento": {
        "principal": "primer año t en que la cabecera municipal tiene 4G de cualquier proveedor en el trimestre 4 (4G = cobertuta_4g='S' o cobertura_lte='S'; la columna con la 4G cambió en 2021-T2). Tratamiento absorbente: una vez tratado queda tratado (11 municipios muestran alguna reversa).",
        "alterno_algun_trimestre": "primer año con 4G en algún trimestre (robustez)",
        "continuo": "fracción de los 5.819 centros poblados estables (presentes en todos los T4 2015-2020, sin el CP '0') con 4G de cualquier proveedor en el T4; igual para 3G (UMTS o HSPA)",
        "siempre_tratados": "361 municipios ya tenían 4G en la cabecera en 2015-T4: se excluyen de la muestra principal y se reportan en una variante de TWFE",
        "cohortes_q4": R["diagnostico_mintic"]["cohortes_q4"],
    },
    "controles_y_efectos_fijos": ["efectos fijos de municipio y de año (principal)", "variante: municipio y departamento x año", "variante: ln(población 5-16), ln(1+ha coca), y 3G en la cabecera en 2015-T4 x dummies de año"],
    "estimadores": [
        "TWFE log(1+y), errores agrupados por departamento (33 conglomerados, CR1, t con G-1 gl)",
        "Sun-Abraham: cohorte x tiempo relativo (omitido l=-1), control = municipios sin 4G en la cabecera hasta 2020; agregado por l con pesos N_cohorte; ATT global = promedio de todas las celdas l>=0 con pesos N_cohorte",
        "Callaway-Sant'Anna sin covariables, controles aún no tratados en max(t,g), IC por bootstrap de departamentos (400 réplicas, semilla 20261208)",
        "Poisson con efectos fijos (TWFE de D; evento solo para homicidios)",
        "prueba de adelantos: Wald conjunto de los coeficientes agregados l=-2 y l=-3, referida a F(q, G-1)",
        "tratamiento continuo: TWFE con f4 y con f3 (y los dos juntos)",
    ],
    "resultados_principales": ["homicidios totales", "casos CNMH (asesinatos selectivos)"],
    "resultados_exploratorios": ["CNMH atribuidos a grupos armados / sin identificar / agentes del Estado", "homicidios urbanos / rurales"],
    "estimacion_2015_2020_que_se_registra": {
        "homicidios_SA": ic("hom"), "cnmh_SA": ic("cnmh"),
        "homicidios_TWFE_pct": res["hom"]["twfe_muestra_principal"]["pct"], "cnmh_TWFE_pct": res["cnmh"]["twfe_muestra_principal"]["pct"],
        "continuo_f4": {y: cont(y) for y in ["hom", "cnmh", "hom_rur", "hom_urb"]},
    },
    "predicciones_2021_2024": {
        "nota_de_diseno": "La validación con nuevas cohortes de la cabecera es casi imposible: a 2020-T4 solo 25 municipios del universo no tenían 4G en la cabecera, 20 la reciben en 2021, 3 en 2022 y 0 en 2023; a 2023-T3 quedan 2 sin 4G. El grupo de control desaparece. Por eso la prueba primaria usa la intensidad (centros poblados rurales), que sigue variando (4G en centros poblados pasa de 2.402 en 2020-T4 a 4.534 en 2023-T3, con la salvedad del cambio de formato de 2021-T2).",
        "V1_primaria_continuo": {
            "especificacion": "TWFE de log(1+y) sobre f4 (fracción de CP estables con 4G, T4), 1.102 municipios, efectos fijos de municipio y año, errores por departamento. Se estima (a) en 2015-2024 y (b) solo en 2021-2024. Un CP estable ausente del panel nuevo cuenta como sin cobertura.",
            "homicidios": {"signo": "negativo o nulo", "central": cont("hom")["coef"], "intervalo_95": cont("hom")["ic95"]},
            "cnmh": {"signo": "negativo o nulo", "central": cont("cnmh")["coef"], "intervalo_95": cont("cnmh")["ic95"]},
            "homicidios_rurales_exploratorio": {"signo": "negativo", "central": cont("hom_rur")["coef"], "intervalo_95": cont("hom_rur")["ic95"]},
        },
        "V2_secundaria_cabecera": {
            "especificacion": "misma Sun-Abraham sobre 2015-2024 con las cohortes nuevas 2021 (20) y 2022 (3); controles: 2 municipios. Se reporta, no decide.",
            "homicidios": {"signo": "indistinguible de cero (central positivo débil)", "central_log": ic("hom")["coef_log"], "intervalo_95_log": ic("hom")["ic95_log"]},
            "cnmh": {"signo": "indistinguible de cero (central negativo débil)", "central_log": ic("cnmh")["coef_log"], "intervalo_95_log": ic("cnmh")["ic95_log"]},
        },
        "criterio": "Se confirma si el coeficiente de V1 para homicidios y para CNMH cae dentro del intervalo registrado y no es positivo y significativo al 5 %. Se refuta si V1 es positivo y significativo al 5 % (la dirección contraria a la registrada) o si el punto cae por debajo del límite inferior registrado. Si el IC de validación es tan ancho que contiene todo el intervalo registrado, el resultado es 'no concluyente', no 'confirmado'.",
        "magnitud_esperada": "efecto de cabecera en homicidios entre -6,5 % y +18 % (ATT de Sun-Abraham, log(1+y)); en CNMH entre -12 % y +4 %; es decir, no se espera un efecto distinguible de cero.",
    },
    "validez_conocida_antes_de_validar": [
        "ventana corta (6 años) y 5 cohortes; la cohorte 2020 tiene 6 municipios y la 2019 tiene 91; el control (25 municipios sin 4G en 2020) es pequeño, más pequeño en población y menos violento que los tratados",
        "adelantos: solo l=-2 y l=-3 son informativos; l=-4 y l=-5 salen de 2 y 1 cohortes",
        "el CNMH (asesinatos selectivos) cae de 11.357 casos en 2003 a 337 en 2015 y repunta a 485 en 2017: el nivel es bajo y su cobertura de registro puede haber cambiado",
        "la cobertura mejora el reporte: un efecto positivo en conteos podría ser registro",
        "cambios de definición del panel MinTIC: columna de 4G distinta desde 2021-T2, universo de centros poblados de 5.865 a 7.139 en 2020-T2 y a 4.858 en 2021-T2",
        "efectos de derrame entre municipios vecinos no se modelan",
    ],
    "sha256_guiones": {n: sha(n) for n in ["estimar_2015_2020.py", "consultas.py", "bajar_estimacion.py", "bajar_validacion.py"]},
    "pasos_para_quien_abra_2021_2024": [
        "1. Confirmar que los SHA-256 de este archivo coinciden con los guiones (bajar_validacion.py lo hace para estimar_2015_2020.py y consultas.py).",
        "2. python bajar_validacion.py --abrir-2021-2024 (crea datos_validacion/; anotar hasta qué año llegan homicidios y CNMH y si el CNMH cae al final).",
        "3. Construir el panel 2015-2024 con el MISMO código de construir_tratamiento y construir_panel (sin cambiar definiciones); f4 con los mismos 5.819 CP estables.",
        "4. Estimar V1 (a) y (b) para homicidios y CNMH; reportar V2 sin que decida.",
        "5. Comparar con 'predicciones_2021_2024' y aplicar el criterio tal cual; registrar el resultado aunque contradiga.",
        "6. No cambiar la especificación después de ver los datos; cualquier análisis adicional se rotula 'posterior al sello'.",
    ],
}
with open(os.path.join(AQUI, "preregistro.json"), "w", encoding="utf-8", newline="\n") as f:
    json.dump(pre, f, ensure_ascii=False, indent=1)
print("preregistro.json escrito")
