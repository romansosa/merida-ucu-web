"""Genera sitio/data/datos.json (y datos.js para abrir la página sin servidor).

Uso:
    python scripts/build_data.py --fuente ../merida-ucu [--produccion]

Lee del repositorio del proyecto (privado) solo archivos sin datos por persona:
RESULTADOS.md, resultados/**.csv (agregados), red/*.csv y zonas/macrozonas.csv.
La página no lleva ninguna cifra escrita a mano: todo sale de aquí.
Con --produccion, el build falla si queda algún marcador [FALTA: …].
"""
from __future__ import annotations

import argparse
import csv
import json
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SALIDA = RAIZ / "sitio" / "data"
UMBRAL_CELDA = 10  # regla del proyecto: no se publica ningún grupo con menos de 10 respuestas


def leer_csv(ruta: Path) -> list[dict]:
    with ruta.open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def num(texto: str | None) -> float | None:
    texto = (texto or "").strip()
    if not texto:
        return None
    try:
        return float(texto)
    except ValueError:
        return None


def leer_resultados(ruta: Path) -> dict[str, dict]:
    """Cada entrada «### R-XX-00 · Título» con sus viñetas «- Campo: texto»."""
    entradas: dict[str, dict] = {}
    actual = None
    for n, linea in enumerate(ruta.read_text(encoding="utf-8").splitlines(), start=1):
        m = re.match(r"^### (R-[A-Z]{2}-\d{2}) · (.+)$", linea)
        if m:
            if m.group(1) == "R-XX-00":
                actual = None
                continue
            actual = {"id": m.group(1), "titulo": m.group(2).strip(), "linea": n}
            entradas[actual["id"]] = actual
            continue
        if linea.startswith("## "):
            actual = None
            continue
        if actual is not None:
            m = re.match(r"^- ([^:]+): (.+)$", linea)
            if m:
                clave = m.group(1).strip().lower()
                clave = {"afirmación": "afirmacion", "límites": "limites"}.get(clave, clave)
                actual[clave] = m.group(2).strip()
    return entradas


def hora(minutos: float) -> str:
    minutos = int(round(minutos))
    return f"{minutos // 60:02d}:{minutos % 60:02d}"


def a_minutos(hhmm: str) -> int:
    h, m = hhmm.split(":")
    return int(h) * 60 + int(m)


