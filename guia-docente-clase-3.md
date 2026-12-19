# Guía para el profesor · Clase 3: ¿Cómo «piensa» ChatGPT?

**Duración:** 60 minutos · **Alumnos:** 10 y 15 años, con el mismo contenido para los dos. Donde dice **«Si a alguno le cuesta»** hay una explicación más simple para acompañar al menor.
**Página:** https://jp1309.github.io/pasaporte-ia/clase-3.html (abrir en Chrome)

## Objetivos

Al terminar la clase, los chicos podrán:

1. Explicar que ChatGPT es un **modelo de lenguaje**: escribe adivinando la siguiente palabra, una y otra vez.
2. Entrenar un modelo de lenguaje muy pequeño y decir qué aprendió (**cuenta** qué palabras van juntas).
3. Explicar qué es un **token** y por qué para la IA el texto son números.
4. Mostrar cómo el **contexto** cambia el significado de una palabra, y qué hace la **atención**.
5. Decir qué controla la **temperatura** y por qué la misma pregunta puede tener respuestas distintas.
6. Contar las tres etapas con las que se fabricó ChatGPT.
7. Reconocer una **alucinación** y verificar un dato con una fuente confiable.

## Antes de la clase (10 minutos)

- Abre la página en Chrome y pulsa **«Ver cómo escribe»** (Paso 2) para conocer la demostración.
- Juega dos minutos con la misión 2. Es la más importante y conviene que sepas usarla.
- Ten papel y lápiz para anotar el cuento de la entrada.
- Abre una vez las dos herramientas externas, para que no te tomen por sorpresa: el **tokenizador de OpenAI** (Paso 3) y **Transformer Explainer** (Paso 5). Las dos son gratis y no piden cuenta. Transformer Explainer funciona mejor en una computadora y tarda unos segundos en cargar.
- No hace falta abrir ChatGPT: toda la clase funciona dentro de la página. Si quieres mostrarlo, hazlo **con tu cuenta y tú al teclado**: sus reglas piden al menos 13 años, y permiso de un adulto hasta los 18.

## Plan de la hora

| Minuto | Actividad | En la página |
|---|---|---|
| 0:00 | Juego de entrada: una palabra cada uno | — |
| 0:01 | Video de Bit | Paso 1 |
| 0:06 | El juego de la siguiente palabra | Paso 2 |
| 0:09 | Juega a ser ChatGPT | Misión 1 |
| 0:14 | Entrena tu mini-ChatGPT | Misión 2 |
| 0:24 | Los tokens: qué son y por qué se usan | Paso 3 |
| 0:30 | La palabra que da la pista | Misión 3 |
| 0:34 | El dial de la creatividad | Misión 4 |
| 0:39 | Cómo se fabricó ChatGPT | Paso 4 |
| 0:41 | Laboratorio: GPT-2 por dentro (Transformer Explainer) | Paso 5 |
| 0:45 | Detective de inventos | Misión 5 |
| 0:51 | ¿Para qué sirve y para qué no? | Paso 6 |
| 0:53 | ¿Verdad o mito? | Misión 6 |
| 0:56 | Conversemos | Paso 7 |
| 0:58 | Reto de la semana y sello | Paso 8 |

Si van atrasados, salta el tokenizador de OpenAI (queda para la casa) y deja una sola pregunta en Conversemos. **No recortes** las misiones 2 y 5: son el corazón de la clase.

## Guion minuto a minuto

### 0:00 – 0:06 · Juego de entrada y video

> **Di:** «Vamos a inventar un cuento, pero cada uno solo puede decir **una palabra** por turno. Empiezo yo: "Había"…»

Hagan una o dos vueltas rápidas y anota la frase. Después pregunta: «¿Cómo decidías qué palabra decir?» (Pensando en lo que podía seguir.) Eso es exactamente lo que hace ChatGPT.

Pon el video (Paso 1). Si todavía no está publicado, usa esos minutos para alargar el cuento y la misión 2.

### 0:06 – 0:09 · El juego de la siguiente palabra (Paso 2)

Lee las cuatro tarjetas (lee, calcula, elige, repite) y pulsa **«Ver cómo escribe»**. Que miren las barras: antes de cada palabra hay varias candidatas.

- **Si a alguno le cuesta:** «Es como el teclado de tu celular, que te ofrece tres palabras. ChatGPT tiene muchísimas opciones y elige una cada vez.»

### 0:09 – 0:14 · Misión 1 · Juega a ser ChatGPT

Que discutan antes de elegir. Cada frase enseña algo distinto:

