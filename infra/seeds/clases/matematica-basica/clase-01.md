# Clase 1. Conjuntos numéricos y propiedades de los números reales

**Curso:** Matemática Básica · **Estado:** en revisión

## Objetivos

- Clasificación de los Conjuntos Numéricos
- La Recta Numérica y la Relación de Orden
- Propiedades Fundamentales de las Operaciones en ℝ
- Valor Absoluto y Distancia Real

## Introducción

En esta clase comprenderás la estructura fundamental de los números que utilizas en el álgebra y el cálculo. Aprenderás a clasificar los distintos conjuntos numéricos y a aplicar con precisión las propiedades axiomáticas que rigen a los números reales. Dominar estas bases te permitirá operar correctamente y evitar errores conceptuales en temas avanzados.

## 1. Clasificación de los Conjuntos Numéricos

Los números se organizan en conjuntos inclusivos: Naturales (ℕ = {1, 2, 3, ...}) para contar, Enteros (ℤ) que incluyen negativos y el cero, Racionales (ℚ) expresables como fracción a/b con b ≠ 0, e Irracionales (𝕀) con decimales infinitos no periódicos como π o √2. La unión de los racionales e irracionales forma el conjunto de los Números Reales (ℝ). Cada ampliación, de ℕ a ℤ, de ℤ a ℚ y de ℚ a ℝ, permite resolver ecuaciones que antes no tenían solución. En este curso ℕ empieza en 1; el 0 es entero, no natural.

### Números Naturales (ℕ) y Enteros (ℤ)

Los números naturales, denotados por ℕ, son aquellos que utilizamos para contar elementos discretos y representan cantidades enteras positivas. Sin embargo, para representar pérdidas, deudas o posiciones bajo un punto de referencia, este conjunto resulta insuficiente, lo que da origen a los números enteros, denotados por ℤ. El conjunto ℤ incluye a los números naturales, sus opuestos negativos y el cero. Comprender esta extensión te permite trabajar con la noción de magnitud y signo en una dimensión. La propiedad clave de ℤ es que es cerrado bajo la suma, la resta y la multiplicación.

**Ejemplo.** El número -8 pertenece al conjunto de los enteros (ℤ) y de los reales (ℝ), pero no pertenece al conjunto de los naturales (ℕ).

### Números Racionales (ℚ)

Los números racionales, representados por ℚ, son todos aquellos que se pueden expresar como el cociente de dos números enteros a/b, donde el denominador b es diferente de cero. Este conjunto abarca a todos los enteros, ya que cualquier entero n se puede escribir como n/1. En su forma decimal, los números racionales se caracterizan por ser finitos o infinitos periódicos. Por ejemplo, una fracción como 3/4 produce un decimal finito (0.75), mientras que 1/3 genera un decimal periódico (0.333...). Dominar ℚ es fundamental porque representa proporciones exactas y divisiones de unidades.

**Ejemplo.** El valor 0.454545... es un número racional (ℚ) porque se puede expresar de forma exacta como la fracción 45/99.

### Números Irracionales (𝕀)

Los números irracionales, representados por 𝕀, son aquellos números que no pueden expresarse como la razón entre dos números enteros. Su representación decimal es infinita y no periódica, lo que significa que sus cifras decimales continúan indefinidamente sin que un mismo bloque de cifras se repita de forma periódica. Ejemplos clásicos de este conjunto son la constante pi (π), el número e y las raíces no exactas como √2. No existe ninguna combinación de números enteros que al dividirse genere exactamente el valor de un irracional. Reconocer los irracionales te permite comprender que la recta numérica contiene valores continuos que van más allá de las fracciones.

**Ejemplo.** El número √5 es un número irracional (𝕀) porque 5 no es un cuadrado perfecto. Su desarrollo decimal, 2.2360679..., no termina ni se vuelve periódico.

### El Conjunto de los Números Reales (ℝ) y la Inclusión

