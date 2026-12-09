"""Consultas SoQL compartidas por bajar_estimacion.py y bajar_validacion.py.

Regla de validación: las dos descargas usan EXACTAMENTE estas funciones; solo cambia el rango de años.
La estimación llama con años <= 2020; la validación llama con 2021-2024. El filtro de años va dentro de la
consulta (SoQL), de modo que los resultados de violencia fuera del rango pedido nunca se descargan.
"""
import io
import time

import pandas as pd
import requests

BASE = "https://www.datos.gov.co/resource/"
PAGINA = 50000
PAUSA = 0.5  # segundos entre consultas, por respeto al servidor

DS_MINTIC = "9mey-c8s8"   # cobertura móvil por tecnología (tratamiento)
DS_HOMICIDIOS = "m8fd-ahd9"  # homicidios Policía Nacional / Mindefensa
DS_CNMH = "sysu-pezb"     # SIEVCAC CNMH, casos de asesinatos selectivos (AS)
DS_COCA = "acs4-3wgp"     # hectáreas de coca por municipio y año
DS_MEN = "nudc-7mev"      # MEN: población de 5 a 16 años por municipio (proxy de población)

CAMPOS_MINTIC = ["a_o", "trimestre", "proveedor", "cod_departamento", "cod_municipio", "cabecera_municipal",
                 "cod_centro_poblado", "cobertura_2g", "cobertura_3g", "cobertura_hspa_hspa_dc",
                 "cobertuta_4g", "cobertura_lte", "cobertura_5g"]


def _get(dataset, params, intentos=6):
    url = BASE + dataset + ".json"
    ultimo = None
    for i in range(intentos):
        try:
            r = requests.get(url, params=params, timeout=240)
            if r.status_code == 200:
                return r.json()
            ultimo = f"HTTP {r.status_code}: {r.text[:200]}"
        except requests.RequestException as e:  # red caída, tiempo agotado
            ultimo = repr(e)
        time.sleep(2 * (i + 1))
    raise RuntimeError(f"Fallo consulta {dataset} {params}: {ultimo}")


def paginar(dataset, params):
    """Pide todas las páginas. params DEBE traer $order para que la paginación sea estable."""
    assert "$order" in params, "sin $order la paginación no es estable"
    filas, off = [], 0
    while True:
        p = dict(params)
        p["$limit"], p["$offset"] = PAGINA, off
        pag = _get(dataset, p)
        filas.extend(pag)
        time.sleep(PAUSA)
        if len(pag) < PAGINA:
            break
        off += PAGINA
    return pd.DataFrame(filas)


def mintic_trimestre(anio, trim):
    p = {"$select": ",".join(CAMPOS_MINTIC), "$where": f"a_o='{anio}' AND trimestre='{trim}'",
         "$order": "cod_centro_poblado,proveedor"}
    return paginar(DS_MINTIC, p)


def homicidios(fecha_desde, fecha_hasta_excl):
    """Homicidios por municipio, año, zona y caracterización. fecha_desde incluida, fecha_hasta excluida."""
    where = f"fecha_hecho >= '{fecha_desde}' AND fecha_hecho < '{fecha_hasta_excl}'"
    p = {"$select": "cod_muni,date_extract_y(fecha_hecho) as anio,zona,spoa_caracterizacion,"
                    "sum(cantidad) as homicidios,count(*) as filas",
         "$where": where, "$group": "cod_muni,anio,zona,spoa_caracterizacion",
         "$order": "cod_muni,anio,zona,spoa_caracterizacion"}
    return paginar(DS_HOMICIDIOS, p)


def cnmh(anio_desde, anio_hasta):
    """Casos y víctimas del CNMH (asesinatos selectivos) por municipio, año y presunto responsable. Ambos incluidos."""
    where = f"a_o >= {int(anio_desde)} AND a_o <= {int(anio_hasta)}"
    p = {"$select": "c_digo_dane_de_municipio as cod_muni,a_o as anio,presunto_responsable,"
                    "count(*) as casos,sum(total_de_v_ctimas_del_caso) as victimas",
         "$where": where, "$group": "cod_muni,anio,presunto_responsable",
         "$order": "cod_muni,anio,presunto_responsable"}
    return paginar(DS_CNMH, p)


def poblacion_men(anio_desde, anio_hasta):
    where = f"a_o >= '{int(anio_desde)}' AND a_o <= '{int(anio_hasta)}'"
    p = {"$select": "a_o as anio,c_digo_municipio as cod_muni,poblaci_n_5_16 as pob_5_16",
         "$where": where, "$order": "a_o,c_digo_municipio"}
    return paginar(DS_MEN, p)


def coca(anio_desde, anio_hasta):
    cols = ",".join(f"_{a}" for a in range(int(anio_desde), int(anio_hasta) + 1))
    p = {"$select": f"codmpio,{cols}", "$order": "codmpio"}
    df = paginar(DS_COCA, p)
    largo = df.melt(id_vars="codmpio", var_name="anio", value_name="coca_ha")
    largo["anio"] = largo["anio"].str.lstrip("_").astype(int)
    largo["coca_ha"] = pd.to_numeric(largo["coca_ha"], errors="coerce")
    return largo.rename(columns={"codmpio": "cod_muni"})


def guardar_csv(df, ruta):
    df.to_csv(ruta, index=False, encoding="utf-8", lineterminator="\n")
