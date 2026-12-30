# Clase 6. Sistemas de ecuaciones lineales

**Curso:** Matemática Básica · **Estado:** en revisión

## Objetivos

- Dos condiciones a la vez
- Sustitución e igualación
- Reducción: sumar ecuaciones
- Una solución, ninguna o infinitas

## Introducción

En la feria vendiste 10 vasos entre chicha y jugo y juntaste S/ 32. ¿Cuántos fueron de cada uno? Con un solo dato hay muchas respuestas posibles; con los dos, solo una.

En esta clase vas a manejar dos o más condiciones a la vez. Al terminar podrás plantear un sistema, resolverlo por varios caminos y saber cuándo no tiene solución.

## 1. Dos condiciones a la vez

Alguien te dice: «Pienso dos números que suman 5». Pueden ser 4 y 1, o 3 y 2, o muchos más. Si agrega «y su diferencia es 1» (el primero menos el segundo), solo quedan el 3 y el 2.

![Las rectas x + y = 5 y x - y = 1 dibujadas en un plano; se cruzan en el punto (3, 2)](figuras/clase-06-cruce.svg)

Cada ecuación es una recta, y la respuesta está donde las dos se cruzan.

### Sistema de dos ecuaciones

Es un par de ecuaciones que deben cumplirse al mismo tiempo, con las mismas incógnitas. Si son lineales, su forma general es a₁x + b₁y = c₁ y a₂x + b₂y = c₂.

Lineal significa que x e y aparecen elevadas a 1 y no se multiplican entre sí: no hay x², ni xy, ni raíces de la incógnita.

**Ejemplo.** x + y = 5 junto con x - y = 1 es un sistema lineal de dos ecuaciones con dos incógnitas.

### Qué es una solución

Es un par de valores (x, y) que hace verdaderas las dos ecuaciones. Si cumple solo una, no es solución del sistema.

Ojo: comprueba siempre en las dos, no solo en la primera.

**Ejemplo.** (4, 1) cumple 4 + 1 = 5, pero 4 - 1 = 3 y no 1. En cambio, (3, 2) cumple las dos.

### Método gráfico

Dibujas cada recta con dos puntos y miras dónde se cruzan. Sirve para entender qué está pasando.

Si el cruce cae en decimales, la lectura del dibujo es aproximada y conviene calcular con álgebra.

**Ejemplo.** Para x + y = 5 usa los puntos (0, 5) y (5, 0); para x - y = 1, los puntos (1, 0) y (3, 2).

### Aplicación

Dos planes de celular cobran distinto: uno, S/ 20 fijos más S/ 0.50 por minuto; otro, S/ 35 fijos más S/ 0.20. Cada plan es una recta. El cruce te dice con cuántos minutos cuestan igual, y a partir de ahí cambia cuál te conviene.

### Práctica

1. En una tienda, los precios x e y (en soles) cumplen x + y = 7 y 2x - y = 5. ¿Qué par (x, y) es la solución?
   - A) (3, 4)
   - B) (4, 3)
   - C) (5, 2)
   - D) (2, 5)

2. Dos caminos de un parque siguen las rectas y = x + 1 e y = -x + 5. ¿En qué punto se cruzan?
   - A) (3, 2)
   - B) (1, 2)
   - C) (2, 3)
   - D) (4, 1)

3. Un plan cuesta 20 + 0.5m soles y otro 35 + 0.2m soles, donde m son los minutos. ¿Con cuántos minutos cuestan lo mismo?
   - A) 50 minutos
   - B) 30 minutos
   - C) 75 minutos
   - D) 15 minutos

## 2. Sustitución e igualación

Si vendiste 10 vasos entre chicha y jugo, puedes decir «los de chicha son 10 menos los de jugo». Así cambias dos incógnitas por una sola.

![Cuatro pasos: despeja y = 10 - x, reemplaza en 5x + 2(10 - x) = 32, resuelve x = 4 y regresa para hallar y = 6](figuras/clase-06-sustitucion.svg)

### Sustitución

Despejas una incógnita en una ecuación y la reemplazas en la otra. Queda una ecuación con una sola incógnita, como las de la clase 4. Con su resultado regresas al despeje y hallas la segunda.