| Frase | Más probable | Lo que enseña |
|---|---|---|
| El perro está feliz y mueve la… | cola | Aprende de lo que más se repite |
| Había una… | vez | Frases hechas |
| La capital del Ecuador es… | Quito | «Sabe» datos porque las palabras aparecen juntas |
| Hace mucho frío, así que me puse… | el | Va de una palabra en una: el abrigo viene después |
| Mi comida favorita es la… | pizza | A veces no hay una respuesta correcta |
| El perro de mi vecina se llama… | Max | No lo sabe, pero igual responde: así nacen los inventos |

> **Idea que deben llevarse:** la IA no busca la verdad, busca lo más **probable**.

### 0:14 – 0:24 · Misión 2 · Entrena tu mini-ChatGPT

Es un modelo de lenguaje real, muy pequeño: cuenta qué palabra sigue a cada palabra en 30 frases.

1. **Palabra por palabra.** Pulsen «Siguiente palabra» hasta el punto final. La parte amarilla es lo único que recuerda. Busquen juntos en los textos de la derecha de dónde salió cada conteo.
2. **Frases enteras con memoria 1.** Escribirá disparates como «La abuela canta una caja». Pregunta: «¿Por qué se pierde?» (Porque solo mira la última palabra y olvida cómo empezó.)
3. **Memoria 2.** Las frases tienen más sentido. La etiqueta dice si la frase es **nueva** o **copiada**.
4. **Memoria 3.** La mayoría de las veces copia. Es el **sobreajuste** de la clase 2: leyó tan poco que solo puede repetir.
5. **Sus propias frases.** Que escriban al menos dos, una por línea, y que repitan palabras que el modelo ya conoce («el dragón come helado en la cocina»). Así puede mezclarlas. Luego pulsan «Escribir una frase entera» hasta que aparezca su palabra.

- **Si a alguno le cuesta:** hagan el conteo a mano con una sola palabra. «Busca todas las veces que dice "gato". ¿Qué palabra viene después?»
- Lo que escriben se queda en el navegador y se borra al recargar la página.

> **Idea que deben llevarse:** nunca le explicamos qué es un gato, y aun así escribe. ChatGPT hace el mismo juego con una red neuronal enorme en vez de una tabla de conteos.

### 0:24 – 0:30 · Los tokens: qué son y por qué se usan (Paso 3)

**Por qué tokens (2 min).** Lee las tres cajas de sellos y pregunta antes de mostrar la tercera: «¿Cuál elegirían ustedes?». La idea es que descubran el problema de cada extremo:

- **Letras:** sirven para todo, pero son lentas. Cada vuelta del juego de la siguiente palabra produce una sola pieza, así que escribir letra por letra tomaría varias veces más vueltas. Además, una letra sola casi no significa nada.
- **Palabras enteras:** son rápidas, pero el diccionario sería gigantesco (todas las formas de cada verbo, en cada idioma) y nunca estaría completo: nombres nuevos, «holaaa», errores de ortografía.
- **Pedacitos:** el punto medio. Las palabras frecuentes van de un golpe y las raras se arman por partes.

> **Di:** «Es como el cuento de Ricitos de Oro: las letras son demasiado chicas, las palabras enteras demasiado grandes y los tokens son justo del tamaño necesario.»

- **¿Quién eligió los pedacitos?** Un programa que, antes del entrenamiento, pegó una y otra vez las letras que más aparecían juntas en muchísimo texto. Se llama *codificación por pares de bytes* (BPE); no hace falta el nombre. Como ese texto tenía más inglés que español, el inglés queda con pedacitos más grandes: por eso «The cat sleeps on the sofa.» usa menos tokens.
- **Si a alguno le cuesta:** «Es como escribir con abreviaturas: "q" por "que", "tb" por "también". Las palabras que más usas se acortan; las raras se escriben completas.»

**Míralo tú (2 min).** Antes de tocar cada texto, que apuesten en cuántos pedazos se cortará. Debajo aparece la comparación de las tres cajas: por ejemplo, «El gato duerme en el sofá.» son 26 golpes letra por letra, 6 con palabras enteras (si existiera cada sello) y 10 tokens. Respuestas: perro 2, chocolate 1, fresa 2, murciélago 4, electroencefalograma 5, «El gato duerme en el sofá.» 10, la misma frase en inglés 7.

- Conecta con la clase 2: las fotos eran números y el texto también.
- Cada pedacito puede incluir un espacio invisible al comienzo. No hace falta explicarlo, salvo que pregunten.
- **Con la herramienta de verdad (2 min, o en casa si van atrasados):** muestra tres o cuatro textos de la página y abre el **tokenizador de OpenAI** con el botón naranja. Deja marcada la primera pestaña. Respuestas con esa pestaña, comprobadas en diciembre de 2026: fresa 2, strawberry 3, otorrinolaringólogo 5, jajajajajaja 4. Los nombres comunes (Juan, por ejemplo) suelen ser un solo token; los poco comunes se cortan en varios.
- Si preguntan por qué los números no coinciden con los de la página: la página usa los cortes de Whisper y la herramienta los de los modelos de ChatGPT. Cada modelo tiene su propio diccionario de pedacitos.

