# Clase 9. Funciones exponenciales y logarítmicas

**Curso:** Matemática Básica · **Estado:** en revisión

## Objetivos

- La función exponencial
- Crecimiento y decaimiento
- La función logarítmica
- Ecuaciones exponenciales y logarítmicas

## Introducción

Alguien reenvía un mensaje a dos personas, y cada una a otras dos. Al rato lo tiene medio barrio. Con el efecto de una pastilla pasa lo contrario: cada cierto tiempo queda la mitad.

Al terminar esta clase podrás graficar funciones exponenciales y logarítmicas, modelar crecimientos y caídas y resolver ecuaciones donde la incógnita está en el exponente.

## 1. La función exponencial

Doblas una hoja de papel y tienes 2 capas. La doblas otra vez y son 4, luego 8. Con cada doblez no sumas lo mismo: multiplicas por 2.

![Gráficas de y = 2ˣ, que sube, y de y = (1/2)ˣ, que baja; ambas pasan por (0, 1) y quedan por encima del eje x](figuras/clase-09-exponencial.svg)

Aquí la variable está en el exponente.

### Función exponencial

Tiene la forma f(x) = aˣ, con a > 0 y a ≠ 1. El número a es la base y la variable es el exponente.

Ojo: x² no es exponencial, porque ahí la variable está en la base.

**Ejemplo.** Si f(x) = 2ˣ, entonces f(3) = 8, f(0) = 1 y f(-1) = 1/2.

### Crece o decrece

Si a > 1, la función crece cada vez más rápido. Si 0 < a < 1, decrece y se acerca a cero.

**Ejemplo.** 2ˣ sube: 1, 2, 4, 8. En cambio, (1/2)ˣ baja: 1, 1/2, 1/4, 1/8.

### Dominio, rango y asíntota

El dominio son todos los reales y el rango son los positivos: aˣ nunca vale cero ni es negativo. La recta y = 0 es su asíntota: la curva se acerca a ella sin tocarla.

**Ejemplo.** 2⁻¹⁰ = 1/1024. Es muy pequeño, pero sigue siendo positivo.

### Aplicación

Un mensaje que cada persona reenvía a 3 nuevas llega en el paso n a 3ⁿ personas. En el paso 6 ya son 729 personas nuevas.

### Práctica

1. ¿Cuál de estas es una función exponencial?
   - A) f(x) = x³
   - B) f(x) = 3x
   - C) f(x) = 3ˣ
   - D) f(x) = ∛x

2. Si f(x) = 5 · 2ˣ, ¿cuánto vale f(3)?
   - A) 30
   - B) 40
   - C) 1000
   - D) 13

3. ¿Cuál de estas funciones es decreciente?
   - A) f(x) = 0.8ˣ
   - B) f(x) = 1.2ˣ
   - C) f(x) = 3ˣ
   - D) f(x) = 10ˣ

## 2. Crecimiento y decaimiento

Tomas 400 mg de un medicamento. Supón que cada 6 horas tu cuerpo elimina la mitad de lo que queda. No se va todo de golpe ni la misma cantidad cada vez.

![Barras con la cantidad de medicamento: 400 mg al inicio, 200 mg a las 6 horas, 100 mg a las 12 y 50 mg a las 18](figuras/clase-09-decaimiento.svg)

### Cambio porcentual repetido

Si una cantidad C crece a una tasa r en cada periodo, después de t periodos vale C(1 + r)ᵗ. Si disminuye, vale C(1 - r)ᵗ.

Ojo: escribe el porcentaje como decimal; 5 % es 0.05.

**Ejemplo.** S/ 1000 al 5 % anual compuesto son 1000 · 1.05² = 1102.50 soles a los 2 años.

### Vida media y tiempo de duplicación

La vida media es el tiempo en que una cantidad se reduce a la mitad. El tiempo de duplicación es lo que tarda en hacerse el doble.

**Ejemplo.** Con vida media de 6 horas, la dosis es m(t) = 400 · (1/2)^(t/6). A las 12 horas quedan 100 mg.

### El número e

e ≈ 2.718 es la base natural. Se usa cuando el cambio es continuo: f(t) = C · e^(kt). Si k > 0 hay crecimiento; si k < 0, decaimiento.

**Ejemplo.** Con C = 100 y k = 0.05, a los 10 periodos hay 100 · e^(0.5) ≈ 164.9.

