# Clase 2. Potencias, radicales y logaritmos

**Curso:** Matemática Básica · **Estado:** en revisión

## Objetivos

- Potencias: multiplicar lo mismo varias veces
- Exponente cero, negativo y notación científica
- Radicales: deshacer la potencia
- Logaritmos: encontrar el exponente

## Introducción

Tu celular tiene 128 GB, un video se comparte y en pocas horas lo ven miles, y tus ahorros crecen con interés sobre interés. Detrás de todo eso hay multiplicaciones que se repiten.

En esta clase vas a escribirlas como potencias, a deshacerlas con raíces y a encontrar el exponente que falta con logaritmos. Al terminar podrás simplificar expresiones, escribir cantidades enormes o diminutas y calcular en cuánto tiempo se duplica un ahorro.

## 1. Potencias: multiplicar lo mismo varias veces

Envías un mensaje a 2 personas y cada una lo reenvía a otras 2. En el quinto paso lo reciben 2 · 2 · 2 · 2 · 2 = 32 personas. Escribirlo así cansa, por eso se abrevia como 2⁵.

![Cadena de cuadros que se duplican: 2, 4, 8, 16 y 32, es decir, de 2¹ a 2⁵](figuras/clase-02-potencias.svg)

El 2 es la base: el número que se repite. El 5 es el exponente: cuántas veces se repite.

### Qué es una potencia

Si n es un número natural, aⁿ = a · a · ... · a, con n factores iguales a a. Así, a¹ = a.

Ojo: con negativos, los paréntesis mandan. (-3)² = 9, porque se eleva el -3 completo. En cambio, -3² = -9, porque solo se eleva el 3.

**Ejemplo.** 5³ = 5 · 5 · 5 = 125. No es 5 · 3 = 15.

### Producto y cociente de la misma base

Al multiplicar potencias de la misma base se suman los exponentes: aᵐ · aⁿ = aᵐ⁺ⁿ. Al dividirlas se restan: aᵐ / aⁿ = aᵐ⁻ⁿ, con a ≠ 0.

Solo sirve si la base es la misma.

**Ejemplo.** 2³ · 2⁴ = 2⁷ = 128, y 10⁵ / 10² = 10³ = 1000.

### Potencia de una potencia, de un producto y de un cociente

Una potencia elevada a otra multiplica los exponentes: (aᵐ)ⁿ = aᵐⁿ. El exponente sí se reparte en productos y cocientes: (a · b)ⁿ = aⁿ · bⁿ y (a / b)ⁿ = aⁿ / bⁿ, con b ≠ 0.

En sumas no se reparte: (2 + 3)² = 25, pero 2² + 3² = 13.

**Ejemplo.** (3²)³ = 3⁶ = 729, y (2 · 5)³ = 2³ · 5³ = 8 · 125 = 1000.

### Aplicación

Guardas fotos en una memoria de 2⁵ GB, es decir, 32 GB. Como 1 GB = 2¹⁰ MB, tienes 2⁵ · 2¹⁰ = 2¹⁵ MB. Si cada foto pesa 2² MB (4 MB), caben 2¹⁵ / 2² = 2¹³ = 8192 fotos.

### Práctica

1. En una feria de Huancayo, cada caja tiene 3⁴ caramelos y hay 3² cajas. ¿Cuántos caramelos hay en total, escrito como una sola potencia?
   - A) 3⁸
   - B) 9⁶
   - C) 3⁶
   - D) 6⁶

2. Lucía calcula -4² y su hermano calcula (-4)². ¿Qué resultados obtienen, en ese orden?
   - A) -16 y 16
   - B) 16 y 16
   - C) -16 y -16
   - D) -8 y 8

3. Simplifica (x⁵ · x²) / x³, con x ≠ 0.
   - A) x¹⁰
   - B) x⁴
   - C) x⁷
   - D) x³

## 2. Exponente cero, negativo y notación científica

Mira la secuencia 10³ = 1000, 10² = 100, 10¹ = 10. Cada vez que el exponente baja 1, el resultado se divide entre 10. Si sigues, salen 10⁰ = 1 y 10⁻¹ = 0.1.