El conjunto de los números reales, denotado por ℝ, resulta de la unión entre el conjunto de los números racionales y el conjunto de los irracionales. Esto significa que todo número real es o bien racional o bien irracional, sin existir solapamiento entre ambos subgrupos. Existe una jerarquía de inclusión bien definida que debes dominar: ℕ está contenido en ℤ, ℤ en ℚ, y ℚ en ℝ (es decir, ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ). Gráficamente, los números reales completan de manera continua la recta numérica, asignando a cada punto un único número real. Entender esta jerarquía te evitará cometer errores conceptuales al trabajar con dominios numéricos.

**Ejemplo.** Para el número 5, se cumple la cadena de inclusión completa: 5 ∈ ℕ, 5 ∈ ℤ, 5 ∈ ℚ y 5 ∈ ℝ.

### Aplicación

En el desarrollo de software financiero, si defines una variable para contar el número de transacciones realizadas en un día, debes restringir la variable a los números naturales (ℕ) y el 0, porque puede haber días sin transacciones. Si usas el saldo de una cuenta bancaria, requieres números racionales (ℚ) para representar centavos y balances negativos. Si calculas el interés continuo mediante la constante e, utilizas un número irracional (𝕀). Elegir el conjunto adecuado garantiza que el sistema no procese datos imposibles, como cobrar -3.5 transacciones.

### Práctica

1. Sofía registra en su laboratorio cinco temperaturas distintas: 5 °C, -3 °C, 0 °C, 2.5 °C y -1/4 °C. Para clasificar todo su reporte en un solo grupo de números, ¿cuál es el conjunto numérico más restringido (más pequeño) que contiene a TODOS los datos registrados?
   - A) Conjunto de los números enteros (ℤ)
   - B) Conjunto de los números racionales (ℚ)
   - C) Conjunto de los números irracionales (𝕀)
   - D) Conjunto de los números naturales (ℕ)

2. Un arquitecto calcula la medida exacta de la diagonal de un terreno cuadrado de 1 metro por lado (d = √2 m) y el perímetro exacto de una columna circular de radio 1 metro (P = 2π m). ¿A qué conjunto numérico pertenecen específicamente estos valores que no se pueden expresar como una fracción a/b de números enteros?
   - A) Conjunto de los números irracionales (𝕀)
   - B) Conjunto de los números racionales (ℚ)
   - C) Conjunto de los números enteros (ℤ)
   - D) Conjunto de los números naturales (ℕ)

3. En un sistema de inventario, un empleado registra la cantidad de cajas en almacén (45 unidades) y el balance de saldo deudor de una cuenta (-150 dólares). Si agrupamos únicamente estos dos datos (45 y -150), ¿cuál es el conjunto numérico más pequeño que los contiene a ambos sin requerir números decimales o fraccionarios?
   - A) Conjunto de los números naturales (ℕ)
   - B) Conjunto de los números racionales (ℚ)
   - C) Conjunto de los números enteros (ℤ)
   - D) Conjunto de los números irracionales (𝕀)

## 2. La Recta Numérica y la Relación de Orden

Existe una correspondencia biunívoca entre los números reales y los puntos de una recta horizontal, donde a cada número le corresponde un único punto. El orden de los números se establece de izquierda a derecha utilizando los símbolos < (menor que), > (mayor que), ≤ y ≥. Para cualesquiera números a y b, se cumple la propiedad de tricotomía: solo una de las afirmaciones es cierta: a < b, a = b o a > b.

### La Recta Numérica

La recta numérica es una representación geométrica unidimensional donde cada punto corresponde a un único número real. El punto de referencia central es el cero, conocido como origen, que divide la recta en valores positivos hacia la derecha y negativos hacia la izquierda. Esta estructura asegura que la distancia entre dos números sea proporcional a su diferencia numérica. Es el marco de referencia indispensable para visualizar conjuntos de números y operaciones básicas.

**Ejemplo.** Si ubicas el número 3 y el número -2, verás que el 3 está tres unidades a la derecha del cero, mientras que el -2 está dos unidades a la izquierda, estableciendo una distancia total de 5 unidades entre ellos.

### Relación de Orden

