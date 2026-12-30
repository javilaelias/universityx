# Clase 8. Funciones lineales, cuadráticas y polinómicas

**Curso:** Matemática Básica · **Estado:** en revisión

## Objetivos

- La función lineal
- La función cuadrática y su vértice
- Ceros y problemas de máximo
- Funciones polinómicas

## Introducción

Pagas una inscripción en el gimnasio y luego lo mismo cada mes. Lanzas una pelota y ves que sube, frena y baja. Son dos formas distintas de cambiar, y cada una tiene su propia función.

Al terminar esta clase podrás graficar rectas y parábolas, hallar máximos y mínimos y reconocer los rasgos de un polinomio.

## 1. La función lineal

Un gimnasio cobra S/ 30 de inscripción y S/ 50 por mes. Cada mes que pasa, el total sube exactamente lo mismo.

![Recta y = 2x + 1: al avanzar 1 en el eje x, la recta sube 2](figuras/clase-08-pendiente.svg)

Cuando algo cambia a ritmo constante, su gráfica es una recta.

### Función lineal

Tiene la forma f(x) = mx + b, donde m y b son números fijos. Su gráfica es una recta.

b es el valor cuando x = 0: la recta corta el eje y en (0, b).

**Ejemplo.** En el gimnasio, f(x) = 50x + 30, con x en meses. Por 4 meses pagas f(4) = 230 soles.

### Pendiente

m indica cuánto cambia la salida cuando x aumenta en 1. Con dos puntos se calcula m = (y₂ - y₁)/(x₂ - x₁).

Ojo: resta las coordenadas en el mismo orden arriba y abajo.

**Ejemplo.** Por (1, 3) y (2, 5) la pendiente es (5 - 3)/(2 - 1) = 2.

### Sube, baja o se mantiene

Si m > 0, la recta sube hacia la derecha. Si m < 0, baja. Si m = 0, es horizontal y la función es constante.

**Ejemplo.** Un tanque con 500 litros que pierde 20 por minuto se describe con v(t) = 500 - 20t: la pendiente es -20.

### Aplicación

Para comparar dos planes de celular, escribe cada uno como mx + b. El cargo fijo es b y el precio por unidad extra es m. Así sabes desde qué consumo te conviene cada uno.

### Práctica

1. ¿Cuál es la pendiente de la recta que pasa por (1, 4) y (3, 10)?
   - A) 6
   - B) 3
   - C) 1/3
   - D) 2

2. Una vela mide 20 cm y se consume 2 cm por hora. ¿Después de cuántas horas medirá 8 cm?
   - A) 14
   - B) 4
   - C) 6
   - D) 10

3. ¿Qué función lineal tiene pendiente 2 y pasa por (1, 5)?
   - A) f(x) = 2x + 3
   - B) f(x) = 2x + 5
   - C) f(x) = 5x + 2
   - D) f(x) = 2x - 3

## 2. La función cuadrática y su vértice

El chorro de agua de una pileta sube, llega a lo más alto y cae. Esa curva se llama parábola y no cambia a ritmo constante.

![Parábola de y = x² - 4x + 3 que abre hacia arriba, con eje de simetría en x = 2 y vértice en (2, -1)](figuras/clase-08-vertice.svg)

### Función cuadrática

Tiene la forma f(x) = ax² + bx + c, con a distinto de cero. Su gráfica es una parábola que corta el eje y en (0, c).

Si a > 0 abre hacia arriba; si a < 0, hacia abajo.

**Ejemplo.** f(x) = x² - 4x + 3 abre hacia arriba porque a = 1, y corta el eje y en (0, 3).

### Vértice

Es el punto más bajo o más alto de la parábola. Su entrada es x = -b/(2a) y su salida se obtiene evaluando f en ese valor.

Ojo: toma b con su signo.

**Ejemplo.** En f(x) = x² - 4x + 3: x = 4/2 = 2 y f(2) = -1. El vértice es (2, -1).

### Simetría y rango

La recta vertical que pasa por el vértice parte la parábola en dos mitades iguales. Con dominio todos los reales, el rango empieza o termina en la salida del vértice.

**Ejemplo.** Para f(x) = x² - 4x + 3 el rango es y ≥ -1. Además, f(1) = f(3) = 0, porque 1 y 3 están a la misma distancia de 2.

### Aplicación

Los reflectores y las antenas parabólicas usan la forma de la parábola para concentrar señales o luz en un punto. El vértice marca el centro del plato.

### Práctica

