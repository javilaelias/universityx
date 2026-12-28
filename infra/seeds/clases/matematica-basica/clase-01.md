# Clase 1. Conjuntos numéricos y propiedades de los números reales

**Curso:** Matemática Básica · **Estado:** en revisión

## Objetivos

- Los conjuntos numéricos, una familia que crece
- La recta numérica y el orden
- Las reglas de las operaciones en ℝ
- Valor absoluto: la distancia al cero

## Introducción

Mira tu celular: la batería marca 87 %, en Puno hace -3 °C, tu saldo es S/ 12.50 y la pantalla mide 6.1 pulgadas. Todos son números, pero no son del mismo tipo.

En esta clase vas a ordenar esa familia de números, verla dibujada en una recta y conocer las reglas que te dejan operar sin miedo. Al terminar podrás clasificar cualquier número, compararlo con otros y medir distancias con el valor absoluto.

## 1. Los conjuntos numéricos, una familia que crece

Primero contaste con los dedos. Luego aparecieron las deudas, la mitad de una pizza y números como π, que no caben en ninguna fracción. Cada vez que un problema no tenía solución, la familia de números creció, y así quedó: un conjunto dentro de otro.

![Óvalos anidados: ℕ dentro de ℤ, ℤ dentro de ℚ y ℚ dentro de ℝ; los irracionales 𝕀 ocupan la parte de ℝ que queda fuera de ℚ](figuras/clase-01-conjuntos.svg)

En este curso ℕ empieza en 1: el 0 es entero, pero no natural.

### Naturales (ℕ) y enteros (ℤ)

Los naturales son los de contar: ℕ = {1, 2, 3, ...}. Con ellos no puedes escribir una deuda de 20 soles ni el sótano 2 de un edificio. Para eso están los enteros, ℤ = {..., -2, -1, 0, 1, 2, ...}, que agregan los negativos y el cero.

En ℤ siempre puedes sumar, restar y multiplicar sin salirte del conjunto.

**Ejemplo.** En el ascensor, el sótano 2 es el piso -2: pertenece a ℤ y a ℝ, pero no a ℕ.

### Racionales (ℚ)

Un racional es todo número que puedes escribir como fracción a/b de dos enteros, con b ≠ 0. Ahí entran todos los enteros, porque 5 = 5/1. Su decimal siempre termina (3/4 = 0.75) o repite un bloque para siempre (1/3 = 0.333...).

**Ejemplo.** 0.454545... es racional: el bloque 45 se repite y el número es igual a 45/99 = 5/11.

### Irracionales (𝕀)

Hay números que ninguna fracción de enteros alcanza: π, el número e o √2. Su decimal es infinito y no periódico: nunca termina y ningún bloque de cifras se repite para siempre.

Ojo: tener infinitos decimales no basta. 0.333... también los tiene y es racional.

**Ejemplo.** √5 es irracional porque 5 no es un cuadrado perfecto: 2.2360679... no termina ni se vuelve periódico.

### Los reales (ℝ) y la inclusión

Si juntas racionales e irracionales obtienes los reales, ℝ. Todo real es una de las dos cosas, nunca ambas. La cadena completa es ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ, y cada punto de la recta numérica es un número real.

**Ejemplo.** El 5 está en todos a la vez: 5 ∈ ℕ, 5 ∈ ℤ, 5 ∈ ℚ y 5 ∈ ℝ.

### Aplicación

Si programas la app de una bodega, cada dato necesita su conjunto. Las ventas del día se cuentan con ℕ más el 0, porque puede haber días sin ventas. El saldo en soles necesita ℚ, por los céntimos y los saldos negativos.

Si calculas interés continuo con el número e, ya usas un irracional. Con el conjunto correcto, la app nunca acepta algo imposible como «-3.5 ventas».

### Práctica

1. Sofía anota cinco temperaturas en su cuaderno de laboratorio: 5 °C, -3 °C, 0 °C, 2.5 °C y -1/4 °C. ¿Cuál es el conjunto numérico más pequeño que contiene a TODOS esos datos?
   - A) Conjunto de los números enteros (ℤ)
   - B) Conjunto de los números racionales (ℚ)
   - C) Conjunto de los números irracionales (𝕀)
   - D) Conjunto de los números naturales (ℕ)