La relación de orden define cómo comparar dos números reales cualesquiera utilizando los símbolos de mayor que (>), menor que (<) o igual a (=). Matemáticamente, un número es menor que otro si al ubicarlos en la recta, el primero se encuentra a la izquierda del segundo. La relación ≤ es reflexiva (a ≤ a), antisimétrica (si a ≤ b y b ≤ a, entonces a = b) y transitiva (si a ≤ b y b ≤ c, entonces a ≤ c). La relación < es transitiva, pero no reflexiva: ningún número es menor que sí mismo. Es la herramienta fundamental para clasificar datos y establecer jerarquías numéricas.

**Ejemplo.** Al comparar -5 y -1, observamos que -5 está más a la izquierda en la recta, por lo tanto, la relación correcta es -5 < -1.

### Propiedad de Densidad

La propiedad de densidad establece que entre dos números reales distintos, por muy cercanos que parezcan, siempre existe otro número real intermedio. Entre ellos hay siempre infinitos racionales e infinitos irracionales. No la confundas con la completitud: ℚ también es denso, pero deja huecos en la recta, como √2; ℝ es el conjunto que los llena. Sin esta propiedad, no podríamos realizar aproximaciones precisas o trabajar con límites en matemáticas avanzadas.

**Ejemplo.** Entre los números 0.1 y 0.2, puedes encontrar infinitos números como 0.11, 0.105 o 0.10001, demostrando que siempre existe un valor intermedio.

### Aplicación

Imagina que estás gestionando un presupuesto: representas los ingresos con números positivos y los gastos con negativos, y ubicas el balance en la recta numérica. Con 1200 soles de ingresos y 1500 de gastos, el balance es 1200 + (-1500) = -300. Como -300 < 0, queda a la izquierda del cero: tienes una deuda de 300 soles.

### Práctica

1. Un meteorólogo registra las siguientes temperaturas en tres estaciones de montaña: Estación Alfa (-5.8 °C), Estación Beta (-5.25 °C) y Estación Gamma (-5.3 °C). Para ordenarlas de la temperatura más baja (más fría) a la más alta en la recta numérica, ¿cuál es la relación de orden correcta?
   - A) Estación Alfa (-5.8 °C) < Estación Gamma (-5.3 °C) < Estación Beta (-5.25 °C)
   - B) Estación Beta (-5.25 °C) < Estación Gamma (-5.3 °C) < Estación Alfa (-5.8 °C)
   - C) Estación Gamma (-5.3 °C) < Estación Alfa (-5.8 °C) < Estación Beta (-5.25 °C)
   - D) Estación Alfa (-5.8 °C) < Estación Beta (-5.25 °C) < Estación Gamma (-5.3 °C)

2. Un dron submarino mide su posición respecto al nivel del mar (tomado como 0 km). Se ubica en la recta numérica vertical en dos momentos: en la posición P a -3/4 km y en la posición Q a -7/8 km. ¿Qué posición está más cercana al nivel del mar (0) y cuál es la relación de orden entre ambas?
   - A) Q está más cerca de 0; -7/8 > -3/4
   - B) P está más cerca de 0; -3/4 > -7/8
   - C) P está más cerca de 0; -7/8 > -3/4
   - D) Q está más cerca de 0; -3/4 < -7/8

3. Un analista financiero evalúa los saldos de cuatro cuentas de inversión expresados en miles de dólares: Cuenta A (-√2 ≈ -1.414), Cuenta B (-1.5), Cuenta C (-4/3 ≈ -1.333) y Cuenta D (-1.40). Si la empresa debe ordenar las cuentas de menor a mayor saldo según su posición en la recta numérica, ¿cuál es el orden correcto?
   - A) Cuenta B (-1.5) < Cuenta A (-√2) < Cuenta D (-1.40) < Cuenta C (-4/3)
   - B) Cuenta C (-4/3) < Cuenta D (-1.40) < Cuenta A (-√2) < Cuenta B (-1.5)
   - C) Cuenta B (-1.5) < Cuenta D (-1.40) < Cuenta A (-√2) < Cuenta C (-4/3)
   - D) Cuenta A (-√2) < Cuenta B (-1.5) < Cuenta C (-4/3) < Cuenta D (-1.40)

## 3. Propiedades Fundamentales de las Operaciones en ℝ

