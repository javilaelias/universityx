# Clase 7. Funciones: dominio, rango y gráfica

**Curso:** Matemática Básica · **Estado:** en revisión

## Objetivos

- Qué es una función
- Dominio: lo que puede entrar
- Rango: lo que puede salir
- La gráfica de una función

## Introducción

Tomas un taxi por aplicativo y, según los kilómetros, aparece un precio. Con una tarifa fija, cada distancia tiene un solo precio. Esa idea, una entrada que da exactamente una salida, se llama función.

Al terminar esta clase podrás reconocer una función, calcular sus valores, decir qué entradas y salidas admite y leer su gráfica.

## 1. Qué es una función

En una bodega cada gaseosa cuesta S/ 3. Si llevas 2, pagas S/ 6; si llevas 5, pagas S/ 15. Sabiendo cuántas llevas, el total queda decidido.

![Una máquina llamada f recibe x = 3, calcula 2x + 1 y entrega 7](figuras/clase-07-maquina.svg)

Piensa en una función como una máquina: entra un número, se aplica una regla y sale un resultado.

### Función

Es una relación que asigna a cada elemento de un conjunto de partida exactamente un elemento de un conjunto de llegada.

Ojo: dos entradas distintas pueden dar la misma salida. Lo que no puede pasar es que una entrada tenga dos salidas.

**Ejemplo.** A cada estudiante le corresponde una sola edad en años cumplidos, aunque varios tengan la misma. En cambio, «a cada persona, sus hermanos» no es una función: alguien puede tener dos.

### Notación f(x)

f es el nombre de la función, x es la entrada y f(x) es la salida. Se lee «f de x».

f(x) no significa f multiplicado por x.

**Ejemplo.** Si cada gaseosa cuesta S/ 3, entonces f(x) = 3x, donde x es la cantidad. Así, f(4) = 12.

### Evaluar

Es reemplazar la x por un valor en todos los lugares donde aparece y calcular.

Si el valor es negativo, ponlo entre paréntesis.

**Ejemplo.** Con f(x) = x² + 1: f(-3) = (-3)² + 1 = 10.

### Aplicación

Un taxi cobra S/ 4 de arranque más S/ 2 por kilómetro. El precio es p(k) = 4 + 2k. Para 6 km pagas p(6) = 16 soles, y puedes calcularlo antes de subir.

### Práctica

1. Un taxi cobra p(k) = 4 + 2k soles por k kilómetros. ¿Cuánto cuesta un viaje de 9 km?
   - A) S/ 15
   - B) S/ 54
   - C) S/ 22
   - D) S/ 18

2. Si f(x) = x² - 2x, ¿cuánto vale f(-3)?
   - A) 15
   - B) 3
   - C) -15
   - D) -3

3. ¿Cuál de estas listas de pares (entrada, salida) NO es una función?
   - A) (1, 5), (2, 5), (3, 5)
   - B) (1, 2), (1, 3), (2, 4)
   - C) (1, 1), (2, 4), (3, 9)
   - D) (0, 0), (-1, 1), (1, 1)

## 2. Dominio: lo que puede entrar

Una combi tiene 15 asientos. Preguntar cuánto se recauda con -2 pasajeros o con 3.5 pasajeros no tiene sentido. No todo número sirve como entrada.

![Recta numérica con un punto relleno en 2 y una franja hacia la derecha: el dominio de la raíz de x - 2 es x mayor o igual que 2](figuras/clase-07-dominio.svg)

### Dominio

Es el conjunto de todas las entradas para las que la función está definida. Si es una situación real, además deben tener sentido en ella.

**Ejemplo.** Si la combi cobra S/ 2 por pasajero sentado, r(n) = 2n tiene dominio {0, 1, 2, …, 15}.

### No dividir entre cero

Cuando la x está en un denominador, debes sacar del dominio los valores que lo vuelven cero.

**Ejemplo.** En f(x) = 1/(x - 4) el denominador es cero si x = 4. El dominio es: todos los reales menos 4.

### Raíz cuadrada

En los números reales no existe la raíz cuadrada de un negativo. Lo que está dentro de la raíz debe ser mayor o igual que cero: es una inecuación como las de la clase 5.

Ojo: el cero sí se admite, porque √0 = 0.

**Ejemplo.** En g(x) = √(x - 2) se pide x - 2 ≥ 0, así que el dominio es x ≥ 2, es decir, [2, +∞).

### Aplicación

Para repartir una cuenta de S/ 120 entre n amigos, cada uno paga c(n) = 120/n. El dominio son enteros positivos: no puedes repartir entre 0 personas ni entre 2.5.

