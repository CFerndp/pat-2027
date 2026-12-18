# JavaScript
## Sintaxis

### Bucles

JavaScript tiene los típicos bucles `for` y `while` para iterar. El más usado es el primero:

```js
const array = []
for (let i = 0; i < 10; i++) {
  array.push(i);
}

console.log(array);
```

> **❓ Ejercicio 1:** _En la consola JavaScript modifica el `for` anterior para que se salga del bucle usando `break` cuando haya añadido el número 4._

> **❓ Ejercicio 2:** _Utilizando `continue` haz que el `for` anterior solo añada elementos a partir del número 5._

Para recorrer los elementos de un array sin manejar índices, se usa `for...of`, o los métodos de los arrays que reciben una función:

```js
const fruits = ['manzana', 'pera', 'uva'];
for (const fruit of fruits) {
  console.log(fruit);
}
fruits.forEach((fruit, index) => console.log(index, fruit)); // ejecuta la función con cada elemento

const doubled = [1, 2, 3, 4].map(n => n * 2);           // [2, 4, 6, 8]: un array nuevo transformado
const even = [1, 2, 3, 4].filter(n => n % 2 === 0);     // [2, 4]: solo los que cumplen la condición
```

> 🔍 **Nota:** _`break` y `continue` funcionan en `for` y `for...of`, pero no dentro de `forEach`, `map` o `filter`._
