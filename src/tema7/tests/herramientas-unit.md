# Tests

## Herramientas

### Para unitarios

Igual que hiciste con [JUnit en el backend](herramientas-unit-junit.md), los tests unitarios de frontend prueban funciones de JavaScript aisladas y documentan sus requisitos. Usaremos [Vitest](https://vitest.dev/), que se ejecuta con [Node.js](node-npm.md) desde la terminal: no hace falta navegador ni servidor.

> **💡 Concepto:** Vitest busca los ficheros `*.test.js` del proyecto, ejecuta sus tests y muestra cuáles pasan y cuáles fallan. La sintaxis es la misma que en casi todas las librerías de JavaScript: `describe` agrupa, `it` define un caso y `expect` comprueba un resultado, igual que `@Test` y `assertEquals` en JUnit.

| JUnit (Java) | Vitest (JavaScript) |
|--------------|---------------------|
| Clase de test | `describe('...', () => { ... })` |
| `@Test void ...()` | `it('...', () => { ... })` |
| `assertEquals(esperado, real)` | `expect(real).toBe(esperado)` |
| `@ParameterizedTest` | `it.each([...])` |
| `@BeforeEach` / `@AfterEach` | `beforeEach` / `afterEach` |
| Mockito: `mock()`, `when()` | `vi.fn()`, `mockResolvedValue()` |

#### Un primer proyecto

[Descarga este proyecto](./files/frontend-unit.zip), descomprímelo y ábrelo en tu editor. Tiene esta estructura:

```text
frontend-unit/
├── package.json          ← dependencias (vitest) y scripts (npm test)
├── package-lock.json
└── src/
    ├── fizzBuzz.js       ← la función a implementar
    ├── fizzBuzz.test.js  ← sus requisitos, en forma de tests
    ├── counters.js
    └── counters.test.js
```

Los tests de `fizzBuzz` especifican lo que debe hacer la función:

```js
import { describe, it, expect } from 'vitest';
import { fizzBuzz } from './fizzBuzz.js';

describe('La función "fizzBuzz" debe retornar', () => {
  it('el número pasado si no es múltiplo de 3, 5 o de ambos', () => {
    expect(fizzBuzz(1)).toBe(1);
  });
  it('"Fizz" si el número pasado es múltiplo de 3', () => {
    expect(fizzBuzz(3)).toBe('Fizz');
  });
  it('"Buzz" si el número pasado es múltiplo de 5', () => {
    expect(fizzBuzz(5)).toBe('Buzz');
  });
  it('"FizzBuzz" si el número pasado es múltiplo de 3 y 5', () => {
    expect(fizzBuzz(15)).toBe('FizzBuzz');
  });
  // El mismo test con varios datos, como @ParameterizedTest en JUnit
  it.each([
    [2, 2], [6, 'Fizz'], [10, 'Buzz'], [30, 'FizzBuzz'],
  ])('fizzBuzz(%i) devuelve %s', (number, expected) => {
    expect(fizzBuzz(number)).toBe(expected);
  });
});
```

Pero la función todavía no hace nada:

```js
export function fizzBuzz(number) {
  return;
}
```

Instala las dependencias y ejecuta los tests:

```bash
npm install
npm test
```

Vitest muestra qué falla, qué esperaba y qué recibió, señalando la línea:

```text
 ❯ src/fizzBuzz.test.js (8 tests | 8 failed)
     × el número pasado si no es múltiplo de 3, 5 o de ambos
     × "Fizz" si el número pasado es múltiplo de 3
     ...

 FAIL  src/fizzBuzz.test.js > La función "fizzBuzz" debe retornar > el número pasado si no es múltiplo de 3, 5 o de ambos
AssertionError: expected undefined to be 1 // Object.is equality
- Expected: 1
+ Received: undefined

 ❯ src/fizzBuzz.test.js:6:25
      6|     expect(fizzBuzz(1)).toBe(1);
       |                         ^
```

`npm test` se queda **vigilando** los ficheros: cada vez que guardas un cambio, vuelve a ejecutar los tests afectados. Sal con `q`. Para una sola ejecución (por ejemplo, en la [CI](../../intro/git/ci.md)) usa `npm run test:run`.

> **❓ Ejercicio:** _Completa la función del ejemplo para que cumpla los requisitos. ¿Qué metodología de desarrollo+pruebas se ha utilizado?_

#### Aislar el código que llama al API

Las funciones del frontend suelen llamar al backend con `fetch`. En un test unitario no hay backend arrancado, así que se sustituye `fetch` por un **doble** (_mock_) que devuelve la respuesta que necesitemos, igual que hacías con Mockito. La función de `counters.js` construye el mensaje que se muestra al consultar un contador:

```js
export async function counterMessage(name) {
  const response = await fetch(`/api/counters/${name}`);
  if (response.status === 404) return `El contador "${name}" no existe.`;
  if (!response.ok) throw new Error(`Error ${response.status} al leer "${name}"`);
  const counter = await response.json();
  return `El valor de "${counter.name}" es: ${counter.total}.`;
}
```

Y sus tests prueban los tres casos sin servidor:

```js
import { describe, it, expect, vi, afterEach } from 'vitest';
import { counterMessage } from './counters.js';

describe('counterMessage', () => {
  afterEach(() => vi.unstubAllGlobals());  // restaura el fetch real

  it('muestra el valor del contador que devuelve el API', async () => {
    // Given: un fetch falso que responde como el API
    const fakeFetch = vi.fn().mockResolvedValue({
      ok: true, status: 200,
      json: async () => ({ name: 'visits', total: 3 }),
    });
    vi.stubGlobal('fetch', fakeFetch);
    // When
    const message = await counterMessage('visits');
    // Then
    expect(message).toBe('El valor de "visits" es: 3.');
    expect(fakeFetch).toHaveBeenCalledWith('/api/counters/visits');
  });

  it('avisa si el contador no existe', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    expect(await counterMessage('nope')).toBe('El contador "nope" no existe.');
  });

  it('lanza un error si el servidor falla', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    await expect(counterMessage('visits')).rejects.toThrow('Error 500');
  });
});
```

- **`vi.fn()`** crea una función falsa que recuerda cómo se la llamó (`toHaveBeenCalledWith`).
- **`mockResolvedValue(...)`** hace que devuelva una promesa resuelta con ese valor, como haría `fetch`.
- **`vi.stubGlobal('fetch', ...)`** sustituye el `fetch` global durante el test.
- Con funciones `async`, el test también es `async` y usa `await`; para comprobar errores, `await expect(...).rejects.toThrow(...)`.

> 🔍 **Nota:** _Para que una función se pueda probar así, conviene separar la **lógica** (decidir qué mensaje mostrar) de la **manipulación del DOM** (escribirlo en `#stats-result`). La lógica se prueba con tests unitarios rápidos; que el mensaje aparezca en la página lo comprueban los [tests E2E](herramientas-e2e-ui.md)._

> **🧠 Autoevaluación:** ¿Qué hace `npm test` en un proyecto con Vitest?
> - [ ] Abre un navegador y ejecuta la página.
> - [x] Ejecuta los ficheros `*.test.js` con Node y se queda vigilando cambios para repetirlos.
> - [ ] Sube los tests a npmjs.com.
>
> _Para una única ejecución, por ejemplo en la CI, se usa `vitest run`._

> **🧠 Autoevaluación:** ¿Por qué el test de `counterMessage` sustituye `fetch` por `vi.fn()`?
> - [ ] Porque `fetch` no existe en Node.
> - [x] Para probar la función aislada, sin depender de que el backend esté arrancado ni de sus datos.
> - [ ] Porque Vitest no permite peticiones HTTP.
>
> _Node sí tiene `fetch`, pero un test unitario no debe depender de la red: sería lento y fallaría por motivos ajenos a la función._

> **❓ Ejercicio 2:** _Añade a `counters.test.js` un caso que compruebe que, si el API devuelve un contador con `total: 0`, el mensaje es `El valor de "visits" es: 0.`. Después, escribe en `src/cart.js` una función `cartTotal(items)` que reciba una lista de `{ price, quantity }` y devuelva el total, aplicando un 10 % de descuento si supera los 100 €. Escribe primero sus tests (carrito vacío, sin descuento, con descuento) y después la función._
