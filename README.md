# Mérida–Ucú: página del Equipo 5 (GAFEROSHU)

Página estática de *Integrative Project I* (E-PINI-1), grupo 3B, Universidad Politécnica de Yucatán. Responde una pregunta: «vivo en tal zona, ¿cómo llego a la UPY antes de las 7:00?».

Sin servidor, sin formularios, sin cookies, sin analítica y sin recursos externos. Funciona sin internet abriendo `sitio/index.html`.

**Dirección pública (la del QR):** la que dice `site_url` en `config.json`.

## Estructura

| Ruta | Qué es |
| --- | --- |
| `sitio/` | La página lista para GitHub Pages (rutas relativas, fuentes locales) |
| `sitio/data/datos.json` | Todas las cifras; `datos.js` es la misma información para abrir sin servidor |
| `scripts/build_data.py` | Genera los datos desde el repositorio del proyecto |
| `scripts/esquema.json` | Posiciones del esquema del mapa (dibujo, no datos) |
| `scripts/check_reglas.py` | Revisión de reglas duras |
| `tests/verificar.mjs` | Prueba en navegador: zonas, Dijkstra, red, sin conexión, accesibilidad y capturas |
| `config.json` | URL de la página y del repositorio, créditos |

## Regenerar los datos

Con un clon del repositorio del proyecto al lado:

```
pip install segno shapely
curl -L -o fuentes/31-Yuc.geojson https://raw.githubusercontent.com/open-mexico/mexico-geojson/main/31-Yuc.geojson
python scripts/build_data.py --fuente ../merida-ucu --produccion
python scripts/check_reglas.py
```

`--produccion` falla si queda algún marcador `[FALTA: …]`. El mapa usa los polígonos de código postal (no se suben al repositorio: son material de terceros), las coordenadas de `red/paraderos.csv` y `fuentes/trazos_rutas.geojson`. El script lee solo archivos sin datos por persona: `RESULTADOS.md`, `resultados/`, `red/` y `zonas/macrozonas.csv`.

## Probar

```
cd sitio && python -m http.server 8765   # en otra terminal
cd tests && npm install && cd ..
node tests/verificar.mjs                  # CHROME=/ruta/a/chrome si no está en /usr/bin/google-chrome
```

## Publicar

1. Sube este repositorio a GitHub (público).
2. En *Settings › Pages › Source*, elige *GitHub Actions*. El flujo `.github/workflows/pages.yml` publica la carpeta `sitio/` en cada subida a `main`.
3. Si cambia la dirección, edita `site_url` en `config.json` y vuelve a generar los datos: el QR sale de ahí.

Decisiones visuales: `DISEÑO.md`. Huecos y contradicciones de los datos: `BITACORA_DATOS.md`.