### Aplicación

En un préstamo con interés compuesto que no pagas, la deuda crece de forma exponencial. Antes de firmar, calcula C(1 + r)ᵗ con la tasa y el plazo que te ofrecen.

### Práctica

1. Un cultivo empieza con 500 bacterias y se duplica cada hora. ¿Cuántas habrá a las 4 horas?
   - A) 4000
   - B) 8000
   - C) 2000
   - D) 6000

2. Un auto de S/ 40 000 pierde 10 % de su valor cada año. ¿Cuánto vale a los 2 años?
   - A) S/ 32 000
   - B) S/ 36 000
   - C) S/ 48 400
   - D) S/ 32 400

3. Una sustancia tiene vida media de 8 días. Si hay 80 g, ¿cuánto queda a los 24 días?
   - A) 40 g
   - B) 20 g
   - C) 10 g
   - D) 0 g

## 3. La función logarítmica

Ahora la pregunta va al revés. Sabes cuántas capas tiene la hoja y quieres saber cuántas veces la doblaste. Para 32 capas fueron 5 dobleces, porque log₂(32) = 5.

![Gráficas de y = 2ˣ y de y = log₂ x, reflejadas una de la otra respecto de la recta y = x](figuras/clase-09-inversa.svg)

### Función logarítmica

Tiene la forma f(x) = logₐ x, con a > 0 y a ≠ 1. Devuelve el exponente al que se eleva a para obtener x.

Crece si a > 1 y decrece si 0 < a < 1.

**Ejemplo.** Si f(x) = log₂ x, entonces f(8) = 3, f(1) = 0 y f(1/2) = -1.

### Dominio, rango y asíntota

Solo admite entradas positivas y su salida puede ser cualquier real. Su gráfica pasa por (1, 0) y tiene como asíntota la recta x = 0.

Ojo: lo que va dentro del logaritmo debe ser mayor que cero.

**Ejemplo.** En f(x) = log(x - 3) se necesita x - 3 > 0, así que el dominio es x > 3.

### Inversa de la exponencial

aˣ y logₐ x se deshacen entre sí: si (p, q) está en una gráfica, (q, p) está en la otra. Por eso son simétricas respecto de la recta y = x.

**Ejemplo.** (3, 8) está en y = 2ˣ y (8, 3) está en y = log₂ x.

### Aplicación

Las escalas logarítmicas sirven para comparar cantidades muy distintas. En la escala de pH, bajar una unidad significa multiplicar por 10 la concentración de iones de hidrógeno.

### Práctica

1. ¿Cuál es el dominio de f(x) = log₂(x - 5)?
   - A) x ≥ 5
   - B) x > 5
   - C) x > 0
   - D) Todos los reales

2. ¿Qué punto está en la gráfica de f(x) = log₃ x?
   - A) (2, 9)
   - B) (3, 0)
   - C) (0, 1)
   - D) (9, 2)

3. ¿Cuál es la función inversa de f(x) = 5ˣ?
   - A) g(x) = log₅ x
   - B) g(x) = x⁵
   - C) g(x) = (1/5)ˣ
   - D) g(x) = 5x

## 4. Ecuaciones exponenciales y logarítmicas

Quieres saber en cuántos periodos algo que se duplica llega a 10 veces su valor. La ecuación es 2ˣ = 10, y 10 no es una potencia exacta de 2.

![La curva y = 2ˣ cruza la recta horizontal y = 10 cuando x vale aproximadamente 3.32](figuras/clase-09-ecuacion.svg)

### Igualar bases

Si aᵘ = aᵛ, con a > 0 y a ≠ 1, entonces u = v. Sirve cuando los dos lados se pueden escribir con la misma base.

**Ejemplo.** 3^(x + 1) = 81 es 3^(x + 1) = 3⁴. Entonces x + 1 = 4 y x = 3.

### Aplicar logaritmos

Cuando no hay base común, toma logaritmo en los dos lados. El exponente baja multiplicando: log(aˣ) = x · log a.

**Ejemplo.** En 2ˣ = 10 queda x · log 2 = 1, así que x = 1/log 2 ≈ 3.32.

### Ecuaciones logarítmicas

Pasa a la forma exponencial: logₐ u = c equivale a u = a^c.

Ojo: comprueba cada solución; si deja un argumento negativo o cero, se descarta.

