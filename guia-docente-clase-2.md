# Guía para el profesor · Clase 2: Máquinas que aprenden

**Duración:** 60 minutos · **Alumnos:** 10 y 15 años, con el mismo contenido para los dos. Donde dice **«Si a alguno le cuesta»** hay una explicación más simple para acompañar al menor.
**Página:** https://jp1309.github.io/pasaporte-ia/clase-2.html (abrir en Chrome)

## Objetivos

Al terminar la clase, los chicos podrán:

1. Explicar la diferencia entre programar con **reglas** y enseñar con **ejemplos** (aprendizaje automático).
2. Decir por qué para una computadora una foto son **números** (píxeles y RGB).
3. Nombrar los cuatro pasos para entrenar una IA: **datos con etiqueta, entrenamiento, modelo y prueba**.
4. Entrenar un clasificador simple y explicar por qué necesita **ejemplos variados**.
5. Reconocer un **sesgo**: una IA que aprende una idea torcida porque sus ejemplos no representan bien el mundo.
6. Explicar qué hace una **neurona artificial** (entradas, pesos, umbral) y que entrenar es **ajustar pesos** para equivocarse menos.

## Antes de la clase (10 minutos)

- Abre la página en Chrome. Si quieres empezar de cero, usa «Borrar mi progreso» en la portada (borra también la clase 1).
- Ten a mano papel y lápiz para la pregunta de entrada y el juego del final.
- Revisa el **📖 Diccionario** (enlace arriba a la derecha): 26 palabras nuevas. Las palabras subrayadas con puntos abren su definición; úsalas cada vez que aparezca una palabra nueva.

## Plan de la hora

| Minuto | Actividad | En la página |
|---|---|---|
| 0:00 | Pregunta de entrada | — |
| 0:02 | Video de Bit | Paso 1 |
| 0:07 | Dos maneras de enseñarle a una computadora | Paso 2 |
| 0:10 | El reto de las reglas | Misión 1 |
| 0:16 | Para una computadora, una foto son números | Paso 3 |
| 0:19 | Cómo se aprende con ejemplos | Paso 4 |
| 0:22 | Entrena tu propia IA | Misión 2 |
| 0:32 | La IA tramposa | Misión 3 |
| 0:39 | La neurona artificial | Paso 5 |
| 0:42 | Entrena una neurona | Misión 4 |
| 0:49 | ¿Reglas o ejemplos? | Misión 5 |
| 0:53 | Conversemos | Paso 6 |
| 0:58 | Reto de la semana y sello | Paso 7 |

Si van atrasados, acorta Conversemos a una pregunta y deja el botón «Que aprenda sola» de la misión 4 para el final. **No recortes** las misiones 2 y 3: son el corazón de la clase.

## Guion minuto a minuto

### 0:00 – 0:07 · Pregunta de entrada y video

> **Di:** «Escriban tres reglas para reconocer a un gato en una foto. Tienen un minuto.» Guarden el papel: lo usarán en la misión 1.

Pon el video (Paso 1). Al terminar:

> **Di:** «En la clase 1, Bit seguía instrucciones. ¿Qué cambió hoy?» (Ahora aprende de ejemplos.)

### 0:07 – 0:10 · Dos maneras (Paso 2)

Lee las dos tarjetas. La pregunta del recuadro azul es clave: nadie les dio una lista de reglas para reconocer un perro; vieron muchos perros.

| Con reglas | Con ejemplos |
|---|---|
| Una persona escribe cada paso | La computadora busca el patrón sola |
| Exacto y fácil de revisar | Funciona donde las reglas no alcanzan |
| Calculadora, alarma, semáforo | Caras, voz, traducción, recomendaciones |

### 0:10 – 0:16 · Misión 1 · El reto de las reglas

Que comparen sus reglas del papel con las de la página y las prueben. El programa dice «gato» solo si el animal cumple **todas** las reglas marcadas.
- El máximo posible es **8 de 9**, con «bigotes largos + hocico corto + cabe en tus brazos». El conejo siempre se cuela.
- Las trampas: el gato esfinge no tiene pelo, el fold escocés tiene orejas dobladas, el manx no tiene cola.
- La misión se logra al llegar a 8 de 9 o tras 4 intentos.