Las operaciones en ℝ se rigen por propiedades clave: Conmutativa (a + b = b + a; a · b = b · a), Asociativa ((a + b) + c = a + (b + c)) y Distributiva (a · (b + c) = a · b + a · c). Además, existen elementos neutros (0 para la suma, 1 para la multiplicación) y elementos inversos (el opuesto -a para la suma, y el recíproco 1/a para la multiplicación con a ≠ 0). La primera de todas es la clausura: sumar o multiplicar dos números reales siempre da otro número real (por ejemplo, √2 + 3 y √2 · 3 siguen siendo reales). Por eso las demás propiedades se pueden aplicar sin salir de ℝ.

### Propiedades Conmutativa y Asociativa

La propiedad conmutativa establece que el orden de los operandos no altera el resultado final en la suma (a + b = b + a) ni en la multiplicación (a · b = b · a). Por su parte, la propiedad asociativa indica que cuando se operan tres o más números reales, la forma en que se agrupen los términos no cambia el resultado, es decir, (a + b) + c = a + (b + c) y (a · b) · c = a · (b · c). Es fundamental comprender que estas propiedades son válidas únicamente para la adición y la multiplicación, pero fallan en la sustracción y en la división. Reconocer esta distinción evita reordenar erróneamente operaciones que no lo permiten. Aplicadas en conjunto, te permiten reorganizar cálculos complejos para resolverlos de la manera más eficiente posible.

**Ejemplo.** Para calcular la suma 18 + 35 + 2, aplicamos conmutatividad para reordenar como 18 + 2 + 35 y asociatividad para agrupar (18 + 2) + 35 = 20 + 35 = 55, facilitando el cálculo mental.

### Elementos Neutro e Inverso

El elemento neutro es aquel número que, al ser operado con cualquier valor real a, no modifica su valor original; para la suma es el 0 (a + 0 = a) y para la multiplicación es el 1 (a · 1 = a). El elemento inverso, en cambio, es aquel número que al ser operado con a cancela la cantidad para devolver el elemento neutro de dicha operación. El inverso aditivo (u opuesto) de a es -a, cumpliendo que a + (-a) = 0. El inverso multiplicativo (o recíproco) de un número a distinto de cero es 1/a, cumpliendo que a · (1/a) = 1. La falta de un inverso multiplicativo para el cero explica de forma rigurosa por qué la división entre cero no está definida en ℝ.

**Ejemplo.** El inverso aditivo de 7 es -7, pues 7 + (-7) = 0. El inverso multiplicativo de 4 es 1/4, ya que 4 · (1/4) = 1.

### Propiedad Distributiva

La propiedad distributiva vincula directamente la multiplicación con la adición dentro del conjunto de los números reales. Establece que multiplicar un número por la suma de dos o más sumandos equivale a multiplicar ese número por cada uno de los sumandos individualmente y luego sumar los productos obtenidos: a · (b + c) = a · b + a · c. Esta propiedad opera en ambas direcciones: de izquierda a derecha expande una expresión, mientras que de derecha a izquierda permite extraer un factor común. Es la base conceptual absoluta de toda la simplificación de términos en matemáticas. Comprender su correcto uso previene el error frecuente de intentar distribuir multiplicaciones sobre otras multiplicaciones.

**Ejemplo.** Al evaluar la expresión 6 · (10 + 4), podemos aplicar la propiedad distributiva calculando (6 · 10) + (6 · 4) = 60 + 24 = 84, obteniendo el mismo resultado que 6 · 14 = 84.

### Aplicación

Imagina que administras las finanzas de un proyecto de tecnología. Tienes 4 desarrolladores y cada uno trabaja 8 horas de programación a 25 EUR/hora y 2 horas de soporte a 25 EUR/hora. Puedes calcular el pago total operando 4 · (8 · 25 + 2 · 25). Con la propiedad distributiva extraes el factor común 25 y con la asociativa agrupas 4 · 25: (4 · 25) · (8 + 2) = 100 · 10 = 1000 EUR. Las propiedades operativas te permitieron simplificar un cálculo financiero complejo en una operación mental rápida.

### Práctica

