# JavaScript
## Web APIs

### DOM

#### Eliminación

Los elementos del DOM se puede eliminar de varias formas:

```js
// Eliminar un solo elemento:
const removalTitle = document.getElementById('eliminación');
removalTitle.remove();

// Eliminar todos los elementos hijos:
const sidebar = document.getElementById('sidebar');
sidebar.innerHTML = '';
```

En vez de eliminarlos del DOM, otra opción es ocultarlos modificando sus propiedades/estilos:

```js
const webApisTitle = document.getElementById('web-apis');
webApisTitle.hidden = true;

// Mismo comportamiento que el anterior:
// tituloWebApis.style = 'display:none';

// El elemento se hace invisible y sigue ocupando su espacio:
// tituloWebApis.style = 'visibility:hidden';
```

> **🧠 Autoevaluación:** ¿Qué diferencia hay entre `element.remove()` y `element.hidden = true`?
> - [ ] Ninguna, ambos borran el elemento.
> - [ ] `hidden` lo quita del DOM; `remove()` solo lo oculta.
> - [x] `remove()` lo quita del DOM; con `hidden` sigue en el DOM pero no se muestra.