1. ¿Cuál de estas funciones tiene una parábola que abre hacia abajo?
   - A) f(x) = -2x² + x + 1
   - B) f(x) = x² - 5
   - C) f(x) = 3x² - x
   - D) f(x) = -2x + 1

2. ¿Cuál es el vértice de f(x) = x² - 6x + 5?
   - A) (-3, 32)
   - B) (3, 4)
   - C) (6, 5)
   - D) (3, -4)

3. ¿Cuál es el rango de f(x) = -x² + 4x + 1, con dominio todos los reales?
   - A) y ≥ 5
   - B) y ≤ 2
   - C) y ≤ 5
   - D) y ≤ 1

## 3. Ceros y problemas de máximo

Pateas una pelota desde el suelo. Quieres saber cuándo vuelve a caer y hasta dónde llega. Las dos respuestas salen de la misma función.

![Altura de una pelota según el tiempo: parte del suelo en t = 0, llega a 20 metros en t = 2 y vuelve al suelo en t = 4](figuras/clase-08-ceros.svg)

### Ceros de la función

Son los valores de x donde f(x) = 0, es decir, donde la gráfica toca el eje x. En una cuadrática se hallan factorizando o con la fórmula general de la clase 4.

**Ejemplo.** x² - 4x + 3 = (x - 1)(x - 3), así que sus ceros son 1 y 3.

### Discriminante

Δ = b² - 4ac dice cuántos cortes hay con el eje x. Si Δ > 0 hay dos; si Δ = 0, uno; si Δ < 0, ninguno.

**Ejemplo.** En f(x) = x² + 1: Δ = 0 - 4 = -4. La parábola no toca el eje x.

### Máximo o mínimo en un problema

Escribe lo que quieres optimizar como función cuadrática y busca su vértice. Cuando hay dos ceros, el vértice está justo a la mitad.

Ojo: la x del vértice dice dónde ocurre; f(x) dice cuánto vale.

**Ejemplo.** La pelota sigue h(t) = 20t - 5t², con h en metros y t en segundos. Sus ceros son 0 y 4. A los 2 s alcanza h(2) = 20 m.

### Aplicación

Si vendes polos, subir el precio hace que vendas menos. Cuando el ingreso resulta una función cuadrática, su vértice te muestra el precio con el que recaudas más.

### Práctica

1. ¿Cuáles son los ceros de f(x) = x² - x - 6?
   - A) 2 y -3
   - B) -2 y 3
   - C) 1 y -6
   - D) -2 y -3

2. ¿En cuántos puntos corta el eje x la gráfica de f(x) = x² + 2x + 5?
   - A) En dos
   - B) En uno
   - C) En ninguno
   - D) En tres

3. Con 20 m de malla se cerca un corral rectangular por sus cuatro lados. Si un lado mide x, el área es A(x) = x(10 - x). ¿Cuál es el área máxima?
   - A) 100 m²
   - B) 20 m²
   - C) 50 m²
   - D) 25 m²

## 4. Funciones polinómicas

Con una cartulina cuadrada armas una caja sin tapa recortando las esquinas. El volumen depende del corte, y en la fórmula aparece x³. Rectas y parábolas son parte de una familia más grande.

![Gráfica de y = x³ - 4x: cruza el eje x en -2, 0 y 2, baja por la izquierda y sube por la derecha](figuras/clase-08-polinomio.svg)

### Polinomio y grado

Una función polinómica suma términos de un número por una potencia de x con exponente entero no negativo. El grado es el mayor exponente con coeficiente distinto de cero.

Su dominio son todos los reales y su gráfica no tiene saltos ni picos.

**Ejemplo.** f(x) = 2x⁴ - x + 7 tiene grado 4. En cambio, 1/x y √x no son polinomios.

### Ceros y factores

Si r es un cero, entonces (x - r) es un factor del polinomio. Un polinomio de grado n, con n ≥ 1, tiene como máximo n ceros reales.

**Ejemplo.** x³ - 4x = x(x - 2)(x + 2). Sus ceros son -2, 0 y 2.

### Comportamiento en los extremos

Para x muy grande o muy pequeño manda el término de mayor grado. Si el grado es par, los dos extremos van hacia el mismo lado; si es impar, van a lados opuestos.

Ojo: un coeficiente principal negativo invierte el sentido.

**Ejemplo.** x³ - 4x baja a la izquierda y sube a la derecha. -x⁴ baja por los dos lados.

### Aplicación

Con una cartulina de 20 cm de lado y cortes de x cm, el volumen de la caja es V(x) = x(20 - 2x)², de grado 3. Con x = 2 resulta 512 cm³. Solo sirven los cortes entre 0 y 10 cm.