1. En un inventario tienes 15 cajas de manzanas, recibes 8 y luego regalas 8. Reagrupas (15 + 8) - 8 como 15 + (8 - 8). ¿Qué propiedad justifica que 8 - 8, es decir 8 + (-8), sea igual a 0?
   - A) Propiedad asociativa de la adición
   - B) Propiedad del elemento neutro
   - C) Propiedad de la existencia del inverso aditivo
   - D) Propiedad conmutativa

2. Un estudiante calcula el área de dos terrenos rectangulares con las mismas dimensiones laterales (5 metros) y bases diferentes (3 metros y 4 metros). Él escribe 5 × (3 + 4) y afirma que es igual a (5 × 3) + (5 × 4). ¿Qué propiedad está aplicando correctamente?
   - A) Propiedad distributiva de la multiplicación respecto a la adición
   - B) Propiedad conmutativa de la multiplicación
   - C) Propiedad clausurativa
   - D) Propiedad del elemento neutro multiplicativo

3. Calculas el costo de 12 libros a 5 dólares cada uno y decides no comprar nada más: (12 × 5) + 0. ¿Qué propiedad justifica que (12 × 5) + 0 = 12 × 5?
   - A) Elemento neutro aditivo
   - B) Elemento neutro multiplicativo
   - C) Inverso multiplicativo
   - D) Propiedad distributiva

## 4. Valor Absoluto y Distancia Real

El valor absoluto de un número real x, denotado como |x|, representa la distancia no negativa entre x y el origen 0 en la recta real. Se define formalmente como |x| = x si x ≥ 0, y |x| = -x si x < 0. La distancia geométrica entre dos puntos cualesquiera a y b en la recta real se calcula mediante la fórmula d(a, b) = |a - b|.

### Definición formal e interpretación geométrica del valor absoluto

El valor absoluto de un número real x, denotado como |x|, representa la distancia geométrica desde ese número hasta el cero en la recta real. Puesto que las distancias en el espacio son siempre magnitudes no negativas, el valor absoluto de cualquier número nunca puede ser negativo. Formalmente, se define a trozos: |x| = x si x es mayor o igual a cero, y |x| = -x si x es menor que cero. El signo menos en la definición para valores negativos no produce un resultado negativo, sino que invierte el signo para transformarlo en positivo. Esta herramienta abstrae la dirección o sentido del número y conserva exclusivamente su magnitud absoluta.

**Ejemplo.** Para x = -7, aplicando la definición a trozos se obtiene | -7 | = -(-7) = 7, lo que indica que el número -7 se encuentra exactamente a 7 unidades de distancia respecto al cero.

### Distancia entre dos puntos en la recta real

La distancia entre dos números reales cualesquiera, a y b, se define como la longitud del segmento que los separa sobre la recta numérica. Esta separación se calcula mediante el valor absoluto de su diferencia, expresada formalmente como d(a, b) = |a - b|. Debido a la propiedad de simetría del valor absoluto, la distancia de a a b es exactamente idéntica a la distancia de b a a, por lo que |a - b| = |b - a|. Este concepto transforma la resta aritmética estándar en una medida geométrica no negativa de separación. Es la base indispensable para estructurar márgenes de tolerancia, errores de medición y vecindades en análisis matemático.

**Ejemplo.** La distancia entre a = 3 y b = -5 se calcula como d(3, -5) = |3 - (-5)| = |3 + 5| = |8| = 8 unidades.

### Propiedades algebraicas del valor absoluto

El valor absoluto cumple con reglas algebraicas específicas que facilitan el trabajo con expresiones complejas. La propiedad de no negatividad establece que |x| ≥ 0 para todo número real, y que |x| = 0 si y solo si x = 0. La propiedad multiplicativa indica que el valor absoluto de un producto es igual al producto de los valores absolutos: |a · b| = |a| · |b|. De forma equivalente, para la división se cumple que |a / b| = |a| / |b|, siempre que el denominador b sea distinto de cero. Conocer estas leyes te permite descomponer expresiones numéricas complejas en factores operables sin alterar la magnitud real del resultado.

**Ejemplo.** Dada la expresión |(-4) · 5|, al aplicar la propiedad multiplicativa se descompone en |-4| · |5| = 4 · 5 = 20, lo cual coincide con evaluar directamente |-20| = 20.

