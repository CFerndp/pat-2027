# JavaScript
## Sintaxis

### Condicionales

```js
const condition1 = false;
const condition2 = true;
if (condition1 && condition2) {
  console.log('Entro por if');
} else if (condition1 || !condition2) {
  console.log('Entro por else if');
} else {
  console.log('Entro por else');
}
```

### Condicional en una línea

```js
const condition = true;
const result = condition ? 1 : 2;
```

> **❓ Ejercicio 1:** _En la consola JavaScript convierte la anterior línea en un `if ... else ...`._

> **❓ Ejercicio 2:** _Utiliza los siguientes valores como condición y observa el resultado: `0`, `''`, `undefined`, `null`, `NaN`, `1`, `'a'`, `[]`, `{}`._
