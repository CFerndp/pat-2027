# Tests

## Herramientas

### Para E2E

#### UI

Un test E2E de interfaz abre un **navegador real**, interactúa con la página como lo haría un usuario (escribir, pulsar botones, seguir enlaces) y comprueba lo que se muestra. Usaremos [Playwright](https://playwright.dev/), que se instala con [npm](node-npm.md), se ejecuta desde la terminal y prueba en Chromium (Chrome, Edge), Firefox y WebKit (Safari).

> **💡 Concepto:** Un test de Playwright sigue el mismo esquema _Given-When-Then_ que en el backend: ❶ abrir una página, ❷ **localizar** elementos y actuar sobre ellos, ❸ **comprobar** lo que se ve. Playwright **espera solo** a que cada elemento aparezca y a que cada comprobación se cumpla (hasta 5 s por defecto), así que no hacen falta pausas a mano.

El siguiente test prueba el formulario de contacto del proyecto MVC:

```js
import { test, expect } from '@playwright/test';

test('al enviar datos correctos muestra feedback positivo', async ({ page }) => {
  // Given ...
  await page.goto('/contact');
  // When ...
  await page.getByLabel('Email').fill('user@email.com');
  await page.getByLabel('Mensaje').fill('Probando Playwright');
  await page.getByRole('button', { name: 'Enviar' }).click();
  // Then ...
  await expect(page.getByText('Gracias user@email.com, tu mensaje ha sido recibido.')).toBeVisible();
});
```

#### Localizar elementos

Playwright recomienda localizar los elementos **como los ve el usuario** (por su texto, su etiqueta o su papel) y no por detalles internos del HTML. Así el test sigue funcionando aunque cambien las clases o la estructura, y de paso obliga a que la página sea [accesible](../../tema3/html/semantica.md):

| Localizador | Encuentra | Ejemplo |
|-------------|-----------|---------|
| `getByRole(rol, { name })` | Un elemento por su papel y su nombre accesible. | `getByRole('button', { name: 'Enviar' })` |
| `getByLabel(texto)` | Un campo de formulario por su `<label>`. | `getByLabel('Email')` |
| `getByText(texto)` | Un elemento por su texto visible. | `getByText('Sesión iniciada.')` |
| `locator(css)` | Por selector CSS, cuando no hay otra opción. | `locator('#stats-result')` |

Y las comprobaciones más habituales, todas con `await expect(...)`:

| Comprobación | Se cumple si... |
|--------------|-----------------|
| `toBeVisible()` | El elemento se ve en la página. |
| `toHaveText(texto)` / `toContainText(texto)` | Su texto es (o contiene) el indicado. |
| `toHaveURL(regex)` | La URL de la página coincide. |
| `toHaveValue(valor)` | Un campo tiene ese valor. |

#### El proyecto de tests

Los tests E2E se guardan dentro del proyecto MVC, en `src/test/e2e`, como un pequeño proyecto de npm independiente. [Descarga el proyecto inicial](./files/frontend-e2e.zip) y descomprímelo en `src/test/e2e` de tu proyecto MVC:

```text
src/test/e2e/
├── package.json          ← dependencia @playwright/test y scripts
├── package-lock.json
├── playwright.config.js  ← URL de la aplicación, navegadores...
├── .gitignore            ← node_modules/, test-results/, playwright-report/
└── tests/
    └── (aquí irán tus *.spec.js)
```

```json
{
  "name": "mvc-e2e",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "playwright test",
    "test:ui": "playwright test --ui",
    "report": "playwright show-report"
  },
  "devDependencies": {
    "@playwright/test": "^1.66.1"
  }
}
```

La configuración indica dónde está la aplicación, así los tests usan rutas relativas como `page.goto('/contact')`:

```js
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // Los tests comparten los datos del servidor (los contadores): se ejecutan de uno en uno
  // para que un test no borre lo que otro está consultando
  workers: 1,
  // En la CI se reintenta una vez para distinguir fallos reales de fallos puntuales
  retries: process.env.CI ? 1 : 0,
  // Resultado en la terminal + informe HTML que se abre con `npx playwright show-report`
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    // La aplicación MVC tiene que estar arrancada antes de lanzar los tests
    baseURL: process.env.BASE_URL ?? 'http://localhost:8080',
    // Guarda una traza (capturas, red, consola) cuando un test falla y se reintenta
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
```

Para ejecutarlos, arranca el proyecto MVC y, en otra terminal:

```bash
cd src/test/e2e
npm install                              # descarga @playwright/test
npx playwright install chromium          # descarga Chromium (solo la primera vez)
npx playwright test --project=chromium   # ejecuta los tests en Chromium
npx playwright test --ui                 # interfaz gráfica: ver cada paso y repetir tests
npx playwright show-report               # informe HTML del último resultado
```

```text
$ npx playwright test --project=chromium
Running 4 tests using 1 worker

  ✓  1 [chromium] › tests/contact.spec.js:8:3 › Formulario de contacto › al enviar datos correctos muestra feedback positivo
  ✓  2 [chromium] › tests/contact.spec.js:17:3 › Formulario de contacto › al enviar un email incorrecto da feedback sobre el mismo
  ✓  3 [chromium] › tests/stats.spec.js:12:3 › Web de estadísticas › navegación por secciones
  ✓  4 [chromium] › tests/stats.spec.js:19:3 › Web de estadísticas › consultar y borrar un contador

  4 passed
```

> 🔍 **Nota:** _Para probar también en Firefox y WebKit, descarga todos los navegadores con `npx playwright install` y ejecuta `npx playwright test` sin `--project`. En Linux, WebKit necesita librerías del sistema que se instalan con `npx playwright install --with-deps` (pide permisos de administrador y solo funciona en algunas distribuciones, como Ubuntu o Debian)._

> **❓ Ejercicio 1:** _Descomprime el [proyecto inicial](./files/frontend-e2e.zip) en `src/test/e2e` de tu proyecto MVC (el del formulario de contacto de [Validaciones SSR](../../tema6/backend/spring-validaciones-ssr.md)) e instálalo como se indica arriba. Crea en `tests/contact.spec.js` el test anterior, arranca el proyecto MVC en IntelliJ y ejecútalo con `npx playwright test --project=chromium`. Implementa un test adicional que valide el comportamiento cuando se introduce un email incorrecto._

> **❓ Ejercicio 2:** _[Descarga este frontend](./files/frontend.zip) que utiliza el API de contadores. Para desplegarlo junto al API, copia su contenido en el directorio de recursos estáticos del proyecto MVC. Arranca el proyecto MVC en IntelliJ, [abre](http://localhost:8080/index.html) dicha web en el navegador, inicia sesión con uno de los usuarios del API e interacciona con ella. Implementa un test de Playwright para probar alguna de sus funcionalidades._

#### Flujos con sesión y esperas

Este test de la web de estadísticas inicia sesión antes de cada caso (`beforeEach`, como en JUnit) y consulta un contador:

```js
import { test, expect } from '@playwright/test';

test.describe('Web de estadísticas', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/index.html');
    await page.getByLabel('Usuario').fill('admin');
    await page.getByLabel('Clave').fill('password');
    await page.getByRole('button', { name: 'Entrar' }).click();
    await expect(page.getByText('Sesión iniciada.')).toBeVisible();
  });

  test('consultar y borrar un contador', async ({ page }) => {
    await page.getByRole('link', { name: 'Nosotros' }).click();      // crea o incrementa "about"
    await page.getByRole('link', { name: 'Estadísticas' }).click();
    await page.getByLabel('Contador').fill('about');
    // La página crea el contador en segundo plano: se reintenta hasta que el API lo devuelve
    await expect(async () => {
      await page.getByRole('button', { name: 'Valor' }).click();
      await expect(page.locator('#stats-result')).toContainText('El valor de "about" es: ', { timeout: 1000 });
    }).toPass();
    await page.getByRole('button', { name: 'Borrar' }).click();
    await expect(page.locator('#stats-result')).toHaveText('Contador "about" borrado.');
  });
});
```

Dos detalles que hacen a un test E2E **fiable** y no aleatorio:

- **Las peticiones en segundo plano.** Al pulsar "Nosotros", la página llama al API para crear el contador, pero no muestra nada al terminar. Si el test pulsa "Valor" demasiado pronto, el contador aún no existe. `expect(...).toPass()` repite el bloque hasta que se cumple, en lugar de esperar un tiempo fijo.
- **Los datos compartidos.** Todos los tests usan el mismo servidor y la misma base de datos. Si dos tests se ejecutan a la vez y uno borra `about` mientras el otro lo consulta, fallará de vez en cuando. Por eso la configuración usa `workers: 1`.

> 🔍 **Nota:** _Para escribir un test sin teclear los localizadores, `npx playwright codegen http://localhost:8080/index.html` abre un navegador que **graba** lo que haces y genera el código. Es un buen punto de partida, aunque luego conviene revisarlo._

> **🧠 Autoevaluación:** ¿Por qué un test E2E de interfaz es más frágil que uno de integración?
> - [ ] Porque está escrito en JavaScript.
> - [x] Porque depende de toda la aplicación arrancada y de detalles de la interfaz (textos, selectores) que cambian a menudo.
> - [ ] Porque no se puede automatizar.

> **🧠 Autoevaluación:** ¿Qué localizador es más robusto para pulsar el botón "Enviar" de un formulario?
> - [ ] `locator('form > p:nth-child(3) > input')`
> - [ ] `locator('.btn-primary')`
> - [x] `getByRole('button', { name: 'Enviar' })`
>
> _Localiza el botón como lo percibe el usuario: sigue funcionando aunque cambie la estructura o las clases CSS._

> **🧠 Autoevaluación:** Un test falla una de cada diez veces porque comprueba un resultado antes de que el API responda. ¿Cuál es la mejor solución?
> - [ ] Añadir `await page.waitForTimeout(3000)` antes de comprobar.
> - [x] Usar comprobaciones que esperan solas (`await expect(...)`) o `toPass()` para reintentar la acción.
> - [ ] Ejecutar el test varias veces hasta que pase.
>
> _Una pausa fija hace el test lento y sigue fallando si el servidor tarda más de lo previsto._

> **❓ Ejercicio 3:** _Ejecuta los tests con `npx playwright test --ui`, recorre paso a paso el de estadísticas y observa las capturas de cada acción. Después, usa `npx playwright codegen` para grabar un test que inicie sesión con un usuario sin permiso de borrado y compruebe que al pulsar "Borrar" aparece un error. ¿Qué localizadores ha elegido Playwright?_
