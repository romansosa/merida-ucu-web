window.DATOS = {
 "meta": {
  "hora_maps": "6:00",
  "percentil": 95,
  "generado": "2026-11-28 21:12 UTC",
  "fuente_commit": "7dc21e8",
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
  },
  "etq_geo": {
   "centro_c67": [
    8,
    14,
    "start"
   ],
   "zoologico_centenario": [
    -8,
    4,
    "end"
   ],
   "upp": [
    0,
    16,
    "middle"
   ],
   "walmart_caucel": [
    6,
    14,
    "start"
   ],
   "humanitas": [
    8,
    0,
    "start"
   ],
   "bodega_aurrera_caucel": [
    6,
    14,
    "start"
   ],
   "prepa10": [
    0,
    -10,
    "middle"
   ],
   "upy": [
    -10,
    4,
    "end"
   ],
   "sian_kaan_ii": [
    0,
    16,
    "middle"
   ],
   "campocielo": [
    0,
    -10,
    "middle"
   ],
   "uvm": [
    8,
    0,
    "start"
   ],
   "fi_uady": [
    8,
    10,
    "start"
   ],
   "tecmilenio": [
    8,
    4,
    "start"
   ],
   "glorieta_santa_fe_norte": [
    8,
    4,
    "start"
   ],
   "san_antonio_ool_x19": [
    -8,
    0,
    "end"
   ]
  },
  "etq_mini": [
   "centro_c67",
   "campocielo",
   "tecmilenio",
   "prepa10",
   "upy"
  ]
 },
 "mapa": {
  "viewBox": [
   0,
   0,
   960.0,
   830.5
  ],
  "zonas": {
   "Z01": "M625.7 613.7L670.0 613.1L672.3 611.0L676.5 537.4L688.0 535.3L686.7 513.6L677.9 512.2L679.5 480.7L676.9 474.4L638.2 454.6L642.1 453.3L642.9 447.3L654.3 448.5L655.9 452.8L664.8 452.3L664.9 449.1L661.6 448.0L661.2 440.5L662.4 438.6L666.6 438.6L659.0 428.2L662.2 424.5L657.2 417.6L660.1 414.9L659.5 412.5L671.5 402.9L654.4 389.6L633.9 404.9L636.5 387.8L631.7 388.6L587.3 380.8L585.2 401.0L583.8 402.0L568.3 390.1L564.9 374.9L558.8 375.8L559.0 382.4L554.3 382.6L551.4 377.5L548.1 380.9L549.6 386.7L524.6 386.5L516.7 392.1L508.9 390.0L507.6 396.1L475.6 393.2L465.7 419.0L467.3 421.3L464.5 450.9L444.2 439.0L439.0 486.7L446.2 488.0L455.7 494.6L451.8 501.6L464.8 510.9L459.0 519.9L483.7 515.7L485.0 521.8L483.7 525.4L475.4 532.4L490.4 529.2L491.4 531.8L486.5 550.3L480.2 561.2L467.5 574.3L451.4 585.5L452.1 613.6L459.0 614.5L459.7 620.2L478.8 625.5L481.9 621.4L606.7 620.0L607.6 618.4L624.8 617.5L625.7 613.7ZM658.0 613.3L658.0 613.3L658.0 613.3L658.0 613.3Z",
   "Z03": "M379.2 387.6L381.5 389.2L391.3 375.0L405.4 380.5L403.5 373.4L406.6 372.2L410.4 382.7L466.1 402.8L469.8 407.7L476.0 393.3L508.3 396.3L509.3 390.3L515.0 390.7L516.3 392.8L523.5 386.7L551.1 386.8L548.4 381.3L550.4 378.5L554.3 382.9L560.1 382.3L559.4 376.1L564.1 375.0L568.5 390.6L585.1 403.1L588.0 381.0L635.5 388.2L632.7 406.4L659.2 385.1L677.6 386.2L680.9 387.9L703.3 363.8L699.3 356.3L687.9 362.2L685.4 349.6L705.1 331.1L707.8 321.2L714.9 322.9L715.6 326.7L728.8 336.3L741.8 322.1L747.7 326.1L764.0 297.3L770.7 289.7L751.1 269.2L765.7 254.4L748.1 242.7L746.2 237.8L742.2 238.2L740.9 234.0L732.2 232.2L725.8 253.8L610.7 209.4L560.7 182.1L466.0 193.0L459.2 197.8L403.3 347.5L379.2 387.6Z",
   "Z04": "M790.4 369.5L790.0 357.0L777.8 302.8L776.0 296.7L770.7 289.7L764.0 297.3L748.2 325.5L742.3 321.5L729.1 335.9L715.9 326.9L715.4 322.5L711.5 322.8L707.3 320.0L705.7 330.4L685.3 349.2L687.9 363.1L698.9 356.7L702.7 364.4L680.9 387.7L667.8 385.3L661.3 386.2L659.8 384.4L654.4 389.6L670.7 402.8L658.7 413.2L659.5 415.3L656.7 417.6L661.7 424.0L658.4 427.5L665.4 437.1L661.1 439.7L661.6 448.7L664.5 449.3L664.7 451.6L656.5 452.8L654.7 448.5L641.8 447.2L641.7 453.1L634.5 453.7L673.7 471.8L679.3 479.3L677.8 513.0L686.6 514.2L687.9 534.2L676.6 536.5L672.7 602.3L679.1 604.9L677.1 619.1L691.1 620.9L692.9 619.7L697.6 624.1L700.0 624.1L752.8 582.2L761.5 569.7L764.7 558.2L772.7 501.2L761.7 502.2L767.8 467.2L757.7 465.1L758.1 448.4L748.8 447.9L750.0 433.5L774.6 432.5L775.2 429.3L782.5 428.8L790.4 369.5ZM789.1 380.4L789.1 380.4L789.1 380.4L789.1 380.4Z",
   "Z09": "M959.3 198.2L952.4 199.2L944.5 195.1L941.0 192.7L941.1 184.3L932.3 183.2L914.4 283.6L864.0 322.1L867.4 332.0L857.4 341.6L855.7 340.8L855.5 334.6L849.2 337.8L848.1 334.3L839.2 340.8L841.7 332.2L834.6 338.5L833.0 335.9L830.0 337.3L829.4 329.9L819.5 319.5L790.6 315.4L781.2 317.4L790.6 362.4L782.6 428.0L774.6 429.2L773.6 432.5L749.9 431.3L748.6 448.8L757.7 448.8L758.1 449.7L757.5 465.3L767.4 468.6L761.5 503.2L794.3 497.8L799.0 447.7L866.3 447.2L887.5 451.1L889.0 447.7L960.0 447.4L959.3 198.2ZM757.7 457.7L757.7 457.7L757.7 457.7L757.7 457.7Z",
   "Z05": "M470.3 785.7L559.6 734.2L561.7 711.1L578.3 711.8L578.1 644.1L582.7 644.3L583.1 651.4L590.8 651.3L590.9 644.4L593.9 643.6L596.7 651.8L610.8 652.3L611.8 655.7L616.3 656.0L616.6 661.1L599.9 661.4L607.1 688.1L611.5 693.7L700.0 624.1L692.8 619.3L690.8 620.7L677.7 619.1L679.3 604.4L672.7 602.3L672.3 610.9L669.7 613.1L624.7 613.7L624.1 617.5L606.3 618.5L605.2 620.0L481.4 621.4L478.1 625.3L460.3 620.3L459.4 614.3L452.3 613.2L451.4 585.5L394.7 624.5L402.8 636.9L402.4 665.4L410.7 666.6L409.9 708.0L400.6 705.4L381.4 680.7L378.1 679.9L374.3 675.7L375.7 672.4L373.0 669.4L371.5 677.5L365.2 676.7L363.5 673.8L365.0 671.4L362.0 670.5L355.6 674.3L355.8 685.7L352.1 685.9L349.5 694.1L352.4 699.0L346.3 702.8L357.7 724.0L349.6 728.8L363.1 753.8L355.8 756.8L352.7 753.7L344.4 752.2L375.7 810.5L398.1 817.5L409.5 815.6L414.7 824.0L442.6 827.4L443.2 830.5L455.0 829.8L456.3 828.3L493.6 830.5L490.7 813.2L470.3 785.7ZM624.8 683.2L624.8 683.2L624.8 683.2L624.8 683.2ZM551.9 739.0L551.9 739.0L551.9 739.0L551.9 739.0Z",
   "Z02": "M299.7 684.7L318.9 715.8L326.4 712.7L330.7 719.8L330.6 697.7L332.4 696.9L349.6 728.7L358.2 724.8L346.7 703.0L353.1 699.1L350.5 695.2L351.9 687.0L355.7 686.7L355.8 674.9L361.9 670.7L364.1 671.6L362.8 674.3L364.4 676.8L372.1 677.6L373.6 675.3L379.0 680.9L381.8 681.2L400.5 705.4L410.2 708.6L410.8 665.7L402.5 664.6L402.8 636.8L395.3 624.3L472.1 570.5L482.6 557.5L489.0 543.2L491.7 529.0L479.7 530.2L485.1 521.7L484.3 515.5L460.9 519.3L465.2 510.9L452.4 501.9L456.5 495.0L446.4 488.0L439.1 486.0L444.1 440.5L445.7 440.0L464.7 452.3L467.3 421.3L466.0 418.1L469.8 407.7L466.3 402.8L410.8 382.8L407.2 372.0L403.2 372.6L403.9 379.8L391.2 374.7L382.0 388.5L379.2 387.6L339.7 452.4L317.0 469.3L310.8 507.4L267.7 570.2L267.8 577.1L319.1 673.1L299.7 684.7ZM373.7 674.2L374.0 670.9L375.3 672.6L373.7 674.2Z",
   "Z10": "M443.8 830.5L443.6 827.7L414.9 824.0L408.6 813.7L408.1 815.8L397.3 817.2L375.7 810.4L370.0 830.5L443.8 830.5ZM707.0 830.5L702.4 820.8L683.6 803.9L681.7 797.9L668.3 782.1L650.0 785.8L646.3 766.3L639.1 767.6L634.0 756.4L631.9 745.2L624.9 743.5L629.1 732.6L623.0 731.1L625.0 726.4L624.9 710.8L622.5 709.8L622.9 702.4L627.2 702.0L625.6 696.8L633.7 697.3L624.9 683.2L611.9 693.2L607.2 688.3L600.3 662.2L617.7 661.1L616.2 655.5L612.3 655.5L611.6 652.2L596.8 651.6L594.7 643.6L590.8 643.7L590.3 651.1L584.2 651.4L582.8 643.8L577.6 643.8L578.3 710.8L561.5 710.7L559.4 734.3L469.5 786.0L490.7 813.1L493.2 829.9L455.4 828.3L450.5 830.5L707.0 830.5ZM831.6 830.5L820.9 820.2L815.4 825.8L809.8 826.1L805.6 811.8L794.2 793.5L779.6 796.5L785.7 809.6L767.5 810.7L754.8 815.4L753.5 823.8L759.3 830.5L831.6 830.5Z",
   "Z08": "M304.4 5.3L299.4 6.0L261.6 97.6L279.4 101.3L268.4 134.8L270.5 145.5L268.7 154.5L261.2 169.8L269.7 192.9L277.1 202.6L288.9 203.2L294.4 223.9L309.6 225.6L354.2 263.3L328.1 316.1L331.1 318.3L328.5 338.9L388.0 373.1L403.4 347.5L459.1 198.0L466.2 192.9L560.6 182.1L610.7 209.4L726.9 254.2L732.2 232.9L740.1 233.9L742.3 238.5L746.1 238.2L747.9 242.7L764.8 254.0L750.6 269.1L774.7 294.6L781.2 317.4L790.6 315.4L819.5 319.6L829.3 329.9L829.4 338.4L832.4 337.0L833.1 339.9L841.5 333.9L841.6 336.0L838.6 338.5L838.8 342.1L846.7 335.5L848.3 338.6L854.5 335.2L855.8 343.0L867.7 331.9L864.6 321.7L914.3 283.8L932.3 183.2L875.3 175.8L857.3 141.2L844.7 136.6L838.5 136.6L837.9 131.1L834.2 129.6L819.9 131.9L802.7 125.3L786.6 122.4L785.8 94.6L771.4 88.0L770.7 66.8L778.0 43.7L778.9 32.8L782.5 25.3L802.7 26.8L803.9 24.6L818.5 31.6L822.1 0.0L305.3 0.0L304.4 5.3Z",
   "Z07": "M23.9 15.7L95.6 25.3L86.2 93.7L137.5 99.6L135.1 180.3L225.4 163.1L239.5 231.3L234.8 203.1L288.7 202.6L276.8 202.2L269.7 192.9L261.4 170.1L268.7 154.6L270.5 145.5L268.4 134.6L279.8 100.3L262.1 96.5L299.1 6.8L304.2 6.3L305.3 0.0L18.3 0.0L23.9 15.7Z",
   "Z06": "M35.9 389.3L44.4 396.0L50.3 389.6L61.1 394.5L112.1 451.3L96.1 490.9L95.1 561.3L141.5 561.2L142.4 564.3L137.0 579.0L148.2 583.7L178.4 590.5L178.2 597.0L157.6 679.3L188.3 672.6L209.5 663.8L218.5 665.3L218.3 671.7L226.2 673.3L229.5 659.6L235.9 661.5L233.2 674.8L249.7 681.0L277.8 687.0L312.7 661.7L267.2 573.5L270.8 564.5L310.9 507.4L317.0 469.4L339.7 452.4L388.0 373.1L328.8 338.7L331.2 317.6L328.6 315.1L354.6 263.4L309.4 225.4L294.5 223.7L288.8 202.6L233.9 203.0L238.6 231.0L189.5 225.7L190.1 248.2L177.9 247.3L176.3 254.1L181.8 270.2L181.0 281.1L176.1 280.1L157.0 323.8L142.3 339.0L134.0 342.3L130.5 348.8L138.0 349.9L146.1 354.3L169.4 361.2L172.2 428.4L165.4 426.8L150.9 439.8L109.4 393.0L95.1 405.2L70.2 376.7L56.6 384.2L55.3 382.5L39.4 378.7L35.9 389.3Z"
  },
  "contexto": {
   "Z12": "M960.0 517.7L930.3 520.2L867.6 531.6L865.6 487.2L883.4 483.1L887.5 451.1L867.3 447.2L798.3 447.5L794.3 497.2L772.7 501.2L764.0 562.6L755.7 579.0L624.9 683.2L632.9 695.6L625.1 696.6L624.7 699.3L627.2 701.4L622.9 701.4L625.0 726.1L622.3 731.9L628.6 733.5L624.4 744.2L631.9 745.7L634.0 756.4L639.3 768.1L646.4 767.1L650.1 786.6L668.6 782.5L681.6 797.8L683.4 803.8L702.5 820.9L707.0 830.5L759.3 830.5L753.6 823.9L755.0 815.5L767.6 810.7L786.9 809.8L780.4 796.8L793.8 793.6L805.5 811.7L809.8 826.5L815.3 825.9L821.0 820.6L831.6 830.5L960.0 830.5L960.0 517.7Z",
   "Z11": "M370.0 830.5L375.7 810.4L345.4 753.7L352.4 753.6L355.5 756.9L363.7 754.5L331.2 694.6L330.5 716.1L328.8 716.3L326.6 712.3L319.0 715.5L300.3 685.6L319.6 673.9L312.7 661.7L277.7 686.9L249.7 681.0L234.0 674.9L236.1 660.9L228.5 659.4L225.6 673.1L218.8 671.5L219.4 665.2L209.6 663.7L188.3 672.6L158.5 679.2L178.6 590.2L148.2 583.7L137.6 579.1L142.2 561.2L95.3 560.9L96.1 490.9L76.3 480.6L54.1 473.8L0.0 469.6L0.0 830.5L370.0 830.5Z"
  },
  "etiquetas": {
   "Z01": [
    566.2,
    498.1
   ],
   "Z03": [
    595.4,
    293.5
   ],
   "Z04": [
    702.3,
    459.4
   ],
   "Z09": [
    874.1,
    352.0
   ],
   "Z05": [
    464.1,
    709.5
   ],
   "Z02": [
    383.6,
    550.3
   ],
   "Z10": [
    589.0,
    738.9
   ],
   "Z08": [
    751.5,
    188.0
   ],
   "Z07": [
    205.5,
    117.4
   ],
   "Z06": [
    225.4,
    445.6
   ],
   "Z12": [
    825.1,
    631.1
   ],
   "Z11": [
    85.4,
    624.8
   ]
  },
  "periferico": "M267.2 573.6L270.9 564.4L310.8 507.5L317.0 469.3L339.7 452.5L403.3 347.7L459.2 197.8L462.3 194.7L560.7 182.1L610.8 209.4L724.8 253.4L727.5 252.1L732.2 232.2L740.9 234.0L742.3 237.9L746.2 237.8L748.3 242.8L765.7 254.4L751.7 269.6L776.0 296.7L790.6 365.5L782.5 428.8L775.9 429.3L774.6 432.5L751.9 432.5L749.9 434.5L749.3 447.7L758.1 448.4L757.9 464.9L767.8 467.2L762.0 501.2L764.0 502.7L772.7 501.2L761.5 569.7L747.6 586.6L611.5 693.7L607.0 688.1L599.9 661.4L615.5 661.0L616.3 656.5L611.8 655.7L609.9 652.3L596.7 651.8L593.3 644.4L591.0 645.8L590.8 651.3L583.1 651.4L582.5 644.8L578.4 644.4L578.3 711.8L562.3 711.3L559.6 734.2L471.0 785.6L490.7 813.2L493.6 830.5L457.2 828.3L450.2 831.5L443.2 830.5L441.5 827.2L414.7 824.0L409.1 815.8L398.1 817.5L375.7 810.5L344.4 752.2L352.7 753.7L356.2 756.6L362.6 753.1L334.7 701.1L332.5 699.9L330.6 701.8L330.7 719.8L326.2 713.0L318.9 715.8L299.7 684.7L317.6 674.9L318.5 672.1L267.2 573.6Z",
  "circuito": "M439.0 486.7L444.2 439.0L461.6 450.3L464.3 449.6L467.3 421.3L465.7 419.0L475.6 393.2L506.8 396.0L508.9 390.0L517.4 391.4L525.0 386.4L548.0 386.6L549.5 384.3L548.1 380.9L551.4 377.5L554.1 382.3L557.9 382.5L558.8 375.8L564.9 374.9L568.3 389.8L582.7 400.8L585.2 399.1L587.3 380.8L636.5 387.8L633.7 400.9L635.6 403.4L654.4 389.7L671.5 402.9L660.2 412.0L657.8 417.6L662.2 424.5L659.6 428.9L666.6 438.6L661.2 440.7L661.6 447.4L664.9 449.1L664.8 452.3L655.9 452.8L653.9 448.5L643.9 447.4L641.3 455.8L677.0 474.5L679.5 480.8L678.0 511.4L686.7 513.6L688.0 535.3L676.5 538.2L672.0 611.5L626.7 613.6L624.8 617.5L606.7 620.0L482.4 621.4L478.8 625.5L459.7 620.2L458.7 614.7L452.1 613.6L451.4 585.5L467.5 574.3L480.2 561.3L486.5 550.2L491.3 531.4L489.1 529.4L475.4 532.4L483.8 525.3L483.1 516.0L459.0 519.9L464.3 511.0L451.8 501.6L455.0 494.2L446.3 488.1L439.0 486.7Z",
  "paradas": {
   "centro_c67": [
    557.5,
    520.2
   ],
   "zoologico_centenario": [
    495.6,
    495.0
   ],
   "hospital_ohoran": [
    493.1,
    470.4
   ],
   "upp": [
    458.1,
    447.3
   ],
   "walmart_caucel": [
    370.9,
    389.6
   ],
   "campocielo": [
    501.7,
    144.3
   ],
   "uvm": [
    530.9,
    165.6
   ],
   "fi_uady": [
    499.5,
    181.0
   ],
   "colegio_montreal": [
    432.0,
    156.7
   ],
   "tecmilenio": [
    419.7,
    228.0
   ],
   "glorieta_santa_fe_norte": [
    344.2,
    282.5
   ],
   "sian_kaan_ii": [
    258.5,
    444.1
   ],
   "humanitas": [
    307.8,
    352.3
   ],
   "prepa10": [
    215.5,
    378.2
   ],
   "enes": [
    149.7,
    426.6
   ],
   "upy": [
    139.9,
    424.5
   ],
   "atlantida": [
    442.5,
    436.9
   ],
   "bodega_aurrera_caucel": [
    283.0,
    390.4
   ],
   "plaza_santa_monica": [
    488.0,
    145.9
   ],
   "san_antonio_ool_x19": [
    388.7,
    179.6
   ]
  },
  "paradas_sin_coordenadas": [],
  "trazos": {
   "R-92|centro_c67|zoologico_centenario": "557.5,520.2 558.2,520.0 558.7,517.4 559.4,513.2 559.0,513.1 549.3,510.9 544.9,510.0 540.3,509.0 534.9,507.9 529.3,506.9 524.2,505.9 521.6,505.3 519.3,504.9 518.7,504.9 516.6,504.7 515.6,504.6 514.6,504.7 513.7,504.8 509.7,505.8 505.0,507.0 501.8,507.7 500.0,507.9 495.3,508.3 494.0,508.4 494.5,504.1 495.6,495.0",
   "R-92|zoologico_centenario|hospital_ohoran": "495.6,495.0 495.7,491.4 496.0,488.6 497.6,473.6 496.9,473.2 493.1,470.4",
   "R-92|hospital_ohoran|upp": "493.1,470.4 486.3,466.1 485.2,465.3 476.7,459.7 464.6,451.8 458.1,447.3",
   "R-92|upp|atlantida": "458.1,447.3 454.0,444.9 452.9,444.1 444.2,438.4 442.5,436.9",
   "R-92|atlantida|walmart_caucel": "442.5,436.9 438.0,434.2 435.6,432.7 434.7,432.1 434.0,431.7 429.3,428.6 411.4,416.8 399.3,408.8 396.5,406.9 395.8,406.4 390.5,402.9 388.8,401.6 380.8,396.5 378.4,394.8 377.3,393.4 377.3,393.1 377.2,392.7 376.9,392.3 376.5,392.0 376.1,391.8 375.5,391.8 375.0,391.9 374.3,391.9 373.7,391.8 373.1,391.5 371.7,390.5 371.3,390.0 370.9,389.6",
   "R-92|walmart_caucel|humanitas": "370.9,389.6 370.0,389.2 369.6,389.1 345.0,372.5 344.6,372.1 343.9,371.5 343.2,370.9 343.1,370.7 342.9,370.6 342.3,370.5 341.8,370.3 341.4,370.1 332.6,364.1 329.4,362.0 328.3,361.2 328.1,360.9 327.5,360.1 327.4,359.9 327.3,359.7 327.1,359.6 326.9,359.5 326.7,359.4 326.5,359.4 326.3,359.4 325.6,359.2 324.6,358.7 319.0,355.0 313.3,351.1 313.1,350.9 312.8,350.4 312.7,350.0 312.7,349.5 312.5,349.0 312.4,348.6 312.1,348.3 311.8,348.0 311.4,347.8 311.0,347.7 310.6,347.6 310.2,347.7 309.6,347.9 309.3,348.1 309.0,348.4 308.7,348.7 308.6,349.0 308.5,349.4 308.4,349.9 308.5,350.2 308.6,350.6 308.8,350.9 307.8,352.3",
   "R-92|humanitas|bodega_aurrera_caucel": "307.8,352.3 288.7,389.3 288.1,390.7 287.7,390.8 287.5,390.9 287.1,391.3 283.0,390.4",
   "R-92|bodega_aurrera_caucel|prepa10": "283.0,390.4 241.3,383.1 241.1,382.9 240.9,382.7 240.5,382.6 240.3,382.6 240.0,382.6 239.8,382.8 239.6,383.0 234.3,381.9 215.5,378.2",
   "R-92|prepa10|enes": "215.5,378.2 207.6,377.0 208.3,373.0 209.0,369.4 205.0,368.7 185.6,359.8 182.1,367.4 182.0,367.9 181.4,372.0 181.2,372.0 181.0,372.1 180.8,372.3 180.6,372.5 180.6,372.8 180.5,373.0 180.6,373.3 180.7,373.5 180.9,373.7 180.0,379.3 180.1,384.8 180.6,397.6 180.6,397.9 180.5,398.3 180.1,399.0 180.0,399.2 179.9,399.4 179.8,399.8 179.8,400.1 179.8,400.4 180.0,400.7 180.2,400.9 180.4,401.1 180.6,401.6 180.8,402.1 180.9,402.9 181.6,422.5 181.5,423.1 181.3,423.5 181.0,424.2 180.8,424.7 180.8,424.8 180.6,425.0 180.5,425.3 179.9,425.6 178.8,426.5 178.1,426.9 177.6,427.1 176.7,427.4 175.7,427.6 149.7,426.6",
   "R-92|enes|upy": "149.7,426.6 143.6,427.0 142.9,426.9 142.7,426.7 142.6,426.2 142.4,426.1 140.2,425.1 139.9,424.5",
   "R-805|campocielo|uvm": "501.7,144.3 503.2,143.7 511.8,142.4 513.4,142.0 516.0,141.8 526.4,140.1 527.0,143.8 527.7,147.9 528.9,154.8 529.5,157.3 530.1,159.1 530.9,165.6",
   "R-805|uvm|fi_uady": "530.9,165.6 532.2,171.8 532.8,175.5 532.3,177.2 530.0,180.2 527.4,183.4 526.7,184.0 526.1,184.4 525.4,184.6 524.2,184.7 522.8,184.8 519.0,185.2 515.3,185.7 510.2,186.2 500.8,187.5 500.0,184.3 499.8,183.7 499.5,181.0",
   "R-805|fi_uady|colegio_montreal": "499.5,181.0 498.4,177.6 491.2,148.6 491.0,147.7 491.0,146.9 491.0,146.3 491.2,145.7 490.5,145.8 490.1,145.7 484.7,146.5 479.7,147.3 479.2,147.3 478.5,147.2 478.3,147.1 478.2,147.1 478.0,147.1 477.8,147.3 477.5,147.5 477.1,147.6 476.8,147.6 473.7,148.3 470.1,148.9 469.9,149.0 469.1,149.3 465.3,150.0 462.0,150.7 461.5,150.8 457.8,151.7 454.3,152.3 454.0,152.4 442.5,154.8 438.4,155.5 434.9,156.1 432.0,156.7",
   "R-805|colegio_montreal|tecmilenio": "432.0,156.7 410.4,163.8 400.4,167.0 393.6,169.3 388.4,170.8 387.2,171.1 386.8,171.1 386.6,171.1 386.3,171.1 386.1,171.3 386.0,171.5 386.0,171.6 386.1,171.8 386.2,172.0 386.3,172.0 386.5,172.1 387.0,173.2 387.9,175.7 388.9,178.8 390.5,184.0 391.3,185.9 393.2,188.9 409.4,212.2 412.3,216.4 414.5,219.4 417.4,223.7 418.8,225.8 419.2,226.4 419.4,227.1 419.7,228.0",
   "R-805|plaza_santa_monica|san_antonio_ool_x19": "488.0,145.9 484.7,146.5 479.7,147.3 479.2,147.3 478.5,147.2 478.3,147.1 478.2,147.1 478.0,147.1 477.8,147.3 477.5,147.5 477.1,147.6 476.8,147.6 473.7,148.3 470.1,148.9 469.9,149.0 469.1,149.3 465.3,150.0 462.0,150.7 461.5,150.8 457.8,151.7 454.3,152.3 454.0,152.4 442.5,154.8 438.4,155.5 434.9,156.1 432.0,156.7 410.4,163.8 400.4,167.0 393.6,169.3 388.4,170.8 387.2,171.1 386.8,171.1 386.6,171.1 386.3,171.1 386.2,171.2 386.0,171.4 386.0,171.6 386.0,171.7 386.1,171.8 386.2,172.0 386.3,172.0 386.5,172.1 387.0,173.2 387.9,175.7 388.7,179.6",
   "R-805|san_antonio_ool_x19|tecmilenio": "388.7,179.6 390.5,184.0 391.2,185.7 393.2,188.9 409.4,212.2 412.3,216.4 414.5,219.4 417.4,223.7 418.8,225.8 419.2,226.4 419.4,227.1 419.7,228.0",
   "R-805|tecmilenio|glorieta_santa_fe_norte": "419.7,228.0 420.6,228.8 420.6,228.9 419.7,228.7 412.2,227.1 408.4,226.5 404.5,225.7 393.8,223.4 393.7,223.1 393.6,222.8 393.3,222.6 393.0,222.4 392.7,222.4 392.4,222.4 392.1,222.6 391.8,222.8 391.7,223.1 377.3,220.3 344.2,282.5",
   "R-805|glorieta_santa_fe_norte|humanitas": "344.2,282.5 342.8,285.9 342.5,286.3 342.2,286.5 342.0,286.7 341.9,286.9 341.8,287.1 341.8,287.4 341.7,287.6 341.8,287.9 327.6,315.0 310.8,347.0 310.7,347.3 310.5,347.5 310.2,347.7 309.6,347.9 309.3,348.1 309.0,348.4 308.7,348.7 308.6,349.0 308.5,349.4 308.4,349.9 308.5,350.2 308.6,350.5 308.8,350.9 307.8,352.3",
   "R-805|humanitas|bodega_aurrera_caucel": "307.8,352.3 288.7,389.3 288.1,390.7 287.7,390.8 287.5,390.9 287.1,391.3 283.0,390.4",
   "R-805|bodega_aurrera_caucel|prepa10": "283.0,390.4 241.3,383.1 241.1,382.9 240.9,382.7 240.5,382.6 240.3,382.6 240.0,382.6 239.8,382.8 239.6,383.0 234.3,381.9 215.5,378.2",
   "R-805|prepa10|upy": "215.5,378.2 212.9,378.0 211.7,384.8 211.5,386.0 211.3,386.4 208.7,390.2 204.2,396.4 204.0,396.4 203.7,396.4 203.5,396.5 203.4,396.7 203.3,396.9 203.2,397.1 203.3,397.3 203.4,397.5 202.9,398.1 202.2,398.7 201.8,398.8 201.4,398.9 183.7,399.6 183.1,399.6 182.8,399.5 182.2,399.2 181.9,399.0 181.6,398.8 181.2,398.7 180.8,398.7 180.5,398.8 180.1,399.0 180.0,399.2 179.9,399.4 179.8,399.8 179.8,400.1 179.8,400.4 180.0,400.7 180.2,400.9 180.4,401.1 180.6,401.6 180.8,402.1 180.9,402.9 181.6,422.5 181.5,423.1 181.3,423.5 181.0,424.2 180.8,424.7 180.8,424.8 180.6,425.0 180.5,425.3 179.9,425.6 178.8,426.5 178.1,426.9 177.6,427.1 176.7,427.4 175.7,427.6 143.6,427.0 142.9,426.9 142.7,426.7 142.6,426.2 142.4,426.1 140.2,425.1 139.9,424.5",
   "R-805|prepa10|sian_kaan_ii": "215.5,378.2 212.9,378.0 211.7,385.2 217.0,389.1 231.3,399.6 234.5,402.0 237.0,403.9 239.0,405.3 256.7,418.3 256.7,418.4 256.7,418.5 256.0,422.6 256.0,423.0 256.1,423.3 256.2,423.6 256.5,424.1 259.7,427.5 262.2,429.4 264.2,429.8 265.8,430.2 267.1,430.9 266.6,431.8 264.9,434.9 264.4,435.0 264.2,435.1 263.8,435.5 263.5,435.9 263.3,436.4 263.3,436.9 263.4,437.4 263.6,437.7 263.4,438.1 261.5,441.6 261.2,442.0 258.5,444.1",
   "R-805|sian_kaan_ii|enes": "258.5,444.1 256.2,446.8 257.6,448.1 262.6,443.3 263.1,442.8 263.9,441.3 265.3,438.5 265.7,438.4 266.0,438.3 266.2,438.1 266.4,437.9 266.6,437.7 266.7,437.5 266.8,437.2 266.9,436.9 266.9,436.6 266.9,436.4 266.8,436.1 266.6,435.7 267.8,433.9 269.1,431.4 266.0,429.7 262.3,429.0 260.0,427.1 256.8,423.8 256.7,423.6 256.5,423.2 256.4,422.9 256.4,422.7 257.1,418.6 257.2,418.5 257.3,418.4 257.3,418.3 257.3,418.2 257.2,418.1 257.1,418.0 257.0,418.0 256.9,418.0 256.7,418.1 256.7,418.3 239.0,405.3 237.0,403.9 234.5,402.0 231.3,399.6 217.0,389.1 211.7,385.2 211.5,386.0 211.3,386.4 208.7,390.2 204.2,396.4 204.0,396.4 203.7,396.4 203.5,396.5 203.4,396.7 203.3,396.9 203.2,397.1 203.3,397.3 203.4,397.5 202.9,398.1 202.2,398.7 201.8,398.8 201.4,398.9 183.7,399.6 183.1,399.6 182.8,399.5 182.2,399.2 181.9,399.0 181.6,398.8 181.2,398.7 180.8,398.7 180.5,398.8 180.1,399.0 180.0,399.2 179.9,399.4 179.8,399.8 179.8,400.1 179.8,400.4 180.0,400.7 180.2,400.9 180.4,401.1 180.6,401.6 180.8,402.1 180.9,402.9 181.6,422.5 181.5,423.1 181.3,423.5 181.0,424.2 180.8,424.7 180.8,424.8 180.6,425.0 180.5,425.3 179.9,425.6 178.8,426.5 178.1,426.9 177.6,427.1 176.7,427.4 175.7,427.6 149.7,426.6",
   "R-805|enes|upy": "149.7,426.6 143.6,427.0 142.9,426.9 142.7,426.7 142.6,426.2 142.4,426.1 140.2,425.1 139.9,424.5"
  },
  "unidades_por_km": 35.526,
  "escala_km": 2
 },
 "qr_svg": "<svg viewBox=\"0 0 37 37\" class=\"segno\"><path fill=\"#fff\" d=\"M0 0h37v37h-37z\"/><path class=\"qrline\" stroke=\"#1c1a22\" d=\"M2 2.5h7m3 0h1m3 0h2m1 0h7m2 0h7m-33 1h1m5 0h1m1 0h1m2 0h4m3 0h1m1 0h2m1 0h1m2 0h1m5 0h1m-33 1h1m1 0h3m1 0h1m1 0h1m1 0h3m3 0h2m1 0h2m2 0h2m1 0h1m1 0h3m1 0h1m-33 1h1m1 0h3m1 0h1m2 0h2m1 0h1m1 0h2m6 0h3m1 0h1m1 0h3m1 0h1m-33 1h1m1 0h3m1 0h1m4 0h1m4 0h1m3 0h1m1 0h1m1 0h1m1 0h1m1 0h3m1 0h1m-33 1h1m5 0h1m2 0h1m1 0h1m1 0h1m5 0h1m1 0h2m1 0h1m1 0h1m5 0h1m-33 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-22 1h4m1 0h2m2 0h1m1 0h3m-24 1h3m1 0h2m2 0h1m4 0h8m8 0h2m-31 1h3m3 0h1m4 0h1m3 0h1m2 0h3m1 0h1m2 0h2m1 0h2m1 0h1m-33 1h2m1 0h1m1 0h3m3 0h3m3 0h1m4 0h3m1 0h4m1 0h2m-32 1h1m1 0h1m1 0h1m1 0h1m2 0h2m2 0h2m2 0h2m5 0h3m1 0h1m1 0h2m-33 1h1m2 0h1m1 0h2m1 0h2m1 0h1m2 0h1m3 0h2m5 0h1m2 0h2m1 0h2m-32 1h2m9 0h1m1 0h1m1 0h3m1 0h2m2 0h1m2 0h1m1 0h3m-31 1h1m1 0h1m1 0h3m1 0h1m1 0h3m1 0h1m1 0h1m1 0h3m2 0h1m1 0h4m-30 1h1m1 0h3m2 0h5m1 0h4m1 0h5m2 0h2m2 0h2m-31 1h2m3 0h3m5 0h1m3 0h6m2 0h2m1 0h3m-29 1h1m1 0h1m3 0h3m2 0h1m2 0h3m1 0h2m1 0h2m1 0h1m1 0h2m1 0h2m-30 1h1m1 0h5m5 0h2m3 0h3m3 0h3m1 0h1m-31 1h2m1 0h3m1 0h1m1 0h1m2 0h1m1 0h3m2 0h1m2 0h5m1 0h1m-29 1h2m2 0h1m1 0h1m6 0h1m1 0h3m1 0h1m1 0h1m1 0h1m5 0h3m-32 1h3m2 0h1m1 0h1m4 0h4m2 0h2m1 0h4m1 0h1m2 0h1m2 0h1m-30 1h1m2 0h4m5 0h4m1 0h2m1 0h2m1 0h2m2 0h3m-32 1h1m1 0h1m1 0h1m1 0h1m1 0h4m2 0h2m8 0h3m4 0h1m-33 1h1m1 0h1m1 0h4m2 0h1m1 0h2m1 0h2m1 0h1m3 0h1m1 0h5m3 0h1m-25 1h3m2 0h2m2 0h3m3 0h2m3 0h2m-30 1h7m4 0h2m1 0h2m1 0h1m1 0h1m1 0h1m1 0h2m1 0h1m1 0h1m-29 1h1m5 0h1m1 0h3m2 0h1m1 0h2m2 0h6m3 0h4m-32 1h1m1 0h3m1 0h1m2 0h2m1 0h1m1 0h1m3 0h11m1 0h3m-33 1h1m1 0h3m1 0h1m1 0h1m1 0h2m1 0h1m2 0h2m2 0h1m1 0h3m2 0h1m1 0h4m-33 1h1m1 0h3m1 0h1m1 0h1m3 0h2m1 0h1m1 0h1m2 0h2m1 0h1m2 0h2m1 0h1m-30 1h1m5 0h1m1 0h4m2 0h2m1 0h1m4 0h7m3 0h1m-33 1h7m3 0h2m4 0h1m1 0h2m1 0h3m1 0h1m2 0h1m1 0h1\"/></svg>",
 "faltan": []
};