**Ejemplo.** log₂(x - 1) = 3 da x - 1 = 8, o sea, x = 9. Sirve, porque 9 - 1 > 0.

### Aplicación

Depositas dinero al 6 % anual compuesto y quieres duplicarlo. Planteas 1.06ᵗ = 2 y sale t = log 2 / log 1.06 ≈ 11.9. Con abono anual, lo logras al cumplir el año 12.

### Práctica

1. ¿Cuál es la solución de 5^(x - 2) = 125?
   - A) 1
   - B) 3
   - C) 5
   - D) 27

2. ¿Cuál es la solución de log₃(2x + 1) = 2?
   - A) 4
   - B) 5/2
   - C) 7/2
   - D) 8

3. ¿Qué soluciones tiene log x + log(x - 3) = 1?
   - A) 5 y -2
   - B) Solo -2
   - C) Solo 5
   - D) Ninguna

## Evaluación de la clase

1. ¿Dónde corta el eje y la gráfica de f(x) = 4 · 3ˣ?
   - A) (0, 1)
   - B) (0, 4)
   - C) (0, 12)
   - D) (0, 0)

2. Un pueblo tiene 2000 habitantes y crece 3 % cada año. ¿Qué función da su población en t años?
   - A) P(t) = 2000 + 3t
   - B) P(t) = 2000 · 3ᵗ
   - C) P(t) = 2000 · 0.03ᵗ
   - D) P(t) = 2000 · 1.03ᵗ

3. ¿Cuál es, aproximadamente, la solución de 10ˣ = 500?
   - A) 2.70
   - B) 50
   - C) 5
   - D) 3.70

## Ideas clave

- En una función exponencial f(x) = aˣ la variable está en el exponente.
- La base de una exponencial es positiva y distinta de 1.
- Toda función f(x) = aˣ pasa por (0, 1).
- Si a > 1, la exponencial crece; si 0 < a < 1, decrece.
- aˣ siempre es positivo y su asíntota es la recta y = 0.
- Un crecimiento porcentual repetido se modela con C(1 + r)ᵗ.
- Un decrecimiento porcentual repetido se modela con C(1 - r)ᵗ.
- La vida media es el tiempo en que una cantidad se reduce a la mitad.
- El número e ≈ 2.718 se usa para modelar cambios continuos.
- En C · e^(kt), k positivo indica crecimiento y k negativo, decaimiento.
- El logaritmo devuelve el exponente.
- logₐ x solo está definido para x > 0.
- La gráfica de logₐ x pasa por (1, 0) y su asíntota es x = 0.
- La exponencial y el logaritmo de la misma base son funciones inversas.
- Las gráficas de funciones inversas son simétricas respecto de y = x.
- Si las bases coinciden, se igualan los exponentes.
- Sin base común, se toman logaritmos en ambos lados.
- logₐ u = c equivale a u = a^c.
- Toda solución de una ecuación logarítmica se debe comprobar en el dominio.
- El tiempo para duplicar un capital se halla con un logaritmo.

## Soluciones

### Práctica 1

1. **C** — Solo en 3ˣ la variable está en el exponente.
2. **B** — Primero la potencia: 2³ = 8. Luego 5 · 8 = 40.
3. **A** — Con la base entre 0 y 1 la función decrece; 0.8 cumple esa condición.

### Práctica 2

1. **B** — 500 · 2⁴ = 500 · 16 = 8000.
2. **D** — 40 000 · 0.9² = 32 400. El segundo 10 % se calcula sobre el valor ya rebajado.
3. **C** — 24 días son 3 vidas medias: 80, 40, 20 y 10 g.

### Práctica 3

1. **B** — El argumento debe ser positivo: x - 5 > 0.
2. **D** — log₃(9) = 2 porque 3² = 9.
3. **A** — El logaritmo en base 5 deshace a la potencia de base 5.

### Práctica 4

1. **C** — 125 = 5³, así que x - 2 = 3 y x = 5.
2. **A** — 2x + 1 = 3² = 9, así que x = 4.
3. **C** — x(x - 3) = 10 da 5 y -2. Con x = -2 los argumentos son negativos, así que solo vale 5.

### Evaluación

1. **B** — f(0) = 4 · 3⁰ = 4.
2. **D** — Cada año se multiplica por 1 + 0.03 = 1.03.
3. **A** — x = log 500 ≈ 2.70, entre 2 (que da 100) y 3 (que da 1000).