### Desigualdad triangular

La desigualdad triangular es una regla fundamental en matemáticas que establece que |a + b| ≤ |a| + |b| para cualesquiera números reales a y b. Geométricamente, afirma que la magnitud de la suma de dos números nunca puede ser mayor que la suma de sus magnitudes individuales. La igualdad (|a + b| = |a| + |b|) se alcanza únicamente cuando ambos números poseen el mismo signo o cuando al menos uno de ellos es cero. Si los números tienen signos opuestos, ocurre una cancelación parcial que reduce la magnitud total resultante. Esta propiedad es la herramienta principal en cálculo para acotar errores y estimar límites de variación.

**Ejemplo.** Si a = 7 y b = -3, se evalúa |7 + (-3)| = |4| = 4, mientras que |7| + |-3| = 7 + 3 = 10; por lo tanto, se verifica que 4 ≤ 10.

### Aplicación

En la fabricación de componentes de precisión, un perno de acero debe tener un diámetro nominal de 10 milímetros con una tolerancia máxima permitida de 0.05 milímetros. Si x representa la medida real obtenida de un perno, la condición de aceptación geométrica se expresa mediante la distancia real: |x - 10| ≤ 0.05. Si un inspector mide un perno y obtiene x = 9.92 mm, calcula |9.92 - 10| = |-0.08| = 0.08 mm. Como 0.08 es mayor que 0.05, el perno queda rechazado por exceder el margen de error permitido.

### Práctica

1. Un submarino se encuentra a 150 metros bajo el nivel del mar (-150 m) y un dron vuela a 300 metros sobre el nivel del mar (+300 m). ¿Cómo se plantea y calcula la distancia real vertical entre el submarino y el dron utilizando la definición formal de distancia en la recta real d(a, b) = |a - b|?
   - A) d(-150, 300) = |-150 - 300| = |-450| = 450 metros.
   - B) d(-150, 300) = |-150 + 300| = |150| = 150 metros.
   - C) d(-150, 300) = -150 - 300 = -450 metros.
   - D) d(-150, 300) = |-150| - |300| = 150 - 300 = -150 metros.

2. En un proceso industrial, la temperatura ideal de un reactor es de 25 °C. El margen de tolerancia permitido en la temperatura x se evalúa mediante la condición de distancia real |x - 25| ≤ 3. Si un sensor registra una temperatura de 21 °C, ¿cuál es la distancia real a la temperatura ideal y el reactor se encuentra dentro del margen permitido?
   - A) La distancia real es |21 - 25| = |-4| = -4 °C; sí está dentro del margen porque -4 es menor que 3.
   - B) La distancia real es |21 - 25| = |-4| = 4 °C; no está dentro del margen porque 4 no es menor ni igual a 3.
   - C) La distancia real es |21 + 25| = |46| = 46 °C; no está dentro del margen.
   - D) La distancia real es |25 - 21| = 4 °C; sí está dentro del margen porque se toma la diferencia positiva directa.

3. La cuenta bancaria de un comercio pasó de registrar un saldo deudor de -1,200 dólares a un saldo acreedor de 850 dólares al final del día. ¿Cuál fue la variación absoluta (distancia real en la recta numérica) del saldo bancario?
   - A) |-1,200 - 850| = |-2,050| = 2,050 dólares.
   - B) |-1,200| - |850| = 1,200 - 850 = 350 dólares.
   - C) -1,200 + 850 = -350 dólares.
   - D) |850 - (-1,200)| = |-350| = 350 dólares.

## Evaluación de la clase

1. ¿A qué conjuntos numéricos pertenece el número -5?
   - A) Únicamente al conjunto de los números naturales (ℕ).
   - B) A los números enteros (ℤ), racionales (ℚ) y reales (ℝ).
   - C) Únicamente al conjunto de los números irracionales.
   - D) A los números naturales (ℕ) y enteros (ℤ), pero no a los racionales (ℚ).

