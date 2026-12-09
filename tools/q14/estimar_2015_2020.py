"""Efecto de la llegada de 4G sobre la violencia municipal, Colombia 2015-2020 (pregunta 14, motor M4).

Entrada : datos/*.csv de bajar_estimacion.py (resultados de violencia solo <= 2020).
Salida  : resultado_2015_2020.json, evento_*.png
Diseño  : ver preregistro.json. Todo se estima con 2015-2020; 2021-2024 queda para la validación.
Uso     : python estimar_2015_2020.py
"""
import json
import os
import sys

import numpy as np
import pandas as pd
from scipy import stats
import statsmodels.api as sm

AQUI = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(AQUI, "datos")
ANIOS = list(range(2015, 2021))
COHORTES = [2016, 2017, 2018, 2019, 2020]
NUNCA = 9999            # no tratado hasta 2020 (control "aún no tratado" en la ventana)
L_MIN, L_MAX = -3, 3     # tiempos relativos que se reportan
SEMILLA = 20261208
B_BOOT = 400
rng = np.random.default_rng(SEMILLA)


# ----------------------------------------------------------------------------- utilidades
def redondea(x, n=5):
    if isinstance(x, dict):
        return {k: redondea(v, n) for k, v in x.items()}
    if isinstance(x, (list, tuple)):
        return [redondea(v, n) for v in x]
    if isinstance(x, (np.floating, float)):
        return None if not np.isfinite(x) else round(float(x), n)
    if isinstance(x, (np.integer,)):
        return int(x)
    if isinstance(x, (np.bool_,)):
        return bool(x)
    return x


def absorber(A, fes, tol=1e-10, maxit=1000):
    """Elimina efectos fijos por proyecciones alternadas. fes = lista de (codigos, n_grupos)."""
    A = np.asarray(A, float).copy()
    for _ in range(maxit):
        previo = A.copy()
        for cod, ng in fes:
            cnt = np.bincount(cod, minlength=ng).astype(float)
            for j in range(A.shape[1]):
                A[:, j] -= (np.bincount(cod, weights=A[:, j], minlength=ng) / cnt)[cod]
        if np.max(np.abs(A - previo)) < tol:
            break
    return A


def mco_cluster(y, X, cl, k_extra=0):
    """MCO con errores agrupados (CR1). k_extra = efectos fijos absorbidos que no están anidados en el conglomerado."""
    XtXi = np.linalg.pinv(X.T @ X)
    b = XtXi @ X.T @ y
    u = y - X @ b
    cods, inv = np.unique(cl, return_inverse=True)
    G = len(cods)
    S = np.zeros((G, X.shape[1]))
    np.add.at(S, inv, X * u[:, None])
    meat = S.T @ S
    N, K = X.shape
    c = G / (G - 1) * (N - 1) / max(N - K - k_extra, 1)
    return b, c * XtXi @ meat @ XtXi, G


def resumen(b, v, G, idx=0):
    se = float(np.sqrt(v[idx, idx])) if v.ndim == 2 else float(v)
    est = float(b[idx]) if np.ndim(b) else float(b)
    t = stats.t.ppf(0.975, G - 1)
    p = 2 * (1 - stats.t.cdf(abs(est / se), G - 1)) if se > 0 else np.nan
    return {"coef": est, "se": se, "ic95": [est - t * se, est + t * se], "p": p}


def pct(r):
    """Convierte coeficiente (log) en % de cambio."""
    return {"pct": 100 * (np.exp(r["coef"]) - 1), "pct_ic95": [100 * (np.exp(r["ic95"][0]) - 1), 100 * (np.exp(r["ic95"][1]) - 1)]}