### Práctica

1. ¿Cuál es el grado de f(x) = 4x² - 7x⁵ + 1?
   - A) 2
   - B) 5
   - C) 7
   - D) 4

2. ¿Cuáles son los ceros de f(x) = (x - 1)(x + 3)(x - 5)?
   - A) 1, -3 y 5
   - B) -1, 3 y -5
   - C) 1, 3 y 5
   - D) 0, 1 y 5

3. En f(x) = -x³ + 2x, ¿qué pasa con f(x) cuando x es positivo y muy grande?
   - A) Crece sin límite
   - B) Se acerca a cero
   - C) Se mantiene en 2
   - D) Disminuye sin límite

## Evaluación de la clase

1. ¿Dónde corta el eje x la gráfica de f(x) = 3x - 12?
   - A) (0, -12)
   - B) (-4, 0)
   - C) (4, 0)
   - D) (12, 0)

2. ¿Cuál es el valor mínimo de f(x) = 2x² - 8x + 3?
   - A) -5
   - B) 2
   - C) 3
   - D) -13

3. ¿Cuáles son los ceros de f(x) = x³ - 9x?
   - A) Solo 3
   - B) -9, 0 y 9
   - C) 0 y 9
   - D) -3, 0 y 3

## Ideas clave

- Una función lineal tiene la forma f(x) = mx + b y su gráfica es una recta.
- La pendiente m dice cuánto cambia la salida cuando x aumenta en 1.
- Con dos puntos, la pendiente es (y₂ - y₁)/(x₂ - x₁).
- La recta corta el eje y en (0, b).
- Pendiente positiva: la recta sube; negativa: baja; cero: es horizontal.
- Una función cuadrática tiene la forma ax² + bx + c, con a distinto de cero.
- La parábola abre hacia arriba si a > 0 y hacia abajo si a < 0.
- La entrada del vértice es x = -b/(2a).
- El vértice es el mínimo si la parábola abre hacia arriba y el máximo si abre hacia abajo.
- La parábola es simétrica respecto de la recta vertical que pasa por su vértice.
- Los ceros de una función son los valores de x donde f(x) = 0.
- El discriminante b² - 4ac indica si la parábola corta el eje x dos veces, una o ninguna.
- Si hay dos ceros, la entrada del vértice está a la mitad entre ellos.
- En un problema de máximo, distingue dónde ocurre y cuánto vale.
- Las funciones lineales no constantes y las cuadráticas son polinomios de grado 1 y 2.
- El grado de un polinomio es el mayor exponente con coeficiente distinto de cero.
- Cada cero r aporta un factor (x - r).
- Un polinomio de grado n, con n ≥ 1, tiene como máximo n ceros reales.
- Con grado par, los extremos van al mismo lado; con grado impar, a lados opuestos.
- En un problema real, usa solo las entradas que tengan sentido.

## Soluciones

### Práctica 1

1. **B** — m = (10 - 4)/(3 - 1) = 6/2 = 3.
2. **C** — La altura es h(t) = 20 - 2t. De 20 - 2t = 8 sale t = 6.
3. **A** — En f(x) = 2x + b se pide f(1) = 5, así que b = 3.

### Práctica 2

1. **A** — Abre hacia abajo si el coeficiente de x² es negativo. La última opción es una recta, no una parábola.
2. **D** — x = 6/2 = 3 y f(3) = 9 - 18 + 5 = -4.
3. **C** — El vértice está en x = 2 y f(2) = 5. Como abre hacia abajo, 5 es la salida máxima.

### Práctica 3

1. **B** — x² - x - 6 = (x - 3)(x + 2), que se anula en 3 y en -2.
2. **C** — Δ = 2² - 4·1·5 = -16. Es negativo, así que no hay cortes.
3. **D** — Los ceros son 0 y 10, así que el máximo está en x = 5: A(5) = 25 m².

### Práctica 4

1. **B** — El mayor exponente es 5. El -7 es el coeficiente de ese término, no el grado.
2. **A** — Cada factor se anula en un valor: x = 1, x = -3 y x = 5.
3. **D** — Manda el término -x³: con x grande y positivo es muy negativo.

### Evaluación

1. **C** — 3x - 12 = 0 da x = 4.
2. **A** — El vértice está en x = 8/4 = 2 y f(2) = 8 - 16 + 3 = -5.
3. **D** — x³ - 9x = x(x - 3)(x + 3), que se anula en -3, 0 y 3.
