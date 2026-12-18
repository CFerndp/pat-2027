# JavaScript
## Web APIs

### Eventos

Siempre que el usuario interactúa con los elementos HTML de la página, se disparan eventos que pueden ser capturados mediante JavaScript para dar comportamiento a la aplicación web. A continuación, veremos los básicos relacionados con la interacción del ratón y el teclado sobre los elementos HTML:

- `click`
- `change`
- `input` y `keyup`
- `submit`

Hay muchas más clases de eventos, no todos relacionados con la interacción del usuario. Cada API tiene sus propios [eventos](https://developer.mozilla.org/en-US/docs/Web/Events). Por ejemplo, el evento `load` se dispara cuando la página se ha cargado completamente (y todos los elementos están disponibles en el DOM), el `unload` antes de abandonar la página, etc.

Además, un evento no se queda en el elemento donde ocurre: sube por todos sus antepasados. Esta [propagación en burbuja](apis-eventos-propagacion.md) es clave para entender qué listeners se ejecutan.
