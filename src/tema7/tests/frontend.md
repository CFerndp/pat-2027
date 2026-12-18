# Tests de frontend

En el [tema de tests](tests.md) viste los tipos de tests, la pirámide de testing y cómo probar el backend con JUnit, MockMvc y `TestRestTemplate`. Ahora que ya conoces HTML, CSS y JavaScript, toca probar el frontend con los mismos niveles:

- **Unitarios:** prueban funciones de JavaScript aisladas, sin navegador ni servidor. Por ejemplo, con [Jasmine](https://jasmine.github.io/) o [Vitest](https://vitest.dev/).
- **E2E de interfaz (UI):** abren un navegador real, interactúan con la página como lo haría un usuario (escribir, pulsar botones) y comprueban lo que se muestra. Por ejemplo, con [Cypress](https://www.cypress.io/) o [Playwright](https://playwright.dev/). Necesitan el backend arrancado, así que prueban la aplicación completa.

<object type="image/svg+xml" data="./files/img/piramide-testing.svg" width="100%" style="max-width:760px"></object>

> **🧠 Autoevaluación:** Una función JavaScript calcula el precio total de un carrito. ¿Qué tipo de test es el más adecuado para comprobar sus casos (carrito vacío, descuentos, etc.)?
> - [x] Unitario, porque se puede probar la función aislada, rápido y con muchos casos.
> - [ ] E2E de interfaz, porque es lo que ve el usuario.
> - [ ] Ninguno: el frontend no se testea.
>
> _Los E2E se reservan para unos pocos flujos completos (por ejemplo, "añadir al carrito y pagar"), porque son lentos y frágiles._
