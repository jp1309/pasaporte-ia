# Guía para el profesor · Clase 1: Máquinas que calculan

**Duración:** 60 minutos · **Alumnos:** 10 años (🧭 Explorador) y 15 años (🔬 Investigador)
**Página:** `clases-ia/clase-1.html` (abrir en Chrome)

## Objetivos

Al terminar la clase, los chicos podrán:

1. Explicar que una computadora es una máquina que **sigue instrucciones** y trabaja con **1 y 0**.
2. Nombrar cinco o seis momentos clave entre el ábaco y ChatGPT, y ordenarlos.
3. Decir qué podía hacer la IA **antes** del 30 de noviembre de 2022 y qué no.
4. 🔬 Explicar las tres causas del despegue de la IA: **datos, chips e ideas**.

## Antes de la clase (10 minutos)

- Abre `index.html` en Chrome, entra a la clase 1 y deja la pestaña lista.
- Si los dos usan **una sola computadora**, deja el nivel en 🧭 Explorador y cambia a 🔬 Investigador en los momentos marcados. Si usan **dos computadoras**, cada uno elige su nivel.
- Ten papel y lápices a mano para el ejercicio de binario con los dedos.
- Si quieres empezar de cero, usa «Borrar mi progreso» en la portada.

## Guion minuto a minuto

### 0:00 – 0:05 · Video de introducción

Antes del video, una pregunta rápida:

> **Di:** «¿Qué es una computadora? Cada uno diga una palabra.» Anota las respuestas; al final de la clase volverán a ellas.

Luego pon el video (Paso 1, 5 minutos). Bit, un robot pequeño, viaja hacia atrás en el tiempo para conocer a sus «antepasados», y cada época se dibuja con la tecnología de su tiempo. Al terminar:

> **Di:** «¿Cuál de los antepasados de Bit te pareció más raro?»

### 0:05 – 0:15 · Explicación: el viaje en el tiempo (Paso 2)

Recorre la línea del tiempo tocando los años. No hace falta leer todas las tarjetas; detente en estas:

| Tarjeta | Qué decir |
|---|---|
| 🧮 Ábaco | «Las personas siempre han necesitado ayuda para contar. El ábaco no piensa: tú haces el trabajo.» |
| 👩‍💻 Ada Lovelace | «Fue la primera en escribir instrucciones para una máquina. Eso es programar.» |
| 🏭 ENIAC | «Pesaba como cuatro elefantes. ¿Cabría en esta sala?» |
| 🔌 Transistor | «Un interruptor diminuto: encendido o apagado, 1 o 0. Todo lo digital está hecho de esto.» |
| 🚀 Apollo 11 | «Llegaron a la Luna con menos memoria que una foto de tu celular.» (Gancho para la misión 3.) |
| ♟️ Deep Blue | «Ganó al ajedrez, pero solo sabía jugar ajedrez.» |
| 💬 ChatGPT | «Aquí cambia todo. Pero eso es para la clase 3.» |

> **Truco:** pídeles que seleccionen con el mouse una frase de la tarjeta y la copien. Así ven que es texto real, aunque esté dibujado en un canvas.

### 0:15 – 0:40 · Misiones (25 minutos)

**Misión 1 · Ordena la historia (7 min).** Que lo intenten sin ayuda y revisen. Las tarjetas rojas están fuera de lugar.
- 🔬 La versión Investigador suma cuatro tarjetas. La trampa: ENIAC (1946) va **antes** que el transistor (1947), y Turing (1936) va antes que los dos.

**Misión 2 · Habla en binario (8 min).** Antes de la pantalla, hagan esto con las manos:

> **Di:** «Cada dedo es un foco. Dedo levantado = 1, dedo bajado = 0. El meñique vale 1, el anular 2, el del medio 4, el índice 8 y el pulgar 16. ¿Cómo muestro el 5?» (Respuesta: el del medio y el meñique, 4 + 1.)

