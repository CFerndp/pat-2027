# Paradigmas de programación

## Imperativa

Utiliza una secuencia explícita de comandos con los pasos para cumplir el objetivo del programa.

> **💡 Concepto:** En la programación imperativa se describe **cómo** llegar al resultado: el programa es una lista de órdenes que van modificando el **estado** (las variables) paso a paso. Es el modelo más cercano a cómo funciona el procesador.

En Java, buscar el máximo de una lista de forma imperativa consiste en ir modificando una variable paso a paso:

```java
int max = Integer.MIN_VALUE;
for (int value : integers) if (max < value) max = value;
```

> **🧠 Autoevaluación:** ¿Cuál de estos fragmentos sigue el estilo imperativo?
> - [ ] `SELECT SUM(price) FROM order`
> - [x] `let total = 0; for (const p of prices) total += p;`
> - [ ] `<button disabled>Enviar</button>`
