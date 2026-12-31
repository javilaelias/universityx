# Clase 10. Trigonometría: razones, identidades y aplicaciones

**Curso:** Matemática Básica · **Estado:** en revisión

## Objetivos

- Las razones trigonométricas
- Ángulos notables y círculo unitario
- Identidades trigonométricas
- Aplicaciones: alturas y distancias

## Introducción

Quieres saber cuánto mide un poste, pero no puedes subir a medirlo. Con una cinta, un ángulo y un triángulo, lo calculas desde el suelo.

Al terminar esta clase podrás usar las razones trigonométricas, trabajar con ángulos notables e identidades y calcular alturas y distancias.

## 1. Las razones trigonométricas

Una rampa sube 3 m mientras avanza 4 m en horizontal, y mide 5 m de largo. Su inclinación se puede describir comparando dos de esas medidas.

![Triángulo rectángulo con ángulo θ, cateto adyacente 4, cateto opuesto 3 e hipotenusa 5](figuras/clase-10-triangulo.svg)

Esas comparaciones son las razones trigonométricas.

### Catetos e hipotenusa

En un triángulo rectángulo, la hipotenusa es el lado frente al ángulo de 90°. Para un ángulo agudo θ, el cateto opuesto está frente a θ y el adyacente lo acompaña.

Ojo: opuesto y adyacente cambian si eliges el otro ángulo agudo.

**Ejemplo.** En la rampa, frente a θ está el lado de 3 m. El de 4 m es adyacente y el de 5 m es la hipotenusa.

### Seno, coseno y tangente

sen θ = opuesto / hipotenusa. cos θ = adyacente / hipotenusa. tan θ = opuesto / adyacente.

**Ejemplo.** En la rampa: sen θ = 3/5, cos θ = 4/5 y tan θ = 3/4.

### Hallar un lado o un ángulo

Elige la razón que une el dato con lo que buscas. Para hallar un ángulo se usa la función inversa de la calculadora: sen⁻¹, cos⁻¹ o tan⁻¹.

**Ejemplo.** Si tan θ = 3/4, entonces θ = tan⁻¹(0.75) ≈ 36.9°.

### Aplicación

Si una rampa mide 8 m de largo y sube 1 m, entonces sen θ = 1/8. Su inclinación es θ ≈ 7.2°.

### Práctica

1. En un triángulo rectángulo, el cateto opuesto a θ mide 5 y la hipotenusa mide 13. ¿Cuánto vale sen θ?
   - A) 13/5
   - B) 5/13
   - C) 12/13
   - D) 5/12

2. Los catetos miden 8 y 15. ¿Cuánto vale el coseno del ángulo opuesto al cateto de 8?
   - A) 8/17
   - B) 8/15
   - C) 17/15
   - D) 15/17

3. Una escalera de 6 m forma 60° con el piso. ¿A qué altura de la pared llega, aproximadamente?
   - A) 5.20 m
   - B) 3 m
   - C) 10.39 m
   - D) 6 m

## 2. Ángulos notables y círculo unitario

Una rueda de bicicleta gira y la válvula sube, baja y pasa de un lado al otro. Para seguirla necesitas ángulos mayores que 90°.

![Círculo de radio 1 con un punto P en el ángulo θ, cuyas coordenadas son cos θ y sen θ](figuras/clase-10-circulo.svg)

### Grados y radianes

El radián es otra unidad para medir ángulos, y 180° equivale a π radianes. Para pasar de grados a radianes, multiplica por π/180.

Ojo: revisa si tu calculadora está en grados (DEG) o en radianes (RAD).

**Ejemplo.** 60° = 60 · π/180 = π/3 radianes.

### Valores notables

Salen de partir un triángulo equilátero y un cuadrado. Para 30°, 45° y 60°, el seno vale 1/2, √2/2 y √3/2. El coseno toma los mismos valores en orden inverso, porque cos θ = sen(90° - θ).

**Ejemplo.** sen 30° = 1/2, cos 30° = √3/2 y tan 45° = 1.

### Círculo unitario

En un círculo de radio 1 con centro en el origen, el punto del ángulo θ es (cos θ, sen θ). El ángulo se mide desde el eje x positivo, en sentido antihorario.