Ojo: reemplaza con paréntesis, porque 2(10 - x) es 20 - 2x y no 20 - x.

**Ejemplo.** Con x jugos a S/ 5 e y chichas a S/ 2: x + y = 10 y 5x + 2y = 32. De y = 10 - x sale 5x + 20 - 2x = 32, así que x = 4 e y = 6.

### Igualación

Despejas la misma incógnita en las dos ecuaciones e igualas los resultados: si las dos expresiones valen y, son iguales entre sí. Es cómodo cuando ambas ya vienen despejadas.

**Ejemplo.** y = 2x + 1 e y = x + 4: entonces 2x + 1 = x + 4, x = 3 e y = 7.

### Elegir y comprobar

Usa sustitución si alguna incógnita tiene coeficiente 1 o -1, porque despejarla no crea fracciones. Al final reemplaza los dos valores en las ecuaciones originales.

**Ejemplo.** En la feria: 4 + 6 = 10 vasos y 5·4 + 2·6 = 32 soles. Las dos se cumplen.

### Aplicación

Un gimnasio cobra S/ 50 de matrícula y S/ 60 al mes; otro no cobra matrícula, pero pide S/ 70 al mes. Igualas los totales: 50 + 60m = 70m, así que m = 5. Al quinto mes los dos suman S/ 350; si vas a quedarte más, conviene el primero.

### Práctica

1. Resuelve por sustitución: y = 3x y x + y = 24. ¿Cuánto valen x e y?
   - A) x = 8, y = 16
   - B) x = 6, y = 18
   - C) x = 18, y = 6
   - D) x = 4, y = 12

2. Resuelve por igualación: y = 2x - 3 e y = x + 4.
   - A) x = 1, y = 5
   - B) x = 7, y = 17
   - C) x = 7, y = 11
   - D) x = -7, y = -3

3. En la librería, 2 cuadernos y 1 lapicero cuestan S/ 12; 1 cuaderno y 3 lapiceros cuestan S/ 11. ¿Cuánto cuesta cada cosa?
   - A) Cuaderno S/ 5 y lapicero S/ 2
   - B) Cuaderno S/ 4 y lapicero S/ 4
   - C) Cuaderno S/ 2 y lapicero S/ 5
   - D) Cuaderno S/ 3 y lapicero S/ 6

## 3. Reducción: sumar ecuaciones

Piensa en dos balanzas en equilibrio. Si juntas en una sola lo de los dos platillos izquierdos y lo de los dos derechos, el equilibrio se mantiene. Con ecuaciones pasa igual: puedes sumarlas miembro a miembro.

![Suma de 3x + 2y = 16 con x - 2y = 0: los términos con y se anulan y queda 4x = 16](figuras/clase-06-reduccion.svg)

Si una incógnita desaparece al sumar, lo demás sale enseguida.

### Eliminar sumando o restando

Si una incógnita tiene coeficientes opuestos, sumas las ecuaciones; si son iguales, las restas.

Ojo: al restar, cambia el signo de todos los términos de la segunda ecuación, también el del lado derecho.

**Ejemplo.** 3x + 2y = 16 más x - 2y = 0 da 4x = 16. Entonces x = 4 y, como 4 - 2y = 0, y = 2.

### Multiplicar antes de sumar

Si los coeficientes no coinciden, multiplicas una o ambas ecuaciones por un número distinto de cero. Se multiplica toda la ecuación, y sus soluciones no cambian.

**Ejemplo.** 2x + 3y = 12 y 3x + 2y = 13: multiplica por 3 y por 2 para obtener 6x + 9y = 36 y 6x + 4y = 26. Al restar, 5y = 10, y = 2 y x = 3.

### Tres incógnitas, paso a paso

Con x, y, z se usa la misma idea: eliminas incógnitas hasta dejar el sistema escalonado, donde cada ecuación tiene una incógnita menos que la anterior. Luego resuelves de abajo hacia arriba.

**Ejemplo.** x + y + z = 6, y + z = 5 y z = 3: primero z = 3, luego y = 2 y al final x = 1.

### Aplicación

Un tostador prepara 10 kg de mezcla con café de S/ 30 y de S/ 20 el kilo, y quiere que cueste S/ 240 en total. Plantea x + y = 10 y 30x + 20y = 240. Al restar 20 veces la primera queda 10x = 40: son 4 kg del primero y 6 kg del segundo.

