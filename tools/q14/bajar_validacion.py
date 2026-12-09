"""VALIDACIÓN 2021-2024 (pregunta 14, motor M4). NO SE HA CORRIDO. Lo corre quien guarda el sello.

Baja la violencia de 2021 a 2024 con LAS MISMAS consultas de bajar_estimacion.py (módulo consultas.py), cambiando solo el rango de años.
Antes de bajar nada comprueba que preregistro.json existe y que los SHA-256 de estimar_2015_2020.py y consultas.py son los registrados,
de modo que la especificación no pudo cambiar después de ver los datos.

Uso (a propósito incómodo para que no se corra por accidente):
    python bajar_validacion.py --abrir-2021-2024
Salida: datos_validacion/*.csv  (UTF-8, LF). No sobreescribe nada de datos/.
Después, quien corra la validación aplica la especificación de preregistro.json al panel 2015-2024 y compara con las predicciones.
"""
import hashlib
import json
import os
import sys

import pandas as pd

import consultas as c

AQUI = os.path.dirname(os.path.abspath(__file__))
SALIDA = os.path.join(AQUI, "datos_validacion")
PRE = os.path.join(AQUI, "preregistro.json")


def sha256(ruta):
    h = hashlib.sha256()
    with open(ruta, "rb") as f:
        h.update(f.read())
    return h.hexdigest()


def verificar_sello():
    if not os.path.exists(PRE):
        sys.exit("No hay preregistro.json: no se baja la validación sin especificación registrada.")
    with open(PRE, encoding="utf-8") as f:
        pre = json.load(f)
    for nombre, esperado in pre["sha256_guiones"].items():
        if nombre == "bajar_validacion.py":
            continue   # este archivo no puede contener su propio hash; lo verifica quien guarda el sello
        real = sha256(os.path.join(AQUI, nombre))
        if real != esperado:
            sys.exit(f"El SHA-256 de {nombre} no coincide con el preregistro ({real} != {esperado}). Se aborta.")
    print("Sello verificado: la especificación no cambió desde el preregistro.")


def main():
    if "--abrir-2021-2024" not in sys.argv:
        sys.exit("Falta --abrir-2021-2024. Esto abre los resultados de violencia de 2021-2024.")
    verificar_sello()
    if os.path.exists(SALIDA) and os.listdir(SALIDA):
        sys.exit(f"{SALIDA} ya tiene archivos; no se sobreescribe. Bórrelos a mano si es a propósito.")
    os.makedirs(SALIDA, exist_ok=True)

    h = c.homicidios("2021-01-01", "2025-01-01")
    c.guardar_csv(h, os.path.join(SALIDA, "homicidios_muni_anio_2021_2024.csv"))
    print("homicidios 2021-2024:", len(h), "filas")
    print(pd.to_numeric(h["homicidios"]).groupby(pd.to_numeric(h["anio"])).sum().to_string())   # hasta qué año llega de verdad

    n = c.cnmh(2021, 2024)
    c.guardar_csv(n, os.path.join(SALIDA, "cnmh_muni_anio_2021_2024.csv"))
    print("cnmh 2021-2024:", len(n), "filas")
    if len(n):
        print(pd.to_numeric(n["casos"]).groupby(pd.to_numeric(n["anio"])).sum().to_string())  # si el registro se corta antes de 2024, se ve aquí

    p = c.poblacion_men(2021, 2024)
    c.guardar_csv(p, os.path.join(SALIDA, "poblacion_5_16_men_2021_2024.csv"))
    k = c.coca(2021, 2024)
    c.guardar_csv(k, os.path.join(SALIDA, "coca_muni_anio_2021_2024.csv"))
    print("población y coca 2021-2024:", len(p), len(k))
    print("Listo. Siguiente paso: aplicar preregistro.json['validacion']['pasos'] sin cambiar nada.")


if __name__ == "__main__":
    sys.exit(main())