2. ¿Cuál de las siguientes afirmaciones define correctamente a los números irracionales?
   - A) Son aquellos que se pueden expresar como el cociente a/b de dos enteros, con b ≠ 0.
   - B) Son números enteros con signo negativo que no tienen decimales.
   - C) Son números reales que no se pueden expresar como la fracción a/b de dos enteros, con b ≠ 0, y tienen representación decimal infinita no periódica.
   - D) Son el resultado de sumar dos números naturales cualesquiera.

3. ¿Qué propiedad de los números reales se ilustra mediante la igualdad a · (b + c) = a · b + a · c?
   - A) Propiedad distributiva de la multiplicación respecto a la suma.
   - B) Propiedad conmutativa de la multiplicación.
   - C) Propiedad asociativa de la suma.
   - D) Propiedad del elemento neutro multiplicativo.

## Ideas clave

- Los números naturales sirven para contar elementos enteros positivos y en este curso empiezan en el uno; otros textos incluyen el cero.
- Los números enteros incluyen a los naturales, sus opuestos negativos y el cero, permitiendo representar deudas o temperaturas bajo cero.
- Los números racionales se expresan como la división de dos enteros a/b, donde el denominador b debe ser siempre distinto de cero.
- Los números irracionales tienen decimales infinitos no periódicos y nunca pueden representarse como una fracción exacta de dos números enteros.
- El conjunto de los números reales resulta de la unión completa entre el conjunto de números racionales y el de irracionales.
- La propiedad conmutativa establece que cambiar el orden de los sumandos o de los factores no altera el resultado final.
- La propiedad asociativa permite agrupar tres o más números de distintas maneras sin modificar el resultado de la suma o multiplicación.
- La propiedad distributiva aplica el factor externo multiplicándolo individualmente por cada sumando que se encuentra dentro del paréntesis.
- El elemento neutro de la suma es el cero, ya que al sumar cero a cualquier número real se obtiene el mismo número.
- El elemento neutro de la multiplicación es el uno, pues al multiplicar cualquier número real por uno se conserva su valor.
- El elemento inverso aditivo u opuesto de un número a es -a, haciendo que la suma de ambos sea igual a cero.
- El inverso multiplicativo o recíproco de a (diferente de cero) es 1/a, cuyo producto resulta siempre en la unidad.
- La propiedad de clausura garantiza que sumar o multiplicar dos números reales siempre da como resultado otro número real.
- La recta real permite asociar cada número real con un punto único sobre una recta con origen, sentido y unidad de medida.
- Transforma los números decimales periódicos a fracciones para confirmar de forma precisa su pertenencia al conjunto de los racionales.
- Recuerda siempre que la división por cero es una operación no definida dentro del conjunto de los números reales.
- Reconoce constantes como pi, e y raíces no exactas como irracionales para evitar errores al simplificar expresiones algebraicas.
- Respeta la jerarquía operativa primero agrupaciones, luego potencias, después multiplicaciones y divisiones de izquierda a derecha, y al final sumas y restas.
- Utiliza el valor absoluto para medir la distancia de un número respecto al cero, obteniendo siempre un valor no negativo.
- Aplica la propiedad de densidad de los reales sabiendo que entre dos números reales distintos siempre existen infinitos números intermedios.

## Soluciones

### Práctica 1

1. **B** — Paso 1: Analiza cada valor. El 5 pertenece a ℕ y a ℤ; el 0 y el -3 pertenecen a ℤ, pero no a ℕ. Paso 2: Observa que 2.5 (que es 5/2) y -1/4 son valores fraccionarios/decimales. Paso 3: Como ℕ y ℤ solo contienen números enteros sin parte decimal, el conjunto más reducido que abarca enteros, negativos y fracciones es el de los números racionales (ℚ).
2. **A** — Paso 1: Examina las propiedades de √2 y 2π. Ambos poseen infinitas cifras decimales no periódicas. Paso 2: Recuerda la definición: un número racional (ℚ) se expresa como el cociente de dos enteros, mientras que un irracional no puede representarse de esa manera. Paso 3: Por lo tanto, estos valores pertenecen al conjunto de los números irracionales (𝕀).
3. **C** — Paso 1: El número 45 es un entero positivo (pertenece a ℕ y a ℤ). Paso 2: El número -150 es un entero negativo (pertenece a ℤ, pero no a ℕ). Paso 3: Al combinar enteros positivos y negativos sin partes fraccionarias, el conjunto más ajustado que los reúne a ambos es el conjunto de los números enteros (ℤ).

