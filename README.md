# Pasaporte de IA

Curso familiar de inteligencia artificial en seis clases, para chicos de 10 y 15 años.
Cada clase tiene un video introductorio, una página interactiva con misiones y una guía para quien la dicta.

**Ver el curso:** https://jp1309.github.io/pasaporte-ia/

| Clase | Tema | Estado |
|---|---|---|
| 1 | Máquinas que calculan: de los ábacos a 2022 | Lista |
| 2 | ¿Qué es la IA? Máquinas que aprenden | Lista (página, guía y video) |
| 3 | ¿Cómo «piensa» ChatGPT? | Lista (página, guía y video) |
| 4 | IA que crea: imágenes, voz y música | Lista (página, guía y video) |
| 5 | La IA como superpoder | Lista (página, guía y video) |
| 6 | La IA en acción: la gira de Bit y tu propio juego | Página y guía listas; video en preparación |

## Estructura

- `index.html`: portada con las seis puertas y el pasaporte de sellos.
- `clase-N.html`: página interactiva de cada clase.
- `guia-docente-clase-N.md`: guion paso a paso para el profesor.
- `videos/`: videos introductorios.
- `comun/`: estilos y lógica compartida: `pasaporte.js` (misiones y sellos, guardados en el navegador) y `clase.js` (diccionario, chips de misiones y sello).

Funciona sin librerías externas. La tarjeta de la línea del tiempo usa la API HTML-in-Canvas
de Chrome o Edge 157 o superior; en otros navegadores se muestra como HTML normal.
