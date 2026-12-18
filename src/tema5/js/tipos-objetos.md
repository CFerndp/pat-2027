# JavaScript
## Tipos

### Objetos

En JavaScript, todo lo que no es primitivo es de tipo `Object`. El tipo `Object` básico es como un mapa o diccionario.

```js
const object = {
  numberField: 1.5,
  booleanField: false,
  objectField: {
    stringField: 'Cadena',
    arrayField: [],
    otherObject: {}
  }
};
object.numberField += 2.5;

console.log('Campo modificado:', object['numberField']);
console.log('Campo anidado:', object.objectField.stringField);
console.log('Contenido de todo el objeto:', object);
```

> **❓ Ejercicio 1:** _Copia y pega el código anterior en la consola JavaScript. Intenta leer el campo `object.objectField.doesNotExist`. Luego intenta leer este otro `object.objectField.doesNotExist.alsoDoesNotExist`._

> **❓ Ejercicio 2:** _Asigna al `object.objectField.otherObject` otro objeto creado así: `const object2 = {field: 1}`. Luego cambia el valor del campo del `object2` y observa qué ocurre con el contenido del primer objeto._

> **❓ Ejercicio 3:** _Utilizando los métodos del objeto [`JSON`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON#static_methods) de JavaScript:_
> 1. _Convierte el `object` en una cadena con formato JSON y asígnala a una constante `const json`._
> 1. _Convierte la constante `json` en un objeto JavaScript y asígnalo a la constante `const object3`._
> 1. _Repite el cambio de valor en el `object2` y pinta el contenido de los 3 objetos creados._