### Práctica

1. Dos hermanos tienen S/ 15 entre los dos y uno tiene S/ 3 más que el otro: x + y = 15, x - y = 3. ¿Cuánto tiene cada uno?
   - A) x = 10, y = 5
   - B) x = 12, y = 3
   - C) x = 8, y = 7
   - D) x = 9, y = 6

2. En el sistema 4x + 3y = 10 y 5x - 6y = -7, ¿qué paso elimina la y?
   - A) Sumar las dos ecuaciones tal como están
   - B) Multiplicar la primera por 2 y sumarla a la segunda
   - C) Multiplicar la segunda por 2 y sumarla a la primera
   - D) Multiplicar la primera por 2 y restarle la segunda

3. Resuelve el sistema escalonado: x + y + z = 10, y + z = 7, z = 4.
   - A) x = 3, y = 3, z = 4
   - B) x = 7, y = 3, z = 4
   - C) x = 4, y = 2, z = 4
   - D) x = 3, y = 4, z = 3

## 4. Una solución, ninguna o infinitas

No todo sistema tiene una respuesta única. Dos calles rectas pueden cruzarse una vez, ir siempre separadas o ser en realidad la misma calle con dos nombres.

![Tres dibujos: rectas que se cruzan con una solución, rectas paralelas sin solución y rectas que coinciden con infinitas soluciones](figuras/clase-06-casos.svg)

### Compatible determinado

Tiene exactamente una solución: las rectas se cruzan en un punto. Ocurre cuando las rectas tienen distinta inclinación.

**Ejemplo.** x + y = 5 y x - y = 1 solo se cumplen a la vez con (3, 2).

### Incompatible

No tiene solución: las rectas son paralelas y distintas. Al resolver, las incógnitas desaparecen y queda una falsedad.

**Ejemplo.** x + y = 4 y x + y = 6: al restar queda 0 = -2, que es falso.

### Compatible indeterminado

Tiene infinitas soluciones: las dos ecuaciones describen la misma recta. Al resolver queda una igualdad siempre verdadera, como 0 = 0.

Ojo: infinitas no significa que cualquier par sirva; solo los puntos de esa recta.

**Ejemplo.** x + y = 4 y 2x + 2y = 8: la segunda es la primera por 2. Sirven (1, 3) y (4, 0), pero no (1, 1).

### Comparar coeficientes

Si a₂, b₂ y c₂ no son cero, mira las razones.

Si a₁/a₂ ≠ b₁/b₂, hay una solución. Si a₁/a₂ = b₁/b₂ ≠ c₁/c₂, no hay ninguna. Si las tres razones son iguales, hay infinitas.

**Ejemplo.** En x + y = 4 y 2x + 2y = 8 las tres razones valen 1/2: infinitas soluciones.

### Aplicación

Anotas que 3 panes y 2 leches costaron S/ 11, y después que 6 panes y 4 leches costaron S/ 25 a los mismos precios. El doble de la primera compra debía ser S/ 22. El sistema no tiene solución: hay un dato mal anotado.

### Práctica

1. ¿Cuántas soluciones tiene el sistema 2x + y = 3 y 4x + 2y = 10?
   - A) Una
   - B) Dos
   - C) Infinitas
   - D) Ninguna

2. ¿Cuántas soluciones tiene el sistema x - 3y = 2 y 3x - 9y = 6?
   - A) Infinitas
   - B) Una
   - C) Ninguna
   - D) Exactamente tres

3. ¿Para qué valor de k el sistema x + 2y = 5 y 3x + ky = 10 no tiene solución?
   - A) k = 2
   - B) k = 6
   - C) k = 4
   - D) k = -6

## Evaluación de la clase

1. Resuelve: 2x + y = 11 y x - y = 1.
   - A) x = 5, y = 1
   - B) x = 3, y = 5
   - C) x = 4, y = 3
   - D) x = 6, y = 5

2. Si un sistema de dos ecuaciones lineales con dos incógnitas, cada una representada por una recta, no tiene solución, ¿cómo se ven sus rectas?
   - A) Se cruzan en un punto
   - B) Son paralelas y distintas
   - C) Coinciden por completo
   - D) Se cruzan en el origen

