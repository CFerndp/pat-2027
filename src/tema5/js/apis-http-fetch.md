# JavaScript
## Web APIs
### HTTP
#### Fetch

[Fetch](https://developer.mozilla.org/en-US/docs/Web/API/fetch) nos permite hacer una llamada HTTP con JavaScript. Utiliza [promesas](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise) para devolver de forma asíncrona las respuestas del servidor. Hay dos formas de tratar las promesas:

- Utilizando `then` y `catch`.
- Utilizando `async` y `await`.

> **💡 Concepto:** Una operación **asíncrona** no bloquea la ejecución: `fetch` lanza la petición y devuelve inmediatamente una **promesa**, que se resolverá más tarde con la respuesta. Mientras tanto, la página sigue respondiendo al usuario (recuerda que JavaScript se ejecuta en un solo hilo).

> **🧠 Autoevaluación:** ¿Qué devuelve `fetch(url)` en el momento de llamarlo?
> - [ ] La respuesta del servidor.
> - [ ] El cuerpo de la respuesta en JSON.
> - [x] Una promesa que se resolverá con la respuesta.