Así, el signo de cada razón depende del cuadrante.

**Ejemplo.** El punto de 150° es (-√3/2, 1/2): su coseno es negativo y su seno, positivo.

### Aplicación

La altura de una cabina de una rueda de la fortuna sube y baja al girar. El seno describe ese movimiento que se repite cada 360°.

### Práctica

1. ¿A cuántos radianes equivalen 135°?
   - A) π/4
   - B) 2π/3
   - C) 3π/4
   - D) 4π/3

2. ¿Cuánto vale tan 45° + sen 30°?
   - A) 3/2
   - B) 1
   - C) 2
   - D) √2

3. ¿Cuánto vale cos 120°?
   - A) 1/2
   - B) -1/2
   - C) √3/2
   - D) -√3/2

## 3. Identidades trigonométricas

Sabes que sen θ = 0.6 y necesitas el coseno. No hace falta conocer el ángulo, porque las razones están relacionadas entre sí.

![Triángulo rectángulo dentro del círculo unitario con catetos cos θ y sen θ e hipotenusa 1](figuras/clase-10-pitagorica.svg)

### Identidad pitagórica

Una identidad es una igualdad que se cumple para todo ángulo donde está definida. La principal es sen² θ + cos² θ = 1.

Ojo: sen² θ significa (sen θ)², no sen(θ²).

**Ejemplo.** Si θ es agudo y sen θ = 3/5, entonces cos² θ = 1 - 9/25 = 16/25 y cos θ = 4/5.

### Cociente y recíprocas

tan θ = sen θ / cos θ. Las recíprocas son csc θ = 1/sen θ, sec θ = 1/cos θ y cot θ = 1/tan θ.

Además, 1 + tan² θ = sec² θ.

**Ejemplo.** tan θ · cos θ = (sen θ / cos θ) · cos θ = sen θ, siempre que cos θ no sea cero.

### Ángulo doble

sen 2θ = 2 · sen θ · cos θ. También cos 2θ = cos² θ - sen² θ.

El seno de una suma no es la suma de los senos.

**Ejemplo.** sen 60° ≈ 0.866, mientras que sen 30° + sen 30° = 1.

### Aplicación

Las identidades sirven para simplificar fórmulas antes de calcular. Por ejemplo, el alcance de un lanzamiento usa 2 · sen θ · cos θ, que se resume en sen 2θ.

### Práctica

1. Si θ es agudo y cos θ = 5/13, ¿cuánto vale sen θ?
   - A) 8/13
   - B) 12/13
   - C) 13/12
   - D) 144/169

2. ¿A qué es igual (1 - cos² x) / sen x, con sen x distinto de cero?
   - A) cos x
   - B) 1
   - C) tan x
   - D) sen x

3. Si θ es agudo y sen θ = 3/5, ¿cuánto vale sen 2θ?
   - A) 24/25
   - B) 6/5
   - C) 12/25
   - D) 7/25

## 4. Aplicaciones: alturas y distancias

Estás a 30 m de un edificio en Arequipa y levantas la vista hasta la azotea. Si mides ese ángulo, puedes calcular la altura sin subir.

![Persona a 30 m de un edificio que mira la azotea con un ángulo de elevación de 35 grados](figuras/clase-10-elevacion.svg)

### Elevación y depresión

El ángulo de elevación se mide desde la horizontal hacia arriba. El de depresión, desde la horizontal hacia abajo.

Ojo: no olvides sumar la altura de los ojos si mides de pie.

**Ejemplo.** A 30 m y con 35° de elevación, sobre tus ojos hay 30 · tan 35° ≈ 21 m. Si están a 1.6 m, el edificio mide cerca de 22.6 m.

### Ley de senos

Sirve en cualquier triángulo: a / sen A = b / sen B = c / sen C. Cada lado a, b y c está frente al ángulo A, B y C.

**Ejemplo.** Con A = 30°, B = 45° y a = 10, resulta b = 10 · sen 45° / sen 30° ≈ 14.14.

### Ley de cosenos

c² = a² + b² - 2ab · cos C. Úsala si conoces dos lados y el ángulo entre ellos, o los tres lados.

**Ejemplo.** Con a = 5, b = 8 y C = 60°: c² = 25 + 64 - 40 = 49, así que c = 7.

