# Guía para el profesor · Clase 1: Máquinas que calculan

**Duración:** 60 minutos · **Alumnos:** 10 y 15 años, con el mismo contenido para los dos. Donde dice **«Si a alguno le cuesta»** hay una explicación más simple para acompañar al menor.
**Página:** https://jp1309.github.io/pasaporte-ia/clase-1.html (abrir en Chrome)

## Objetivos

Al terminar la clase, los chicos podrán:

1. Explicar que una computadora **recibe, procesa y entrega** información siguiendo un **programa**, y nombrar sus partes con la analogía de la cocina.
2. Escribir un programa corto (secuencia de instrucciones) y corregir un error (*bug*).
3. Contar en binario y explicar qué son un **bit**, un **byte** y las unidades **KB, MB, GB y TB**.
4. Nombrar cinco o seis momentos clave entre el ábaco y ChatGPT, y ordenarlos.
5. Decir qué podía hacer la IA **antes** del 30 de noviembre de 2022 y qué no.
6. Explicar las tres causas del despegue de la IA: **datos, chips e ideas**, y usar un bucle para ahorrar instrucciones.
7. Nombrar los programas de uso diario (procesador de texto, hoja de cálculo, presentaciones, navegador, correo) y decir en qué se diferencian de la IA: siguen reglas exactas, mientras que la IA responde a pedidos en palabras y puede variar o equivocarse.

## Antes de la clase (10 minutos)

- Abre la página en Chrome y deja la pestaña lista. Si quieres empezar de cero, usa «Borrar mi progreso» en la portada.
- Pueden trabajar en **una sola computadora** (turnándose el mouse) o en **dos**. El contenido es el mismo.
- Ten a mano: papel y lápices, y un celular con *Ajustes → Almacenamiento* para mostrar cuántos GB tiene.
- Revisa el **📖 Diccionario** al final de la página (enlace arriba a la derecha). Las palabras subrayadas con puntos abren su definición: úsalas cada vez que aparezca una palabra nueva. Cada definición tiene una parte sencilla y otra «Más a fondo».

## Plan de la hora

| Minuto | Actividad | En la página |
|---|---|---|
| 0:00 | Pregunta de entrada | — |
| 0:02 | Video de Bit | Paso 1 |
| 0:07 | Viaje en el tiempo | Paso 2 |
| 0:12 | Ordena la historia | Misión 1 |
| 0:16 | Una computadora es como una cocina | Paso 3 |
| 0:20 | Programa a Bit | Misión 2 |
| 0:26 | Habla en binario | Misión 3 |
| 0:33 | Bits, bytes, KB, MB y GB | Paso 4 |
| 0:37 | ¿Cuánto ocupa? | Misión 4 |
| 0:40 | Apollo contra tu celular | Misión 5 |
| 0:43 | Los programas de todos los días y la IA | Paso 5 |
| 0:46 | ¿Qué herramienta usarías? | Misión 6 |
| 0:50 | La IA antes de ChatGPT | Paso 6 |
| 0:52 | ¿Podía hacerlo la IA? | Misión 7 |
| 0:55 | Conversemos | Paso 7 |
| 0:58 | Reto de la semana y sello | Paso 8 |

Si van atrasados, acorta el viaje en el tiempo (solo las tarjetas de la tabla) y Conversemos (una pregunta). **No recortes** el binario ni los bytes: son la base de la clase 3.

## Guion minuto a minuto

### 0:00 – 0:07 · Pregunta de entrada y video

> **Di:** «¿Qué es una computadora? Cada uno diga una palabra.» Anota las respuestas; al final volverán a ellas.

Pon el video (Paso 1, 5 minutos). Bit, un robot pequeño, viaja hacia atrás en el tiempo para conocer a sus «antepasados», y cada época se dibuja con la tecnología de su tiempo. Al terminar:

> **Di:** «¿Cuál de los antepasados de Bit te pareció más raro?»

### 0:07 – 0:12 · Viaje en el tiempo (Paso 2)

No hace falta leer todas las tarjetas; detente en estas y toca las palabras subrayadas cuando aparezcan:

