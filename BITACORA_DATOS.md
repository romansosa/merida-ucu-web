# Bitácora de datos

Qué lee la página, de dónde y qué huecos o contradicciones se encontraron. Fuente: repositorio privado del proyecto, commit `6f195d4` (28 de noviembre de 2026). Ningún archivo de esta lista tiene datos por persona.

## Inventario

| Archivo de la fuente | Qué toma la página | Dónde aparece |
| --- | --- | --- |
| `RESULTADOS.md` | Entradas R-GA-01 a R-GA-06 y R-RO-01: título, afirmación, cifra, límites y script, copiados tal cual | Ventana «De dónde sale esta cifra» de cada etiqueta |
| `resultados/red/tg_por_zona.csv` (R-RO-01) | Tg por zona y corredor | Escalera de la portada, tarjeta de zona, mapa |
| `resultados/pam/puntos_encuentro.csv` (R-GA-05) | Punto de encuentro y minutos por zona | Tarjeta de zona, mapa, paso PAM |
| `resultados/pam/curva_k.csv` (R-GA-05) | Promedio por k y coincidencia con el óptimo | Paso PAM |
| `resultados/descriptivo/piloto.csv` (R-GA-01, R-GA-02) | Solo la fila `total` | Portada y hallazgos |
| `resultados/descriptivo/encuesta.csv` (R-GA-03) | Tardanzas, punto de encuentro, caminata y total de respuestas | Hallazgos |
| `resultados/validacion_publicable/validacion_lopo.csv` (R-GA-04) | MAE, cobertura, nivel nominal, viajes evaluados | Tarjeta (aviso) y paso de validación |
| `resultados/validacion_publicable/puntualidad_encuesta.csv` (R-GA-06) | Banda de la R-92; la fila de la R-805 se ignora | Hallazgos |
| `red/paraderos.csv`, `rutas.csv`, `tramos.csv`, `accesos.csv`, `transbordos.csv` | Paradas, intervalos, tiempos de tramo y accesos | Grafo de Dijkstra en el navegador, tarjeta, mapa |
| `zonas/macrozonas.csv` | Nombre, anillo, sector y colonias de ejemplo de Z01–Z10 | Selector, buscador, mapa |

| `zonas/cp_zona.csv` + polígonos de código postal de SEPOMEX (open-mexico/mexico-geojson, `31-Yuc.geojson`) | Contorno real de cada zona: unión de sus códigos postales (zona principal de cada CP) | Mapa |
| `red/paraderos.csv`, columnas `lat` y `lon` | Ubicación de las 20 paradas: 19 del GTFS de la ATY (feed v12.1, sentido hacia la UPY) y Colegio Montreal de OpenStreetMap | Mapa |
| `fuentes/trazos_rutas.geojson` | Trazo por calles de los 24 tramos: OSRM sobre OpenStreetMap (ODbL), cotejado con el trazo de la ATY | Mapa y recorrido animado |

`scripts/esquema.json` guarda solo posiciones de etiquetas y el esquema anterior, que la página usa si faltan los polígonos.

## Huecos y contradicciones

1. **Piloto por corredor retirado.** La especificación pedía «piloto contra auto (99.4 frente a 22.4 min)». El commit `05d0611` (revisión de Felipe) quitó esas filas de `piloto.csv`: con cinco participantes, el desglose aísla a una o dos personas. La página publica solo el total (67 viajes; promedio, mediana, P95 y margen de salida). Se aplicó la lectura conservadora.
2. **«Tg calibrado».** La especificación dice que Tg usa «horarios programados calibrados». R-RO-01 dice «sin calibrar con viajes observados». La página sigue a R-RO-01.
3. **Fechas de la encuesta.** `analisis/descriptivo/README.md` decía 6–13 de noviembre; R-GA-03 dice 3–13 de noviembre. La página no muestra las fechas de la encuesta; la ventana de fuente copia R-GA-03.
4. **Nombre de la Prepa 10.** R-GA-05 dice «Prepa Estatal 10»; `red/paraderos.csv` dice «Escuela Preparatoria Número 10». La página usa el nombre de `paraderos.csv`.
5. **Tg por zona sin cifra en el texto de R-RO-01.** La entrada remite a `resultados/red/tg_por_zona.csv`, que es su salida declarada. Las cifras se toman de ese archivo.
6. **Tramos sin tiempo.** `red/tramos.csv`: R-805 prepa10 → sian_kaan_ii → enes → upy no tienen tiempo. Se dibujan discontinuos y Dijkstra los omite, igual que `src/red.py`.
7. **Z10.** Sin Tg en `tg_por_zona.csv`. La tarjeta muestra solo «sin transporte público a las 6:00 según Google Maps» (hora tomada de R-RO-01).
8. **Textos en inglés de la ventana de fuente.** `RESULTADOS.md` está solo en español. En inglés, la ventana muestra la entrada original con una nota; no se tradujo para no reescribir cifras ni límites.
9. **Colegio Montreal no es parada.** El GTFS de la ATY no tiene parada con ese nombre; los tramos R-805 3 y 4 lo usan como punto de paso. No cambia ningún Tg publicado.
10. **Sian Kaan II solo de regreso.** La R-805 para ahí en el sentido UPY → Campocielo. Los tramos 12 a 14 mezclan sentidos; la leyenda del mapa lo dice.
11. **Licencia del GTFS.** El archivo de la ATY no trae licencia. Solo se tomaron coordenadas de paradas; sus trazos no se copiaron. Falta confirmar con la ATY.
12. **Asesor.** El repositorio solo nombra al Mtro. Omar Adrián Ortiz Monzón (README, «Docente»).

## Comprobaciones

- Dijkstra en el navegador reproduce el Tg publicado en las 9 zonas con red y los 10 pares zona–corredor (`tests/verificar.mjs`).
- `scripts/build_data.py --produccion` termina sin marcadores [FALTA].