### Aplicación

En topografía se mide una distancia y dos ángulos para hallar lo que no se puede recorrer, como el ancho del río Urubamba en un tramo sin puente.

### Práctica

1. Un árbol proyecta una sombra de 12 m cuando el sol está a 45° de elevación. ¿Cuánto mide el árbol?
   - A) 6 m
   - B) 8.5 m
   - C) 12 m
   - D) 17 m

2. Dos lados de un terreno triangular miden 3 m y 8 m, y forman 60°. ¿Cuánto mide el tercer lado?
   - A) 7 m
   - B) 11 m
   - C) 5 m
   - D) 49 m

3. En un triángulo, A = 30°, a = 6 y B = 90°. ¿Cuánto mide b?
   - A) 3
   - B) 12
   - C) 6√3
   - D) 9

## Evaluación de la clase

1. Los catetos de un triángulo rectángulo miden 6 y 8. ¿Cuánto vale el seno del ángulo opuesto al cateto de 6?
   - A) 3/4
   - B) 4/5
   - C) 3/5
   - D) 5/3

2. ¿Cuánto vale cos 180°?
   - A) -1
   - B) 0
   - C) 1
   - D) 1/2

3. Un cable de 20 m va desde la punta de un poste hasta el suelo y forma 30° con el suelo. ¿Cuánto mide el poste?
   - A) 17.3 m
   - B) 10 m
   - C) 11.5 m
   - D) 40 m

## Ideas clave

- La hipotenusa es el lado opuesto al ángulo recto.
- El seno es cateto opuesto sobre hipotenusa.
- El coseno es cateto adyacente sobre hipotenusa.
- La tangente es cateto opuesto sobre cateto adyacente.
- Para hallar un ángulo se usan las funciones inversas.
- 180° equivale a π radianes.
- sen 30° = 1/2, sen 45° = √2/2 y sen 60° = √3/2.
- El coseno de un ángulo agudo es el seno de su complemento.
- En el círculo unitario, el punto del ángulo θ es (cos θ, sen θ).
- El signo de cada razón depende del cuadrante.
- Una identidad se cumple para todo ángulo donde está definida.
- sen² θ + cos² θ = 1.
- La tangente es el seno dividido entre el coseno.
- La cosecante, la secante y la cotangente son las razones recíprocas.
- sen 2θ = 2 · sen θ · cos θ.
- El seno de una suma no es la suma de los senos.
- La elevación se mide hacia arriba y la depresión hacia abajo, desde la horizontal.
- La ley de senos relaciona cada lado con su ángulo opuesto.
- La ley de cosenos sirve con dos lados y el ángulo que forman, o con los tres lados.
- Antes de calcular, confirma si la calculadora está en grados o en radianes.

## Soluciones

### Práctica 1

1. **B** — El seno es opuesto sobre hipotenusa: 5/13.
2. **D** — La hipotenusa es √(8² + 15²) = 17 y el cateto adyacente es 15.
3. **A** — La altura es 6 · sen 60° ≈ 6 · 0.866 = 5.20 m.

### Práctica 2

1. **C** — 135 · π/180 = 3π/4.
2. **A** — tan 45° = 1 y sen 30° = 1/2; la suma es 3/2.
3. **B** — 120° está en el segundo cuadrante, donde el coseno es negativo, y su ángulo de referencia es 60°.

### Práctica 3

1. **B** — sen² θ = 1 - 25/169 = 144/169, así que sen θ = 12/13.
2. **D** — 1 - cos² x = sen² x, y sen² x / sen x = sen x.
3. **A** — cos θ = 4/5, así que sen 2θ = 2 · 3/5 · 4/5 = 24/25.

### Práctica 4

1. **C** — La altura es 12 · tan 45° = 12 m.
2. **A** — c² = 9 + 64 - 2 · 3 · 8 · 1/2 = 49, así que c = 7.
3. **B** — b = a · sen B / sen A = 6 · 1 / (1/2) = 12.

### Evaluación

1. **C** — La hipotenusa mide 10, así que el seno es 6/10 = 3/5.
2. **A** — En el círculo unitario, el punto de 180° es (-1, 0).
3. **B** — El poste es el cateto opuesto: 20 · sen 30° = 10 m.
