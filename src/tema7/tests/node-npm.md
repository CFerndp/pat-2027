# Tests de frontend

## Node.js y npm

Las herramientas de test de frontend ([Vitest](herramientas-unit.md) y [Playwright](herramientas-e2e-ui.md)) no se ejecutan dentro de la página, sino desde la terminal. Para eso necesitan **Node.js** y se instalan con **npm**.

> **💡 Concepto:** **Node.js** es un programa que ejecuta JavaScript **fuera del navegador**, igual que la JVM ejecuta Java. **npm** (_Node Package Manager_) es su gestor de dependencias: descarga librerías (**paquetes**) y ejecuta las tareas del proyecto, igual que Maven en el backend.

### Node.js: JavaScript sin navegador

Hasta ahora, el JavaScript que has escrito lo ejecutaba el navegador, dentro de una página. Node.js usa el mismo motor que Chrome (V8), pero sin página: no hay `document`, ni `window`, ni [`localStorage`](../../tema5/js/apis.md). A cambio, puede leer ficheros, abrir puertos o lanzar navegadores. Por eso se usa para servidores, herramientas de línea de comandos y, en lo que nos interesa, para **ejecutar tests**.

| | JavaScript en el navegador | JavaScript en Node.js |
|-|-------------------------------|-----------------------|
| **Se ejecuta con** | `<script src="index.js">` en una página | `node index.js` en la terminal |
| **Tiene** | `document`, `window`, `localStorage`, `fetch` | `fetch`, ficheros, red, procesos |
| **No tiene** | Acceso a ficheros del disco | `document`, `window`, `localStorage` |
| **Se usa para** | La interfaz que ve el usuario | Servidores, herramientas, tests |

Instala la versión **LTS** desde [nodejs.org](https://nodejs.org/es) (Vitest necesita Node 22.12 o superior). Incluye `npm` y `npx`. En GitHub Codespaces ya viene instalado. Compruébalo:

```bash
node --version     # v26.15.0
npm --version      # 11.21.3
```

Prueba a ejecutar JavaScript sin navegador. Crea un fichero `hello.js` con este contenido:

```js
console.log('Hola desde Node', 2 + 3);
```

Y ejecútalo desde la terminal, en la misma carpeta:

```bash
node hello.js      # Hola desde Node 5
```

### npm: el Maven de JavaScript

Un proyecto de Node se describe en un fichero **`package.json`**, que cumple el mismo papel que el `pom.xml`: nombre del proyecto, dependencias y tareas. Si ya conoces Maven, casi todo tiene equivalente:

| Maven (backend) | npm (frontend) | Para qué |
|-----------------|----------------|----------|
| `pom.xml` | `package.json` | Describe el proyecto y sus dependencias. |
| [Maven Central](https://central.sonatype.com/) | [npmjs.com](https://www.npmjs.com/) | Registro público de librerías. |
| `<dependency>` | `"dependencies"` | Librerías que necesita la aplicación. |
| `<scope>test</scope>` | `"devDependencies"` | Librerías solo para desarrollar y probar. |
| `~/.m2/repository` | `node_modules/` (en el proyecto) | Donde se guardan las librerías descargadas. |
| `mvn test` | `npm test` | Ejecutar los tests. |
| `./mvnw` | `npx` | Ejecutar una herramienta sin instalarla globalmente. |

Así es el `package.json` del proyecto de tests unitarios que usarás en el siguiente apartado:

```json
{
  "name": "frontend-unit",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest",
    "test:run": "vitest run"
  },
  "devDependencies": {
    "vitest": "^5.1.2"
  }
}
```

- **`scripts`**: tareas con nombre. `npm test` ejecuta `vitest`; las demás se lanzan con `npm run <nombre>`, por ejemplo `npm run test:run`.
- **`devDependencies`**: Vitest solo hace falta para probar, no para que funcione la web.
- **`"^5.1.2"`**: acepta cualquier versión `5.x.y` igual o posterior a la `5.1.2`, pero no la `6.0.0`. Es el [versionado semántico](../../intro/git/gitflow.md): `^` admite parches y versiones menores, que no deberían romper nada.
- **`"type": "module"`**: los ficheros `.js` usan módulos de JavaScript (`import`/`export`), que se explican más abajo.

### Los comandos del día a día

```bash
npm init -y                  # Crea un package.json vacío
npm install -D vitest        # Descarga vitest y lo añade a devDependencies (-D)
npm install                  # Descarga todo lo que diga package.json (tras clonar un repo)
npm test                     # Ejecuta el script "test"
npm run test:run             # Ejecuta cualquier otro script
npx playwright --version     # Ejecuta una herramienta instalada en el proyecto
```

`npm install` crea dos cosas además de actualizar `package.json`:

- **`node_modules/`**: las librerías descargadas, con todas sus dependencias (cientos de carpetas). **Nunca se sube a git**: se añade a `.gitignore` y cada persona la regenera con `npm install`.
- **`package-lock.json`**: las versiones **exactas** que se instalaron. **Sí se sube a git**, para que todo el equipo y la CI usen exactamente las mismas versiones.

### Módulos: `export` e `import`

En el [tema de JavaScript](../../tema5/js/js.md), cada fichero se cargaba con `<script>` y todas sus funciones eran globales. Para testear una función desde otro fichero, ésta tiene que **exportarse**, y el test la **importa**:

```js
// src/fizzBuzz.js
export function fizzBuzz(number) {
  // ...
}
```

```js
// src/fizzBuzz.test.js
import { fizzBuzz } from './fizzBuzz.js';
```

Es la misma idea que `public` + `import` en Java: cada fichero decide qué ofrece al resto. En el navegador también funciona, cargando el fichero con `<script type="module" src="index.js">`.

> **🧠 Autoevaluación:** Clonas un repo con `package.json` y `package-lock.json`, pero sin `node_modules/`. ¿Qué haces para ejecutar sus tests?
> - [ ] Pedir a quien lo subió que añada `node_modules/` al repo.
> - [x] `npm install` y después `npm test`.
> - [ ] Descargar a mano cada librería de npmjs.com.
>
> _`node_modules/` no se sube nunca: `npm install` lo reconstruye a partir de `package.json` y `package-lock.json`, igual que Maven descarga las dependencias del `pom.xml`._

> **🧠 Autoevaluación:** ¿Por qué Vitest va en `devDependencies` y no en `dependencies`?
> - [ ] Porque es más rápido de instalar.
> - [x] Porque solo se necesita para desarrollar y probar, no para que la aplicación funcione.
> - [ ] Porque `dependencies` solo admite librerías de Node.
>
> _Es el equivalente a `<scope>test</scope>` en Maven: JUnit tampoco se incluye en el JAR que se despliega._

> **🧠 Autoevaluación:** Un test hace `import { total } from './cart.js'` y falla con _"does not provide an export named 'total'"_. ¿Qué falta?
> - [ ] Instalar `cart.js` con `npm install`.
> - [x] Añadir `export` a la función `total` en `cart.js`.
> - [ ] Cargar `cart.js` con `<script>` en el HTML.
>
> _Con módulos, lo que no se exporta es privado del fichero._

> **❓ Ejercicio:** _Crea una carpeta `hello-npm`, ejecuta `npm init -y` y añade `"type": "module"` al `package.json`. Crea `greet.js` que exporte una función `greet(name)` que devuelva `"Hola, " + name`, y `main.js` que la importe y muestre `greet('PAT')` por consola. Añade un script `"start": "node main.js"` y ejecútalo con `npm start`. ¿Qué pasa si quitas `export` de `greet.js`?_
