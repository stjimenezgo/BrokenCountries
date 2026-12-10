"""Descarga de datos para la estimación 2015-2020 (pregunta 14, motor M4).

Tratamiento (cobertura MinTIC): se baja todo lo que existe (2015-T4 a 2023-T3); no es un resultado.
Resultados de violencia: SOLO <= 2020, filtrado dentro de la consulta (SoQL). No se descarga nada de 2021 en adelante.
Uso:  python bajar_estimacion.py
Salida: datos/*.csv  (UTF-8, LF)
"""
import os
import sys

import pandas as pd

import consultas as c

AQUI = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(AQUI, "datos")
os.makedirs(D, exist_ok=True)

ANIO_MAX_VIOLENCIA = 2020           # tope duro para resultados de violencia
HOMICIDIOS_DESDE = "2010-01-01"     # 2010-2012 solo para mirar tendencia previa; el panel es 2015-2020
HOMICIDIOS_HASTA_EXCL = "2021-01-01"


def main():
    # 1. Tratamiento: cobertura móvil, un trimestre por consulta (2015-T4 a 2023-T3)
    trimestres = [(2015, 4)] + [(a, t) for a in range(2016, 2023) for t in range(1, 5)] + [(2023, t) for t in (1, 2, 3)]
    partes = []
    for a, t in trimestres:
        df = c.mintic_trimestre(a, t)
        print(f"MinTIC {a}-T{t}: {len(df)} filas", flush=True)
        partes.append(df)
    mt = pd.concat(partes, ignore_index=True)
    mt.to_csv(os.path.join(D, "mintic_cp_trimestre_proveedor.csv.gz"), index=False, encoding="utf-8",
              lineterminator="\n", compression="gzip")

    # 2. Resultado 1: homicidios (solo < 2021-01-01)
    h = c.homicidios(HOMICIDIOS_DESDE, HOMICIDIOS_HASTA_EXCL)
    assert pd.to_numeric(h["anio"]).max() <= ANIO_MAX_VIOLENCIA, "se coló un año > 2020"
    c.guardar_csv(h, os.path.join(D, "homicidios_muni_anio_hasta2020.csv"))
    print("homicidios:", len(h), "filas; años", h["anio"].min(), "-", h["anio"].max())

    # 3. Resultado 2: CNMH SIEVCAC asesinatos selectivos (solo a_o <= 2020)
    n = c.cnmh(2003, ANIO_MAX_VIOLENCIA)
    assert pd.to_numeric(n["anio"]).max() <= ANIO_MAX_VIOLENCIA, "se coló un año > 2020"
    c.guardar_csv(n, os.path.join(D, "cnmh_muni_anio_hasta2020.csv"))
    print("cnmh:", len(n), "filas; años", n["anio"].min(), "-", n["anio"].max())

    # 4. Controles: población de 5 a 16 años (MEN) y hectáreas de coca, hasta 2020
    p = c.poblacion_men(2011, ANIO_MAX_VIOLENCIA)
    c.guardar_csv(p, os.path.join(D, "poblacion_5_16_men_hasta2020.csv"))
    print("población 5-16:", len(p))
    k = c.coca(2010, ANIO_MAX_VIOLENCIA)
    c.guardar_csv(k, os.path.join(D, "coca_muni_anio_hasta2020.csv"))
    print("coca:", len(k))


if __name__ == "__main__":
    sys.exit(main())