### 0:30 – 0:34 · Misión 3 · La palabra que da la pista

Pistas que acepta la página: 1) senté o parque; 2) depositar o ahorros; 3) computadora o pila; 4) sopló, pastel o cumpleaños; 5) **pelota**; 6) **caja**.

Detente en las frases 5 y 6: solo cambia «grande» por «pequeña» y la respuesta se da vuelta. Si dudan, háganlo con una pelota y una caja de verdad.

> **Di:** «Tú lo supiste imaginando la escena. La IA lo calcula: a cada palabra le pone un número de cuánto importa.»

### 0:34 – 0:39 · Misión 4 · El dial de la creatividad

1. Con temperatura **0**, «Escribir 10 veces»: siempre sale *tejado*.
2. Con temperatura **2**: aparecen *avión* o *arcoíris*.
3. Se abren cuatro pedidos. Respuestas: 8 × 7, **baja**; nombres para el dragón, **alta**; pasos del mueble, **baja**; poema de la papa, **alta**.

- **Si a alguno le cuesta:** «Baja es ir siempre por el mismo camino al colegio. Alta es doblar en cualquier esquina para ver qué hay.»

### 0:39 – 0:41 · Cómo se fabricó ChatGPT (Paso 4)

Tres etapas: leer muchísimo, aprender a conversar con ejemplos escritos por personas, y recibir calificaciones. Lee el significado de G, P y T.

> **Di:** «¿Cuántas palabras leyó tu mini-ChatGPT? Unas doscientas. GPT-3 leyó tanto que a ti te tomaría más de 1.500 años.»

### 0:41 – 0:45 · Laboratorio: mira por dentro una IA de verdad (Paso 5)

Abre **Transformer Explainer** con el botón naranja. Es un proyecto de investigadores de Georgia Tech que hace funcionar **GPT-2** (2019) dentro del navegador. La página está en inglés; el recuadro de al lado traduce las cinco palabras que hacen falta.

1. Cierra la ventanita de bienvenida y elige una frase en **Examples**.
2. Señala la columna **Probabilities**, a la derecha: las cinco palabras con más probabilidad y su porcentaje. Con la frase inicial («Data visualization empowers users to») gana *visualize* con cerca del 55 %. Si no se ve la columna, aleja la página con Ctrl y −.
3. Mueve **Temperature**. Del todo a la izquierda (0.2), una palabra se queda con casi el 98 %. Del todo a la derecha (10), las cinco quedan casi parejas, cerca del 20 % cada una. Es la misión 4 con un modelo real.
4. Pulsa **Generate** un par de veces y mira cómo crece la frase.

- No intentes explicar el dibujo del centro. Basta con decir que son las capas de la red neuronal y que la parte llamada **Attention** es el truco de la misión 3.
- Para escribir una frase propia, la página descarga el modelo (600 MB). En clase usen los ejemplos; la frase propia queda como extra del reto.

> **Di:** «Lo que hicimos con juguetes toda la clase, esta IA real lo hace igual: calcula porcentajes, sortea con la temperatura y repite. ChatGPT es lo mismo, pero mucho más grande.»

- **Si a alguno le cuesta:** quédense solo con las barras de la derecha y jueguen a adivinar cuál ganará antes de pulsar Generate.

### 0:45 – 0:51 · Misión 5 · Detective de inventos

Avisa que hay **tres inventos** entre ocho datos. Que decidan los ocho antes de verificar y que digan **por qué** sospechan.

| # | Dato | Respuesta |
|---|---|---|
| 1 | A casi mil kilómetros de la costa | Cierto (unos 970 km) |
| 2 | Por el capitán Juan Galápagos | **Inventado** («galápago» es un tipo de tortuga) |
| 3 | Isabela es la más grande | Cierto |
| 4 | Hay un pingüino | Cierto |
| 5 | Darwin las visitó en 1835 | Cierto |
| 6 | El libro «Las tortugas gigantes del Ecuador» | **Inventado** (el famoso es «El origen de las especies», 1859) |
| 7 | Patrimonio de la Humanidad en 1978 | Cierto |
| 8 | Pueblos en 48 islas | **Inventado** (en cuatro) |

Lee la **regla de los tres pasos**: detecta, busca, compara. Cierra con el caso de los abogados de Nueva York.

> **Idea que deben llevarse:** sonar seguro no es lo mismo que tener razón.

### 0:51 – 0:53 · ¿Para qué sirve y para qué no? (Paso 6)

