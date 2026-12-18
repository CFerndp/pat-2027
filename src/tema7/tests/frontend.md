# Tests de frontend

En el [tema de tests](tests.md) viste los tipos de tests, la pirámide de testing y cómo probar el backend con JUnit, MockMvc y `TestRestTemplate`. Ahora que ya conoces HTML, CSS y JavaScript, toca probar el frontend con los mismos niveles:

- **Unitarios:** prueban funciones de JavaScript aisladas, sin navegador ni servidor. Usaremos [Vitest](https://vitest.dev/).
- **E2E de interfaz (UI):** abren un navegador real, interactúan con la página como lo haría un usuario (escribir, pulsar botones) y comprueban lo que se muestra. Usaremos [Playwright](https://playwright.dev/). Necesitan el backend arrancado, así que prueban la aplicación completa.

Las dos herramientas se ejecutan desde la terminal con **Node.js** y se instalan con **npm**, el equivalente a Maven en JavaScript. Si no los conoces, empieza por el apartado [Node.js y npm](node-npm.md).

| Nivel | Backend (ya visto) | Frontend |
|-------|--------------------|----------|
| Unitarios | JUnit + Mockito | Vitest |
| E2E | `TestRestTemplate` (API) | Playwright (interfaz en un navegador real) |
| Se ejecutan con | `./mvnw test` | `npm test` / `npx playwright test` |

<object type="image/svg+xml" data="./files/img/piramide-testing.svg" width="100%" style="max-width:760px"></object>

> **🧠 Autoevaluación:** Una función JavaScript calcula el precio total de un carrito. ¿Qué tipo de test es el más adecuado para comprobar sus casos (carrito vacío, descuentos, etc.)?
> - [x] Unitario, porque se puede probar la función aislada, rápido y con muchos casos.
> - [ ] E2E de interfaz, porque es lo que ve el usuario.
> - [ ] Ninguno: el frontend no se testea.
>
> _Los E2E se reservan para unos pocos flujos completos (por ejemplo, "añadir al carrito y pagar"), porque son lentos y frágiles._