### Práctica 2

1. **A** — En la recta numérica, cuanto más a la izquierda se ubica un número negativo, menor es su valor. Normalizando a dos cifras decimales: Alfa = -5.80, Gamma = -5.30 y Beta = -5.25. Al comparar sus posiciones de izquierda a derecha, se obtiene: -5.80 < -5.30 < -5.25. Por lo tanto, la secuencia correcta es Alfa < Gamma < Beta.
2. **B** — Paso 1: Homogeneizamos los denominadores. -3/4 equivale a -6/8. Paso 2: Comparamos en la recta numérica: -6/8 se encuentra a la derecha de -7/8, lo que significa que -3/4 > -7/8. Paso 3: Al estar a la derecha, -6/8 (-3/4) se encuentra más cerca del cero. Por lo tanto, P está más cerca de 0 y -3/4 > -7/8.
3. **A** — Paso 1: Convertimos los valores a forma decimal para alinearlos en la recta numérica: B = -1.500, A = -1.414 (aprox), D = -1.400, C = -1.333 (aprox). Paso 2: Identificamos los valores de izquierda a derecha en la recta real. El valor más a la izquierda (menor) es -1.500, seguido por -1.414, luego -1.400 y finalmente -1.333. Paso 3: Establecemos la cadena de desigualdades: -1.5 < -√2 < -1.40 < -4/3, lo que equivale a Cuenta B < Cuenta A < Cuenta D < Cuenta C.

### Práctica 3

1. **C** — Todo número real a tiene un inverso aditivo -a que cumple a + (-a) = 0; aquí, 8 + (-8) = 0. La asociativa permitió reagrupar antes, y el elemento neutro da el paso final: 15 + 0 = 15.
2. **A** — La propiedad distributiva establece que a × (b + c) = (a × b) + (a × c). En este caso, el número 5 multiplica a la suma de 3 y 4, lo cual se distribuye correctamente en ambos términos.
3. **A** — El 0 es el neutro de la suma: a + 0 = a. Con a = 12 × 5 = 60, se obtiene 60 + 0 = 60.

### Práctica 4

1. **A** — La distancia real entre dos puntos a y b en la recta numérica se define siempre como d(a, b) = |a - b|. Sustituyendo a = -150 y b = 300: d(-150, 300) = |-150 - 300| = |-450|. Por definición de valor absoluto, la distancia siempre es un valor no negativo, resultando en |-450| = 450 metros.
2. **B** — Paso 1: Calcula la distancia real d(21, 25) usando la fórmula |a - b|, lo que da |21 - 25| = |-4| = 4 °C. Paso 2: Evalúa la condición de tolerancia |x - 25| ≤ 3. Como 4 ≤ 3 es una proposición falsa, la temperatura de 21 °C supera el margen permitido por 1 °C y queda fuera de tolerancia.
3. **A** — La variación absoluta mide el cambio total entre dos estados sin importar el signo, lo cual equivale a la distancia real d(a, b) = |a - b|. Con a = -1,200 y b = 850: |-1,200 - 850| = |-2,050| = 2,050 dólares. Alternativamente, usando la propiedad de simetría |a - b| = |b - a|, se calcula |850 - (-1,200)| = |850 + 1,200| = |2,050| = 2,050 dólares.

### Evaluación

1. **B** — El número -5 es un entero negativo, por lo que pertenece a ℤ. Como todo entero se puede expresar como fracción (-5/1), también pertenece a ℚ, y al ser ℚ un subconjunto de ℝ, pertenece asimismo a los números reales.
2. **C** — Por definición, los números irracionales son aquellos números reales que no pueden expresarse como una fracción de enteros a/b (con b ≠ 0). Sus cifras decimales son infinitas y no forman un patrón periódico (por ejemplo, π o la raíz cuadrada de 2).
3. **A** — La propiedad distributiva indica que al multiplicar un factor por una suma, el resultado es igual a la suma de los productos de dicho factor por cada uno de los sumandos: a · (b + c) = a · b + a · c.
