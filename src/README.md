# Asignatura

Bienvenido a **Programación de Aplicaciones Telemáticas (PAT)**. En esta asignatura vas a construir, pieza a pieza, una aplicación web completa: desde el servidor que guarda los datos hasta la página que usa la persona en su navegador.

> **💡 Concepto:** Una **aplicación telemática** es un programa repartido entre varias máquinas que se comunican por la red. La web es el ejemplo más conocido: el **navegador** (cliente) pide algo, el **servidor** lo procesa y responde, y detrás una **base de datos** guarda la información. Cada vez que consultas tu correo, compras algo online o ves tus notas en la intranet, estás usando una.

## Qué vas a saber hacer

Al terminar la asignatura serás capaz de:

1. Diseñar y programar un **API REST** con Spring Boot, con validación de datos y seguridad.
1. Guardar y consultar los datos en una **base de datos relacional**.
1. Comprobar que todo funciona con **tests automáticos**.
1. Construir el **frontend** con HTML, CSS y JavaScript que usa ese API.
1. Trabajar como en un equipo real: control de versiones con **Git** y publicación automática con **CI/CD**.

## El mapa de la asignatura

Cada tema se ocupa de una pieza de la aplicación:

<object type="image/svg+xml" data="./files/img/mapa-asignatura.svg" width="100%"></object>

| Tema | Pregunta a la que responde |
|------|----------------------------|
| Introducción: Git | ¿Cómo guardo mi código, colaboro con otros y lo publico de forma automática? |
| 1. Paradigmas | ¿De qué maneras se puede organizar un programa? |
| 2. HTTP | ¿Cómo hablan el navegador y el servidor? |
| 3. Backend | ¿Cómo programo un servidor que atiende peticiones de forma segura? |
| 4. Tests de backend | ¿Cómo sé que mi servidor funciona y sigue funcionando tras cada cambio? |
| 5. Persistencia | ¿Cómo guardo los datos para que no se pierdan al reiniciar? |
| 6. HTML | ¿Cómo describo el contenido de una página? |
| 7. CSS | ¿Cómo le doy aspecto y la adapto a cualquier pantalla? |
| 8. JavaScript | ¿Cómo hago que la página reaccione y hable con el servidor? |
| 9. Tests de frontend | ¿Cómo compruebo de forma automática lo que ve la persona? |

### ¿Por qué empezamos por el servidor?

Porque el servidor es donde viven las **reglas** de la aplicación: quién puede hacer qué, qué datos son válidos y dónde se guardan. Si lo entiendes primero, al llegar al frontend ya sabrás qué le pides al servidor y por qué responde lo que responde. Así, el frontend que programes consumirá un API que has hecho tú.

## Un mismo ejemplo de principio a fin

Los ejemplos de la parte de servidor giran en torno a una aplicación sencilla: **contadores con nombre** (de visitas, de clics...) que se pueden crear, consultar, incrementar y borrar. Es pequeña a propósito, para que te fijes en la técnica y no en el problema. La misma aplicación va creciendo tema a tema:

| Tema | La aplicación de contadores... |
|------|--------------------------------|
| 3. Backend | ...se convierte en un API REST con Spring Boot, con DTO, validación y login con JWT. |
| 4. Tests de backend | ...se prueba de forma automática. |
| 5. Persistencia | ...guarda los contadores, usuarios y operaciones en una base de datos, y viene con una interfaz web que llama al API. |
| 9. Tests de frontend | ...se prueba también desde el navegador, como lo haría una persona. |

Por ejemplo, así se crea un contador desde cualquier cliente (navegador, app móvil u otro servidor):

```http
POST /api/counters HTTP/1.1
Content-Type: application/json

{"name": "visits", "total": 0}
```
```http
HTTP/1.1 201 Created
Content-Type: application/json

{"name": "visits", "total": 0}
```

Al acabar el tema 3 sabrás programar el servidor que da esta respuesta, y al acabar el tema 8, la página que hace esta petición con JavaScript.

> 🔍 **Nota:** _Todo el código está en **inglés** (nombres de clases, variables, URLs o tablas), como se hace en la mayoría de equipos de desarrollo. Las explicaciones, los comentarios y los textos que ve la persona usuaria están en español._

## Quién hace qué

Una aplicación real pasa por muchas manos: alguien tiene la **idea**, se define el **servicio** y el **producto**, se diseña la experiencia de uso (**UX**), se desarrolla el frontend (**FE**) y el backend (**BE**), se asegura la calidad (**QA**), se publica y se mantiene en producción (**RE**, ingeniería de releases), y se cuida que la encuentren los buscadores (**SEO**). Después, se evoluciona según lo que se aprende de su uso:

