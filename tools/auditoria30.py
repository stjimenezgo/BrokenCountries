#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Auditoría por una persona (M0.18): muestra reproducible de efectos, huellas y cota de Clopper y Pearson.

Solo usa la biblioteca estándar de Python 3.8 o más nuevo.

Uso
  python tools/auditoria30.py                       imprime la muestra con la semilla por defecto
  python tools/auditoria30.py --semilla 4711        otra semilla (la fija quien guarda el sello, D9, ANTES de abrir la muestra)
  python tools/auditoria30.py --escribir            escribe docs/AUDITORIA-30.md con la muestra y las fichas de cotejo
  python tools/auditoria30.py --huellas             recalcula las huellas SHA-256 de cada efecto y de la lista
  python tools/auditoria30.py --evaluar             lee docs/AUDITORIA-30.md, cuenta «coincide» y «no coincide» y da la cota
  python tools/auditoria30.py --cotas               tabla de la cota de Clopper y Pearson para n cotejos (--n, 30 por defecto)

Cómo sale la muestra (se puede repetir en cualquier lenguaje)
  1. Población: los efectos de datos/efectos.json con estado «verificado con cita literal», ordenados por id.
  2. Cada id recibe la llave SHA-256 (hex) de la cadena  "<semilla>:<id>"  en UTF-8.
  3. Se ordenan por llave ascendente y se toman los primeros n (30 por defecto).
  No usa un generador de números aleatorios, así que no cambia con la versión de Python.