# ----------------------------------------------------------------------------- tratamiento
def construir_tratamiento():
    m = pd.read_csv(os.path.join(D, "mintic_cp_trimestre_proveedor.csv.gz"), dtype=str)
    diag = {"filas_crudas": int(len(m))}
    diag["filas_cp_cero"] = int((m.cod_centro_poblado == "0").sum())
    m = m[(m.cod_centro_poblado != "0") & m.cod_centro_poblado.notna() & m.cod_municipio.notna()].copy()
    for c in ["cobertura_2g", "cobertura_3g", "cobertura_hspa_hspa_dc", "cobertuta_4g", "cobertura_lte", "cobertura_5g"]:
        m[c] = m[c] == "S"
    m["a"] = m.a_o.astype(int)
    m["t"] = m.trimestre.astype(int)
    m["q"] = m.a * 10 + m.t
    m["g3"] = m.cobertura_3g | m.cobertura_hspa_hspa_dc     # 3G = UMTS o HSPA
    m["g4"] = m.cobertuta_4g | m.cobertura_lte               # 4G = columna 'cobertuta_4g' (desde 2021-T2) o 'cobertura_lte' (hasta 2021-T1)
    m["cab"] = m.cabecera_municipal == "S"
    # cambio de definición: en qué trimestres cada columna de 4G trae algún 'S'
    diag["cobertuta_4g_con_S_primer_y_ultimo_trimestre"] = [int(m[m.cobertuta_4g].q.min()), int(m[m.cobertuta_4g].q.max())]
    diag["cobertura_lte_con_S_primer_y_ultimo_trimestre"] = [int(m[m.cobertura_lte].q.min()), int(m[m.cobertura_lte].q.max())]
    # un renglón por (trimestre, municipio, centro poblado): cualquier proveedor
    cp = m.groupby(["q", "cod_municipio", "cod_centro_poblado"]).agg(g3=("g3", "max"), g4=("g4", "max"), cab=("cab", "max")).reset_index()
    tab = cp.groupby("q").agg(cp=("cod_centro_poblado", "nunique"), mun=("cod_municipio", "nunique"),
                              cab_mun=("cab", "sum"), cp_con_4g=("g4", "sum"), cp_con_3g=("g3", "sum"))
    tab["cab_con_4g"] = cp[cp.cab].groupby("q").g4.sum()
    tab["cab_con_3g"] = cp[cp.cab].groupby("q").g3.sum()
    diag["panel_por_trimestre"] = {int(q): {k: int(v) for k, v in r.items()} for q, r in tab.iterrows()}
    # universo municipal: municipios con cabecera observada en 2015-T4 (excluye áreas no municipalizadas y 94343)
    univ = sorted(cp[(cp.q == 20154) & cp.cab].cod_municipio.unique())
    diag["municipios_universo"] = len(univ)
    diag["excluidos_sin_cabecera_2015T4"] = sorted(set(cp.cod_municipio) - set(univ))
    cab = cp[cp.cab & cp.cod_municipio.isin(univ)]
    # estado por municipio-año (4G y 3G en la cabecera, cualquier proveedor)
    def estado(col, regla):
        if regla == "q4":
            x = cab[cab.q % 10 == 4].assign(a=lambda d: d.q // 10).groupby(["cod_municipio", "a"])[col].max().unstack()
        else:   # algún trimestre del año
            x = cab.assign(a=lambda d: d.q // 10).groupby(["cod_municipio", "a"])[col].max().unstack()
        return x.reindex(univ)
    s4 = estado("g4", "q4")
    s3 = estado("g3", "q4")
    s4_any = estado("g4", "any")
    faltan = int(s4[ANIOS].isna().sum().sum())
    diag["celdas_cabecera_sin_dato_Q4_2015_2020"] = faltan
    S = s4[ANIOS].astype(float)
    diag["municipios_con_reversa_4G_cabecera_Q4"] = int(((S.diff(axis=1) == -1).any(axis=1)).sum())
    adopt = pd.Series(NUNCA, index=univ)
    for a in reversed(ANIOS):
        adopt[S[a] == 1] = a      # primer año con 4G (se queda con el más temprano)
    adopt_any = pd.Series(NUNCA, index=univ)
    for a in reversed(ANIOS):
        adopt_any[s4_any[a] == 1] = a
    # fracción de centros poblados con 4G/3G, con un conjunto fijo de CP presentes en todos los Q4 2015-2020
    q4s = [a * 10 + 4 for a in ANIOS]
    presentes = cp[cp.q.isin(q4s)].groupby("cod_centro_poblado").q.nunique()
    estables = set(presentes[presentes == len(q4s)].index)
    mun_de_cp = cp.drop_duplicates("cod_centro_poblado").set_index("cod_centro_poblado").cod_municipio
    est = cp[cp.q.isin(q4s) & cp.cod_centro_poblado.isin(estables) & cp.cod_municipio.isin(univ)].copy()
    est["a"] = est.q // 10
    f4 = est.groupby(["cod_municipio", "a"]).g4.mean().unstack().reindex(univ)
    f3 = est.groupby(["cod_municipio", "a"]).g3.mean().unstack().reindex(univ)
    ncp = est[est.a == 2015].groupby("cod_municipio").size().reindex(univ)
    diag["cp_estables"] = len(estables)
    diag["cp_estables_por_municipio_mediana"] = float(ncp.median())
    base3g = s3[2015].astype(float)
    # tabla de cohortes (definición principal: 4G en la cabecera en el trimestre 4)
    coh = adopt.value_counts().sort_index()
    diag["cohortes_q4"] = {("hasta_2015_siempre_tratados" if k == 2015 else ("no_tratados_hasta_2020" if k == NUNCA else str(k))): int(v) for k, v in coh.items()}
    coh2 = adopt_any.value_counts().sort_index()
    diag["cohortes_algun_trimestre"] = {("hasta_2015_siempre_tratados" if k == 2015 else ("no_tratados_hasta_2020" if k == NUNCA else str(k))): int(v) for k, v in coh2.items()}
    diag["coinciden_q4_y_algun_trimestre"] = int((adopt == adopt_any).sum())
    # cohortes posteriores (solo tratamiento; para planear la validación). 2023 solo llega a T3.
    post = cab[cab.q >= 20211].assign(a=lambda d: d.q // 10)
    # formato nuevo desde 2021-T2: se toma 'algún trimestre del año'
    sp = post.groupby(["cod_municipio", "a"]).g4.max().unstack().reindex(univ)
    nunca20 = adopt[adopt == NUNCA].index
    pri, previo = {}, pd.Series(0.0, index=nunca20)
    for a in [2021, 2022, 2023]:
        hoy = sp.loc[nunca20, a].fillna(0)
        pri[str(a)] = int(((hoy == 1) & (previo == 0)).sum())
        previo = np.maximum(previo, hoy)
    pri["sin_4G_en_cabecera_hasta_2023T3"] = int((previo == 0).sum())
    diag["descriptivo_cohortes_2021_2023_solo_tratamiento"] = pri
    trat = pd.DataFrame({"adopt": adopt, "adopt_any": adopt_any, "g3_cab_2015": base3g})
    for a in ANIOS:
        trat[f"f4_{a}"] = f4[a]
        trat[f"f3_{a}"] = f3[a]
        trat[f"s4_{a}"] = S[a]
    return trat, diag


# ----------------------------------------------------------------------------- resultados y controles
def construir_panel(trat):
    idx = trat.index
    h = pd.read_csv(os.path.join(D, "homicidios_muni_anio_hasta2020.csv"), dtype={"cod_muni": str})
    n = pd.read_csv(os.path.join(D, "cnmh_muni_anio_hasta2020.csv"), dtype={"cod_muni": str})
    n["cod_muni"] = n.cod_muni.str.zfill(5)
    assert h.anio.max() <= 2020 and n.anio.max() <= 2020
    gao = ["GUERRILLA", "GRUPO PARAMILITAR", "GRUPO POSDESMOVILIZACIÓN", "CRIMEN ORGANIZADO"]
    sin = ["DESCONOCIDO", "GRUPO ARMADO NO IDENTIFICADO", "OTRO"]
    n["gao"] = n.presunto_responsable.isin(gao) * n.casos
    n["sinid"] = n.presunto_responsable.isin(sin) * n.casos
    n["estado"] = n.presunto_responsable.str.contains("AGENTE DEL ESTADO") * n.casos
    anios_h = list(range(2010, 2021))
    def pivote(df, col, anios):
        return df.groupby(["cod_muni", "anio"])[col].sum().unstack().reindex(index=idx, columns=anios).fillna(0)
    Hom = pivote(h, "homicidios", anios_h)
    Hom_u = pivote(h[h.zona == "URBANA"], "homicidios", anios_h)
    Hom_r = pivote(h[h.zona == "RURAL"], "homicidios", anios_h)
    Cas = pivote(n, "casos", anios_h)
    Gao = pivote(n, "gao", anios_h)
    Sin = pivote(n, "sinid", anios_h)
    Est = pivote(n, "estado", anios_h)
    Vic = pivote(n, "victimas", anios_h)
    pob = pd.read_csv(os.path.join(D, "poblacion_5_16_men_hasta2020.csv"), dtype={"cod_muni": str})
    pob = pob[pob.cod_muni.str.fullmatch(r"\d{4,5}", na=False)].copy()
    pob["cod_muni"] = pob.cod_muni.str.zfill(5)
    pob["pob_5_16"] = pd.to_numeric(pob.pob_5_16, errors="coerce")
    Pob = pob.groupby(["cod_muni", "anio"]).pob_5_16.max().unstack().reindex(idx)
    ca = pd.read_csv(os.path.join(D, "coca_muni_anio_hasta2020.csv"), dtype={"cod_muni": str})
    Coca = ca.groupby(["cod_muni", "anio"]).coca_ha.sum().unstack().reindex(idx).fillna(0)
    filas = []
    for a in ANIOS:
        d = pd.DataFrame({"cod_muni": idx, "anio": a})
        d["hom"], d["hom_urb"], d["hom_rur"] = Hom[a].values, Hom_u[a].values, Hom_r[a].values
        d["cnmh"], d["cnmh_gao"], d["cnmh_sinid"], d["cnmh_estado"], d["cnmh_vict"] = Cas[a].values, Gao[a].values, Sin[a].values, Est[a].values, Vic[a].values
        d["lpob"] = np.log(Pob[a].values)
        d["lcoca"] = np.log1p(Coca[a].values)
        d["f4"], d["f3"] = trat[f"f4_{a}"].values, trat[f"f3_{a}"].values
        filas.append(d)
    P = pd.concat(filas, ignore_index=True)
    P["dept"] = P.cod_muni.str[:2]
    P["adopt"] = P.cod_muni.map(trat.adopt)
    P["adopt_any"] = P.cod_muni.map(trat.adopt_any)
    P["D"] = (P.anio >= P.adopt).astype(float)
    P["g3_cab_2015"] = P.cod_muni.map(trat.g3_cab_2015)
    # covariables de línea base (antes de la ventana): violencia 2013-2014, población y coca 2014
    base = pd.DataFrame(index=idx)
    base["hom_1314"] = (Hom[2013] + Hom[2014]) / 2
    base["cnmh_1314"] = (Cas[2013] + Cas[2014]) / 2
    base["tasa_hom_1314"] = base.hom_1314 / (Pob[2014] / 1000)
    base["lpob_2014"] = np.log(Pob[2014])
    base["coca_2014"] = np.log1p(Coca[2014])
    base["g3_cab_2015"] = trat.g3_cab_2015
    base["hom_1012"] = (Hom[2010] + Hom[2011] + Hom[2012]) / 3
    base["tasa_hom_1012"] = base.hom_1012 / (Pob[2014] / 1000)
    for y in ["hom", "cnmh", "cnmh_gao", "cnmh_sinid", "cnmh_estado", "hom_urb", "hom_rur", "cnmh_vict"]:
        P["l_" + y] = np.log1p(P[y])
    cobertura = {"hom_en_panel": float(Hom[ANIOS].sum().sum()), "hom_total_nacional_2015_2020": float(h[h.anio >= 2015].homicidios.sum()),
                 "cnmh_en_panel": float(Cas[ANIOS].sum().sum()), "cnmh_total_nacional_2015_2020": float(n[n.anio >= 2015].casos.sum()),
                 "municipios_con_pob_2015_2020_faltante": int(Pob[ANIOS].isna().any(axis=1).sum()),
                 "serie_nacional_homicidios": {int(a): float(h[h.anio == a].homicidios.sum()) for a in anios_h},
                 "serie_nacional_cnmh_casos": {int(a): float(n[n.anio == a].casos.sum()) for a in range(2003, 2021)},
                 "serie_nacional_cnmh_victimas": {int(a): float(n[n.anio == a].victimas.sum()) for a in range(2003, 2021)},
                 "cnmh_por_responsable_2015_2020": {k: float(v) for k, v in n[n.anio >= 2015].groupby("presunto_responsable").casos.sum().items()}}
    return P, base, cobertura


# ----------------------------------------------------------------------------- estimadores
def codigos(s):
    c, u = pd.factorize(s)
    return c.astype(int), len(u)


def twfe(P, y, regresores, fe="muni_anio", k_ctrl=None):
    """TWFE sobre un panel balanceado; devuelve el primer regresor. fe: 'muni_anio' o 'muni_deptoanio'."""
    P = P.dropna(subset=[y] + regresores + (k_ctrl or [])).copy()
    X = P[regresores + (k_ctrl or [])].values.astype(float)
    cm, nm = codigos(P.cod_muni)
    ca, na = codigos(P.anio)
    cda, nda = codigos(P.dept + "_" + P.anio.astype(str))
    fes = [(cm, nm), (ca, na)] if fe == "muni_anio" else [(cm, nm), (cda, nda)]
    A = absorber(np.column_stack([P[y].values.astype(float), X]), fes)
    b, v, G = mco_cluster(A[:, 0], A[:, 1:], P.dept.values, k_extra=(na - 1 if fe == "muni_anio" else 0))
    r = resumen(b, v, G, 0)
    r.update(n_mun=int(P.cod_muni.nunique()), n_obs=int(len(P)), G=int(G))
    return r


def celdas(P):
    """Lista de (cohorte, l) con l != -1, para las cohortes presentes."""
    out = []
    for e in COHORTES:
        if (P.adopt == e).any():
            for t in ANIOS:
                l = t - e
                if l != -1:
                    out.append((e, l))
    return out


def agregar(cells, b, v, G, ne, objetivo, nombre):
    """Agregación Sun-Abraham: promedio de cohortes con pesos N_e (los que tienen ese l)."""
    res = {}
    for l in objetivo:
        idx = [i for i, (e, ll) in enumerate(cells) if ll == l]
        if not idx:
            continue
        w = np.array([ne[cells[i][0]] for i in idx], float)
        w /= w.sum()
        est = float(w @ b[idx])
        var = float(w @ v[np.ix_(idx, idx)] @ w)
        r = resumen(est, np.sqrt(var), G)
        r["cohortes"] = [cells[i][0] for i in idx]
        res[l] = r
    return res


def efecto_global(cells, b, v, G, ne, lmin=0, lmax=99):
    idx = [i for i, (e, ll) in enumerate(cells) if lmin <= ll <= lmax]
    w = np.array([ne[cells[i][0]] for i in idx], float)
    w /= w.sum()
    return resumen(float(w @ b[idx]), np.sqrt(float(w @ v[np.ix_(idx, idx)] @ w)), G), idx, w


def prueba_adelantos(cells, b, v, G, ne, ls):
    R = []
    for l in ls:
        idx = [i for i, (e, ll) in enumerate(cells) if ll == l]
        if not idx:
            continue
        w = np.array([ne[cells[i][0]] for i in idx], float)
        w /= w.sum()
        r = np.zeros(len(cells))
        r[idx] = w
        R.append(r)
    R = np.array(R)
    q = len(R)
    rb = R @ b
    Vr = R @ v @ R.T
    W = float(rb @ np.linalg.pinv(Vr) @ rb)
    return {"adelantos": ls, "q": q, "wald": W, "p_chi2": float(1 - stats.chi2.cdf(W, q)),
            "F": W / q, "p_F_G-1": float(1 - stats.f.cdf(W / q, q, G - 1))}


def evento_sa(P, y, fe="muni_anio", controles=None, tendencias=None):
    """Sun-Abraham: cohorte x tiempo relativo (omitido l=-1), control = no tratados hasta 2020. Muestra: sin siempre-tratados."""
    S = P[P.adopt >= 2016].copy()
    cells = celdas(S)
    cols = []
    for (e, l) in cells:
        S[f"c{e}_l{l}"] = ((S.adopt == e) & (S.anio - e == l)).astype(float)
        cols.append(f"c{e}_l{l}")
    extra = list(controles or [])
    if tendencias:
        for t in tendencias:     # covariable de línea base x año
            for a in ANIOS[1:]:
                S[f"{t}_x{a}"] = S[t] * (S.anio == a)
                extra.append(f"{t}_x{a}")
    S = S.dropna(subset=[y] + cols + extra)
    cm, nm = codigos(S.cod_muni)
    ca, na = codigos(S.anio)
    cda, nda = codigos(S.dept + "_" + S.anio.astype(str))
    fes = [(cm, nm), (ca, na)] if fe == "muni_anio" else [(cm, nm), (cda, nda)]
    A = absorber(np.column_stack([S[y].values.astype(float), S[cols + extra].values.astype(float)]), fes)
    b, v, G = mco_cluster(A[:, 0], A[:, 1:], S.dept.values, k_extra=(na - 1 if fe == "muni_anio" else 0))
    k = len(cols)
    return S, cells, b[:k], v[:k, :k], G


def resumen_evento(S, cells, b, v, G, y_nivel, nombre):
    ne = S.drop_duplicates("cod_muni").groupby("adopt").size().to_dict()
    por_l = agregar(cells, b, v, G, ne, list(range(-5, 5)), nombre)
    glob, idx, w = efecto_global(cells, b, v, G, ne, 0, 99)
    g03, _, _ = efecto_global(cells, b, v, G, ne, 0, 3)
    prueba = prueba_adelantos(cells, b, v, G, ne, [-2, -3])
    prueba12 = prueba_adelantos(cells, b, v, G, ne, [-2])
    previa = S[(S.anio < S.adopt) & (S.adopt != NUNCA)]
    out = {"n_mun": int(S.cod_muni.nunique()), "n_obs": int(len(S)), "G": int(G),
           "cohortes_n": {int(k): int(n) for k, n in ne.items() if k != NUNCA}, "controles_no_tratados_2020": int(ne.get(NUNCA, 0)),
           "att_post_todos_los_l": {**glob, **pct(glob)},
           "att_post_l0a3": {**g03, **pct(g03)},
           "por_tiempo_relativo": {str(l): {**r, **pct(r)} for l, r in por_l.items()},
           "prueba_adelantos_-2_-3": prueba, "prueba_adelanto_-2": prueba12,
           "media_previa_cohortes_tratadas_nivel": float(previa[y_nivel].mean()) if y_nivel in previa else None}
    return out


def poisson_fe(P, y, tipo="twfe", controles=None):
    """Poisson con efectos fijos de municipio y año (dummies), errores agrupados por departamento.
    tipo='twfe': coeficiente de D. tipo='evento': celdas cohorte x l (control = no tratados hasta 2020)."""
    S = P[P.adopt >= 2016].copy() if tipo == "evento" else P[P.adopt >= 2016].copy()
    tot = S.groupby("cod_muni")[y].transform("sum")
    S = S[tot > 0].copy()           # municipios sin eventos no aportan con efecto fijo
    if tipo == "twfe":
        cols = ["D"]
        cells = None
    else:
        cells = celdas(S)
        cols = []
        for (e, l) in cells:
            S[f"c{e}_l{l}"] = ((S.adopt == e) & (S.anio - e == l)).astype(float)
            cols.append(f"c{e}_l{l}")
    ex = list(controles or [])
    Xm = pd.get_dummies(S.cod_muni, dtype=float)
    Xa = pd.get_dummies(S.anio, dtype=float, drop_first=True)
    X = pd.concat([S[cols + ex].reset_index(drop=True), Xa.reset_index(drop=True), Xm.reset_index(drop=True)], axis=1)
    cl, _ = codigos(S.dept)
    mod = sm.GLM(S[y].values.astype(float), X.values, family=sm.families.Poisson())
    f = mod.fit(cov_type="cluster", cov_kwds={"groups": cl}, maxiter=200)
    k = len(cols)
    b, v = np.asarray(f.params)[:k], np.asarray(f.cov_params())[:k, :k]
    G = len(np.unique(cl))
    if tipo == "twfe":
        r = resumen(b, v, G, 0)
        r.update(pct(r), n_mun=int(S.cod_muni.nunique()), n_obs=int(len(S)), G=int(G), converge=bool(f.converged))
        return r
    ne = S.drop_duplicates("cod_muni").groupby("adopt").size().to_dict()
    glob, _, _ = efecto_global(cells, b, v, G, ne, 0, 99)
    por_l = agregar(cells, b, v, G, ne, list(range(-5, 5)), "")
    prueba = prueba_adelantos(cells, b, v, G, ne, [-2, -3])
    return {"n_mun": int(S.cod_muni.nunique()), "n_obs": int(len(S)), "converge": bool(f.converged),
            "att_post_todos_los_l": {**glob, **pct(glob)}, "por_tiempo_relativo": {str(l): {**r, **pct(r)} for l, r in por_l.items()},
            "prueba_adelantos_-2_-3": prueba}


def cs_no_tratados_aun(P, y):
    """Callaway-Sant'Anna sin covariables: ATT(g,t) con controles no tratados en max(t,g) (excluye cohorte g),
    base g-1, agregación por tiempo relativo con pesos N_g, IC por bootstrap de departamentos."""
    S = P[P.adopt >= 2016]
    wide = S.pivot(index="cod_muni", columns="anio", values=y)
    meta = S.drop_duplicates("cod_muni").set_index("cod_muni").loc[wide.index]
    Y = wide[ANIOS].values
    adopt = meta.adopt.values
    dept = meta.dept.values

    def calcula(ix):
        Yb, ab = Y[ix], adopt[ix]
        celdas_ = {}
        for g in COHORTES:
            Tg = ab == g
            if not Tg.any():
                continue
            for t in ANIOS:
                if t == g - 1:
                    continue
                C = ab > max(t, g)
                if not C.any():
                    continue
                i0, it = ANIOS.index(g - 1), ANIOS.index(t)
                dY = Yb[:, it] - Yb[:, i0]
                celdas_[(g, t - g)] = (dY[Tg].mean() - dY[C].mean(), Tg.sum())
        por_l, tot = {}, []
        for l in range(-5, 5):
            c = [(v, n) for (g, ll), (v, n) in celdas_.items() if ll == l]
            if c:
                por_l[l] = sum(v * n for v, n in c) / sum(n for _, n in c)
        post = [(v, n) for (g, ll), (v, n) in celdas_.items() if ll >= 0]
        glob = sum(v * n for v, n in post) / sum(n for _, n in post)
        return por_l, glob

    base_l, base_g = calcula(np.arange(len(Y)))
    deptos = np.unique(dept)
    por_dep = {d: np.where(dept == d)[0] for d in deptos}
    bl, bg = [], []
    for _ in range(B_BOOT):
        pick = rng.choice(deptos, size=len(deptos), replace=True)
        ix = np.concatenate([por_dep[d] for d in pick])
        try:
            pl, g = calcula(ix)
        except Exception:
            continue
        bl.append(pl)
        bg.append(g)
    out = {"n_mun": int(len(Y)), "controles_no_tratados_2020": int((adopt == NUNCA).sum()), "bootstrap_reps": len(bg)}
    se_g = float(np.std(bg, ddof=1))
    out["att_post"] = {"coef": base_g, "se": se_g, "ic95": [base_g - 1.96 * se_g, base_g + 1.96 * se_g],
                       "pct": 100 * (np.exp(base_g) - 1)}
    out["por_tiempo_relativo"] = {}
    for l, est in base_l.items():
        xs = [d[l] for d in bl if l in d]
        se = float(np.std(xs, ddof=1))
        out["por_tiempo_relativo"][str(l)] = {"coef": est, "se": se, "ic95": [est - 1.96 * se, est + 1.96 * se]}
    return out


# ----------------------------------------------------------------------------- selección y causalidad inversa
def seleccion(P, base, trat):
    """¿Qué predice la fecha de llegada de 4G? Solo covariables anteriores a la ventana (2010-2014, y 3G de 2015-T4)."""
    cs = base.loc[trat.index].copy()
    cs["adopt"] = trat.adopt
    cs["dept"] = cs.index.str[:2]
    cs = cs[cs.adopt >= 2016].copy()          # excluye los ya tratados en 2015
    cs["tratado_a_2018"] = (cs.adopt <= 2018).astype(float)
    cs["adopt_anio"] = cs.adopt.where(cs.adopt != NUNCA, 2021)
    covs = ["tasa_hom_1314", "cnmh_1314", "lpob_2014", "coca_2014", "g3_cab_2015"]
    cs["cnmh_1314"] = cs.cnmh_1314 * 2          # eventos en dos años
    X = cs[covs].copy()
    X["tasa_hom_1314"] = X.tasa_hom_1314.replace([np.inf, -np.inf], np.nan)
    X["cnmh_1314"] = np.log1p(X.cnmh_1314)
    X["tasa_hom_1314"] = np.log1p(X.tasa_hom_1314)
    keep = X.dropna().index
    X, cs = X.loc[keep], cs.loc[keep]
    Z = (X - X.mean()) / X.std()
    out = {"n": int(len(Z)), "descripcion": "covariables estandarizadas; tasa_hom_1314 = log(1+ homicidios por 1000 personas de 5-16 años, media 2013-14); cnmh_1314 = log(1+casos CNMH 2013-14)"}
    for nombre, yv in [("tratado_a_2018", cs.tratado_a_2018), ("anio_de_llegada_(nunca=2021)", cs.adopt_anio)]:
        Xd = pd.concat([Z, pd.get_dummies(cs.dept, dtype=float, drop_first=True)], axis=1)
        Xd.insert(0, "const", 1.0)
        mod = sm.OLS(yv.values.astype(float), Xd.values).fit(cov_type="cluster", cov_kwds={"groups": pd.factorize(cs.dept)[0]})
        pars = pd.Series(mod.params, index=Xd.columns)
        ses = pd.Series(mod.bse, index=Xd.columns)
        ps = pd.Series(mod.pvalues, index=Xd.columns)
        out[nombre + "_con_efectos_de_departamento"] = {c: {"coef": float(pars[c]), "se": float(ses[c]), "p": float(ps[c])} for c in covs}
        Xs = pd.concat([pd.Series(1.0, index=Z.index, name="const"), Z], axis=1)
        mod2 = sm.OLS(yv.values.astype(float), Xs.values).fit(cov_type="cluster", cov_kwds={"groups": pd.factorize(cs.dept)[0]})
        out[nombre + "_sin_departamento"] = {c: {"coef": float(mod2.params[i + 1]), "se": float(mod2.bse[i + 1]), "p": float(mod2.pvalues[i + 1])} for i, c in enumerate(covs)}
    # riesgo discreto: cada año en riesgo, ¿se trata ese año?
    filas = []
    for a in range(2016, 2021):
        r = cs[cs.adopt >= a].copy()
        r["llega"] = (r.adopt == a).astype(float)
        r["anio"] = a
        filas.append(r)
    R = pd.concat(filas)
    XR = pd.concat([((X.loc[R.index] - X.mean()) / X.std()), pd.get_dummies(R.anio, dtype=float, drop_first=True)], axis=1)
    XR.insert(0, "const", 1.0)
    modh = sm.OLS(R.llega.values.astype(float), XR.values).fit(cov_type="cluster", cov_kwds={"groups": pd.factorize(R.dept)[0]})
    pa = pd.Series(modh.params, index=XR.columns)
    out["riesgo_anual_MCO"] = {c: {"coef": float(pa[c]), "se": float(modh.bse[list(XR.columns).index(c)]), "p": float(modh.pvalues[list(XR.columns).index(c)])} for c in covs}
    out["riesgo_anual_n_obs"] = int(len(R))
    # medias por grupo de llegada
    cs["grupo"] = cs.adopt.map(lambda a: "no_tratado_2020" if a == NUNCA else str(a))
    out["medias_por_cohorte"] = {g: {c: float(v) for c, v in d[["tasa_hom_1012", "tasa_hom_1314", "hom_1314", "cnmh_1314", "lpob_2014", "g3_cab_2015"]].mean().items()} for g, d in cs.groupby("grupo")}
    siempre = base.loc[trat.index].assign(adopt=trat.adopt)
    out["media_siempre_tratados_2015"] = {c: float(v) for c, v in siempre[siempre.adopt == 2015][["tasa_hom_1012", "tasa_hom_1314", "hom_1314", "cnmh_1314", "lpob_2014", "g3_cab_2015"]].mean().items()}
    return out


# ----------------------------------------------------------------------------- figura
def figura(res_evento, titulo, ruta):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    pl = res_evento["por_tiempo_relativo"]
    ls = [l for l in range(L_MIN, L_MAX + 1) if str(l) in pl]
    xs = ls + [-1]
    est = [pl[str(l)]["coef"] for l in ls] + [0.0]
    lo = [pl[str(l)]["ic95"][0] for l in ls] + [0.0]
    hi = [pl[str(l)]["ic95"][1] for l in ls] + [0.0]
    o = np.argsort(xs)
    xs, est, lo, hi = np.array(xs)[o], np.array(est)[o], np.array(lo)[o], np.array(hi)[o]
    fig, ax = plt.subplots(figsize=(6.4, 3.8))
    ax.axhline(0, color="#888", lw=0.8)
    ax.axvline(-0.5, color="#bbb", lw=0.8, ls="--")
    ax.errorbar(xs, est, yerr=[est - lo, hi - est], fmt="o", color="#1f3b57", capsize=3)
    ax.set_xlabel("años desde la llegada de 4G a la cabecera (l = -1 es la referencia)")
    ax.set_ylabel("efecto sobre log(1 + conteo)")
    ax.set_title(titulo, fontsize=10)
    fig.tight_layout()
    fig.savefig(ruta, dpi=130)
    plt.close(fig)


# ----------------------------------------------------------------------------- principal
def main():
    trat, diag = construir_tratamiento()
    P, base, cobertura = construir_panel(trat)
    R = {"diseno": {"unidad": "municipio-año 2015-2020", "tratamiento_principal": "primer año en que la cabecera tiene 4G de cualquier proveedor en el trimestre 4 (absorbente)",
                    "semilla": SEMILLA, "muestra_principal": "municipios sin 4G en la cabecera en 2015-T4 (se excluyen los siempre tratados)"},
         "diagnostico_mintic": diag, "cobertura_y_series": cobertura}
    main = P[P.adopt >= 2016]
    R["muestra"] = {"municipios_universo": int(P.cod_muni.nunique()), "siempre_tratados_2015": int((trat.adopt == 2015).sum()),
                    "muestra_principal": int(main.cod_muni.nunique()), "nunca_tratados_2020": int((trat.adopt == NUNCA).sum()),
                    "obs_muestra_principal": int(len(main)), "cohortes": diag["cohortes_q4"]}
    resultados = {}
    salidas = [("hom", "Homicidios (Mindefensa/Policía)"), ("cnmh", "CNMH, casos de asesinatos selectivos"),
               ("cnmh_gao", "CNMH, atribuidos a grupos armados"), ("cnmh_sinid", "CNMH, sin identificar"),
               ("cnmh_estado", "CNMH, agentes del Estado"), ("hom_urb", "Homicidios, zona urbana"), ("hom_rur", "Homicidios, zona rural")]
    for y, nombre in salidas:
        ly = "l_" + y
        r = {"nombre": nombre, "media_muestra_principal_conteo": float(main[y].mean()), "total_2015_2020_en_muestra": float(main[y].sum())}
        r["twfe_muestra_principal"] = twfe(P[P.adopt >= 2016], ly, ["D"])
        r["twfe_muestra_principal"].update(pct(r["twfe_muestra_principal"]))
        r["twfe_incluye_siempre_tratados"] = twfe(P, ly, ["D"])
        r["twfe_incluye_siempre_tratados"].update(pct(r["twfe_incluye_siempre_tratados"]))
        r["twfe_deptoxanio"] = twfe(P[P.adopt >= 2016], ly, ["D"], fe="muni_deptoanio")
        r["twfe_deptoxanio"].update(pct(r["twfe_deptoxanio"]))
        r["twfe_con_controles"] = twfe(P[P.adopt >= 2016], ly, ["D"], k_ctrl=["lpob", "lcoca"])
        r["twfe_con_controles"].update(pct(r["twfe_con_controles"]))
        S, cells, b, v, G = evento_sa(P, ly)
        r["evento_SA"] = resumen_evento(S, cells, b, v, G, y, y)
        if y in ("hom", "cnmh"):
            figura(r["evento_SA"], f"{nombre}: estudio de evento (Sun-Abraham)", os.path.join(AQUI, f"evento_{y}.png"))
        S2, cells2, b2, v2, G2 = evento_sa(P, ly, fe="muni_deptoanio")
        r["evento_SA_deptoxanio"] = resumen_evento(S2, cells2, b2, v2, G2, y, y)
        S3, cells3, b3, v3, G3 = evento_sa(P, ly, controles=["lpob", "lcoca"], tendencias=["g3_cab_2015"])
        r["evento_SA_con_controles_y_3G_previo_x_anio"] = resumen_evento(S3, cells3, b3, v3, G3, y, y)
        # adelantos con el tratamiento por "algún trimestre del año"
        Pa = P.copy()
        Pa["adopt"] = Pa.adopt_any
        Pa["D"] = (Pa.anio >= Pa.adopt).astype(float)
        Sa, ca_, ba, va, Ga = evento_sa(Pa, ly)
        r["evento_SA_tratamiento_algun_trimestre"] = resumen_evento(Sa, ca_, ba, va, Ga, y, y)
        r["twfe_tratamiento_algun_trimestre"] = twfe(Pa[Pa.adopt >= 2016], ly, ["D"])
        r["twfe_tratamiento_algun_trimestre"].update(pct(r["twfe_tratamiento_algun_trimestre"]))
        if y in ("hom", "cnmh", "cnmh_gao", "cnmh_sinid"):
            try:
                r["poisson_twfe"] = poisson_fe(P, y, "twfe")
                if y == "hom":   # con CNMH las celdas casi vacías provocan separación (coeficientes a -infinito): solo TWFE
                    r["poisson_evento_SA"] = poisson_fe(P, y, "evento")
            except Exception as e:  # no convergió o separación
                r["poisson_error"] = repr(e)
            r["callaway_santanna_no_tratados_aun"] = cs_no_tratados_aun(P, ly)
        # tratamiento continuo
        cont = {}
        for nom, regs in [("f4", ["f4"]), ("f3", ["f3"]), ("f4_y_f3", ["f4", "f3"])]:
            Pc = P.copy()
            cont[nom] = twfe(Pc, ly, regs)
            # twfe devuelve el primer regresor; si hay dos, también el segundo
        # segundo coeficiente de f3 en la regresión conjunta
        Pj = P.dropna(subset=[ly, "f4", "f3"])
        cm, nm = codigos(Pj.cod_muni)
        ca2, na2 = codigos(Pj.anio)
        A = absorber(np.column_stack([Pj[ly].values, Pj[["f4", "f3"]].values]), [(cm, nm), (ca2, na2)])
        bj, vj, Gj = mco_cluster(A[:, 0], A[:, 1:], Pj.dept.values, k_extra=na2 - 1)
        cont["f4_y_f3"] = {"f4": resumen(bj, vj, Gj, 0), "f3": resumen(bj, vj, Gj, 1), "n_obs": int(len(Pj)), "n_mun": int(Pj.cod_muni.nunique())}
        r["tratamiento_continuo_todos_los_municipios_universo"] = cont
        resultados[y] = r
        print("listo", y, flush=True)
    R["resultados"] = resultados
    R["seleccion_y_causalidad_inversa"] = seleccion(P, base, trat)
    # medias de violencia por grupo de llegada (nivel previo a la ventana y en la ventana)
    R["medias_hom_por_cohorte"] = {str(k): {"hom_2015": float(g[g.anio == 2015].hom.mean()), "hom_2020": float(g[g.anio == 2020].hom.mean())} for k, g in P.groupby("adopt")}
    # por departamento: composición del grupo de control (no tratados 2020)
    nt = trat[trat.adopt == NUNCA]
    R["no_tratados_2020_por_departamento"] = nt.index.str[:2].value_counts().to_dict()
    with open(os.path.join(AQUI, "resultado_2015_2020.json"), "w", encoding="utf-8", newline="\n") as f:
        json.dump(redondea(R), f, ensure_ascii=False, indent=1)
    print("escrito resultado_2015_2020.json")


if __name__ == "__main__":
    sys.exit(main())
