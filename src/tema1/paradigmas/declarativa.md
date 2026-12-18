# Paradigmas de programación

## Declarativa

Se definen las propiedades del resultado buscado sin especificar los pasos concretos a ejecutar para llegar a ellos. Es lo contrario de la programación imperativa.

> **💡 Concepto:** En la programación declarativa se describe **qué** resultado se quiere y se deja al lenguaje o a la librería decidir **cómo** obtenerlo. HTML, CSS y SQL son lenguajes declarativos que usaremos en la asignatura.

Java es un lenguaje imperativo, pero sus Streams permiten un estilo declarativo: se indica qué se quiere (la suma de los precios) sin escribir el bucle:

```java
int total = prices.stream().mapToInt(Integer::intValue).sum();
```

> **🧠 Autoevaluación:** ¿Cuál de estas parejas son lenguajes declarativos?
> - [ ] Java y C
> - [ ] Ensamblador y C
> - [x] SQL y HTML