def nombre_paradero(nombre: str) -> str:
    """Quita la aclaración entre paréntesis de paraderos.csv."""
    return re.sub(r"\s*\(.*\)\s*$", "", nombre).strip()


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--fuente", type=Path, required=True, help="clon del repositorio merida-ucu")
    ap.add_argument("--produccion", action="store_true")
    ap.add_argument("--cp-geojson", type=Path, default=RAIZ / "fuentes" / "31-Yuc.geojson",
                    help="polígonos de código postal de Yucatán (open-mexico/mexico-geojson)")
    ap.add_argument("--trazos", type=Path, default=RAIZ / "fuentes" / "trazos_rutas.geojson",
                    help="trazo por calles de cada tramo (OSRM sobre OpenStreetMap)")
    args = ap.parse_args()
    F = args.fuente.resolve()

    config = json.loads((RAIZ / "config.json").read_text(encoding="utf-8"))
    esquema = json.loads((RAIZ / "scripts" / "esquema.json").read_text(encoding="utf-8"))
    faltan: list[str] = []
    bitacora: list[str] = []

    def falta(texto: str, origen: str) -> str:
        faltan.append(f"{texto} ({origen})")
        return f"[FALTA: {texto}]"

    res = leer_resultados(F / "RESULTADOS.md")
    for rid in ("R-GA-01", "R-GA-02", "R-GA-03", "R-GA-04", "R-GA-05", "R-GA-06", "R-RO-01"):
        if rid not in res:
            falta(f"entrada {rid}", "RESULTADOS.md")

    # --- red -------------------------------------------------------------
    paraderos = {p["id_paradero"]: p for p in leer_csv(F / "red" / "paraderos.csv")}
    rutas = leer_csv(F / "red" / "rutas.csv")
    tramos = leer_csv(F / "red" / "tramos.csv")
    accesos = leer_csv(F / "red" / "accesos.csv")
    transbordos = leer_csv(F / "red" / "transbordos.csv")
    red = {
        "paradas": [
            {"id": i, "nombre": nombre_paradero(p["nombre"]), "nivel": p["nivel"],
             "corto": esquema["nombres_cortos"].get(i, nombre_paradero(p["nombre"]))}
            for i, p in paraderos.items()
        ],
        "rutas": [{"ruta": r["ruta"], "intervalo_min": num(r["intervalo_min"])} for r in rutas],
        "tramos": [{"ruta": t["ruta"], "orden": int(t["orden"]), "desde": t["desde"], "hasta": t["hasta"],
                    "tiempo_min": num(t["tiempo_min"])} for t in tramos],
        "accesos": [{"zona": a["zona"], "paradero": a["id_paradero"], "tiempo_min": num(a["tiempo_min"]),
                     "incluye_espera": a["incluye_espera"].lower() in ("si", "sí")} for a in accesos],
        "transbordos": [{"paradero": t["id_paradero"], "desde": t["ruta_desde"], "hacia": t["ruta_hacia"],
                         "caminata_min": num(t["caminata_min"])} for t in transbordos],
    }
    sin_tiempo = [t for t in red["tramos"] if t["tiempo_min"] is None]
    if sin_tiempo:
        bitacora.append("red/tramos.csv: tramos sin tiempo (se dibujan discontinuos y Dijkstra los omite): "
                        + ", ".join(f"{t['ruta']} {t['desde']}→{t['hasta']}" for t in sin_tiempo))

    # --- zonas -------------------------------------------------------------
    tg = {}
    for f in leer_csv(F / "resultados" / "red" / "tg_por_zona.csv"):
        tg.setdefault(f["zona"], {})[f["corredor"]] = num(f["tg_min"])
    puntos = {f["zona"]: f for f in leer_csv(F / "resultados" / "pam" / "puntos_encuentro.csv")}
    acceso_zona = {a["zona"]: a for a in red["accesos"]}
    rutas_por_paradero: dict[str, set] = {}
    for t in red["tramos"]:
        for p in (t["desde"], t["hasta"]):
            rutas_por_paradero.setdefault(p, set()).add(t["ruta"])
    limite = a_minutos(config["hora_limite"])

    zonas = []
    for z in leer_csv(F / "zonas" / "macrozonas.csv"):
        codigo = z["codigo"]
        if codigo not in esquema["sectores"]:
            continue  # Z11, Z12 y Z99 no se modelan
        corredores = []
        a = acceso_zona.get(codigo)
        for ruta, valor in sorted(tg.get(codigo, {}).items()):
            if valor is None:
                continue
            if a is None or ruta not in rutas_por_paradero.get(a["paradero"], set()):
                acceso = {"paradero": None, "nombre": falta(f"acceso de {codigo} a la {ruta}", "red/accesos.csv"),
                          "tiempo_min": None}
                trayecto = None
            else:
                acceso = {"paradero": a["paradero"], "nombre": nombre_paradero(paraderos[a["paradero"]]["nombre"]),
                          "corto": esquema["nombres_cortos"].get(a["paradero"]),
                          "tiempo_min": a["tiempo_min"], "incluye_espera": a["incluye_espera"]}
                trayecto = valor - a["tiempo_min"]
            corredores.append({"ruta": ruta, "tg_min": valor, "acceso": acceso, "trayecto_min": trayecto,
                               "hora_referencia": hora(limite - valor), "salida_min": limite - valor})
        p = puntos.get(codigo)
        punto = None
        if p:
            punto = {"paradero": p["id_paradero"], "nombre": nombre_paradero(paraderos[p["id_paradero"]]["nombre"]),
                     "corto": esquema["nombres_cortos"].get(p["id_paradero"]),
                     "ruta": p["punto"].split("@")[0], "minutos": num(p["minutos"]), "k": int(p["k"])}
        zonas.append({
            "codigo": codigo, "nombre": z["nombre"], "anillo": z["anillo"], "sector": z["sector"],
            "ejemplos": [e.strip() for e in z["ejemplos"].split(",") if e.strip()],
            "corredores": corredores, "punto": punto,
            "sin_transporte": not corredores,
        })
    if any(z["codigo"] == "Z10" and z["corredores"] for z in zonas):
        bitacora.append("Z10 trae Tg en resultados/red/tg_por_zona.csv: revisar R-RO-01.")

    # --- hallazgos -----------------------------------------------------------
    piloto = {(f["dimension"], f["grupo"]): f for f in leer_csv(F / "resultados" / "descriptivo" / "piloto.csv")}
    encuesta = {(f["indicador"], f["respuesta"]): f for f in leer_csv(F / "resultados" / "descriptivo" / "encuesta.csv")}

    def fila_enc(ind, resp):
        f = encuesta.get((ind, resp))
        if not f:
            return {"pct": None, "n": None, "base": None, "texto": falta(f"{ind}={resp}", "encuesta.csv")}
        n = int(f["n_respuestas"])
        if n < UMBRAL_CELDA:
            return {"pct": None, "n": None, "base": None, "texto": falta(f"{ind}={resp} con n<10", "encuesta.csv")}
        return {"pct": num(f["porcentaje"]), "n": n, "base": int(f["n_base"])}

    total = piloto[("total", "piloto")]
    if any(k[0] != "total" for k in piloto):
        bitacora.append("piloto.csv trae filas por grupo: la página solo usa el total (revisión de Felipe, 05d0611).")
    val = leer_csv(F / "resultados" / "validacion_publicable" / "validacion_lopo.csv")[0]
    punt = {f["corredor"]: f for f in leer_csv(F / "resultados" / "validacion_publicable" / "puntualidad_encuesta.csv")}
    banda = punt["R-92"]["intervalo_pct_descriptivo"]
    m = re.match(r"\[(\d+), (\d+)\)", banda)
    curva = leer_csv(F / "resultados" / "pam" / "curva_k.csv")

    hallazgos = {
        "llegadas_tarde": {"id": "R-GA-02", "pct": num(total["pct_llegadas_despues_0700"]),
                           "n": int(total["n_llegadas_despues_0700"]), "total": int(total["n_viajes"]),
                           "desde": total["fecha_inicio"], "hasta": total["fecha_fin"]},
        "piloto": {"id": "R-GA-01", "n": int(total["n_viajes"]), "promedio": num(total["promedio_min"]),
                   "mediana": num(total["mediana_min"]), "p95": num(total["p95_min"]),
                   "margen": num(total.get("margen_salida_min") or total.get("colchon_min"))},
        "encuesta": {"id": "R-GA-03", "tarde": fila_enc("al_menos_un_dia_tarde", "sí"),
                     "punto": fila_enc("usaria_punto_encuentro", "sí"),
                     "caminar": fila_enc("caminaria_hasta_10_min", "sí"),
                     "total": fila_enc("total", "respuestas elegibles")},
        "puntualidad_r92": {"id": "R-GA-06", "banda": banda,
                            "desde": int(m.group(1)) if m else None, "hasta": int(m.group(2)) if m else None},
        "validacion": {"id": "R-GA-04", "mae": num(val["mae_min"]), "cobertura": num(val["cobertura_superior_una_cola"]),
                       "nominal": num(val["nivel_nominal"]), "evaluados": int(val["viajes_evaluados"]),
                       "total": int(total["n_viajes"])},
        "pam": {"id": "R-GA-05", "curva": [{"k": int(c["k"]), "puntos": c["puntos"].split(";"),
                                             "minutos": num(c["minutos_promedio"]),
                                             "igual_optimo": c["pam_igual_al_optimo"] == "si"} for c in curva],
                "k_elegido": int(next(iter(puntos.values()))["k"]) if puntos else None},
    }
    if not m:
        hallazgos["puntualidad_r92"]["texto"] = falta("banda de puntualidad de la R-92", "puntualidad_encuesta.csv")
    if punt.get("R-805", {}).get("proporcion_a_tiempo"):
        bitacora.append("puntualidad_encuesta.csv trae proporción de la R-805: la página no la muestra (regla dura).")

    # --- QR -------------------------------------------------------------------
    try:
        import segno
        qr = segno.make(config["site_url"], error="m")
        qr_svg = qr.svg_inline(scale=1, border=2, dark="#1C1A22", light="#FFFFFF", omitsize=True)
    except ImportError:
        qr_svg = falta("QR (instala segno)", "build")

    try:
        commit = subprocess.run(["git", "-C", str(F), "rev-parse", "--short", "HEAD"],
                                capture_output=True, text=True, check=True).stdout.strip()
    except Exception:
        commit = falta("commit de la fuente", "git")

    mapa = None
    if args.cp_geojson.exists():
        sys.path.insert(0, str(RAIZ / "scripts"))
        import geometria
        mapa = geometria.construir(args.cp_geojson, F, falta, args.trazos)
    else:
        falta("polígonos de código postal (descarga 31-Yuc.geojson)", "fuentes/")

    m_maps = re.search(r"a las (\d{1,2}:\d{2})", res.get("R-RO-01", {}).get("cifra", ""))
    hora_maps = m_maps.group(1) if m_maps else falta("hora de consulta de Maps para Z10", "RESULTADOS.md R-RO-01")
    datos = {
        "meta": {"hora_maps": hora_maps, "percentil": 95,"generado": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC"), "fuente_commit": commit,
                 "hora_limite": config["hora_limite"], "hora_limite_min": limite,
                 "hora_limite_fuente": config["hora_limite_fuente"], "umbral_celda": UMBRAL_CELDA},
        "config": {k: config[k] for k in ("site_url", "repo_url", "equipo", "curso", "grupo", "programa",
                                          "institucion", "asesor", "integrantes", "periodo")},
        "resultados": res, "zonas": zonas, "red": red, "hallazgos": hallazgos,
        "esquema": {k: v for k, v in esquema.items() if not k.startswith("_")},
        "mapa": mapa, "qr_svg": qr_svg, "faltan": faltan,
    }
    SALIDA.mkdir(parents=True, exist_ok=True)
    texto = json.dumps(datos, ensure_ascii=False, indent=1)
    (SALIDA / "datos.json").write_text(texto + "\n", encoding="utf-8")
    (SALIDA / "datos.js").write_text("window.DATOS = " + texto + ";\n", encoding="utf-8")
    print(f"datos.json: {len(zonas)} zonas, {len(res)} resultados, commit {commit}")
    for b in bitacora:
        print("BITÁCORA:", b)
    for f in faltan:
        print("FALTA:", f)
    if args.produccion and faltan:
        print("Build de producción detenido: quedan marcadores [FALTA].", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
