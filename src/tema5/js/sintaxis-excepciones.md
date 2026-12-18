# JavaScript
## Sintaxis

### Excepciones

Para lanzar tus propios errores o excepciones se usa `throw` con un objeto `Error`[^1]:

```js
const sum = function sum(a, b) {
  const result = a + b;
  if (!result) {
    throw new Error('Parámetros incorrectos');
  }
  return result;
}
```

> **❓ Ejercicio:** _Copia y pega en la consola JavaScript el código anterior. Intenta provocar el error. Luego corrige el código para que cuando la suma sea 0, no dé error._

### Manejo de excepciones

Para controlar los posibles errores dentro de una sección de código se utiliza `try ... catch`:

```js
const jsonToObject = function jsonToObject(json) {
  try {
    return JSON.parse(json);
  } catch(error) {
    console.log('Se ha producido al convertir de JSON ➜ objeto JS:', error);
  }
}
```

> **❓ Ejercicio:** _Copia y pega en la consola JavaScript el código anterior. Comprueba que valor se retorna en caso de error. Luego devuelve uno por defecto en caso de error._

[^1]: JavaScript permite lanzar cualquier valor (por ejemplo, un texto), pero un `Error` incluye además la traza (`stack`) de dónde se produjo, lo que facilita la depuración.