2. Un terreno cuadrado de 1 m de lado tiene una diagonal de √2 m, y una columna circular de 1 m de radio tiene un perímetro de 2π m. Ninguno se puede escribir como fracción a/b de enteros. ¿A qué conjunto pertenecen?
   - A) Conjunto de los números irracionales (𝕀)
   - B) Conjunto de los números racionales (ℚ)
   - C) Conjunto de los números enteros (ℤ)
   - D) Conjunto de los números naturales (ℕ)

3. En una bodega hay 45 cajas en el almacén y una cuenta con saldo de -150 soles. Solo con esos dos datos (45 y -150), ¿cuál es el conjunto más pequeño que los contiene sin necesitar decimales ni fracciones?
   - A) Conjunto de los números naturales (ℕ)
   - B) Conjunto de los números racionales (ℚ)
   - C) Conjunto de los números enteros (ℤ)
   - D) Conjunto de los números irracionales (𝕀)

## 2. La recta numérica y el orden

Imagina un termómetro acostado: el cero al centro, el calor a la derecha y el frío a la izquierda. Esa es la recta numérica, y cada número real tiene ahí un lugar exacto.

![Recta numérica de -5 a 5 con los puntos -2 y 3 marcados; entre ellos hay 5 unidades](figuras/clase-01-recta.svg)

Al comparar dos números a y b se cumple una sola de tres cosas: a < b, a = b o a > b. Esa regla se llama tricotomía.

### La recta numérica

El cero es el origen: los positivos van a la derecha y los negativos a la izquierda. Cada punto corresponde a un único número real. La distancia entre dos puntos es proporcional a la diferencia entre sus números.

**Ejemplo.** El 3 queda tres pasos a la derecha del cero y el -2, dos pasos a la izquierda: entre ellos hay 5 unidades.

### Menor que y mayor que

En la recta, el que está más a la izquierda es el menor. Con negativos engaña: 5 parece más que 1, pero a -5 °C hace más frío que a -1 °C.

La relación ≤ es reflexiva (a ≤ a), antisimétrica (si a ≤ b y b ≤ a, entonces a = b) y transitiva (si a ≤ b y b ≤ c, entonces a ≤ c). La relación < es transitiva, pero no reflexiva: ningún número es menor que sí mismo.

**Ejemplo.** -5 está más a la izquierda que -1, así que -5 < -1.

### Densidad

Entre dos reales distintos, por cercanos que estén, siempre cabe otro; de hecho, caben infinitos racionales e infinitos irracionales.

Ojo: densidad no es completitud. ℚ también es denso, pero deja huecos en la recta, como √2; ℝ es el conjunto que los llena.

**Ejemplo.** Entre 0.1 y 0.2 están 0.15, 0.105, 0.10001... y la lista nunca se acaba.

### Aplicación

Armas tu presupuesto del mes con los ingresos en positivo y los gastos en negativo. Si ganas 1200 soles y gastas 1500, el balance es 1200 + (-1500) = -300. Como -300 < 0, el punto cae a la izquierda del cero: debes 300 soles.

### Práctica

1. Un meteorólogo registra la temperatura de tres estaciones de montaña: Alfa (-5.8 °C), Beta (-5.25 °C) y Gamma (-5.3 °C). Si las ordenas en la recta numérica de la más fría a la menos fría, ¿qué relación de orden queda?
   - A) Estación Alfa (-5.8 °C) < Estación Gamma (-5.3 °C) < Estación Beta (-5.25 °C)
   - B) Estación Beta (-5.25 °C) < Estación Gamma (-5.3 °C) < Estación Alfa (-5.8 °C)
   - C) Estación Gamma (-5.3 °C) < Estación Alfa (-5.8 °C) < Estación Beta (-5.25 °C)
   - D) Estación Alfa (-5.8 °C) < Estación Beta (-5.25 °C) < Estación Gamma (-5.3 °C)

2. Un dron submarino mide su posición respecto al nivel del mar, que es el 0 km. Primero está en P = -3/4 km y luego en Q = -7/8 km. ¿Qué posición está más cerca de la superficie y cómo se comparan?
   - A) Q está más cerca de 0; -7/8 > -3/4
   - B) P está más cerca de 0; -3/4 > -7/8
   - C) P está más cerca de 0; -7/8 > -3/4
   - D) Q está más cerca de 0; -3/4 < -7/8