> **Idea que deben llevarse:** el mundo es demasiado variado para escribir reglas perfectas. Por eso la IA moderna aprende de ejemplos.

### 0:16 – 0:19 · Una foto son números (Paso 3)

1. Pulsa **«Ver como la ve la computadora»**: la manzana se convierte en una tabla de números (0 = negro, 255 = blanco).
2. Conecta con la clase 1: «255 es lo máximo que cabe en un byte».
3. En el mezclador RGB, que formen el amarillo del plátano (rojo ≈ 255, verde ≈ 220, azul ≈ 0).

- **Si a alguno le cuesta:** que piense en un cuadro de pintar por números, donde cada número es un color.

### 0:19 – 0:22 · Cómo se aprende con ejemplos (Paso 4)

Lee las cuatro tarjetas en orden. Usa la comparación del examen: los ejercicios resueltos son el entrenamiento y el examen con preguntas nuevas es la prueba. Quien memoriza las respuestas de la práctica sin entender falla el examen: eso es el **sobreajuste**.

### 0:22 – 0:32 · Misión 2 · Entrena tu propia IA

Cada fruta es un punto: la forma va de izquierda (redonda) a derecha (alargada) y el color de abajo (rojo) a arriba (amarillo).
1. Que pongan pocos ejemplos (dos manzanas rojas y dos plátanos amarillos) y miren cómo se pinta el fondo: esa es la **frontera de decisión**.
2. Pulsen **«Poner a prueba»**. Las 10 frutas de prueba aparecen con borde punteado: verde si la IA acertó, rojo si falló. Con pocos ejemplos suelen fallar el **plátano rojo** (que sí existe) o alguna manzana de otro color.
3. Que agreguen los ejemplos que faltan y vuelvan a probar hasta **10 de 10**.

- Pregunta: «¿Qué pasa si pones un plátano en medio de las manzanas?» El fondo cambia alrededor: un solo ejemplo raro confunde a la IA. Activen **«Mirar a los 3 vecinos»** y vean cómo la votación lo corrige.
- **Trampa que pueden descubrir:** si ponen ejemplos justo encima de las frutas de prueba, aciertan todo, pero eso es hacer trampa en el examen. En la vida real, los ejemplos de prueba se guardan aparte.

### 0:32 – 0:39 · Misión 3 · La IA tramposa

1. Pulsen **«Mostrarle la manzana amarilla»**: la IA dice «plátano».
2. Que respondan por qué. La respuesta correcta: aprendió que «amarillo» significa plátano.
3. Que la arreglen agregando manzanas amarillas o verdes y vuelvan a probar.

Lee el recuadro del estudio de 2018 sobre reconocimiento de caras. No hace falta profundizar: basta con que entiendan que **la IA aprende lo que hay en sus ejemplos, incluso los errores e injusticias**.

- **Si a alguno le cuesta:** «Si a un niño solo le muestras perros negros, puede creer que un perro blanco es otro animal.»

### 0:39 – 0:42 · La neurona artificial (Paso 5)

Lee los tres pasos de la neurona. La palabra clave es **peso**: un número que dice cuánto importa cada cosa.

> **Di:** «Cuando decides si sales a jugar, ¿qué te importa más: el sol, la tarea o los amigos? Eso es un peso.»

### 0:42 – 0:49 · Misión 4 · Entrena una neurona

La misión va en tres pasos guiados (y un cuarto de bonus). La regla escondida de Bit es: **sale si terminó la tarea y además hace sol o hay amigos afuera**. No se la digan: la página los lleva a descubrirla.

1. **Así decide una neurona (1 min).** La analogía es una carrera de puntos: cada «sí» gana los puntos de esa pregunta (su peso); si el total llega a la valla (el umbral), la neurona dice «sale». Hay un ejemplo resuelto y una cuenta para hacer: la respuesta es **1 punto** (0 + 1 + 0), que no llega a la valla 2.
2. **Detective (2 min).** Dos preguntas sobre el diario: sin qué cosa Bit nunca sale (**la tarea**) y qué le faltó el día 3 (**sol o amigos**). Al acertar, la página muestra la regla completa.
3. **Entrenar a mano (3 min).** Ahora hay que traducir la regla a números. La tabla tiene una columna **Puntos** con la suma de cada día, y debajo de los controles aparece un consejo para el primer día con ✗ («sube la valla» o «baja los puntos de…»). Las pistas se abren de a una.
   - Una solución: sol = 1, tarea = 2, amigos = 1, valla = 3. Hay otras (por ejemplo 1, 3, 1 y valla 4).