### Práctica

1. ¿Cuál es el dominio de f(x) = 5/(x + 3)?
   - A) Todos los reales menos 3
   - B) x > -3
   - C) Todos los reales
   - D) Todos los reales menos -3

2. ¿Cuál es el dominio de g(x) = √(10 - 2x)?
   - A) x ≥ 5
   - B) x ≤ 5
   - C) x < 5
   - D) x ≤ -5

3. Un puesto vende entradas a S/ 8 y solo tiene 50. Si i(n) = 8n es el ingreso, ¿cuál es su dominio?
   - A) Los enteros de 0 a 50
   - B) Todos los reales
   - C) Los reales de 0 a 400
   - D) Los enteros de 0 a 400

## 3. Rango: lo que puede salir

Si elevas un número real al cuadrado, el resultado nunca es negativo. Puedes meter -2 o 2, y en ambos casos sale 4. Las salidas también tienen límites.

![Gráfica de y = x al cuadrado: la curva toca el cero en el origen y sube; el rango, marcado sobre el eje y, es y mayor o igual que 0](figuras/clase-07-rango.svg)

### Rango

Es el conjunto de las salidas que la función realmente produce al recorrer todo su dominio.

**Ejemplo.** Con f(x) = 3x y dominio {1, 2, 3}, el rango es {3, 6, 9}.

### Buscar el valor mínimo o máximo

Fíjate en qué parte de la regla no puede bajar o subir más. Un cuadrado, una raíz cuadrada y un valor absoluto nunca son negativos.

Ojo: después aplica lo que se suma o el signo que va delante.

**Ejemplo.** Con dominio todos los reales, h(x) = x² + 5 tiene mínimo 5 y rango y ≥ 5. En cambio, k(x) = -x² tiene rango y ≤ 0.

### El dominio cambia el rango

La misma regla puede dar salidas distintas si cambian las entradas permitidas.

**Ejemplo.** f(x) = x² con dominio los reales tiene rango [0, +∞). Si el dominio es [1, 3], el rango es [1, 9].

### Aplicación

Un celular se carga sin parar del 20 % al 100 %. Si b(t) es la batería a los t minutos de carga, el rango va de 20 a 100: no verás 120 % por más que lo dejes enchufado.

### Práctica

1. Si f(x) = 2x + 1 tiene dominio {0, 1, 2}, ¿cuál es su rango?
   - A) {0, 1, 2}
   - B) {1, 3, 5}
   - C) {2, 4, 6}
   - D) [1, 5]

2. ¿Cuál es el rango de g(x) = |x| - 4, con dominio todos los reales?
   - A) y ≥ 0
   - B) y ≤ -4
   - C) Todos los reales
   - D) y ≥ -4

3. ¿Cuál es el rango de f(x) = x² con dominio [-2, 3]?
   - A) [4, 9]
   - B) [-4, 9]
   - C) [0, 9]
   - D) [0, 4]

## 4. La gráfica de una función

Cuando ves la curva de temperatura de un día en Puno, entiendes de un vistazo a qué hora hizo más frío. La gráfica cuenta la función en un dibujo.

![A la izquierda, una parábola que una recta vertical corta una sola vez: es función. A la derecha, un círculo que una recta vertical corta dos veces: no es función](figuras/clase-07-vertical.svg)

### Puntos de la gráfica

La gráfica reúne todos los puntos (x, f(x)): la entrada va en el eje horizontal y la salida en el vertical. Para dibujarla, arma una tabla con algunos valores y ubica los puntos.

Une los puntos solo si el dominio incluye los valores intermedios.

**Ejemplo.** Para f(x) = x² usa (-2, 4), (-1, 1), (0, 0), (1, 1) y (2, 4).

### Prueba de la recta vertical

Una curva es la gráfica de una función de x si ninguna recta vertical la corta más de una vez. Dos cortes significarían dos salidas para la misma entrada.

Ojo: la recta horizontal sí puede cortar varias veces.

**Ejemplo.** Un círculo no pasa la prueba: hay rectas verticales que lo cortan arriba y abajo.

### Leer dominio, rango y cortes

El dominio se lee a lo ancho, sobre el eje x; el rango, a lo alto, sobre el eje y. El corte con el eje y es f(0), si 0 está en el dominio; los cortes con el eje x son las soluciones de f(x) = 0.

**Ejemplo.** f(x) = x² - 4 corta el eje y en (0, -4) y el eje x en (-2, 0) y (2, 0).

### Aplicación