3. Cuatro cuentas de inversión tienen estos saldos, en miles de soles: A (-√2 ≈ -1.414), B (-1.5), C (-4/3 ≈ -1.333) y D (-1.40). ¿Cuál es el orden de menor a mayor saldo según su lugar en la recta numérica?
   - A) Cuenta B (-1.5) < Cuenta A (-√2) < Cuenta D (-1.40) < Cuenta C (-4/3)
   - B) Cuenta C (-4/3) < Cuenta D (-1.40) < Cuenta A (-√2) < Cuenta B (-1.5)
   - C) Cuenta B (-1.5) < Cuenta D (-1.40) < Cuenta A (-√2) < Cuenta C (-4/3)
   - D) Cuenta A (-√2) < Cuenta B (-1.5) < Cuenta C (-4/3) < Cuenta D (-1.40)

## 3. Las reglas de las operaciones en ℝ

Cuando calculas un vuelto, reordenas y agrupas números sin pensarlo. Puedes hacerlo porque ℝ cumple unas reglas fijas. La primera es la clausura: sumar o multiplicar dos reales siempre da otro real (√2 + 3 y √2 · 3 siguen siendo reales), así que las demás reglas se aplican sin salir de ℝ.

Eso sí: conmutativa y asociativa valen para sumar y multiplicar, no para restar ni dividir. 8 - 3 no es lo mismo que 3 - 8.

### Conmutativa y asociativa

Conmutativa: el orden no cambia el resultado, a + b = b + a y a · b = b · a. Asociativa: la forma de agrupar tampoco, (a + b) + c = a + (b + c) y (a · b) · c = a · (b · c). Juntas te dejan buscar parejas fáciles para calcular de cabeza.

**Ejemplo.** 18 + 35 + 2: reordena a 18 + 2 + 35 y agrupa (18 + 2) + 35 = 20 + 35 = 55.

### Neutros e inversos

El neutro no cambia nada: a + 0 = a y a · 1 = a. El inverso te devuelve al neutro: el opuesto o inverso aditivo cumple a + (-a) = 0, y el recíproco o inverso multiplicativo cumple a · (1/a) = 1 cuando a ≠ 0.

El 0 no tiene recíproco, y por eso dividir entre cero no está definido en ℝ.

**Ejemplo.** El opuesto de 7 es -7, porque 7 + (-7) = 0. El recíproco de 4 es 1/4, porque 4 · (1/4) = 1.

### Distributiva

Multiplicar un número por una suma es lo mismo que multiplicarlo por cada sumando y luego sumar: a · (b + c) = a · b + a · c. Mírala como un área: un rectángulo de 6 por (10 + 4) se parte en dos rectángulos.

![Rectángulo de 6 por 14 partido en dos: 6 por 10 da 60 y 6 por 4 da 24; juntos suman 84](figuras/clase-01-distributiva.svg)

Leída al revés, sirve para sacar factor común. Ojo: una multiplicación no se distribuye sobre otra; 2 · (3 · 4) no es (2 · 3) · (2 · 4).

**Ejemplo.** 6 · (10 + 4) = 6 · 10 + 6 · 4 = 60 + 24 = 84, igual que 6 · 14 = 84.

### Aplicación

Pagas a 4 desarrolladores: cada uno trabaja 8 horas de programación y 2 de soporte, todas a 25 soles la hora. El total es 4 · (8 · 25 + 2 · 25).

Con la distributiva sacas el factor común 25 y con la asociativa agrupas 4 · 25: (4 · 25) · (8 + 2) = 100 · 10 = 1000 soles. Un cálculo largo se volvió una cuenta de cabeza.

### Práctica

1. Tienes 15 cajas de manzanas, recibes 8 y luego regalas 8. Reagrupas (15 + 8) - 8 como 15 + (8 - 8). ¿Qué propiedad justifica que 8 - 8, es decir 8 + (-8), sea igual a 0?
   - A) Propiedad asociativa de la adición
   - B) Propiedad del elemento neutro
   - C) Propiedad de la existencia del inverso aditivo
   - D) Propiedad conmutativa

2. Dos terrenos rectangulares tienen el mismo ancho, 5 m, y largos de 3 m y 4 m. Escribes 5 × (3 + 4) y dices que es igual a (5 × 3) + (5 × 4). ¿Qué propiedad aplicas?
   - A) Propiedad distributiva de la multiplicación respecto a la adición
   - B) Propiedad conmutativa de la multiplicación
   - C) Propiedad clausurativa
   - D) Propiedad del elemento neutro multiplicativo