![Escala de potencias de 10, de 10³ = 1000 a 10⁻² = 0.01; cada paso a la derecha divide entre 10](figuras/clase-02-escala.svg)

Así las potencias sirven también para cantidades muy pequeñas.

### Exponente cero

Para todo a ≠ 0, a⁰ = 1. La razón: aⁿ / aⁿ vale 1 y, por la ley del cociente, también vale aⁿ⁻ⁿ = a⁰.

0⁰ no se define en este curso.

**Ejemplo.** 7⁰ = 1, (-2)⁰ = 1 y (3/4)⁰ = 1.

### Exponente negativo

Para a ≠ 0, a⁻ⁿ = 1 / aⁿ. El signo del exponente indica que se toma el recíproco.

Ojo: un exponente negativo no vuelve negativo el resultado. 2⁻³ es 1/8, no -8.

**Ejemplo.** 5⁻² = 1/25 = 0.04, y (2/3)⁻² = (3/2)² = 9/4.

### Notación científica

Un número positivo se escribe como c × 10ⁿ, con 1 ≤ c < 10 y n entero. El exponente dice cuántos lugares se mueve el punto decimal: positivo para números grandes, negativo para los pequeños.

**Ejemplo.** La distancia media de la Tierra al Sol, unos 149 600 000 km, es 1.496 × 10⁸ km; 0.000007 m es 7 × 10⁻⁶ m.

### Aplicación

Un laboratorio cuenta 3 × 10⁴ bacterias y cada una mide 2 × 10⁻⁶ m. Puestas en fila, medirían (3 × 10⁴) · (2 × 10⁻⁶) = 6 × 10⁻² m, es decir, 6 cm. Se multiplican los números y se suman los exponentes de 10.

### Práctica

1. ¿Cuánto vale 4⁻² + 4⁰?
   - A) -15
   - B) 17/16
   - C) 1/16
   - D) -16

2. La población de una ciudad es de unas 9 750 000 personas. ¿Cómo se escribe en notación científica?
   - A) 9.75 × 10⁶
   - B) 97.5 × 10⁵
   - C) 9.75 × 10⁵
   - D) 0.975 × 10⁷

3. Un archivo se transmite en (8 × 10⁶) / (2 × 10³) segundos. ¿Cuánto tarda?
   - A) 4 × 10² s
   - B) 6 × 10³ s
   - C) 4 × 10⁹ s
   - D) 4 × 10³ s

## 3. Radicales: deshacer la potencia

Quieres un huerto cuadrado de 50 m². ¿Cuánto mide cada lado? Buscas el número positivo que al cuadrado dé 50: la raíz cuadrada de 50, que se escribe √50.

![Cuadrado de área 50 metros cuadrados partido en 25 cuadros de 2 metros cuadrados; cada lado mide 5 veces raíz de 2](figuras/clase-02-raiz.svg)

La figura muestra que √50 = 5√2, algo más de 7 m.

### La raíz enésima

ⁿ√a = b significa que bⁿ = a, donde n es un natural mayor que 1. Si n es par, se pide a ≥ 0 y se toma b ≥ 0. Si n es impar, a puede ser negativo.

Ojo: √9 es 3, no ±3. Y √(x²) = |x|.

**Ejemplo.** ³√8 = 2, ³√(-27) = -3 y √(-4) no existe en ℝ.

### Propiedades y simplificación

Con a, b ≥ 0: ⁿ√(a · b) = ⁿ√a · ⁿ√b, y si b > 0, ⁿ√(a / b) = ⁿ√a / ⁿ√b. Para simplificar, saca del radical los factores que son potencias exactas.

En sumas no se reparte: √(9 + 16) = 5, pero √9 + √16 = 7.

**Ejemplo.** √50 = √(25 · 2) = 5√2, y 5√2 + 3√2 = 8√2.

### Exponente fraccionario

Una raíz también es una potencia: para a > 0, a^(1/n) = ⁿ√a y a^(m/n) = ⁿ√(aᵐ). Por eso las leyes de exponentes también sirven con radicales.