Muchos recibos de luz traen un gráfico de barras con el consumo de cada mes: a cada mes le corresponde un solo valor. Con él ubicas cuándo gastaste más y decides dónde ahorrar.

### Práctica

1. ¿Cuál de estos puntos está en la gráfica de f(x) = 3x - 2?
   - A) (4, 10)
   - B) (2, 8)
   - C) (1, 5)
   - D) (-1, 1)

2. ¿Dónde corta el eje y la gráfica de f(x) = x² + 2x - 8?
   - A) (-8, 0)
   - B) (0, 2)
   - C) (0, -8)
   - D) (2, 0)

3. Una recta vertical corta cierta curva en (1, 2) y también en (1, -2). ¿Qué se concluye?
   - A) Es una función con dos dominios
   - B) No es una función de x
   - C) Es una función porque 2 y -2 son opuestos
   - D) Su rango es solo {1}

## Evaluación de la clase

1. Si f(x) = 5 - x², ¿cuánto vale f(-2)?
   - A) 9
   - B) 7
   - C) 3
   - D) 1

2. ¿Cuál es el dominio de f(x) = √(x + 6)?
   - A) x > 6
   - B) x ≥ -6
   - C) x ≥ 6
   - D) Todos los reales menos -6

3. ¿Cuál es el rango de f(x) = 7 - x², con dominio todos los reales?
   - A) y ≤ 7
   - B) y ≥ 7
   - C) y ≤ 0
   - D) Todos los reales

## Ideas clave

- Una función asigna a cada entrada exactamente una salida.
- Dos entradas distintas pueden tener la misma salida.
- Si una entrada tiene dos salidas, la relación no es una función.
- f(x) es la salida de la función f para la entrada x; no es un producto.
- Evaluar es reemplazar la x en todos los lugares donde aparece.
- Al reemplazar un número negativo, usa paréntesis.
- El dominio es el conjunto de entradas permitidas.
- En un problema real, el dominio debe tener sentido en la situación.
- Los valores que vuelven cero un denominador no están en el dominio.
- Dentro de una raíz cuadrada, en los reales, va un número mayor o igual que cero.
- El rango es el conjunto de salidas que la función produce.
- El cuadrado de un real, una raíz cuadrada y un valor absoluto nunca son negativos.
- La misma regla con otro dominio puede tener otro rango.
- La gráfica reúne todos los puntos (x, f(x)).
- La entrada va en el eje horizontal y la salida en el eje vertical.
- Ninguna recta vertical corta dos veces la gráfica de una función de x.
- El dominio se lee sobre el eje x y el rango sobre el eje y.
- El corte con el eje y es f(0), si 0 está en el dominio.
- Los cortes con el eje x son las soluciones de f(x) = 0.
- Antes de calcular, pregúntate qué representa la entrada y qué representa la salida.

## Soluciones

### Práctica 1

1. **C** — p(9) = 4 + 2·9 = 22 soles.
2. **A** — f(-3) = (-3)² - 2(-3) = 9 + 6 = 15.
3. **B** — En esa lista la entrada 1 tiene dos salidas, 2 y 3. En las demás cada entrada tiene una sola.

### Práctica 2

1. **D** — El denominador x + 3 es cero cuando x = -3. Cualquier otro real sirve.
2. **B** — 10 - 2x ≥ 0 da -2x ≥ -10. Al dividir entre -2 se invierte el signo: x ≤ 5.
3. **A** — n cuenta entradas: es entero, no negativo y como máximo 50. El número 400 es el ingreso máximo en soles, no una cantidad de entradas.

### Práctica 3

1. **B** — f(0) = 1, f(1) = 3 y f(2) = 5. Solo salen esos tres valores, no todo el intervalo.
2. **D** — |x| es como mínimo 0, así que |x| - 4 es como mínimo -4 y de ahí crece sin límite.
3. **C** — El intervalo incluye el 0, que da la salida mínima 0. El máximo es 3² = 9, mayor que (-2)² = 4.

### Práctica 4

1. **A** — f(4) = 3·4 - 2 = 10. En los otros pares la salida no coincide.
2. **C** — El corte con el eje y se obtiene con x = 0: f(0) = -8.
3. **B** — La entrada 1 tendría dos salidas, 2 y -2, y una función solo admite una.

### Evaluación

1. **D** — (-2)² = 4, así que f(-2) = 5 - 4 = 1.
2. **B** — Se pide x + 6 ≥ 0, es decir, x ≥ -6.
3. **A** — x² es como mínimo 0, así que 7 - x² vale como máximo 7 y puede bajar sin límite.