4. **Bonus: que aprenda sola (1 min).** Aparece al lograr 8 de 8. Explica en tres frases la regla del perceptrón (si le faltaron puntos, sube; si le sobraron, baja) y la neurona la aplica sola. Llega a 8 de 8 en cinco rondas, a la misma solución de arriba.

> **Di:** «Tú encontraste los números pensando en la regla. La máquina no sabe qué es la tarea: solo se equivoca y corrige. Por eso necesita tantos ejemplos.»

- **Si a alguno le cuesta la cuenta:** jueguen en voz alta con un día concreto. «El día 7 hay sol y tarea, pero no amigos: ¿cuántos puntos gana?»

### 0:49 – 0:53 · Misión 5 · ¿Reglas o ejemplos?

| # | Cosa | Respuesta |
|---|---|---|
| 1 | Calculadora | Reglas |
| 2 | Filtro de spam | Ejemplos |
| 3 | Despertador | Reglas |
| 4 | Desbloqueo con la cara | Ejemplos |
| 5 | Recomendaciones de videos | Ejemplos |
| 6 | Semáforo con temporizador | Reglas |
| 7 | Teclado que sugiere palabras | Ejemplos (y es un adelanto de la clase 3) |
| 8 | Deep Blue (1997) | Reglas |

### 0:53 – 0:58 · Conversemos (Paso 6)

Elige dos o tres preguntas. Respuestas orientativas:

- **¿Por qué fue tan difícil escribir reglas para un gato?** Porque los gatos son muy variados y otros animales se les parecen. Siempre hay una excepción.
- **Si los ejemplos tienen errores, ¿qué pasa?** La IA aprende los errores. «Basura entra, basura sale.»
- **¿La neurona entiende por qué Bit sale a jugar?** No. Encontró números que funcionan con esos 8 días, pero no sabe qué es la tarea ni el sol. Esta pregunta prepara la clase 3: ChatGPT también encuentra patrones, aunque parezca que entiende.

### 0:58 – 1:00 · Reto de la semana y sello (Paso 7)

- Lee el reto: cazar tres IA en casa y el juego «Entrena a un humano». Fijen un momento para jugarlo en familia.
- **Teachable Machine** (teachablemachine.withgoogle.com) es gratis y funciona en el navegador con la cámara. Si lo hacen, que sea con un adulto.
- Con las **cinco** misiones logradas se activa **«Sellar mi pasaporte»**.
- **Adelanto de la clase 3:** «Hoy la IA aprendió a separar frutas. La próxima vez veremos cómo una IA aprendió a escribir: jugando a adivinar la siguiente palabra.»

## Preguntas que pueden hacer

- **¿La IA piensa como nosotros?** No. Encuentra patrones en números. Las neuronas artificiales se inspiran muy de lejos en las del cerebro, pero son mucho más simples.
- **¿Cuántos ejemplos necesita una IA de verdad?** Muchísimos: miles o millones. Un niño reconoce un gato después de ver unos pocos; las IA necesitan muchos más ejemplos.
- **¿Quién pone las etiquetas?** Normalmente personas. Cuando marcas un correo como spam o eliges las fotos con semáforos en una página web, estás ayudando a etiquetar.
- **¿Se puede quitar el sesgo?** Se puede reducir con ejemplos más variados y revisando los errores por grupo, como hicieron en la misión 3. Eliminarlo del todo es muy difícil.

## Notas

- El estudio de 2018 sobre reconocimiento de caras es *Gender Shades* (Buolamwini y Gebru). Sus cifras exactas no se usan en la página.
- Los datos de la misión 1 (rasgos de cada animal) están simplificados para el juego.
