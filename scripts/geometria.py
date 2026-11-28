"""Geometría real del mapa: zonas a partir de los polígonos de código postal de SEPOMEX
(open-mexico/mexico-geojson, archivo 31-Yuc.geojson) y de zonas/cp_zona.csv; paradas a partir de
las columnas lat y lon de red/paraderos.csv. Proyección equirectangular local (no a escala exacta
en los bordes, suficiente para la ciudad)."""
from __future__ import annotations

import csv
import json
import math
from pathlib import Path

VISTA = {"lon": (-89.775, -89.515), "lat": (20.885, 21.095)}  # recorte de la ciudad y la UPY
ANCHO = 960.0


def proyector():
    lat0 = sum(VISTA["lat"]) / 2
    c = math.cos(math.radians(lat0))
    k = ANCHO / ((VISTA["lon"][1] - VISTA["lon"][0]) * c)
    def p(lon, lat):
        return ((lon - VISTA["lon"][0]) * c * k, (VISTA["lat"][1] - lat) * k)
    alto = (VISTA["lat"][1] - VISTA["lat"][0]) * k
    return p, alto, k / 111.32  # unidades por km


def _anillos(geom):
    polys = getattr(geom, "geoms", [geom])
    for pol in polys:
        if pol.geom_type != "Polygon":
            continue
        yield pol.exterior.coords
        for h in pol.interiors:
            yield h.coords


def _path(geom):
    partes = []
    for ring in _anillos(geom):
        pts = [f"{x:.1f} {y:.1f}" for x, y in ring]
        if len(pts) > 2:
            partes.append("M" + "L".join(pts) + "Z")
    return "".join(partes)


def construir(cp_geojson: Path, fuente: Path, falta, trazos_geojson: Path | None = None) -> dict:
    from shapely.geometry import shape, Polygon
    from shapely.ops import transform, unary_union
    from shapely.validation import make_valid

    proy, alto, u_km = proyector()
    datos = json.loads(cp_geojson.read_text(encoding="utf-8"))
    geo = {str(f["properties"]["d_codigo"]).zfill(5): make_valid(shape(f["geometry"])).buffer(0) for f in datos["features"]}
    por_zona: dict[str, list] = {}
    for r in csv.DictReader((fuente / "zonas" / "cp_zona.csv").open(encoding="utf-8")):
        g = geo.get(r["cp"].zfill(5))
        if g is None:
            falta(f"polígono del CP {r['cp']}", "31-Yuc.geojson")
            continue
        por_zona.setdefault(r["zona"], []).append(g)

    marco = Polygon([(0, 0), (ANCHO, 0), (ANCHO, alto), (0, alto)])
    def a_vista(g):
        return transform(lambda x, y, z=None: proy(x, y), g)

    zonas, etiquetas, contexto = {}, {}, {}
    uniones = {}
    for z, gs in por_zona.items():
        u = unary_union([g.buffer(0.0003) for g in gs]).buffer(-0.0003)
        uniones[z] = u
        v = a_vista(u).intersection(marco).simplify(1.2, preserve_topology=True)
        if v.is_empty:
            continue
        rp = v.representative_point()
        destino = zonas if z.startswith("Z") and z not in ("Z11", "Z12", "Z99") else contexto
        destino[z] = _path(v)
        etiquetas[z] = [round(rp.x, 1), round(rp.y, 1)]
    interior = [uniones[z] for z in ("Z01", "Z02", "Z03", "Z04", "Z05") if z in uniones]
    periferico = a_vista(unary_union([g.buffer(0.0006) for g in interior]).buffer(-0.0006)).simplify(1.5)
    circuito = a_vista(uniones["Z01"].buffer(0.0006).buffer(-0.0006)).simplify(1.5) if "Z01" in uniones else None

    paradas, sin = {}, []
    for r in csv.DictReader((fuente / "red" / "paraderos.csv").open(encoding="utf-8")):
        try:
            lat, lon = float(r["lat"]), float(r["lon"])
        except (TypeError, ValueError):
            sin.append(r["id_paradero"])
            continue
        x, y = proy(lon, lat)
        paradas[r["id_paradero"]] = [round(x, 1), round(y, 1)]
    if sin:
        falta(f"coordenadas de {len(sin)} paradas ({', '.join(sin)})", "red/paraderos.csv, columnas lat y lon")
    trazos = {}
    if trazos_geojson and trazos_geojson.exists():
        for f in json.loads(trazos_geojson.read_text(encoding="utf-8"))["features"]:
            pr = f["properties"]
            pts = [proy(lon, lat) for lon, lat in f["geometry"]["coordinates"]]
            trazos[f"{pr['ruta']}|{pr['desde']}|{pr['hasta']}"] = " ".join(f"{x:.1f},{y:.1f}" for x, y in pts)
    else:
        falta("trazos por calles (trazos_rutas.geojson)", "fuentes/")
    escala_km = 2
    return {"viewBox": [0, 0, ANCHO, round(alto, 1)], "zonas": zonas, "contexto": contexto, "etiquetas": etiquetas,
            "periferico": _path(periferico), "circuito": _path(circuito) if circuito is not None else "",
            "paradas": paradas, "paradas_sin_coordenadas": sin, "trazos": trazos, "unidades_por_km": round(u_km, 3), "escala_km": escala_km}
