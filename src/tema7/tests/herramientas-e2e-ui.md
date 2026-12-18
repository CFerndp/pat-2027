# Tests

## Herramientas

### Para E2E

#### UI

Para probar interfaces web, existen herramientas como [Cypress](https://www.cypress.io/) que automatizan interacciones sobre la página a testear. El siguiente código prueba el envío y respuesta de un formulario:

```js
describe('Formulario de contacto', () => {
  it('al enviar datos correctos muestra feedback positivo', () => {
    // Given ...
    cy.visit('http://localhost:8080/contact');
    // When ...
    cy.get('#email').type('user@email.com');
    cy.get('#message').type('Probando Cypress.io');
    cy.get('input[value="Enviar"]').click();
    // Then ...
    cy.contains('p', 'Gracias usuario@email.com, tu mensaje ha sido recibido.');
  });
});
```

> **❓ Ejercicio 1:** _[Descarga Cypress](https://download.cypress.io/app) y añade el proyecto MVC para hacer "E2E Testing". Elige un navegador para ejecutarlo y crea una nueva "spec". Ábrela con un editor y copia el contenido JavaScript anterior. Arranca el proyecto MVC en IntelliJ. Y ejecuta la "spec" anterior. Implementa un test adicional que valide el comportamiento cuando se introduce un email incorrecto._

> **❓ Ejercicio 2:** _[Descarga este frontend](./files/frontend.zip) que utiliza el API de contadores. Para desplegarlo junto al API, copia su contenido en el directorio de recursos estáticos del proyecto MVC. Arranca el proyecto MVC en IntelliJ, [abre](http://localhost:8080/index.html) dicha web en el navegador, inicia sesión con uno de los usuarios del API e interacciona con ella. Implementa una "spec" de Cypress para probar alguna de sus funcionalidades._
[Playwright](https://playwright.dev/) es otra herramienta muy extendida que sigue la misma idea, pero se usa desde la línea de comandos y permite probar con varios navegadores (Chromium, Firefox y WebKit). El mismo test anterior con Playwright:

```js
const { test, expect } = require('@playwright/test');

test('al enviar datos correctos muestra feedback positivo', async ({ page }) => {
  // Given ...
  await page.goto('http://localhost:8080/contact');
  // When ...
  await page.locator('#email').fill('user@email.com');
  await page.locator('#message').fill('Probando Playwright');
  await page.getByRole('button', { name: 'Enviar' }).click();
  // Then ...
  await expect(page.locator('p', { hasText: 'Gracias usuario@email.com, tu mensaje ha sido recibido.' })).toBeVisible();
});
```

> **🧠 Autoevaluación:** ¿Por qué un test E2E de interfaz es más frágil que uno de integración?
> - [ ] Porque está escrito en JavaScript.
> - [x] Porque depende de toda la aplicación arrancada y de detalles de la interfaz (textos, selectores) que cambian a menudo.
> - [ ] Porque no se puede automatizar.

> **❓ Ejercicio 3:** _Crea un proyecto Playwright (`npm init playwright@latest`), sustituye el test de ejemplo por el anterior y ejecútalo con `npx playwright test` con el proyecto MVC arrancado. Compara la experiencia con Cypress._