3. En un estacionamiento hay 12 vehículos entre autos y motos, con 38 ruedas en total. ¿Cuántos hay de cada tipo?
   - A) 7 autos y 5 motos
   - B) 5 autos y 7 motos
   - C) 8 autos y 4 motos
   - D) 9 autos y 3 motos

## Ideas clave

- Un sistema pide que varias ecuaciones se cumplan al mismo tiempo.
- Un sistema es lineal cuando las incógnitas están elevadas a 1 y no se multiplican entre sí.
- Una solución debe cumplir todas las ecuaciones, no solo una.
- En el plano, cada ecuación lineal de las incógnitas x e y es una recta.
- La solución única es el punto donde las rectas se cruzan.
- El método gráfico ayuda a entender, pero puede dar valores aproximados.
- Sustitución: despeja una incógnita y reemplázala en la otra ecuación.
- Al sustituir, usa paréntesis para no perder términos ni signos.
- Igualación: despeja la misma incógnita en las dos ecuaciones e iguala.
- Reducción: suma o resta ecuaciones para eliminar una incógnita.
- Puedes multiplicar toda una ecuación por un número distinto de cero sin cambiar sus soluciones.
- Al restar ecuaciones, cambia el signo de todos los términos de la que restas.
- Con tres incógnitas conviene escalonar y resolver de abajo hacia arriba.
- Compatible determinado: exactamente una solución.
- Incompatible: ninguna solución; con dos incógnitas y dos ecuaciones, las rectas son paralelas.
- Compatible indeterminado: infinitas soluciones; en el caso de dos rectas, coinciden.
- Si al resolver queda una falsedad como 0 = 2, no hay solución.
- Si dos ecuaciones describen la misma recta, al eliminar queda 0 = 0 y hay infinitas soluciones.
- Para plantear un problema, nombra primero qué representa cada incógnita.
- Comprueba la respuesta en las ecuaciones originales y en el enunciado.

## Soluciones

### Práctica 1

1. **B** — Con (4, 3): 4 + 3 = 7 y 2·4 - 3 = 5, cumple las dos. Los otros pares suman 7, pero no cumplen la segunda.
2. **C** — En el cruce las dos dan la misma y: x + 1 = -x + 5, así que 2x = 4, x = 2 e y = 3.
3. **A** — 20 + 0.5m = 35 + 0.2m da 0.3m = 15, así que m = 50. Los dos planes cuestan S/ 45.

### Práctica 2

1. **B** — Reemplazas y por 3x: x + 3x = 24, 4x = 24, x = 6 e y = 18.
2. **C** — 2x - 3 = x + 4 da x = 7. Luego y = 7 + 4 = 11, y también 2·7 - 3 = 11.
3. **A** — Sean c el precio del cuaderno y l el del lapicero. De la primera, l = 12 - 2c. En la segunda: c + 3(12 - 2c) = 11, así que -5c = -25, c = 5 y l = 2.

### Práctica 3

1. **D** — Al sumar, 2x = 18 y x = 9. Entonces y = 15 - 9 = 6, y se cumple 9 - 6 = 3.
2. **B** — La primera por 2 es 8x + 6y = 20. Al sumarle 5x - 6y = -7 queda 13x = 13, así que x = 1 e y = 2.
3. **A** — Con z = 4 sale y = 7 - 4 = 3. Luego x = 10 - 3 - 4 = 3.

### Práctica 4

1. **D** — El doble de la primera es 4x + 2y = 6, pero la segunda pide 10. Como 6 ≠ 10, las rectas son paralelas.
2. **A** — La segunda ecuación es la primera multiplicada por 3: es la misma recta.
3. **B** — Con k = 6 las razones de los coeficientes de x e y son iguales (1/3 = 2/6), pero 5/10 es distinta: rectas paralelas.

### Evaluación

1. **C** — Al sumar, 3x = 12 y x = 4. Luego y = 4 - 1 = 3.
2. **B** — Sin solución significa que no comparten ningún punto: son paralelas y distintas.
3. **A** — a + m = 12 y 4a + 2m = 38. Al restar el doble de la primera queda 2a = 14: son 7 autos y 5 motos.