**Ejemplo.** 8^(2/3) = (³√8)² = 2² = 4, y 25^(1/2) = 5.

### Racionalizar el denominador

Racionalizar es quitar la raíz del denominador sin cambiar el valor: se multiplica arriba y abajo por lo mismo. Con una sola raíz, por esa raíz. Con una suma o resta, por el conjugado, que tiene el signo contrario al medio.

**Ejemplo.** 6/√3 = 6√3/3 = 2√3, y 4/(√5 - 1) = 4(√5 + 1)/(5 - 1) = √5 + 1.

### Aplicación

Vas a cercar el huerto de 50 m². Cada lado mide 5√2 m, así que el perímetro es 4 · 5√2 = 20√2 m, unos 28.3 m. Guarda la raíz hasta el final y redondea una sola vez: así no arrastras errores.

### Práctica

1. Un mantel cuadrado tiene 72 dm² de área. ¿Cuánto mide su lado, en forma simplificada?
   - A) 36 dm
   - B) 2√6 dm
   - C) 6√2 dm
   - D) 8√3 dm

2. ¿Cuánto vale 27^(2/3)?
   - A) 9
   - B) 18
   - C) 3
   - D) 81

3. Al racionalizar 10/√5, ¿qué resultado se obtiene?
   - A) √2
   - B) 2√5
   - C) 10√5
   - D) 2

## 4. Logaritmos: encontrar el exponente

Un video tiene 1 vista y cada hora las vistas se duplican. ¿En cuántas horas habrá 32? Buscas el x que cumple 2ˣ = 32. La respuesta es 5, y se escribe log₂(32) = 5.

![La igualdad 2 elevado a 5 igual 32 y su forma logarítmica, logaritmo en base 2 de 32 igual 5, y debajo se nombran la base, el exponente y el resultado](figuras/clase-02-logaritmo.svg)

Un logaritmo es un exponente: responde «¿a cuánto elevo la base para llegar a este número?».

### Definición

logₐ(N) = x significa que aˣ = N. Se pide a > 0, a ≠ 1 y N > 0. Por eso no existe el logaritmo de 0 ni de un negativo en ℝ.

Dos casos salen solos: logₐ(1) = 0 y logₐ(a) = 1.

**Ejemplo.** log₃(81) = 4 porque 3⁴ = 81, y log₂(1/8) = -3 porque 2⁻³ = 1/8.

### Propiedades

Con M y N positivos: logₐ(M · N) = logₐ(M) + logₐ(N); logₐ(M / N) = logₐ(M) - logₐ(N); y logₐ(Mᵏ) = k · logₐ(M).

Ojo: en general, logₐ(M + N) no es logₐ(M) + logₐ(N).

**Ejemplo.** log(4) + log(25) = log(100) = 2.

### Logaritmo decimal, natural y cambio de base

log sin base es el decimal (base 10) y ln es el natural (base e ≈ 2.718). Las calculadoras traen ambos. Para otra base se usa el cambio de base: logₐ(N) = log(N) / log(a).

**Ejemplo.** log₂(10) = log(10) / log(2) ≈ 1 / 0.3010 ≈ 3.32.

### Aplicación

Depositas S/ 1000 al 10 % anual compuesto y quieres llegar a S/ 2000: planteas 1000 · 1.1ᵗ = 2000, o sea, 1.1ᵗ = 2. Aplicas logaritmo: t = log(2) / log(1.1) ≈ 7.27 años. Si el interés se abona una vez al año, lo logras al cumplir el año 8.

### Práctica

1. ¿Cuánto vale log₅(125)?
   - A) 25
   - B) 5
   - C) 2
   - D) 3

2. Si log(2) ≈ 0.3010 y log(3) ≈ 0.4771, ¿cuánto vale aproximadamente log(12)?
   - A) 1.0791
   - B) 0.2872
   - C) 0.7781
   - D) 1.2552

3. Una colonia de bacterias empieza con 100 y se duplica cada hora. ¿En cuántas horas llega a 6400?
   - A) 64 horas
   - B) 6 horas
   - C) 32 horas
   - D) 8 horas

## Evaluación de la clase