3. Compras 12 libros a 5 soles cada uno y nada más: (12 × 5) + 0. ¿Qué propiedad justifica que (12 × 5) + 0 = 12 × 5?
   - A) Elemento neutro aditivo
   - B) Elemento neutro multiplicativo
   - C) Inverso multiplicativo
   - D) Propiedad distributiva

## 4. Valor absoluto: la distancia al cero

Si caminas 7 cuadras al este o 7 al oeste, igual caminaste 7 cuadras. El valor absoluto mide justo eso: cuánto, sin importar hacia dónde.

![Recta numérica con dos flechas que llegan al cero, una desde -7 y otra desde 7; las dos miden 7](figuras/clase-01-valor-absoluto.svg)

### Qué es |x|

|x| es la distancia de x al cero, así que nunca es negativo. Se define por casos: |x| = x si x ≥ 0, y |x| = -x si x < 0.

Ojo: ese -x no da un negativo. Le cambia el signo a un número que ya era negativo.

**Ejemplo.** |-7| = -(-7) = 7: el -7 está a 7 unidades del cero.

### Distancia entre dos puntos

La distancia entre a y b es d(a, b) = |a - b|. El orden no importa, porque |a - b| = |b - a|. Así una resta se vuelve una medida que nunca es negativa, la base de los márgenes de error y las tolerancias.

**Ejemplo.** d(3, -5) = |3 - (-5)| = |3 + 5| = |8| = 8 unidades.

### Propiedades del valor absoluto

Nunca es negativo: |x| ≥ 0, y |x| = 0 solo si x = 0. Se reparte en productos y cocientes: |a · b| = |a| · |b| y |a / b| = |a| / |b| si b ≠ 0.

En la suma, en cambio, no se reparte, como verás en la desigualdad triangular.

**Ejemplo.** |(-4) · 5| = |-4| · |5| = 4 · 5 = 20, igual que |-20| = 20.

### Desigualdad triangular

Para cualesquiera reales a y b, |a + b| ≤ |a| + |b|. Si a y b tienen signos opuestos, se cancelan en parte y la suma se achica. La igualdad solo se da cuando tienen el mismo signo o uno de ellos es cero.

**Ejemplo.** Con a = 7 y b = -3: |7 + (-3)| = |4| = 4, mientras que |7| + |-3| = 7 + 3 = 10; y 4 ≤ 10.

### Aplicación

Un perno debe medir 10 mm de diámetro, con una tolerancia de 0.05 mm: se acepta si |x - 10| ≤ 0.05. El inspector mide x = 9.92 mm y calcula |9.92 - 10| = |-0.08| = 0.08 mm. Como 0.08 > 0.05, el perno se rechaza.

### Práctica

1. Un submarino está a 150 m bajo el nivel del mar (-150 m) y un dron vuela a 300 m sobre él (+300 m). ¿Cómo se plantea y calcula la distancia vertical entre ellos con d(a, b) = |a - b|?
   - A) d(-150, 300) = |-150 - 300| = |-450| = 450 metros.
   - B) d(-150, 300) = |-150 + 300| = |150| = 150 metros.
   - C) d(-150, 300) = -150 - 300 = -450 metros.
   - D) d(-150, 300) = |-150| - |300| = 150 - 300 = -150 metros.

2. Un reactor debe estar a 25 °C y se tolera la temperatura x si |x - 25| ≤ 3. El sensor marca 21 °C. ¿Cuál es la distancia a la temperatura ideal y el reactor está dentro del margen?
   - A) La distancia real es |21 - 25| = |-4| = -4 °C; sí está dentro del margen porque -4 es menor que 3.
   - B) La distancia real es |21 - 25| = |-4| = 4 °C; no está dentro del margen porque 4 no es menor ni igual a 3.
   - C) La distancia real es |21 + 25| = |46| = 46 °C; no está dentro del margen.
   - D) La distancia real es |25 - 21| = 4 °C; sí está dentro del margen porque se toma la diferencia positiva directa.

3. El saldo de un comercio pasó de una deuda de -1,200 dólares a un saldo a favor de 850 dólares al final del día. ¿Cuál fue la variación absoluta, es decir, la distancia en la recta numérica?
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