| Tarjeta | Qué decir |
|---|---|
| 🧮 Ábaco | «Las personas siempre han necesitado ayuda para contar. El ábaco no piensa: tú haces el trabajo.» |
| 👩‍💻 Ada Lovelace | «Fue la primera en escribir un programa: instrucciones para una máquina.» |
| 🏭 ENIAC | «Pesaba como cuatro elefantes. Sus interruptores eran válvulas, como focos que se quemaban.» |
| 🔌 Transistor | «Un interruptor diminuto: encendido o apagado, 1 o 0. Todo lo digital está hecho de esto.» |
| 🚀 Apollo 11 | «Llegaron a la Luna con una memoria más pequeña que una foto de tu celular.» (Gancho para la misión 5.) |
| ♟️ Deep Blue | «Ganó al ajedrez, pero solo sabía jugar ajedrez.» |
| 💬 ChatGPT | «Aquí cambia todo. Pero eso es para la clase 3.» |

### 0:12 – 0:16 · Misión 1 · Ordena la historia

Que lo intenten sin ayuda y revisen. Las tarjetas rojas están fuera de lugar.
- Son doce tarjetas. La trampa: ENIAC (1946) va **antes** que el transistor (1947), y Turing (1936) va antes que los dos.

### 0:16 – 0:20 · Una computadora es como una cocina (Paso 3)

Lee las cinco tarjetas en voz alta y pide que señalen cada parte en un aparato real (celular o computadora):

| Parte | Cocina | Ejemplo real |
|---|---|---|
| Entrada | Los ingredientes | teclado, cámara, micrófono, pantalla táctil |
| Procesador | El cocinero | el chip principal |
| Memoria RAM | La mesa de trabajo | se borra al apagar |
| Almacenamiento | La despensa | fotos, apps y juegos guardados |
| Salida | El plato servido | pantalla, parlantes |

> **Di:** «El cocinero no inventa: sigue la receta. La receta es el **programa**. Ahora ustedes van a escribir uno.»

Pregunta rápida (respuesta en la página): el celular se pone lento con veinte apps abiertas porque **la mesa (RAM) se llena**.

### 0:20 – 0:26 · Misión 2 · Programa a Bit

Bit debe llegar a la batería sin chocar con las rocas. Arman la lista de flechas y presionan ▶️.
- **Deja que se equivoquen.** Cuando Bit choque, aparece la palabra *bug*. Pregunta: «¿De quién es el error, de Bit o del programa?» (Del programa: Bit hace exactamente lo que se le dice.)
- Son cuatro tableros, cada uno con un **límite de bloques**. El primero (5 × 5, hasta 10 bloques) es de calentamiento y se resuelve con flechas sueltas.
- Los otros tres (6 × 6, límites de 6, 7 y 10) no se resuelven sin el botón **×3**: es la idea de **bucle**. Pista si se traban: «¿Hay tramos donde vas tres veces seguidas en la misma dirección?»
- Cuenta la historia del primer *bug* (la polilla de 1947, en el recuadro azul).

### 0:26 – 0:33 · Misión 3 · Habla en binario

Antes de la pantalla, hagan esto con las manos:

> **Di:** «Cada dedo es un foco. Dedo levantado = 1, dedo bajado = 0. El meñique vale 1, el anular 2, el del medio 4, el índice 8 y el pulgar 16. ¿Cómo muestro el 5?» (Respuesta: el del medio y el meñique, 4 + 1.)

Luego hagan las metas en la página.
- Metas: 42 = `00101010`, 100 = `01100100`, 255 = `11111111`. Truco: empezar por el foco más grande que quepa (42 → 32, quedan 10 → 8, quedan 2 → 2).
- **Si a alguno le cuesta:** antes de las metas, practiquen con números chicos usando solo los focos de la derecha: 5 = 4 + 1, 12 = 8 + 4.
- Pregunta: «¿Por qué el máximo con 8 focos es 255?» (Porque 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255, o sea 2⁸ − 1. Con el cero son 256 combinaciones.)
- Que escriban su nombre en binario. En ASCII, la A mayúscula es 65 = `01000001`.

> **Puente al paso siguiente:** «Cada foco es un **bit**. Para una letra usaste 8 focos: eso es un **byte**.»

### 0:33 – 0:37 · Bits, bytes, KB, MB y GB (Paso 4)

Es el tema que más cuesta. Hazlo despacio y con objetos concretos:

1. Pulsa **«Subir un peldaño»** una vez por vez. En cada peldaño, lee la frase y pregunta: «¿Qué cosa de tu vida ocupa más o menos esto?»
2. Explica el truco del **kilo**: kilogramo = mil gramos, kilómetro = mil metros, kilobyte = mil bytes. *Mega* = millón, *giga* = mil millones.
3. La escalera de memoria:

| Unidad | Equivale a | Ejemplo |
|---|---|---|
| 1 bit | un 0 o un 1 | un foco |
| 1 byte | 8 bits | una letra |
| 1 KB | ≈ 1.000 bytes | media página de texto |
| 1 MB | ≈ 1.000 KB | una foto (≈ 3 MB), una canción (≈ 4 MB) |
| 1 GB | ≈ 1.000 MB | ≈ 300 fotos; una película HD ≈ 4 GB |
| 1 TB | ≈ 1.000 GB | ≈ 250 películas |

4. En la calculadora, elige la capacidad del celular de la casa. Luego muestra un celular real en *Ajustes → Almacenamiento*: «¿Cuántos GB tiene? ¿Cuántos usa?»
- Explica por qué un disco de 1 TB aparece con 931 GB: el fabricante cuenta 1.000 y Windows 1.024 (2¹⁰).

### 0:37 – 0:40 · Misión 4 · ¿Cuánto ocupa?

Pueden equivocarse y volver a intentar: el botón rojo marca el error.

| Cosa | Unidad | Tamaño aproximado |
|---|---|---|
| La letra «A» | bytes | 1 byte |
| Una página de cuento | KB | ≈ 2 KB |
| Una foto del celular | MB | ≈ 3 MB |
| Una canción de 4 minutos | MB | ≈ 4 MB |
| Una película HD de 2 horas | GB | ≈ 4 GB |
| Un videojuego grande | GB | 50–100 GB |
| Un emoji | bytes | 4 bytes |
| El texto de Wikipedia en inglés | GB | decenas de GB, comprimido |

### 0:40 – 0:43 · Misión 5 · Apollo contra tu celular

Ahora sí entienden las unidades. Que discutan antes de elegir. La correcta es «unos 2 millones de veces».
- De KB a GB hay dos peldaños: × 1.000 × 1.000 = un millón; y 8 GB contra 4 KB es el doble de eso (la pista está en la página).
- **Si a alguno le cuesta:** si la memoria del Apollo fuera un grano de arroz, la del celular serían unos 2 millones de granos: más de 50 kilos de arroz.
- Que hagan la división en una calculadora: 8 GB ÷ 4 KB = 8 × 1.024³ ÷ (4 × 1.024) = 2.097.152.

### 0:43 – 0:46 · Los programas de todos los días y la IA (Paso 5)

> **Di:** «¿Qué programas han usado esta semana en la compu o el celular?» Que digan dos o tres y búsquenlos en las tarjetas.

- Recorre las ocho tarjetas rápido. Detente en la **hoja de cálculo**: es la más útil en casi cualquier trabajo y la que menos conocen. Abre Excel o Google Sheets si lo tienes a mano y escribe `=2+3` en una celda.
- Lee la tabla **«¿En qué se diferencian de la IA?»** fila por fila. La idea central: un programa de siempre hace **exactamente** lo que le indicas, con reglas que escribió una persona; la IA recibe un pedido en palabras, **decide** cómo hacerlo y puede responder distinto cada vez o equivocarse.
- Hagan el experimento **«mismo pedido, dos máquinas»**: pulsen tres veces «Calcular otra vez» (siempre 42) y tres veces «Pedir otra vez» (cada vez un título distinto). Cambien un número de la hoja para ver que el total se actualiza solo.
- **Si a alguno le cuesta:** «Una calculadora es como una regla de medir: siempre da lo mismo. La IA es como pedirle ideas a un amigo: cada vez te dice algo distinto, y a veces se equivoca.»
- Nota sobre las marcas: Word, Excel y PowerPoint son de Microsoft; Docs, Sheets y Slides son los equivalentes gratuitos de Google. Hoy muchos traen asistentes de IA (Copilot, Gemini), pero las funciones de siempre siguen funcionando con reglas.

### 0:46 – 0:50 · Misión 6 · ¿Qué herramienta usarías?

Pueden equivocarse y volver a intentar. Respuestas:

| # | Tarea | Herramienta | Por qué |
|---|---|---|---|
| 1 | Carta para pedir una beca | Texto | Escribir y dar formato |
| 2 | Gastos de comida de la familia | Hoja de cálculo | Suma sola y se actualiza |
| 3 | Diapositivas sobre volcanes | Presentación | Exponer frente a la clase |
| 4 | Horario del museo este domingo | Navegador | La página oficial está al día; la IA podría inventar |
| 5 | Mandar la tarea con un archivo | Correo | Lleva adjuntos |
| 6 | Diez nombres para el equipo de fútbol | IA | Inventar ideas |
| 7 | Sumar ventas de 500 productos | Hoja de cálculo | Cuentas exactas; la IA puede fallar en cuentas largas |
| 8 | Explicar la fotosíntesis con un ejemplo de cocina | IA | Explicar con otras palabras (y revisar en el libro) |