1. ¿Cuál es el resultado de (2³)² / 2⁴, escrito como número?
   - A) 2
   - B) 8
   - C) 4
   - D) 16

2. ¿Cuál es la forma simplificada de √18 + √8?
   - A) 5√2
   - B) √26
   - C) 13√2
   - D) 6√2

3. ¿Qué igualdad significa lo mismo que log₄(64) = 3?
   - A) 3⁴ = 64
   - B) 4³ = 64
   - C) 64³ = 4
   - D) 4 · 3 = 64

## Ideas clave

- Una potencia aⁿ, con n natural, es el producto de n factores iguales a a.
- (-a)² es positivo, mientras que -a² es negativo si a ≠ 0: mira los paréntesis.
- Al multiplicar potencias de la misma base, los exponentes se suman.
- Al dividir potencias de la misma base, los exponentes se restan.
- Una potencia de otra potencia multiplica los exponentes.
- El exponente se reparte en productos y cocientes, nunca en sumas ni restas.
- Todo número distinto de cero elevado a cero da 1.
- Un exponente negativo indica el recíproco, no un resultado negativo.
- En notación científica el número se escribe como c × 10ⁿ, con 1 ≤ c < 10.
- La raíz enésima de a es el número que elevado a n da a.
- En ℝ no existe la raíz de índice par de un número negativo.
- √(x²) es |x|, no siempre x.
- Para simplificar un radical, saca los factores que son potencias exactas.
- Solo se suman radicales semejantes: mismo índice y misma cantidad subradical.
- Un exponente fraccionario m/n es una raíz de índice n y una potencia m.
- Racionalizar quita la raíz del denominador sin cambiar el valor.
- Un logaritmo es el exponente al que se eleva la base para obtener el número.
- Solo hay logaritmo de números positivos, con base positiva y distinta de 1.
- El logaritmo convierte productos en sumas, cocientes en restas y potencias en productos.
- Con el cambio de base, la calculadora resuelve logaritmos de cualquier base.

## Soluciones

### Práctica 1

1. **C** — Misma base: se suman los exponentes. 3² · 3⁴ = 3⁶ = 729 caramelos. La base no se multiplica ni se suma.
2. **A** — En -4² se eleva solo el 4 y luego se pone el signo: -16. En (-4)² se eleva el -4: (-4) · (-4) = 16.
3. **B** — Arriba se suman los exponentes: x⁵ · x² = x⁷. Al dividir se restan: x⁷ / x³ = x⁴.

### Práctica 2

1. **B** — 4⁻² = 1/16 y 4⁰ = 1. La suma es 1/16 + 1 = 17/16.
2. **A** — El punto se mueve 6 lugares: 9.75 × 10⁶. Las opciones con 97.5 y 0.975 valen lo mismo, pero no cumplen 1 ≤ c < 10.
3. **D** — Se dividen los números, 8 / 2 = 4, y se restan los exponentes, 6 - 3 = 3. Son 4 × 10³ = 4000 segundos.

### Práctica 3

1. **C** — El lado es √72 = √(36 · 2) = 6√2 dm, unos 8.5 dm.
2. **A** — Primero la raíz cúbica: ³√27 = 3. Luego el cuadrado: 3² = 9.
3. **B** — 10/√5 = (10 · √5)/(√5 · √5) = 10√5/5 = 2√5.

### Práctica 4

1. **D** — Pregúntate a qué exponente hay que elevar 5 para obtener 125. Como 5³ = 125, el logaritmo es 3.
2. **A** — 12 = 2² · 3, así que log(12) = 2 · log(2) + log(3) ≈ 0.6020 + 0.4771 = 1.0791.
3. **B** — 100 · 2ᵗ = 6400 da 2ᵗ = 64. Entonces t = log₂(64) = 6 horas.

### Evaluación

1. **C** — (2³)² = 2⁶, y 2⁶ / 2⁴ = 2² = 4.
2. **A** — √18 = 3√2 y √8 = 2√2; juntas suman 5√2. No se pueden sumar los números de dentro.
3. **B** — La base del logaritmo es la base de la potencia y el logaritmo es el exponente: 4³ = 64.
