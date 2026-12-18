# JavaScript
## Web APIs

### Eventos

Siempre que el usuario interactúa con los elementos HTML de la página, se disparan eventos que pueden ser capturados mediante JavaScript para dar comportamiento a la aplicación web. A continuación, veremos los básicos relacionados con la interacción del ratón y el teclado sobre los elementos HTML:

- `click`
- `change`
- `input` y `keyup`
- `submit`

Hay muchas más clases de eventos, no todos relacionados con la interacción del usuario. Cada API tiene sus propios [eventos](https://developer.mozilla.org/en-US/docs/Web/Events). Por ejemplo, en la carga y salida de la página:

- `DOMContentLoaded` (en `document`): el HTML ya está leído y el DOM completo, aunque falten imágenes u hojas de estilo. Es el momento habitual para empezar a manipular el DOM.
- `load` (en `window`): se dispara después, cuando además han terminado de cargar todos los recursos (imágenes, CSS, iframes...).
- `pagehide` y `visibilitychange`: cuando el usuario abandona la página o cambia de pestaña. Sirven, por ejemplo, para guardar datos pendientes. El antiguo `unload` está obsoleto: no es fiable (sobre todo en móviles) y los navegadores lo están retirando.

Además, un evento no se queda en el elemento donde ocurre: sube por todos sus antepasados. Esta [propagación en burbuja](apis-eventos-propagacion.md) es clave para entender qué listeners se ejecutan.