<object type="image/svg+xml" data="./files/img/roles.excalidraw.svg" width="100%"></object>

En esta asignatura harás de **FE, BE y QA a la vez**, lo que se conoce como desarrollo _full stack_. Así entenderás cómo encaja tu trabajo con el de los demás roles.

## De dónde venimos: la evolución de la web

Las tecnologías que vas a usar no han surgido de la nada. Cada etapa de la web resolvió los problemas de la anterior:

<details><summary><strong>Web 1.0: páginas estáticas y formularios...</strong></summary><br>
El servidor devuelve ficheros ya hechos (HTML, CSS, imágenes). La única interacción son los formularios, que se envían al servidor y recargan la página entera.
<object type="image/svg+xml" data="./files/img/web.1.0.svg" width="100%"></object>
</details>

<details><summary><strong>Web 2.0: páginas generadas y APIs...</strong></summary><br>
El servidor genera el HTML en cada petición (<em>SSR</em>) o, cada vez más, ofrece un <strong>API REST</strong> que devuelve datos en JSON. Esos datos los usan aplicaciones JavaScript en el navegador, apps móviles u otros servidores. Verás ambos enfoques en el <a href="tema6/backend/mvc.md">patrón MVC</a>.
<object type="image/svg+xml" data="./files/img/web.2.0.svg" width="100%"></object>
</details>

<details><summary><strong>Cloud: alquilar en lugar de comprar...</strong></summary><br>
En lugar de comprar y mantener servidores propios, se alquila lo necesario a un proveedor: desde máquinas (<em>IaaS</em>) hasta plataformas listas para desplegar (<em>PaaS</em>), aplicaciones completas (<em>SaaS</em>) o solo funciones que se ejecutan bajo demanda (<em>serverless</em>). Cuanto más se alquila, menos hay que administrar.
<object type="image/svg+xml" data="./files/img/cloud.svg" width="100%"></object>
</details>

## Cómo usar esta web

Esta web no es solo para leer: está pensada para practicar mientras lees.

| Verás | Qué es | Qué hacer |
|-------|--------|-----------|
| 💡 **Concepto** | La idea clave del apartado. | Asegúrate de entenderla antes de seguir. |
| 🧠 **Autoevaluación** | Una pregunta de opción múltiple. | Responde y comprueba al momento si has acertado. |
| ❓ **Ejercicio** | Una tarea práctica. | Escribe tu respuesta en el cuadro. Se guarda solo en tu navegador, no se envía a nadie. |
| 🔍 **Nota** / ⚠️ **Importante** | Un matiz o un error frecuente. | Tenlo en cuenta al programar. |

Hay dos tipos de ejemplos de código:

- **Ejemplos de HTML, CSS y JavaScript**: se ejecutan dentro de esta misma web, en editores que puedes modificar para ver el resultado al instante.
- **Proyectos de Spring Boot**: se ejecutan en [GitHub Codespaces](https://github.com/features/codespaces) (un entorno de desarrollo en el navegador, sin instalar nada) o en tu ordenador.

## Qué necesitas

- Un navegador moderno (Chrome, Edge o Firefox) y saber abrir sus **herramientas de desarrollo** (tecla <kbd>F12</kbd>). Las usarás en casi todos los temas.
- Una cuenta gratuita de [GitHub](https://github.com), para usar Git y Codespaces. Lo verás en el siguiente apartado, [Git](intro/git/git.md).
- Si prefieres trabajar en tu ordenador: [Git](https://git-scm.com/), Java 25, [Node.js](https://nodejs.org/es) LTS (para los tests de frontend del Tema 9) y un editor como IntelliJ IDEA o VS Code. Los proyectos usan Spring Boot 4.2 y traen todo lo demás.

> **🧠 Autoevaluación:** En la aplicación de contadores, ¿dónde debe comprobarse que solo un administrador puede borrar un contador?
> - [ ] En el JavaScript del navegador, ocultando el botón de borrar.
> - [x] En el servidor, antes de borrar el contador de la base de datos.
> - [ ] En el CSS, desactivando el botón para el resto de usuarios.
>
> _El navegador lo controla la persona usuaria, que puede saltarse cualquier comprobación hecha ahí. Ocultar el botón mejora la experiencia, pero la regla de verdad tiene que estar en el servidor._

> **❓ Ejercicio:** _Elige una aplicación web que uses a menudo (tu banco, una red social, la intranet...). Identifica qué hace el frontend, qué crees que hace el backend, qué datos guardará en su base de datos y si ofrece también una app móvil que use el mismo API. Abre las herramientas de desarrollo (pestaña "Red" o "Network"), recarga la página y busca alguna petición que devuelva JSON._