"""
import argparse
import hashlib
import json
import math
import os
import re
import sys
import unicodedata

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EFECTOS = os.path.join(RAIZ, "datos", "efectos.json")
DOC = os.path.join(RAIZ, "docs", "AUDITORIA-30.md")
SEMILLA_POR_DEFECTO = 20261209
N_POR_DEFECTO = 30
ALFA = 0.05
EPS_TOLERADO = 0.10


# ---------- Clopper y Pearson (binomial exacta, cota superior de una cola) ----------
def _cdf_binomial(x, n, p):
    if p <= 0:
        return 1.0
    if p >= 1:
        return 1.0 if x >= n else 0.0
    return sum(math.comb(n, k) * p ** k * (1 - p) ** (n - k) for k in range(0, x + 1))


def cota_superior(x, n, alfa=ALFA):
    """p tal que P(X <= x | n, p) = alfa. Sin errores: 1 - alfa**(1/n)."""
    if n <= 0:
        return float("nan")
    if x >= n:
        return 1.0
    if x == 0:
        return 1.0 - alfa ** (1.0 / n)
    lo, hi = x / n, 1.0
    for _ in range(200):
        mid = (lo + hi) / 2
        if _cdf_binomial(x, n, mid) > alfa:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def n_minimo_sin_errores(eps, alfa=ALFA):
    return math.ceil(math.log(alfa) / math.log(1 - eps))


# ---------- datos ----------
def cargar():
    with open(EFECTOS, encoding="utf-8") as f:
        d = json.load(f)
    return d, [e for e in d["efectos"] if e["estado"] == "verificado con cita literal"]


def llave(semilla, id_):
    return hashlib.sha256(f"{semilla}:{id_}".encode("utf-8")).hexdigest()


def muestra(efectos, semilla, n):
    orden = sorted(efectos, key=lambda e: (llave(semilla, e["id"]), e["id"]))
    return orden[:n]


def fmt_valor(v):
    t = repr(float(v))
    return t[:-2] if t.endswith(".0") else t


def huella_efecto(e):
    f = e["fuente"]
    s = "\n".join(unicodedata.normalize("NFC", x) for x in (f["cita_literal"], f["referencia"], f["url"], fmt_valor(e["valor"]["central"])))
    return hashlib.sha256(s.encode("utf-8")).hexdigest()


def huella_lista(efectos):
    canon = json.dumps(efectos, sort_keys=True, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    return hashlib.sha256(canon).hexdigest()


# ---------- comandos ----------
def cmd_huellas():
    d, _ = cargar()
    mal = 0
    for e in d["efectos"]:
        if huella_efecto(e) != e["huella_sha256"]:
            mal += 1
            print("FALLA la huella de", e["id"])
    h = huella_lista(d["efectos"])
    ok_lista = h == d["meta"]["huella_efectos_sha256"]
    print(f"{len(d['efectos'])} efectos; {mal} huellas de efecto que no coinciden; huella de la lista {'coincide' if ok_lista else 'NO coincide'} ({h[:16]}…)")
    return 0 if (mal == 0 and ok_lista) else 1


def cmd_cotas(n):
    print(f"Cota superior de 95 % (una cola) de Clopper y Pearson con n = {n} cotejos")
    print("errores | tasa observada | cota superior | ¿pasa con ε* = 10 %?")
    for x in range(0, 6):
        c = cota_superior(x, n)
        print(f"{x:7d} | {x / n:14.1%} | {c:13.1%} | {'sí' if c < EPS_TOLERADO else 'no'}")
    print(f"Con 0 errores hacen falta al menos {n_minimo_sin_errores(EPS_TOLERADO)} cotejos para quedar bajo 10 %.")


def _celdas(linea):
    return [c.strip() for c in linea.strip().strip("|").split("|")]


def cmd_evaluar(ruta):
    if not os.path.exists(ruta):
        print("No existe", ruta)
        return 2
    texto = open(ruta, encoding="utf-8").read().splitlines()
    col, filas = None, []
    for ln in texto:
        if not ln.startswith("|"):
            continue
        c = _celdas(ln)
        if col is None and any(x.lower().startswith("resultado") for x in c):
            col = next(i for i, x in enumerate(c) if x.lower().startswith("resultado"))
            continue
        if col is not None and len(c) > col and re.fullmatch(r"\d+", c[0]):
            filas.append((c[0], c[1], c[col]))
        elif col is not None and filas and not re.fullmatch(r"[\s:\-|]*", ln):
            break
    coincide = sum(1 for _, _, r in filas if re.search(r"(?<!no )\bcoincide\b", r.lower()) and "no coincide" not in r.lower())
    no_coincide = sum(1 for _, _, r in filas if "no coincide" in r.lower())
    pendientes = len(filas) - coincide - no_coincide
    n = coincide + no_coincide
    print(f"Filas: {len(filas)}; coincide: {coincide}; no coincide: {no_coincide}; sin anotar: {pendientes}")
    for num, id_, r in filas:
        if "no coincide" in r.lower():
            print("  NO COINCIDE:", num, id_)
    if n == 0:
        print("Todavía no hay cotejos anotados.")
        return 1
    c = cota_superior(no_coincide, n)
    print(f"Tasa observada de error: {no_coincide}/{n} = {no_coincide / n:.1%}; cota superior de 95 % (Clopper y Pearson): {c:.1%}")
    if n < N_POR_DEFECTO or pendientes:
        print(f"Auditoría INCOMPLETA: faltan cotejos (hay {n}; se decidió {N_POR_DEFECTO}).")
        return 1
    if c < EPS_TOLERADO:
        print("PASA (V1): la cota queda bajo ε* = 10 %. El banco queda «verificado».")
        return 0
    print("NO PASA (V1): la cota no queda bajo ε* = 10 %. El banco queda «sin verificar»: hay que reverificar todo antes de E1.")
    return 1


def escribir_doc(semilla, n):
    d, efectos = cargar()
    sel = muestra(efectos, semilla, n)
    N = len(efectos)
    n2 = sum(1 for e in sel if e["peldano"] == 2)
    n3 = sum(1 for e in sel if e["peldano"] == 3)
    t2 = sum(1 for e in efectos if e["peldano"] == 2)
    t3 = sum(1 for e in efectos if e["peldano"] == 3)
    roles = {}
    for e in sel:
        roles[e["rol"]] = roles.get(e["rol"], 0) + 1
    L = []
    w = L.append
    w("# Auditoría de 30 cotejos del banco de efectos (M0.18, V1)")
    w("")
    w(f"> 9-dic-2026 · Rama `contrafactuales-pnd` · Muestra reproducible de {n} efectos de `datos/efectos.json` ({N} efectos con cita literal), semilla {semilla}. Se regenera con `python tools/auditoria30.py --semilla {semilla} --escribir`. Aún no hay ningún cotejo hecho: la columna «Resultado» está vacía.")
    w("")
    w("## Para qué sirve")
    w("")
    w("El banco lo armaron agentes de IA, que leyeron los originales, y una prueba mecánica comprobó que cada cita está en el archivo guardado. Eso encuentra una cita inventada, pero no encuentra una cifra bien citada que se lea mal. Por eso la arquitectura (§2.3 y §4.4) y la decisión 2 de Edwin del 8-dic piden que **una persona**, no un agente, coteje 30 efectos al azar contra el documento original. Con 30 cotejos sin errores, el error real del banco puede llegar a 9,5 % (cota de 95 %, Clopper y Pearson), que queda bajo el 10 % tolerado; con un solo error la cota es 14,9 % y el banco queda «sin verificar».")
    w("")
    w("## Cómo cotejar (cada efecto, unos 5 minutos)")
    w("")
    w("1. Lea la **ficha** del efecto más abajo (viene con el valor que dice el banco, la cita literal, el lugar exacto y el enlace).")
    w("2. Abra el enlace «Documento» (si no abre, pruebe el «Original»; el enlace de web.archive.org es una copia del mismo archivo). Vaya a la página o tabla que dice «Dónde».")
    w("3. **Compruebe la cita:** ¿está esa frase o esa fila de tabla, tal cual, en el documento? Las diferencias de espacios, saltos de línea, guiones o el signo menos no cuentan.")
    w("4. **Compruebe la cifra:** ¿el número que dice «Valor» es el que el documento trae para ese efecto, en esa tabla, fila y columna, con su signo? Mire también la unidad (puntos porcentuales, log, razón) y, si la ficha da error estándar o intervalo, que esos números también estén.")
    w("5. Anote en la tabla de abajo, columna **Resultado**, una de estas dos palabras exactas: **coincide** o **no coincide**. Ponga su nombre en «Quién coteja» y qué documento abrió en «Fuente que consultó» (si no es el enlace de la ficha, diga cuál). Si hay algo raro, escríbalo en «Observación».")
    w("")
    w("**Cuenta como «no coincide»:** la cita no está en el documento; el número es otro; está en otra tabla, fila o columna; el signo o la unidad cambian el sentido; o el documento no se puede abrir de ninguna forma (en ese caso explique en «Observación»).")
    w("**No cuenta como error:** un redondeo de formato (0.0743 frente a 0,0743), que la página impresa sea distinta de la página del PDF, o que el documento tenga una versión posterior distinta si la ficha avisa que usó la de trabajo.")
    w("Si quien coteja es quien construyó el modelo, debe declararlo en «Observación».")
    w("")
    w("## Criterio (M0.18)")
    w("")
    w("Cota superior de 95 % de una cola de la tasa de error, binomial exacta (Clopper y Pearson 1934) con n = 30 cotejos; el banco pasa V1 si la cota queda bajo ε* = 10 %:")
    w("")
    w("| Errores en 30 | Tasa observada | Cota superior de 95 % | ¿Pasa? |")
    w("|---|---|---|---|")
    for x in range(0, 5):
        c = cota_superior(x, 30)
        w(f"| {x} | {x / 30:.1%} | {c:.1%} | {'sí' if c < EPS_TOLERADO else 'no: el banco queda «sin verificar» y se reverifica todo antes de E1'} |".replace(".", ","))
    w("")
    w("Para evaluar la tabla ya llena: `python tools/auditoria30.py --evaluar`.")
    w("")
    w("## La muestra")
    w("")
    w(f"Algoritmo: de los {N} efectos con cita literal (ordenados por id), cada id recibe la llave SHA-256 de la cadena `{semilla}:<id>`; se ordenan por llave ascendente y se toman los primeros {n}. No usa generador de números aleatorios: se repite igual en cualquier lenguaje. La semilla por defecto, {semilla}, es la fecha de construcción y la fijó quien armó el banco **después** de armarlo; M0.18 pide que la semilla se guarde antes de mirar el banco, así que, para que la auditoría sea independiente, Edwin o Steven (quien guarda el sello, D9) pueden fijar la suya con `--semilla` antes de abrir la muestra y volver a escribir este archivo.")
    w("")
    w(f"Cómo cayó: {n2} de peldaño 2 (de {t2}) y {n3} de peldaño 3 (de {t3}); por rol: " + ", ".join(f"{v} {k.replace('_', ' ')}" for k, v in sorted(roles.items())) + ". La muestra es al azar simple, no repartida por peldaño.")
    w("")
    w("Esta muestra cubre solo `datos/efectos.json`. M0.18 habla de efectos **y patrones**: si se quiere una sola muestra de 30 sobre ambos, hay que ampliar la población con `datos/patrones.json` antes de sortear.")
    w("")
    w("| N.º | Efecto | Valor del banco | Resultado (coincide / no coincide) | Quién coteja | Fuente que consultó | Observación |")
    w("|---|---|---|---|---|---|---|")
    for i, e in enumerate(sel, 1):
        v = e["valor"]["central"]
        w(f"| {i} | `{e['id']}` | {str(v).replace('.', ',')} |  |  |  |  |")
    w("")
    w("## Fichas de cotejo")
    w("")
    for i, e in enumerate(sel, 1):
        f = e["fuente"]
        v = e["valor"]
        w(f"### {i}. `{e['id']}`")
        w("")
        w(f"- **Qué mide:** {e['descripcion']}")
        w(f"- **Valor:** {str(v['central']).replace('.', ',')}" + (f" (error estándar {str(v['ee']).replace('.', ',')})" if v.get("ee") else "") + (f" (t = {str(v['t']).replace('.', ',')})" if v.get("t") else "") + (f" (intervalo {v['ic_bajo']} a {v['ic_alto']})" if v.get("ic_bajo") is not None else ""))
        w(f"- **Unidad:** {e['canal']['unidad']}")
        w(f"- **Lugar y periodo:** {e['lugar']}, {e['periodo']}. Peldaño {e['peldano']}; rol: {e['rol'].replace('_', ' ')}.")
        w(f"- **Documento:** {f['referencia']}")
        w(f"- **Enlace:** {f['url']}")
        if f.get("url_original"):
            w(f"- **Original (si el anterior es una copia archivada):** {f['url_original']}")
        if f.get("nota_url"):
            w(f"- **Nota del enlace:** {f['nota_url']}")
        w(f"- **Dónde:** {f['ubicacion']}")
        w("- **Cita literal** (tal como la extrajo el cotejo mecánico):")
        w("")
        w("  > " + f["cita_literal"].replace("\n", " "))
        w("")
        if v.get("valor_derivado"):
            w("- **Atención:** el valor del banco no está impreso como tal en la cita (es una mediana o una resta de cifras impresas); anote en «Observación» si la cuenta se sigue de lo impreso.")
        if e.get("notas"):
            nota = re.sub(r"\s+", " ", e["notas"]).strip()
            w("- **Advertencias del cotejo mecánico:** " + (nota[:700] + (" […sigue en `datos/efectos.json`, campo `notas`]" if len(nota) > 700 else "")))
        w("")
    w("---")
    w("")
    w("Este archivo lo escribe `tools/auditoria30.py`; si se regenera con otra semilla se pierden las anotaciones: guarde antes una copia con los cotejos ya hechos.")
    contenido = "\n".join(L) + "\n"
    with open(DOC, "w", encoding="utf-8", newline="") as fh:
        fh.write(contenido)
    print("escrito", DOC, f"({n} efectos de {N})")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--semilla", type=int, default=SEMILLA_POR_DEFECTO)
    ap.add_argument("--n", type=int, default=N_POR_DEFECTO)
    ap.add_argument("--escribir", action="store_true")
    ap.add_argument("--huellas", action="store_true")
    ap.add_argument("--evaluar", nargs="?", const=DOC)
    ap.add_argument("--cotas", action="store_true")
    a = ap.parse_args()
    if a.huellas:
        return cmd_huellas()
    if a.cotas:
        return cmd_cotas(a.n)
    if a.evaluar:
        return cmd_evaluar(a.evaluar)
    if a.escribir:
        escribir_doc(a.semilla, a.n)
        return 0
    _, efectos = cargar()
    for i, e in enumerate(muestra(efectos, a.semilla, a.n), 1):
        print(f"{i:2d}. {e['id']}  (peldaño {e['peldano']}, {e['rol']})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
