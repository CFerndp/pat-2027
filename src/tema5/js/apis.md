# JavaScript
## Web APIs

Javascript, como el resto de lenguajes, tiene una [librería estándar](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects) de funciones y objetos que nos facilitan escribir aplicaciones. Aparte de ella, hay APIs o librerías adicionales dependiendo de su entorno de ejecución: navegadores, servidores, aplicaciones nativas móviles o de escritorio, etc. De la lista de [APIs disponibles en un navegador web](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Client-side_web_APIs/Introduction), vamos a ver las más importantes, agrupadas según **con qué** permiten interactuar:

> **💡 Concepto:** En el navegador, todo cuelga de un objeto global, `window`, que representa la ventana o pestaña. De él salen dos grandes familias de APIs:
> - **DOM** (_Document Object Model_): el **documento** HTML cargado, accesible desde `window.document`. Sirve para leer y cambiar la página: sus elementos, sus atributos y sus eventos.
> - **BOM** (_Browser Object Model_): el **navegador** en sí, es decir, todo lo demás que cuelga de `window`: la URL, el historial, los temporizadores, la red, el almacenamiento o los dispositivos.

```
window                      ➜ la ventana del navegador
├── document                ➜ DOM: la página (elementos, eventos)
├── location, history       ➜ BOM: URL y navegación
├── setTimeout, setInterval ➜ BOM: temporizadores
├── fetch                   ➜ BOM: peticiones HTTP
├── localStorage            ➜ BOM: almacenamiento
└── navigator               ➜ BOM: datos del navegador y dispositivos (webcam…)
```

| Grupo | APIs que veremos |
|-------|------------------|
| **DOM** | [Selectores, modificación, creación y eliminación de elementos](apis-dom.md), y [eventos](apis-eventos.md). |
| **BOM** | [URL, historial y temporizadores](apis-bom.md), [HTTP](apis-http.md), [almacenamiento](apis-almacenamiento.md) y [webcam](apis-webcam.md). |

Al final, los [Web Components](apis-webcomponents.md) combinan ambos para crear etiquetas HTML propias.

> 🔍 **Nota:** _El BOM no es un estándar único, sino el nombre con el que se agrupan las APIs del navegador que no son el DOM. Como `window` es el objeto global, se puede omitir: `window.fetch(…)` y `fetch(…)` son lo mismo, igual que `window.document` y `document`._

> **🧠 Autoevaluación:** ¿A qué grupo pertenece `localStorage.setItem('tema', 'oscuro')`?
> - [ ] Al DOM, porque se ejecuta en la página.
> - [x] Al BOM, porque guarda datos en el navegador, no cambia el documento HTML.
> - [ ] A ninguno: es parte de la librería estándar de JavaScript.
>
> _El DOM es solo lo que cuelga de `document`. Fuera del navegador, por ejemplo en Node.js, no existe `localStorage`: no es del lenguaje, sino del navegador._

Para que una página web cargue código JavaScript, existen dos posibilidades:

1. Incluyendo el código JS en el propio HTML:

   ```html
   <!DOCTYPE html>
   <html lang="es">
   <head>
     <title>Codificado junto al HTML</title>
     <script>
       console.log("Se ejecuta antes de cargar el HTML");
     </script>
   </head>
   <body>
     <!-- Contenido -->
     <script>
       console.log("Se ejecuta después de cargar el HTML");
     </script>
   </body>
   </html>
   ```

1. Referenciando a ficheros JS externos:

   ```html
   <!DOCTYPE html>
   <html lang="es">
   <head>
     <title>Importado como librería</title>
     <script src="URL (absoluta o relativa) al fichero JS"></script>
   </head>
   <body>
     <!-- Contenido -->
     <script src="URL a otro fichero JS"></script>
   </body>
   </html>
   ```

Un `<script>` normal **para** la lectura del HTML mientras se descarga y ejecuta, y solo ve los elementos que estén por encima de él. Por eso hay tres formas recomendadas de cargar un fichero JS que manipula el DOM:

| Forma | Cuándo se ejecuta |
|-------|-------------------|
| `<script src="app.js"></script>` al final del `<body>` | Cuando llega a esa línea: todo el HTML anterior ya está en el DOM. |
| `<script src="app.js" defer></script>` en el `<head>` | Se descarga en paralelo y se ejecuta cuando el HTML se ha leído entero (justo antes de `DOMContentLoaded`). |
| `<script type="module" src="app.js"></script>` | Diferido como `defer`, y además es un **módulo**. |

#### Módulos

Un fichero cargado con `type="module"`:

- Tiene su **propio ámbito**: sus variables y funciones no son globales (no se ven desde otros scripts ni desde atributos como `onclick="..."`).
- Puede usar `import` y `export` para compartir código entre ficheros (ver [sintaxis moderna](sintaxis-moderna.md#módulos)), y `await` fuera de funciones.
- Necesita servirse por **http(s)**: abriendo el HTML con doble click (`file://`) el navegador bloquea su carga. Usa un servidor local, como Live Preview de VS Code.

```html
<script type="module" src="index.js"></script>
```

> 🔍 **Nota:** _Cuando el proyecto usa librerías de npm y herramientas como Vitest, los módulos se gestionan con Node.js: lo verás en [Node.js y npm](../../tema7/tests/node-npm.md)._

> 🔍 **Nota:** _Para depurar el código JS: botón derecho `➜` "Inspeccionar" `➜` "Depurador" o "Sources". Selecciona el fichero con el código JS en el árbol de ficheros de la izquierda. Para añadir un punto de ruptura y que la ejecución se pare, marca uno de los números de línea del fichero abierto. Recarga la página si esa línea se ejecutó al cargar la página._