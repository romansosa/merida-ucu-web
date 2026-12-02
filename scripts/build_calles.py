"""Compacta la red vial de OpenStreetMap (calles_merida.geojson) en sitio/data/calles.js.
Fuente: © colaboradores de OpenStreetMap, licencia ODbL (consulta 2026-12-02).
Uso: python3 scripts/build_calles.py RUTA/calles_merida.geojson
Las velocidades por tipo de vía son un SUPUESTO para ilustrar el algoritmo; no son tiempos medidos."""
import json, sys, math, heapq
from pathlib import Path
from shapely.geometry import LineString

SRC = Path(sys.argv[1]); OUT = Path(__file__).resolve().parent.parent / "sitio" / "data" / "calles.js"
LON0, LAT1, Q = -89.80, 21.10, 20000          # origen del lienzo y unidades por grado
CLASES = ["residential", "tertiary", "secondary", "primary", "unclassified", "trunk", "living_street",
          "secondary_link", "trunk_link", "primary_link", "tertiary_link", "motorway"]
VEL = {"trunk": 70, "trunk_link": 50, "primary": 50, "primary_link": 40, "secondary": 40, "secondary_link": 30,
       "tertiary": 35, "tertiary_link": 30, "unclassified": 30, "residential": 25, "living_street": 15, "motorway": 80}
UPY = (20.98765, -89.73712)
ORIGENES = {  # lat, lon (Z07: parada Campocielo, inicio de la R-805 en Dzityá; Z11: cabecera de Umán; el resto, punto de la etiqueta del mapa)
 "Z01": (20.96905, -89.62165), "Z02": (20.95585, -89.67111), "Z03": (21.02079, -89.61375), "Z04": (20.97884, -89.58479),
 "Z05": (20.91559, -89.64931), "Z06": (20.98232, -89.71395), "Z07": (21.05852, -89.63911), "Z08": (21.04746, -89.57147),
 "Z09": (21.00599, -89.53826), "Z10": (20.90816, -89.61548), "Z11": (20.881, -89.746), "Z12": (20.93542, -89.55154)}

def q(lon, lat): return (round((lon - LON0) * Q), round((LAT1 - lat) * Q))
gj = json.load(open(SRC, encoding="utf-8"))
ids, nodos, aristas = {}, [], []
def nid(osm, xy):
    if osm not in ids: ids[osm] = len(nodos); nodos.append(xy)
    return ids[osm]
for f in gj["features"]:
    p, c = f["properties"], f["geometry"]["coordinates"]
    pts = [q(lon, lat) for lon, lat in c]
    u, v = nid(p["u"], pts[0]), nid(p["v"], pts[-1])
    if u == v: continue
    if len(pts) > 2:
        s = LineString(pts).simplify(1.2, preserve_topology=False)
        pts = [(round(x), round(y)) for x, y in s.coords]
    hw = p["highway"] if p["highway"] in CLASES else "residential"
    aristas.append((u, v, int(p["longitud_m"]), CLASES.index(hw), 1 if p["oneway"] else 0, pts[1:-1]))
# grafo dirigido para elegir nodos de origen en la componente que llega a la UPY
adj = [[] for _ in nodos]
for u, v, L, c, ow, _ in aristas:
    t = L / (VEL[CLASES[c]] / 3.6) / 60.0
    adj[u].append((v, t));
    if not ow: adj[v].append((u, t))
def near(lat, lon, ok=None):
    x, y = q(lon, lat); k = math.cos(math.radians(lat)); best, bd = None, 1e18
    for i, (nx, ny) in enumerate(nodos):
        if ok is not None and i not in ok: continue
        d = ((nx - x) * k) ** 2 + (ny - y) ** 2
        if d < bd: best, bd = i, d
    return best, math.sqrt(bd) / Q * 111320
# nodos que alcanzan a la UPY y que la UPY alcanza (componente fuertemente conectada con la UPY)
upy, _ = near(*UPY)
def alcance(g, s):
    seen = {s}; st = [s]
    while st:
        a = st.pop()
        for b, _ in g[a]:
            if b not in seen: seen.add(b); st.append(b)
    return seen
radj = [[] for _ in nodos]
for a in range(len(nodos)):
    for b, t in adj[a]: radj[b].append((a, t))
buenos = alcance(adj, upy) & alcance(radj, upy)
upy, dupy = near(*UPY, buenos)
orig = {}; 
for z, (la, lo) in ORIGENES.items():
    i, d = near(la, lo, buenos); orig[z] = i; print(z, "nodo", i, "a", round(d), "m")
def dijkstra(s, t):
    dist = {s: 0.0}; h = [(0.0, s)]; done = set()
    while h:
        d, a = heapq.heappop(h)
        if a in done: continue
        done.add(a)
        if a == t: return d, len(done)
        for b, w in adj[a]:
            if b not in dist or d + w < dist[b]: dist[b] = d + w; heapq.heappush(h, (d + w, b))
for z in ORIGENES:
    d, n = dijkstra(orig[z], upy); print(z, "min:", round(d, 1), "nodos fijados:", n)
out = {"lon0": LON0, "lat1": LAT1, "q": Q, "clases": CLASES, "vel": [VEL[c] for c in CLASES],
       "nodos": [c for xy in nodos for c in xy],
       "u": [a[0] for a in aristas], "v": [a[1] for a in aristas], "len": [a[2] for a in aristas],
       "cls": [a[3] * 2 + a[4] for a in aristas],
       "geo": {str(i): [c for xy in a[5] for c in xy] for i, a in enumerate(aristas) if a[5]},
       "origen": orig, "upy": upy, "fecha": "2026-12-02"}
txt = "window.__CALLES=" + json.dumps(out, separators=(",", ":")) + ";"
OUT.write_text(txt, encoding="utf-8"); print("escrito", OUT, round(len(txt) / 1e6, 2), "MB", len(aristas), "tramos")