- Los naturales sirven para contar y en este curso empiezan en 1; otros textos incluyen el cero.
- Los enteros suman a los naturales sus opuestos negativos y el cero: sirven para deudas, sótanos y temperaturas bajo cero.
- Un racional se escribe como a/b de dos enteros, con el denominador b siempre distinto de cero.
- Un irracional tiene decimales infinitos no periódicos y nunca es una fracción exacta de dos enteros.
- Los reales son la unión de los racionales y los irracionales.
- Conmutativa: cambiar el orden de los sumandos o de los factores no altera el resultado.
- Asociativa: puedes agrupar tres o más números de distintas maneras sin cambiar la suma ni el producto.
- Distributiva: el factor de afuera multiplica a cada sumando del paréntesis.
- El neutro de la suma es el cero: sumarlo no cambia el número.
- El neutro de la multiplicación es el uno: multiplicar por uno conserva el valor.
- El opuesto o inverso aditivo de a es -a, y la suma de ambos es cero.
- El recíproco o inverso multiplicativo de a, con a distinto de cero, es 1/a, y su producto es uno.
- Clausura: sumar o multiplicar dos reales siempre da otro real.
- La recta real asocia cada número real a un punto único de una recta con origen, sentido y unidad de medida.
- Pasa un decimal periódico a fracción para confirmar que es racional.
- La división entre cero no está definida en los reales.
- Reconoce π, e y las raíces no exactas como irracionales para no equivocarte al simplificar.
- Jerarquía de operaciones: primero agrupaciones, luego potencias, después multiplicaciones y divisiones de izquierda a derecha, y al final sumas y restas.
- El valor absoluto mide la distancia de un número al cero, y nunca es negativo.
- Densidad: entre dos reales distintos siempre hay infinitos números intermedios.

## Soluciones

### Práctica 1

1. **B** — El 5 está en ℕ; el 0 y el -3, en ℤ. Pero 2.5 = 5/2 y -1/4 son fracciones, y ni ℕ ni ℤ las contienen. El conjunto más pequeño que reúne enteros y fracciones es ℚ.
2. **A** — √2 y 2π tienen decimales infinitos no periódicos y no son cociente de dos enteros. Eso es justo la definición de irracional: pertenecen a 𝕀.
3. **C** — 45 es natural, pero -150 es un entero negativo y no está en ℕ. Como no hay fracciones, no hace falta llegar a ℚ: el conjunto más ajustado es ℤ.

### Práctica 2

1. **A** — Con dos decimales: Alfa = -5.80, Gamma = -5.30 y Beta = -5.25. El más a la izquierda es -5.80, luego -5.30 y al final -5.25. Por eso Alfa < Gamma < Beta.
2. **B** — Lleva las dos a octavos: -3/4 = -6/8. En la recta, -6/8 queda a la derecha de -7/8, así que -3/4 > -7/8 y P está más cerca del 0.
3. **A** — En decimales: B = -1.500, A ≈ -1.414, D = -1.400 y C ≈ -1.333. De izquierda a derecha en la recta: -1.5 < -√2 < -1.40 < -4/3, es decir, B < A < D < C.

### Práctica 3

1. **C** — Todo real a tiene un opuesto -a con a + (-a) = 0; aquí, 8 + (-8) = 0. La asociativa sirvió para reagrupar antes, y el neutro da el último paso: 15 + 0 = 15.
2. **A** — Es a × (b + c) = (a × b) + (a × c) con a = 5, b = 3 y c = 4: el 5 multiplica a cada sumando. Es la distributiva, igual que en la figura del rectángulo.
3. **A** — El 0 es el neutro de la suma: a + 0 = a. Con a = 12 × 5 = 60, queda 60 + 0 = 60.

### Práctica 4

1. **A** — Con a = -150 y b = 300: d = |-150 - 300| = |-450| = 450 metros. Una distancia nunca es negativa, por eso C y D no pueden ser.
2. **B** — |21 - 25| = |-4| = 4 °C. La condición pide 4 ≤ 3, que es falso: el reactor se pasa del margen por 1 °C.
3. **A** — La variación absoluta es d(a, b) = |a - b|: |-1,200 - 850| = |-2,050| = 2,050 dólares. Al revés da lo mismo: |850 - (-1,200)| = |2,050| = 2,050.

### Evaluación

1. **B** — -5 es un entero negativo, así que está en ℤ. Como -5 = -5/1, también está en ℚ, y como ℚ ⊂ ℝ, es real.
2. **C** — Un irracional es un real que no es fracción de enteros; su decimal es infinito y no periódico, como π o √2. La opción A es la definición de racional.
3. **A** — Multiplicar un factor por una suma da lo mismo que sumar los productos del factor por cada sumando: es la distributiva.