Recorre el semáforo y pon un ejemplo tuyo del trabajo para cada color. Es un adelanto de las clases 5 y 6.

### 0:53 – 0:56 · Misión 6 · ¿Verdad o mito?

| # | Frase | Respuesta |
|---|---|---|
| 1 | Tiene una lista con todas las respuestas | Mito |
| 2 | Puede responder distinto a la misma pregunta | Verdad |
| 3 | Si suena segura, es correcta | Mito |
| 4 | Puede escribir frases que nadie ha escrito | Verdad |
| 5 | Siente alegría al ayudarte | Mito |
| 6 | Algunos buscan en internet | Verdad |
| 7 | Puedo darle mi dirección y mi contraseña | Mito |
| 8 | Para la IA, el texto son números | Verdad |

### 0:56 – 0:58 · Conversemos (Paso 7)

Elige una o dos preguntas. Respuestas orientativas:

- **¿ChatGPT «piensa»?** Es una pregunta abierta, y los expertos tampoco están de acuerdo. Lo seguro: calcula, encuentra patrones muy complejos y resuelve problemas, pero no tiene cuerpo, ni vivencias, ni hay pruebas de que sienta algo.
- **¿Por qué inventa en vez de decir «no sé»?** Porque su trabajo es continuar el texto con algo probable. Los modelos nuevos dicen «no sé» más seguido, pero no siempre.
- **¿Y si la IA y la profesora dicen cosas distintas?** Se verifica en una tercera fuente. Las personas también se equivocan, pero una profesora puede explicar de dónde sacó el dato.

### 0:58 – 1:00 · Reto de la semana y sello (Paso 8)

- **El cuento de una palabra**, en familia. Que lo traigan escrito.
- **Atrapa un invento:** tres preguntas a un chatbot sobre un tema que dominen, siempre contigo al lado y sin datos personales.
- **Extra:** en casa y con wifi, escribir una frase propia en inglés en Transformer Explainer (por ejemplo *My favorite food is*) y probar la temperatura baja y alta.
- Con las **seis** misiones logradas se activa **«Sellar mi pasaporte»**.
- **Adelanto de la clase 4:** «Hoy vimos cómo una IA escribe. La próxima vez veremos cómo crea imágenes, voces y canciones, y jugaremos a descubrir qué es real y qué no.»

## Preguntas que pueden hacer

- **¿ChatGPT aprende de lo que yo le escribo?** No cambia mientras conversa contigo. Algunas empresas usan las conversaciones para entrenar modelos futuros, y suele haber una opción para impedirlo. Por eso no se dan datos personales.
- **¿Cómo resuelve problemas de matemáticas si solo adivina palabras?** Para adivinar bien la siguiente palabra de millones de ejercicios resueltos, le sirvió aprender patrones de cómo se resuelven. Los modelos nuevos escriben los pasos antes de contestar y a veces usan una calculadora. Aun así, revisa las cuentas.
- **¿Elige palabras o tokens?** Tokens. En la clase decimos «palabra» porque es más fácil de imaginar.
- **¿Es igual que el teclado del celular?** La idea es la misma. La diferencia es el tamaño: cuánto leyó y cuántas palabras mira hacia atrás.
- **¿Quién escribió los textos que leyó?** Millones de personas. Si esas personas deberían dar permiso o recibir un pago es un debate abierto; lo veremos en la clase 6.

## Notas

- **Porcentajes:** los de la misión 1 y la demostración del cielo son de ejemplo. Los de las misiones 2 y 4 se calculan de verdad en la página.
- **Tokens:** son los cortes y números reales de Whisper, un modelo de OpenAI que convierte voz en texto.
- **Tamaño de los vocabularios:** Whisper multilingüe, 51.865 tokens; el de los modelos recientes de OpenAI (o200k), unos 200.000. Los conteos «letra por letra» de la página incluyen espacios y signos.
- **Herramientas externas:** tokenizador de OpenAI (developers.openai.com/es-419/api/docs/tokenizer) y Transformer Explainer de Polo Club, Georgia Tech (poloclub.github.io/transformer-explainer), revisadas el 18 de diciembre de 2026. GPT-2 pequeño tiene 124 millones de parámetros y GPT-3, 175.000 millones: unas 1.400 veces más.
- **Los 1.500 años** son un cálculo propio: 300.000 millones de tokens son unas 225.000 millones de palabras; a 250 palabras por minuto, sin parar, son unos 1.700 años.
- **Fuentes:** GPT-3 (Brown y otros, 2020); Transformer (Vaswani y otros, 2017); entrenamiento con opiniones de personas (Ouyang y otros, 2022); caso *Mata v. Avianca* (Nueva York, junio de 2023); términos de uso de OpenAI (edad mínima), consultados en diciembre de 2026.
