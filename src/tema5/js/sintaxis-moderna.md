# JavaScript

## Sintaxis

### Sintaxis moderna

> **💡 Concepto:** Desde 2015, ECMAScript publica una versión nueva cada año. Estas son las incorporaciones que más se usan en el código actual, porque hacen el código más corto y evitan errores habituales.

#### Encadenamiento opcional `?.` y valor por defecto `??`

```js
const object = { objectField: {} };
// Sin ?. esta línea lanzaría un TypeError:
console.log(object.objectField.doesNotExist?.alsoDoesNotExist);          // undefined
console.log(object.objectField.doesNotExist ?? 'valor por defecto');  // 'valor por defecto'
```

> **🧠 Autoevaluación:** ¿Qué muestra `console.log(0 || 5, 0 ?? 5)`?
> - [x] `5 0`
> - [ ] `5 5`
> - [ ] `0 0`
>
> _`||` descarta cualquier valor falso (`0`, `''`, `false`...), mientras que `??` solo descarta `null` y `undefined`. Por eso `??` es la opción correcta para valores por defecto cuando `0` es un valor válido._

#### Desestructuración

```js
const { title, body = 'Sin cuerpo' } = { title: 'Hola' };
console.log(title, body);    // 'Hola' 'Sin cuerpo'
const [first, ...rest] = [1, 2, 3];
console.log(first, rest);    // 1 [2, 3]
```

#### Propagación `...`

```js
const original = { a: 1, b: 2, nested: { x: 1 } };
const copy = { ...original, b: 3 };   // { a: 1, b: 3, nested: { x: 1 } }
const merged = [...[1, 2], ...[3]];    // [1, 2, 3]
```

> **🧠 Autoevaluación:** Tras el código anterior, se ejecuta `copy.nested.x = 2`. ¿Cuánto vale `original.nested.x`?
> - [ ] `1`, porque `copy` es una copia independiente.
> - [ ] Da error, porque `copy` es `const`.
> - [x] `2`, porque la propagación solo copia el primer nivel y ambos comparten el objeto `nested`.
>
> _Es una copia superficial. Para copiar en profundidad se usa `structuredClone(original)`._

#### Módulos

Los ficheros JS cargados con `<script type="module">` pueden **exportar** e **importar** funciones de otros ficheros, en lugar de compartir variables globales:

```js
// fichero counters.js
export function increment(value) { return value + 1; }
```

```html
<script type="module">
  import { increment } from './counters.js';
  console.log(increment(1));
</script>
```

Los módulos tienen su propio ámbito y necesitan un servidor http: lo explicamos en [cómo cargar JS](apis.md#módulos).

#### También existe

No hace falta dominarlos, pero conviene saber que existen antes de programarlos a mano:

| Qué | Ejemplo | Resultado |
|-----|---------|-----------|
| `at()`: posición desde el final con negativos | `[10, 20, 30].at(-1)` | `30` |
| `toSorted()`: ordena sin modificar el original (también `toReversed()`) | `[3, 1, 2].toSorted()` | `[1, 2, 3]` |
| `findLast()`: el último que cumple la condición | `[1, 5, 8, 3].findLast(n => n > 4)` | `8` |
| `Object.groupBy()`: agrupa por una clave | `Object.groupBy(users, user => user.role)` | `{ admin: [...], user: [...] }` |
| `structuredClone()`: copia en profundidad | `structuredClone({ nested: { x: 1 } })` | un objeto nuevo, también `nested` |
| `Intl.NumberFormat`: números y monedas según el idioma | `new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(12345.5)` | `'12.345,50 €'` |
| `Intl.DateTimeFormat`: fechas según el idioma | `new Intl.DateTimeFormat('es-ES', { dateStyle: 'long' }).format(new Date(2027, 0, 15))` | `'15 de enero de 2027'` |

> **❓ Ejercicio:** _En la consola JavaScript, reescribe esta función usando desestructuración en el parámetro, `??` y propagación: `function create(data) { const name = data.name !== undefined && data.name !== null ? data.name : 'anónimo'; return Object.assign({}, data, {name: name, created: Date.now()}); }`._
