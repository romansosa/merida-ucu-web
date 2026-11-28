window.DATOS = {
 "meta": {
  "hora_maps": "6:00",
  "percentil": 95,
  "generado": "2026-11-28 15:22 UTC",
  "fuente_commit": "6f195d4",
  "hora_limite": "07:00",
  "hora_limite_min": 420,
  "hora_limite_fuente": "Hora de entrada del turno matutino; RESULTADOS.md, R-GA-02 (referencia oficial del 3B)",
  "umbral_celda": 10
 },
 "config": {
  "site_url": "https://romansosa.github.io/merida-ucu-web/",
  "repo_url": "https://github.com/romansosa/merida-ucu-web",
  "equipo": "Equipo 5 (GAFEROSHU)",
  "curso": "Integrative Project I (E-PINI-1)",
  "grupo": "3B",
  "programa": "TSU en Ciencia de Datos",
  "institucion": "Universidad Politécnica de Yucatán",
  "asesor": "Mtro. Omar Adrián Ortiz Monzón",
  "integrantes": [
   "Hugo Benjamín Balam Domínguez",
   "Felipe de Jesús Parra Serralta",
   "Gabriel Enrique Rojas Velázquez",
   "Román Alonso Sosa Fiesco",
   "Shermie Zacarías Absalón"
  ],
  "periodo": "septiembre–diciembre de 2026"
 },
 "resultados": {
  "R-GA-01": {
   "id": "R-GA-01",
   "titulo": "Duración y margen de salida del piloto",
   "linea": 25,
   "afirmacion": "el tiempo de traslado promedió 52,25 min y el P95 fue de 114,10 min.",
   "cifra": "67 viajes del 8 al 28 de octubre de 2026. Mediana de 27 min y margen de salida de 61,85 min (`P95 − promedio`).",
   "script": "`analisis/descriptivo/resumir.py`",
   "salida": "`resultados/descriptivo/piloto.csv`",
   "limites": "viajes repetidos de cinco integrantes, con envíos diferidos y horarios reconstruidos. El P95 agrega medios distintos y no estima una garantía de llegada.",
   "fecha": "2026-11-26"
  },
  "R-GA-02": {
   "id": "R-GA-02",
   "titulo": "Llegadas después de las 07:00 en el piloto",
   "linea": 33,
   "afirmacion": "56 de los 67 viajes llegaron después de las 07:00.",
   "cifra": "83,6 % durante el periodo del 8 al 28 de octubre de 2026.",
   "script": "`analisis/descriptivo/resumir.py`",
   "salida": "`resultados/descriptivo/piloto.csv`",
   "limites": "la hora de corte es la referencia oficial del 3B indicada en la revisión. Resultado descriptivo del piloto.",
   "fecha": "2026-11-26"
  },
  "R-GA-03": {
   "id": "R-GA-03",
   "titulo": "Tardanzas y disposición a usar puntos de encuentro",
   "linea": 41,
   "afirmacion": "199 respuestas declararon al menos una tardanza en la semana previa y 163 indicaron que sí usarían un punto de encuentro.",
   "cifra": "199 de 264 (75,4 %) y 163 de 264 (61,7 %), respectivamente. 190 de 264 (72,0 %) aceptarían caminar hasta 10 min. Respuestas elegibles del 3 al 13 de noviembre de 2026.",
   "script": "`analisis/descriptivo/resumir.py`",
   "salida": "`resultados/descriptivo/encuesta.csv`",
   "limites": "muestra voluntaria y tardanzas autorreportadas. Los grupos pequeños se suprimen.",
   "fecha": "2026-11-26"
  },
  "R-GA-04": {
   "id": "R-GA-04",
   "titulo": "Validación de las horas de salida",
   "linea": 49,
   "afirmacion": "la cobertura observada del límite superior unilateral quedó por debajo del nivel nominal.",
   "cifra": "MAE de 45,30 min. Cobertura observada de 68,3 % frente a un nivel nominal de 95 %. 41 viajes evaluables y 26 sin predicción, de 67 viajes del piloto del 8 al 28 de octubre.",
   "script": "`analisis/validacion/validar_modelo.py` y `analisis/validacion/resumen_publicable.py`",
   "salida": "`resultados/validacion_publicable/validacion_lopo.csv`",
   "limites": "validación dejando fuera a un participante. Los viajes repetidos provienen de cinco integrantes. Las horas por zona son exploratorias.",
   "fecha": "2026-11-28"
  },
  "R-GA-05": {
   "id": "R-GA-05",
   "titulo": "Asignación de zonas a puntos de encuentro",
   "linea": 57,
   "afirmacion": "con tres puntos y pesos de la encuesta, la red asigna cuatro zonas a Walmart Caucel, Tecmilenio y Prepa Estatal 10.",
   "cifra": "Z01 y Z02 → Walmart Caucel, Z03 → Tecmilenio y Z06 → Prepa Estatal 10. El desvío máximo calculado es 0 min para estas asignaciones.",
   "script": "`analisis/pam/puntos_encuentro.py` y `analisis/validacion/puntualidad.py`",
   "salida": "`resultados/pam/puntos_encuentro.csv`, `resultados/pam/curva_k.csv` y `resultados/validacion/tiempo_adicional_por_punto.csv`",
   "limites": "pesos de la encuesta elegible del 3 al 13 de noviembre. Se exige un mínimo de 10 respuestas por zona y acceso en la red. El desvío calculado excluye coordinación y espera adicional. La R-805 conserva tramos sin tiempos medidos por Sian Kaan II.",
   "fecha": "2026-11-28"
  },
  "R-GA-06": {
   "id": "R-GA-06",
   "titulo": "Puntualidad habitual declarada por corredor",
   "linea": 65,
   "afirmacion": "las horas habituales declaradas ubican la puntualidad de la R-92 en una banda de 70 % a menos de 80 %.",
   "cifra": "banda descriptiva de 10 puntos porcentuales. El denominador horario de la R-92 y la proporción de la R-805 se suprimen para proteger celdas pequeñas.",
   "script": "`analisis/validacion/puntualidad.py` y `analisis/validacion/resumen_publicable.py`",
   "salida": "`resultados/validacion_publicable/puntualidad_encuesta.csv`",
   "limites": "encuesta voluntaria del 3 al 13 de noviembre. La banda describe horas declaradas y carece de interpretación de intervalo de confianza.",
   "fecha": "2026-11-28"
  },
  "R-RO-01": {
   "id": "R-RO-01",
   "titulo": "Tiempo de la red (Tg) por zona y corredor",
   "linea": 79,
   "afirmacion": "con los horarios programados de Google Maps, el tiempo puerta a puerta estimado en la red hacia la UPY va de 28 min (Z06 en la R-805) a 115 min (Z08 en la R-92).",
   "cifra": "tabla de 10 filas (zona × corredor), en minutos. Z10 no tiene transporte público a las 6:00 según Maps.",
   "script": "analisis/red/tg_por_zona.py",
   "salida": "resultados/red/tg_por_zona.csv",
   "limites": "preliminar. Un punto de origen por zona; Google Maps con horario programado (salida un día hábil a las 6:00, consultado el 2026-11-24), sin tráfico real. Transcripción de las fichas con segunda verificación (R-92: Felipe; R-805: Gabriel; 2026-11-24); intervalo de la R-92: 12 min (horario programado de Va y Ven), que solo afecta la espera de los transbordos. Los tramos de la R-805 por Sian Kaan II no tienen tiempo medido: el grafo usa el tramo de Maps Prepa 10 → UPY (10 min), que puede subestimar el Tg de la R-805. Sin calibrar con viajes observados; la R-805 no tiene viajes observados para contrastarla. No incluye personas.",
   "fecha": "2026-11-24 (cifras); límites actualizados el 2026-11-27 (el script, corrido de nuevo, da los mismos Tg)"
  }
 },
 "zonas": [
  {
   "codigo": "Z01",
   "nombre": "Dentro del Circuito Colonias",
   "anillo": "Centro",
   "sector": "—",
   "ejemplos": [
    "Centro",
    "García Ginerés",
    "Itzimná",
    "Jesús Carranza",
    "Bojórquez",
    "Dolores Otero",
    "Santa Rosa"
   ],
   "corredores": [
    {
     "ruta": "R-92",
     "tg_min": 67.0,
     "acceso": {
      "paradero": "centro_c67",
      "nombre": "C-67 x 62 Col. Centro",
      "corto": "Centro C-67",
      "tiempo_min": 7.0,
      "incluye_espera": true
     },
     "trayecto_min": 60.0,
     "hora_referencia": "05:53",
     "salida_min": 353.0
    }
   ],
   "punto": {
    "paradero": "walmart_caucel",
    "nombre": "Walmart Caucel",
    "corto": "Walmart Caucel",
    "ruta": "R-92",
    "minutos": 32.0,
    "k": 3
   },
   "sin_transporte": false
  },
  {
   "codigo": "Z02",
   "nombre": "Poniente",
   "anillo": "Interior",
   "sector": "Poniente",
   "ejemplos": [
    "Yucalpetén",
    "Nora Quintana",
    "Mulsay",
    "Juan Pablo II",
    "Ciudad Industrial"
   ],
   "corredores": [
    {
     "ruta": "R-92",
     "tg_min": 58.0,
     "acceso": {
      "paradero": "atlantida",
      "nombre": "Atlantida",
      "corto": "Atlantida",
      "tiempo_min": 15.0,
      "incluye_espera": true
     },
     "trayecto_min": 43.0,
     "hora_referencia": "06:02",
     "salida_min": 362.0
    }
   ],
   "punto": {
    "paradero": "walmart_caucel",
    "nombre": "Walmart Caucel",
    "corto": "Walmart Caucel",
    "ruta": "R-92",
    "minutos": 23.0,
    "k": 3
   },
   "sin_transporte": false
  },
  {
   "codigo": "Z03",
   "nombre": "Norte",
   "anillo": "Interior",
   "sector": "Norte",
   "ejemplos": [
    "Pensiones",
    "Francisco de Montejo",
    "Chuburná de Hidalgo",
    "Montes de Amé",
    "México",
    "Montecristo",
    "Altabrisa"
   ],
   "corredores": [
    {
     "ruta": "R-805",
     "tg_min": 88.0,
     "acceso": {
      "paradero": "plaza_santa_monica",
      "nombre": "Plaza Santa Monica",
      "corto": "Plaza Santa Monica",
      "tiempo_min": 39.0,
      "incluye_espera": true
     },
     "trayecto_min": 49.0,
     "hora_referencia": "05:32",
     "salida_min": 332.0
    }
   ],
   "punto": {
    "paradero": "tecmilenio",
    "nombre": "Universidad Tecmilenio Mérida",
    "corto": "Tecmilenio",
    "ruta": "R-805",
    "minutos": 53.0,
    "k": 3
   },
   "sin_transporte": false
  },
  {
   "codigo": "Z04",
   "nombre": "Oriente",
   "anillo": "Interior",
   "sector": "Oriente",
   "ejemplos": [
    "Pacabtún",
    "Nueva Pacabtún",
    "Vergel",
    "San José Vergel",
    "Salvador Alvarado Oriente"
   ],
   "corredores": [
    {
     "ruta": "R-92",
     "tg_min": 104.0,
     "acceso": {
      "paradero": "centro_c67",
      "nombre": "C-67 x 62 Col. Centro",
      "corto": "Centro C-67",
      "tiempo_min": 44.0,
      "incluye_espera": true
     },
     "trayecto_min": 60.0,
     "hora_referencia": "05:16",
     "salida_min": 316.0
    }
   ],
   "punto": null,
   "sin_transporte": false
  },
  {
   "codigo": "Z05",
   "nombre": "Sur",
   "anillo": "Interior",
   "sector": "Sur",
   "ejemplos": [
    "San José Tecoh",
    "San Antonio Xluch",
    "Salvador Alvarado Sur"
   ],
   "corredores": [
    {
     "ruta": "R-92",
     "tg_min": 101.0,
     "acceso": {
      "paradero": "centro_c67",
      "nombre": "C-67 x 62 Col. Centro",
      "corto": "Centro C-67",
      "tiempo_min": 41.0,
      "incluye_espera": true
     },
     "trayecto_min": 60.0,
     "hora_referencia": "05:19",
     "salida_min": 319.0
    }
   ],
   "punto": null,
   "sin_transporte": false
  },
  {
   "codigo": "Z06",
   "nombre": "Caucel y poniente exterior",
   "anillo": "Exterior",
   "sector": "Poniente",
   "ejemplos": [
    "Ciudad Caucel",
    "Gran Santa Fe",
    "Susulá",
    "Tixcacal"
   ],
   "corredores": [
    {
     "ruta": "R-805",
     "tg_min": 28.0,
     "acceso": {
      "paradero": "bodega_aurrera_caucel",
      "nombre": "Bodega Aurrera Ciudad Caucel",
      "corto": "Bodega Aurrera",
      "tiempo_min": 13.0,
      "incluye_espera": true
     },
     "trayecto_min": 15.0,
     "hora_referencia": "06:32",
     "salida_min": 392.0
    },
    {
     "ruta": "R-92",
     "tg_min": 35.0,
     "acceso": {
      "paradero": "bodega_aurrera_caucel",
      "nombre": "Bodega Aurrera Ciudad Caucel",
      "corto": "Bodega Aurrera",
      "tiempo_min": 13.0,
      "incluye_espera": true
     },
     "trayecto_min": 22.0,
     "hora_referencia": "06:25",
     "salida_min": 385.0
    }
   ],
   "punto": {
    "paradero": "prepa10",
    "nombre": "Escuela Preparatoria Número 10",
    "corto": "Prepa 10",
    "ruta": "R-805",
    "minutos": 18.0,
    "k": 3
   },
   "sin_transporte": false
  },
  {
   "codigo": "Z07",
   "nombre": "Norponiente exterior",
   "anillo": "Exterior",
   "sector": "Norte, al poniente de la carretera a Progreso",
   "ejemplos": [
    "Dzityá",
    "Real Montejo",
    "Las Américas",
    "Komchén",
    "Sierra Papacal"
   ],
   "corredores": [
    {
     "ruta": "R-805",
     "tg_min": 52.0,
     "acceso": {
      "paradero": "san_antonio_ool_x19",
      "nombre": "Carr. San Antonio Ool x 19 Dzityá",
      "corto": "San Antonio Ool x 19",
      "tiempo_min": 12.0,
      "incluye_espera": true
     },
     "trayecto_min": 40.0,
     "hora_referencia": "06:08",
     "salida_min": 368.0
    }
   ],
   "punto": null,
   "sin_transporte": false
  },
  {
   "codigo": "Z08",
   "nombre": "Nororiente exterior",
   "anillo": "Exterior",
   "sector": "Norte, al oriente de la carretera a Progreso",
   "ejemplos": [
    "Cholul",
    "Temozón Norte",
    "Chablekal",
    "Xcanatún",
    "Santa Gertrudis Copó"
   ],
   "corredores": [
    {
     "ruta": "R-92",
     "tg_min": 115.0,
     "acceso": {
      "paradero": "walmart_caucel",
      "nombre": "Walmart Caucel",
      "corto": "Walmart Caucel",
      "tiempo_min": 80.0,
      "incluye_espera": true
     },
     "trayecto_min": 35.0,
     "hora_referencia": "05:05",
     "salida_min": 305.0
    }
   ],
   "punto": null,
   "sin_transporte": false
  },
  {
   "codigo": "Z09",
   "nombre": "Oriente exterior",
   "anillo": "Exterior",
   "sector": "Oriente",
   "ejemplos": [
    "Chichí Suárez",
    "Los Héroes",
    "Sitpach",
    "San Pedro Cholul"
   ],
   "corredores": [
    {
     "ruta": "R-92",
     "tg_min": 111.0,
     "acceso": {
      "paradero": "centro_c67",
      "nombre": "C-67 x 62 Col. Centro",
      "corto": "Centro C-67",
      "tiempo_min": 51.0,
      "incluye_espera": true
     },
     "trayecto_min": 60.0,
     "hora_referencia": "05:09",
     "salida_min": 309.0
    }
   ],
   "punto": null,
   "sin_transporte": false
  },
  {
   "codigo": "Z10",
   "nombre": "Sur exterior",
   "anillo": "Exterior",
   "sector": "Sur",
   "ejemplos": [
    "San José Tzal",
    "Dzununcán",
    "Molas",
    "Tahdzibichén",
    "Plan de Ayala Sur"
   ],
   "corredores": [],
   "punto": null,
   "sin_transporte": true
  }
 ],
 "red": {
  "paradas": [
   {
    "id": "centro_c67",
    "nombre": "C-67 x 62 Col. Centro",
    "nivel": "oficial",
    "corto": "Centro C-67"
   },
   {
    "id": "zoologico_centenario",
    "nombre": "Parque Zoológico del Centenario",
    "nivel": "oficial",
    "corto": "Centenario"
   },
   {
    "id": "hospital_ohoran",
    "nombre": "Hospital General Agustín O'Horán",
    "nivel": "oficial",
    "corto": "O'Horán"
   },
   {
    "id": "upp",
    "nombre": "Universidad Privada de la Península",
    "nivel": "oficial",
    "corto": "UPP"
   },
   {
    "id": "walmart_caucel",
    "nombre": "Walmart Caucel",
    "nivel": "oficial",
    "corto": "Walmart Caucel"
   },
   {
    "id": "campocielo",
    "nombre": "Residencial Campocielo",
    "nivel": "oficial",
    "corto": "Campocielo"
   },
   {
    "id": "uvm",
    "nombre": "Universidad del Valle de México",
    "nivel": "oficial",
    "corto": "UVM"
   },
   {
    "id": "fi_uady",
    "nombre": "Facultad de Ingeniería UADY",
    "nivel": "oficial",
    "corto": "FI UADY"
   },
   {
    "id": "colegio_montreal",
    "nombre": "Colegio Montreal Mérida",
    "nivel": "oficial",
    "corto": "Montreal"
   },
   {
    "id": "tecmilenio",
    "nombre": "Universidad Tecmilenio Mérida",
    "nivel": "oficial",
    "corto": "Tecmilenio"
   },
   {
    "id": "glorieta_santa_fe_norte",
    "nombre": "Glorieta Santa Fe Norte",
    "nivel": "oficial",
    "corto": "Glorieta Santa Fe"
   },
   {
    "id": "sian_kaan_ii",
    "nombre": "Sian Kaan II",
    "nivel": "oficial",
    "corto": "Sian Kaan II"
   },
   {
    "id": "humanitas",
    "nombre": "Universidad Humanitas",
    "nivel": "oficial",
    "corto": "Humanitas"
   },
   {
    "id": "prepa10",
    "nombre": "Escuela Preparatoria Número 10",
    "nivel": "oficial",
    "corto": "Prepa 10"
   },
   {
    "id": "enes",
    "nombre": "Escuela Nacional de Estudios Superiores Unidad Mérida",
    "nivel": "oficial",
    "corto": "ENES"
   },
   {
    "id": "upy",
    "nombre": "Universidad Politécnica de Yucatán",
    "nivel": "destino",
    "corto": "UPY"
   },
   {
    "id": "atlantida",
    "nombre": "Atlantida",
    "nivel": "fisico",
    "corto": "Atlantida"
   },
   {
    "id": "bodega_aurrera_caucel",
    "nombre": "Bodega Aurrera Ciudad Caucel",
    "nivel": "fisico",
    "corto": "Bodega Aurrera"
   },
   {
    "id": "plaza_santa_monica",
    "nombre": "Plaza Santa Monica",
    "nivel": "fisico",
    "corto": "Plaza Santa Monica"
   },
   {
    "id": "san_antonio_ool_x19",
    "nombre": "Carr. San Antonio Ool x 19 Dzityá",
    "nivel": "fisico",
    "corto": "San Antonio Ool x 19"
   }
  ],
  "rutas": [
   {
    "ruta": "R-92",
    "intervalo_min": 12.0
   },
   {
    "ruta": "R-805",
    "intervalo_min": 45.0
   }
  ],
  "tramos": [
   {
    "ruta": "R-92",
    "orden": 1,
    "desde": "centro_c67",
    "hasta": "zoologico_centenario",
    "tiempo_min": 8.0
   },
   {
    "ruta": "R-92",
    "orden": 2,
    "desde": "zoologico_centenario",
    "hasta": "hospital_ohoran",
    "tiempo_min": 4.05
   },
   {
    "ruta": "R-92",
    "orden": 3,
    "desde": "hospital_ohoran",
    "hasta": "upp",
    "tiempo_min": 2.95
   },
   {
    "ruta": "R-92",
    "orden": 4,
    "desde": "upp",
    "hasta": "atlantida",
    "tiempo_min": 2.0
   },
   {
    "ruta": "R-92",
    "orden": 5,
    "desde": "atlantida",
    "hasta": "walmart_caucel",
    "tiempo_min": 8.0
   },
   {
    "ruta": "R-92",
    "orden": 6,
    "desde": "walmart_caucel",
    "hasta": "humanitas",
    "tiempo_min": 9.0
   },
   {
    "ruta": "R-92",
    "orden": 7,
    "desde": "humanitas",
    "hasta": "bodega_aurrera_caucel",
    "tiempo_min": 4.0
   },
   {
    "ruta": "R-92",
    "orden": 8,
    "desde": "bodega_aurrera_caucel",
    "hasta": "prepa10",
    "tiempo_min": 5.0
   },
   {
    "ruta": "R-92",
    "orden": 9,
    "desde": "prepa10",
    "hasta": "enes",
    "tiempo_min": 11.05
   },
   {
    "ruta": "R-92",
    "orden": 10,
    "desde": "enes",
    "hasta": "upy",
    "tiempo_min": 5.95
   },
   {
    "ruta": "R-805",
    "orden": 1,
    "desde": "campocielo",
    "hasta": "uvm",
    "tiempo_min": 8.0
   },
   {
    "ruta": "R-805",
    "orden": 2,
    "desde": "uvm",
    "hasta": "fi_uady",
    "tiempo_min": 7.0
   },
   {
    "ruta": "R-805",
    "orden": 3,
    "desde": "fi_uady",
    "hasta": "colegio_montreal",
    "tiempo_min": 12.0
   },
   {
    "ruta": "R-805",
    "orden": 4,
    "desde": "colegio_montreal",
    "hasta": "tecmilenio",
    "tiempo_min": 14.0
   },
   {
    "ruta": "R-805",
    "orden": 5,
    "desde": "plaza_santa_monica",
    "hasta": "san_antonio_ool_x19",
    "tiempo_min": 9.0
   },
   {
    "ruta": "R-805",
    "orden": 6,
    "desde": "san_antonio_ool_x19",
    "hasta": "tecmilenio",
    "tiempo_min": 5.0
   },
   {
    "ruta": "R-805",
    "orden": 7,
    "desde": "tecmilenio",
    "hasta": "glorieta_santa_fe_norte",
    "tiempo_min": 8.0
   },
   {
    "ruta": "R-805",
    "orden": 8,
    "desde": "glorieta_santa_fe_norte",
    "hasta": "humanitas",
    "tiempo_min": 8.0
   },
   {
    "ruta": "R-805",
    "orden": 9,
    "desde": "humanitas",
    "hasta": "bodega_aurrera_caucel",
    "tiempo_min": 4.0
   },
   {
    "ruta": "R-805",
    "orden": 10,
    "desde": "bodega_aurrera_caucel",
    "hasta": "prepa10",
    "tiempo_min": 5.0
   },
   {
    "ruta": "R-805",
    "orden": 11,
    "desde": "prepa10",
    "hasta": "upy",
    "tiempo_min": 10.0
   },
   {
    "ruta": "R-805",
    "orden": 12,
    "desde": "prepa10",
    "hasta": "sian_kaan_ii",
    "tiempo_min": null
   },
   {
    "ruta": "R-805",
    "orden": 13,
    "desde": "sian_kaan_ii",
    "hasta": "enes",
    "tiempo_min": null
   },
   {
    "ruta": "R-805",
    "orden": 14,
    "desde": "enes",
    "hasta": "upy",
    "tiempo_min": null
   }
  ],
  "accesos": [
   {
    "zona": "Z01",
    "paradero": "centro_c67",
    "tiempo_min": 7.0,
    "incluye_espera": true
   },
   {
    "zona": "Z02",
    "paradero": "atlantida",
    "tiempo_min": 15.0,
    "incluye_espera": true
   },
   {
    "zona": "Z03",
    "paradero": "plaza_santa_monica",
    "tiempo_min": 39.0,
    "incluye_espera": true
   },
   {
    "zona": "Z04",
    "paradero": "centro_c67",
    "tiempo_min": 44.0,
    "incluye_espera": true
   },
   {
    "zona": "Z05",
    "paradero": "centro_c67",
    "tiempo_min": 41.0,
    "incluye_espera": true
   },
   {
    "zona": "Z06",
    "paradero": "bodega_aurrera_caucel",
    "tiempo_min": 13.0,
    "incluye_espera": true
   },
   {
    "zona": "Z07",
    "paradero": "san_antonio_ool_x19",
    "tiempo_min": 12.0,
    "incluye_espera": true
   },
   {
    "zona": "Z08",
    "paradero": "walmart_caucel",
    "tiempo_min": 80.0,
    "incluye_espera": true
   },
   {
    "zona": "Z09",
    "paradero": "centro_c67",
    "tiempo_min": 51.0,
    "incluye_espera": true
   }
  ],
  "transbordos": []
 },
 "hallazgos": {
  "llegadas_tarde": {
   "id": "R-GA-02",
   "pct": 83.6,
   "n": 56,
   "total": 67,
   "desde": "2026-10-08",
   "hasta": "2026-10-28"
  },
  "piloto": {
   "id": "R-GA-01",
   "n": 67,
   "promedio": 52.25,
   "mediana": 27.0,
   "p95": 114.1,
   "margen": 61.85
  },
  "encuesta": {
   "id": "R-GA-03",
   "tarde": {
    "pct": 75.4,
    "n": 199,
    "base": 264
   },
   "punto": {
    "pct": 61.7,
    "n": 163,
    "base": 264
   },
   "caminar": {
    "pct": 72.0,
    "n": 190,
    "base": 264
   },
   "total": {
    "pct": 100.0,
    "n": 264,
    "base": 264
   }
  },
  "puntualidad_r92": {
   "id": "R-GA-06",
   "banda": "[70, 80)",
   "desde": 70,
   "hasta": 80
  },
  "validacion": {
   "id": "R-GA-04",
   "mae": 45.3,
   "cobertura": 0.683,
   "nominal": 0.95,
   "evaluados": 41,
   "total": 67
  },
  "pam": {
   "id": "R-GA-05",
   "curva": [
    {
     "k": 1,
     "puntos": [
      "prepa10"
     ],
     "minutos": 34.7,
     "igual_optimo": true
    },
    {
     "k": 2,
     "puntos": [
      "prepa10",
      "walmart_caucel"
     ],
     "minutos": 29.1,
     "igual_optimo": true
    },
    {
     "k": 3,
     "puntos": [
      "prepa10",
      "tecmilenio",
      "walmart_caucel"
     ],
     "minutos": 25.5,
     "igual_optimo": true
    },
    {
     "k": 4,
     "puntos": [
      "centro_c67",
      "prepa10",
      "tecmilenio",
      "walmart_caucel"
     ],
     "minutos": 22.9,
     "igual_optimo": true
    },
    {
     "k": 5,
     "puntos": [
      "centro_c67",
      "prepa10",
      "tecmilenio",
      "walmart_caucel",
      "zoologico_centenario"
     ],
     "minutos": 22.9,
     "igual_optimo": true
    }
   ],
   "k_elegido": 3
  }
 },
 "esquema": {
  "viewBox": [
   -560,
   -420,
   960,
   820
  ],
  "radios": {
   "circuito": 92,
   "periferico": 196,
   "exterior": 360
  },
  "sectores": {
   "Z01": {
    "anillo": "centro"
   },
   "Z04": {
    "anillo": "interior",
    "desde": -45,
    "hasta": 45
   },
   "Z03": {
    "anillo": "interior",
    "desde": 45,
    "hasta": 135
   },
   "Z02": {
    "anillo": "interior",
    "desde": 135,
    "hasta": 225
   },
   "Z05": {
    "anillo": "interior",
    "desde": 225,
    "hasta": 315
   },
   "Z09": {
    "anillo": "exterior",
    "desde": -45,
    "hasta": 45
   },
   "Z08": {
    "anillo": "exterior",
    "desde": 45,
    "hasta": 90
   },
   "Z07": {
    "anillo": "exterior",
    "desde": 90,
    "hasta": 135
   },
   "Z06": {
    "anillo": "exterior",
    "desde": 135,
    "hasta": 225
   },
   "Z10": {
    "anillo": "exterior",
    "desde": 225,
    "hasta": 315
   }
  },
  "etiquetas": {
   "Z01": [
    26,
    50
   ],
   "Z02": [
    -142,
    74
   ],
   "Z03": [
    40,
    -146
   ],
   "Z04": [
    146,
    0
   ],
   "Z05": [
    0,
    146
   ],
   "Z06": [
    -262,
    118
   ],
   "Z07": [
    -108,
    -188
   ],
   "Z08": [
    128,
    -262
   ],
   "Z09": [
    282,
    0
   ],
   "Z10": [
    0,
    282
   ]
  },
  "paradas": {
   "centro_c67": [
    0,
    0
   ],
   "zoologico_centenario": [
    -44,
    -14
   ],
   "hospital_ohoran": [
    -82,
    -10
   ],
   "upp": [
    -120,
    -2
   ],
   "atlantida": [
    -165,
    4
   ],
   "walmart_caucel": [
    -230,
    10
   ],
   "humanitas": [
    -276,
    20
   ],
   "bodega_aurrera_caucel": [
    -314,
    30
   ],
   "prepa10": [
    -352,
    40
   ],
   "sian_kaan_ii": [
    -396,
    96
   ],
   "enes": [
    -424,
    50
   ],
   "upy": [
    -494,
    58
   ],
   "campocielo": [
    -150,
    -350
   ],
   "uvm": [
    -96,
    -302
   ],
   "fi_uady": [
    -58,
    -246
   ],
   "colegio_montreal": [
    -140,
    -236
   ],
   "plaza_santa_monica": [
    -214,
    -318
   ],
   "san_antonio_ool_x19": [
    -246,
    -270
   ],
   "tecmilenio": [
    -226,
    -200
   ],
   "glorieta_santa_fe_norte": [
    -264,
    -116
   ]
  },
  "nombres_cortos": {
   "centro_c67": "Centro C-67",
   "zoologico_centenario": "Centenario",
   "hospital_ohoran": "O'Horán",
   "upp": "UPP",
   "atlantida": "Atlantida",
   "walmart_caucel": "Walmart Caucel",
   "humanitas": "Humanitas",
   "bodega_aurrera_caucel": "Bodega Aurrera",
   "prepa10": "Prepa 10",
   "sian_kaan_ii": "Sian Kaan II",
   "enes": "ENES",
   "upy": "UPY",
   "campocielo": "Campocielo",
   "uvm": "UVM",
   "fi_uady": "FI UADY",
   "colegio_montreal": "Montreal",
   "plaza_santa_monica": "Plaza Santa Monica",
   "san_antonio_ool_x19": "San Antonio Ool x 19",
   "tecmilenio": "Tecmilenio",
   "glorieta_santa_fe_norte": "Glorieta Santa Fe"
  },
  "etq_paradas": {
   "centro_c67": [
    10,
    22,
    "start"
   ],
   "zoologico_centenario": [
    0,
    -16,
    "middle"
   ],
   "hospital_ohoran": [
    0,
    26,
    "middle"
   ],
   "upp": [
    0,
    -16,
    "middle"
   ],
   "atlantida": [
    0,
    26,
    "middle"
   ],
   "walmart_caucel": [
    0,
    -18,
    "middle"
   ],
   "humanitas": [
    6,
    30,
    "start"
   ],
   "bodega_aurrera_caucel": [
    -6,
    -18,
    "middle"
   ],
   "prepa10": [
    -6,
    30,
    "end"
   ],
   "sian_kaan_ii": [
    0,
    26,
    "middle"
   ],
   "enes": [
    0,
    -18,
    "middle"
   ],
   "upy": [
    0,
    -24,
    "middle"
   ],
   "campocielo": [
    12,
    -6,
    "start"
   ],
   "uvm": [
    12,
    -4,
    "start"
   ],
   "fi_uady": [
    12,
    6,
    "start"
   ],
   "colegio_montreal": [
    0,
    24,
    "middle"
   ],
   "plaza_santa_monica": [
    -12,
    -4,
    "end"
   ],
   "san_antonio_ool_x19": [
    -12,
    6,
    "end"
   ],
   "tecmilenio": [
    14,
    6,
    "start"
   ],
   "glorieta_santa_fe_norte": [
    14,
    6,
    "start"
   ]
  }
 },
 "qr_svg": "<svg viewBox=\"0 0 37 37\" class=\"segno\"><path fill=\"#fff\" d=\"M0 0h37v37h-37z\"/><path class=\"qrline\" stroke=\"#1c1a22\" d=\"M2 2.5h7m3 0h1m3 0h2m1 0h7m2 0h7m-33 1h1m5 0h1m1 0h1m2 0h4m3 0h1m1 0h2m1 0h1m2 0h1m5 0h1m-33 1h1m1 0h3m1 0h1m1 0h1m1 0h3m3 0h2m1 0h2m2 0h2m1 0h1m1 0h3m1 0h1m-33 1h1m1 0h3m1 0h1m2 0h2m1 0h1m1 0h2m6 0h3m1 0h1m1 0h3m1 0h1m-33 1h1m1 0h3m1 0h1m4 0h1m4 0h1m3 0h1m1 0h1m1 0h1m1 0h1m1 0h3m1 0h1m-33 1h1m5 0h1m2 0h1m1 0h1m1 0h1m5 0h1m1 0h2m1 0h1m1 0h1m5 0h1m-33 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-22 1h4m1 0h2m2 0h1m1 0h3m-24 1h3m1 0h2m2 0h1m4 0h8m8 0h2m-31 1h3m3 0h1m4 0h1m3 0h1m2 0h3m1 0h1m2 0h2m1 0h2m1 0h1m-33 1h2m1 0h1m1 0h3m3 0h3m3 0h1m4 0h3m1 0h4m1 0h2m-32 1h1m1 0h1m1 0h1m1 0h1m2 0h2m2 0h2m2 0h2m5 0h3m1 0h1m1 0h2m-33 1h1m2 0h1m1 0h2m1 0h2m1 0h1m2 0h1m3 0h2m5 0h1m2 0h2m1 0h2m-32 1h2m9 0h1m1 0h1m1 0h3m1 0h2m2 0h1m2 0h1m1 0h3m-31 1h1m1 0h1m1 0h3m1 0h1m1 0h3m1 0h1m1 0h1m1 0h3m2 0h1m1 0h4m-30 1h1m1 0h3m2 0h5m1 0h4m1 0h5m2 0h2m2 0h2m-31 1h2m3 0h3m5 0h1m3 0h6m2 0h2m1 0h3m-29 1h1m1 0h1m3 0h3m2 0h1m2 0h3m1 0h2m1 0h2m1 0h1m1 0h2m1 0h2m-30 1h1m1 0h5m5 0h2m3 0h3m3 0h3m1 0h1m-31 1h2m1 0h3m1 0h1m1 0h1m2 0h1m1 0h3m2 0h1m2 0h5m1 0h1m-29 1h2m2 0h1m1 0h1m6 0h1m1 0h3m1 0h1m1 0h1m1 0h1m5 0h3m-32 1h3m2 0h1m1 0h1m4 0h4m2 0h2m1 0h4m1 0h1m2 0h1m2 0h1m-30 1h1m2 0h4m5 0h4m1 0h2m1 0h2m1 0h2m2 0h3m-32 1h1m1 0h1m1 0h1m1 0h1m1 0h4m2 0h2m8 0h3m4 0h1m-33 1h1m1 0h1m1 0h4m2 0h1m1 0h2m1 0h2m1 0h1m3 0h1m1 0h5m3 0h1m-25 1h3m2 0h2m2 0h3m3 0h2m3 0h2m-30 1h7m4 0h2m1 0h2m1 0h1m1 0h1m1 0h1m1 0h2m1 0h1m1 0h1m-29 1h1m5 0h1m1 0h3m2 0h1m1 0h2m2 0h6m3 0h4m-32 1h1m1 0h3m1 0h1m2 0h2m1 0h1m1 0h1m3 0h11m1 0h3m-33 1h1m1 0h3m1 0h1m1 0h1m1 0h2m1 0h1m2 0h2m2 0h1m1 0h3m2 0h1m1 0h4m-33 1h1m1 0h3m1 0h1m1 0h1m3 0h2m1 0h1m1 0h1m2 0h2m1 0h1m2 0h2m1 0h1m-30 1h1m5 0h1m1 0h4m2 0h2m1 0h1m4 0h7m3 0h1m-33 1h7m3 0h2m4 0h1m1 0h2m1 0h3m1 0h1m2 0h1m1 0h1\"/></svg>",
 "faltan": []
};