Luego hagan las metas en la página.
- 🧭 Metas: 5 = `00101`, 12 = `01100`, 26 = `11010`.
- 🔬 Metas: 42 = `00101010`, 100 = `01100100`, 255 = `11111111`.
- Pregunta para el de 15: «¿Por qué el máximo con 8 focos es 255?» (Porque 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255, o sea 2⁸ − 1.)
- Que escriban su nombre en binario. 🔬 En ASCII, la A mayúscula es 65 = `01000001`.

**Misión 3 · Apollo contra tu celular (4 min).** Que discutan entre los dos antes de elegir una respuesta. La correcta es «unos 2 millones de veces».
- 🧭 La imagen del arroz: un grano contra más de 50 kilos.
- 🔬 Que hagan la división en una calculadora: 8 GB ÷ 4 KB = 2.097.152.

**Misión 4 · ¿Podía hacerlo la IA? (6 min).** Antes, lee en voz alta la tarjeta «Era una IA especialista» (Paso 3).

| # | Frase | Respuesta |
|---|---|---|
| 1 | Desbloqueo con la cara | Sí |
| 2 | Recomendar videos | Sí |
| 3 | Ganar al Go | Sí (2016) |
| 4 | Traducir | Sí |
| 5 | Conversar sobre cualquier tema | **No** |
| 6 | Escribir un cuento desde una app gratuita | **No** (en la práctica) |
| 7 | Crear una imagen desde una frase | Sí, pero solo desde 2022 |
| 8 | Taxi sin conductor | Sí, en muy pocos lugares |

> **Idea que deben llevarse:** antes de ChatGPT había mucha IA, pero cada una sabía hacer **una sola cosa**.

### 0:40 – 0:50 · Conversemos (Paso 4)

Usa las preguntas de la página. Respuestas orientativas:

- **¿Deep Blue era inteligente?** No hay una respuesta única. Era muy bueno en una tarea, pero no entendía lo que hacía ni podía hacer otra cosa. Abre la puerta a la clase 2: ¿qué significa que una máquina «aprenda»?
- **🔬 ¿Por qué la IA despegó después de 2012?** Por las tres causas de la tarjeta: muchos **datos** (internet y celulares), **chips** potentes (tarjetas gráficas) e **ideas** nuevas (redes neuronales profundas y el Transformer).
- Vuelve a la lista de palabras del inicio: «¿Cambiarían alguna?»

### 0:50 – 0:55 · Reto de la semana (Paso 5)

Lee el reto de cada nivel. Fijen el día de la entrevista con el abuelo o el adulto mayor.

**Respuesta del desafío de Moore (🔬):** 2.300 × 2ⁿ > 10.000.000.000 exige 2ⁿ > 4.347.826. Con n = 22 se llega a 4.194.304, que no alcanza; con n = **23**, a 8.388.608, que sí. Son 23 duplicaciones × 2 años = 46 años → **1971 + 46 = 2017**. (En la realidad, los chips más grandes superaron esa cifra por esos años.)

### 0:55 – 1:00 · Cierre y sello

- Con las cuatro misiones logradas se activa el botón **«Sellar mi pasaporte»**. Que cada uno lo pulse.
- **Adelanto de la clase 2:** «Hoy vimos máquinas que siguen instrucciones. La próxima vez veremos máquinas que **aprenden** con ejemplos, y ustedes van a entrenar una.»

## Preguntas que pueden hacer

- **¿Qué es un KB, un MB y un GB?** Medidas de memoria. Un KB son unos mil bytes, un MB son unos mil KB y un GB son unos mil MB. Un byte alcanza para guardar una letra.
- **¿Las computadoras piensan?** Siguen instrucciones muy rápido. Lo que llamamos IA son programas que aprenden patrones de muchos ejemplos. La pregunta de si eso es «pensar» sigue abierta; Turing ya se la hacía en 1950.
- **¿Por qué ChatGPT apareció justo en 2022?** Porque se juntaron las tres causas: datos, chips e ideas. Lo verán en la clase 3.

## Notas

- Las cifras históricas están redondeadas, como el peso de ENIAC, la memoria del Apollo o los usuarios de ChatGPT, y se presentan como aproximadas.
- Si el navegador no admite HTML-in-Canvas, la tarjeta del viaje en el tiempo se ve como HTML normal y todo lo demás funciona igual.
