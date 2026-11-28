# Decisiones de diseño

## Concepto: la pared de las 7:00

El contenido es tiempo contra una hora límite, así que el elemento principal es una pared vertical gruesa en la hora de entrada. Todas las barras terminan en esa pared y crecen hacia atrás: cuanto más larga la barra, más temprano empieza el trayecto. El trayecto se mide en minutos, no en kilómetros.

- **Portada:** una escalera con las diez combinaciones zona–corredor, ordenadas por Tg, contra la misma pared. Se lee de un vistazo qué zonas viven más lejos en tiempo, y cada barra lleva a su zona.
- **Tarjeta de zona:** la misma escala horizontal (de 5:00 a 7:00) con dos tramos: acceso (rayado, porque incluye caminata y espera) y trayecto en la ruta (color de la ruta). La hora de referencia queda abajo, en un recuadro discontinuo con el rótulo «Horario programado, no garantía» y el MAE del modelo. Tg es la cifra grande; la hora es secundaria.
- **Mapa:** geográfico. Las zonas son la unión real de sus códigos postales, las paradas vienen del GTFS de la ATY y las rutas siguen las calles (OSRM sobre OpenStreetMap). En el tronco compartido, la R-805 se dibuja más gruesa debajo de la R-92 para que se vean las dos. En los mapas chicos del cálculo solo se rotulan cinco paradas para no tapar el recorrido.

## Identidad

- Morado `#511487` y dorado `#DA9F34`, muestreados del logo de la UPY. La R-92 va en morado y la R-805 en dorado, como en el póster.
- Títulos en Charis SIL, derivada de Bitstream Charter (la Charter de los documentos del equipo), empaquetada en local. Texto en Source Sans 3 y cifras en IBM Plex Mono, con números tabulares para que las columnas no bailen al animarse.
- Fondo papel cálido (`#FAF7F0`): se proyecta mejor que un fondo oscuro en un salón iluminado. La sección de Límites invierte a tinta oscura para que tenga peso visual.
- El dorado no se usa para texto sobre papel (contraste bajo); el texto dorado usa `#7D5200`.

## Accesibilidad y uso

- Nada se codifica solo por color: la R-92 tiene paradas circulares y la R-805 cuadradas; los tramos sin tiempo son discontinuos y tienen leyenda.
- El mapa se opera con teclado (Tab y Enter sobre cada zona) y cada selección se anuncia por `aria-live`.
- En celular, la lista de zonas se vuelve una fila deslizable para que la tarjeta quede a la vista, y el mapa se desplaza de lado en vez de encogerse hasta ser ilegible.
- `prefers-reduced-motion` desactiva animaciones y conteos.

## Modos

- `?lang=en` o el botón cambia el idioma sin guardar nada en el navegador.
- `#z06` abre una zona (para el QR y para compartir).
- `?modo=presentacion` o la tecla P: secciones a pantalla completa, flechas y espacio para avanzar.
- `?modo=stand`: tras 25 s sin tocar, recorre las zonas cada 6 s y se detiene al primer toque. Se activa solo con el parámetro para no tomar el control del celular de un visitante.

## Por qué no hay hora de salida recomendada

La validación (R-GA-04) dio una cobertura de 68.3 % frente al 95 % esperado. La página lo dice en la sección de cálculo y solo muestra «7:00 − Tg» como referencia del horario programado.
