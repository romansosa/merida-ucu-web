"""Chequeo estático de reglas duras sobre sitio/.

- textos.js no lleva cifras: solo {marcadores} que llena datos.json.
- index.html no lleva cifras en el texto visible.
- app.js no lleva cifras dentro de cadenas (salvo identificadores técnicos listados).
- Ningún archivo lleva términos prohibidos, marcadores [FALTA] ni recursos externos.
- datos.json no trae grupos con n < 10 ni códigos de participante.
"""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

SITIO = Path(__file__).resolve().parent.parent / "sitio"
fallas = []
PROHIBIDOS = [r"sal a las", r"recomend(amos|amos que|a salir)", r"te conviene", r"\bP0[1-5]\b", r"influye", r"provoca",
              r"\[FALTA", r"wikipedia", r"wikimedia"]
PERMITIDAS_JS = {"http://www.w3.org/2000/svg", "T12:00:00Z", "translateX(-50%)", "0 0 30 30", "0 0 46 20", " 52 l -10 24 l 10 -6 l 10 6 Z"}  # flecha del norte (dibujo)
NOMBRES_PROPIOS = ["Source Sans 3"]  # nombre de la tipografía, no una cifra
CIFRA = re.compile(r"(?<![A-Za-z\-\d{])\d+(?:[.,]\d+)?(?![A-Za-z\d\-}])")

textos = (SITIO / "textos.js").read_text(encoding="utf-8")
for m in re.finditer(r'"((?:[^"\\]|\\.)*)"', textos):
    v = re.sub(r"\{\w+\}", "", m.group(1))
    for n in NOMBRES_PROPIOS:
        v = v.replace(n, "")
    if re.search(r"\d", v):
        fallas.append(f"textos.js: cifra en «{m.group(1)[:60]}»")


class Texto(HTMLParser):
    def __init__(self):
        super().__init__(); self.pila = []; self.txt = []
    def handle_starttag(self, tag, attrs):
        self.pila.append(tag)
        for k, v in attrs:
            if k in ("src", "href") and v and re.match(r"https?://", v):
                fallas.append(f"index.html: recurso externo {v}")
    def handle_endtag(self, tag):
        if self.pila: self.pila.pop()
    def handle_data(self, data):
        if self.pila and self.pila[-1] in ("script", "style"): return
        self.txt.append(data)


h = Texto(); h.feed((SITIO / "index.html").read_text(encoding="utf-8"))
visible = " ".join(h.txt)
for d in re.findall(r"\d+", visible):
    fallas.append(f"index.html: cifra visible «{d}»")

app = (SITIO / "app.js").read_text(encoding="utf-8")
for m in re.finditer(r'"((?:[^"\\]|\\.)*)"', app):
    v = m.group(1)
    if v in PERMITIDAS_JS or re.fullmatch(r"#[0-9A-Fa-f]{3,8}|rgba?\([\d.,% ]+\)|\d+ \d+px [\w ,-]+", v):
        continue  # colores y tipografía del dibujo en canvas, no cifras del proyecto
    if [c for c in CIFRA.findall(v) if c not in ("0", "1")]:
        fallas.append(f"app.js: cifra dentro de una cadena «{v[:60]}»")
if re.search(r"https?://(?!www\.w3\.org/2000/svg)", app):
    fallas.append("app.js: URL externa")

for f in ("index.html", "app.js", "textos.js", "estilos.css"):
    t = (SITIO / f).read_text(encoding="utf-8")
    for p in PROHIBIDOS:
        if p == r"\[FALTA" and f == "app.js":
            continue  # app.js solo detecta el marcador para resaltarlo
        if re.search(p, t, re.I):
            fallas.append(f"{f}: término prohibido /{p}/")
    if re.search(r"@import|url\(https?:", t):
        fallas.append(f"{f}: recurso remoto")
    if re.search(r"localStorage|sessionStorage|document\.cookie|indexedDB", t):
        fallas.append(f"{f}: almacenamiento en el navegador")

datos = json.loads((SITIO / "data" / "datos.json").read_text(encoding="utf-8"))
if datos.get("faltan"):
    fallas.append(f"datos.json: {len(datos['faltan'])} marcadores [FALTA]")
enc = datos["hallazgos"]["encuesta"]
for k in ("tarde", "punto", "caminar"):
    if enc[k]["n"] is not None and enc[k]["n"] < datos["meta"]["umbral_celda"]:
        fallas.append(f"datos.json: encuesta.{k} con n < 10")
plano = json.dumps({k: v for k, v in datos.items() if k != "resultados"}, ensure_ascii=False)
if re.search(r"\bP0[1-5]\b", plano):
    fallas.append("datos.json: código de participante")
if "R-805" in json.dumps(datos["hallazgos"]["puntualidad_r92"]):
    fallas.append("datos.json: puntualidad de la R-805")

tam = sum(p.stat().st_size for p in SITIO.rglob("*") if p.is_file())
print(f"Tamaño de sitio/: {tam / 1024:.0f} KB")
if tam > 2.5 * 1024 * 1024:  # incluye el trazo vial de OSM (data/calles.js, unos 1.7 MB)
    fallas.append("sitio/ pesa más de 2.5 MB")

for f in fallas:
    print("FALLA", f)
print("Reglas duras: " + ("todo en orden" if not fallas else f"{len(fallas)} fallas"))
sys.exit(1 if fallas else 0)