> **Idea que deben llevarse:** la IA es una herramienta más de la caja. Es muy buena para ideas y explicaciones, y mala para datos exactos o actuales.

### 0:50 – 0:52 · La IA antes de ChatGPT (Paso 6)

Lee la tarjeta «Era una IA especialista». Toca las palabras **IA**, **red neuronal**, **tarjeta gráfica** y **Transformer** en el diccionario; se profundizan en las clases 2 y 3.

### 0:52 – 0:55 · Misión 7 · ¿Podía hacerlo la IA?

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

### 0:55 – 0:58 · Conversemos (Paso 7)

Elige dos preguntas de la página. Respuestas orientativas:

- **¿Deep Blue era inteligente?** No hay una respuesta única. Era muy bueno en una tarea, pero no entendía lo que hacía ni podía hacer otra cosa. Abre la puerta a la clase 2: ¿qué significa que una máquina «aprenda»?
- **¿De quién era el error cuando Bit chocó?** Del programa. Bit (como toda computadora) obedece al pie de la letra. En la clase 2 verán máquinas que, en vez de recibir todas las instrucciones, **aprenden de ejemplos**.
- **¿Por qué la IA despegó después de 2012?** Por las tres causas: muchos **datos** (internet y celulares), **chips** potentes (tarjetas gráficas) e **ideas** nuevas (redes neuronales profundas y el Transformer).
- Vuelve a las palabras del inicio: «¿Cambiarían alguna?»

### 0:58 – 1:00 · Reto de la semana y sello (Paso 8)

- Lee el reto y fijen el día de la entrevista con el abuelo o el adulto mayor. Incluye además un desafío con *Ajustes → Almacenamiento*.
- Con las **siete** misiones logradas se activa **«Sellar mi pasaporte»**. Que cada uno lo pulse.
- **Adelanto de la clase 2:** «Hoy vimos máquinas que siguen instrucciones. La próxima vez veremos máquinas que **aprenden** con ejemplos, y ustedes van a entrenar una.»

**Respuesta del desafío de Moore:** 2.300 × 2ⁿ > 10.000.000.000 exige 2ⁿ > 4.347.826. Con n = 22 se llega a 4.194.304, que no alcanza; con n = **23**, a 8.388.608, que sí. Son 23 duplicaciones × 2 años = 46 años → **1971 + 46 = 2017**. (En la realidad, los chips más grandes superaron esa cifra por esos años.)

**Desafío de bytes:** si el celular muestra, por ejemplo, 1.200 fotos que ocupan 4,2 GB, cada foto ocupa en promedio 4.200 MB ÷ 1.200 = 3,5 MB.

## Preguntas que pueden hacer

- **¿Por qué la RAM se borra al apagar?** Guarda cada bit como una carga eléctrica diminuta que hay que renovar todo el tiempo; sin corriente, se pierde. El almacenamiento atrapa las cargas de forma duradera, pero es más lento.
- **¿Las computadoras piensan?** Siguen instrucciones muy rápido. Lo que llamamos IA son programas que aprenden patrones de muchos ejemplos. La pregunta de si eso es «pensar» sigue abierta; Turing ya se la hacía en 1950.
- **¿Excel es inteligencia artificial?** Las funciones de siempre (sumas, fórmulas, gráficos) no: siguen reglas exactas. Lo nuevo es el asistente Copilot, que sí usa IA.
- **¿Internet y la Web son lo mismo?** No: internet es la red (cables, antenas, satélites) y la Web son las páginas que viajan por ella. El correo o los videojuegos en línea usan internet sin ser la Web.
- **¿Por qué ChatGPT apareció justo en 2022?** Porque se juntaron las tres causas: datos, chips e ideas. Lo verán en la clase 3.

## Notas

- Las cifras históricas y los tamaños de archivo están redondeados y se presentan como aproximados (una foto o una canción pueden ocupar más o menos según la calidad).
- Si el navegador no admite HTML-in-Canvas, la tarjeta del viaje en el tiempo se ve como HTML normal y todo lo demás funciona igual.
