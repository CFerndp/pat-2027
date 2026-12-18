# JavaScript
## Web APIs

### HTTP

Hasta ahora, las peticiones al servidor las hacía el navegador cuando el usuario pulsaba un enlace o enviaba un formulario, y como resultado se cargaba una nueva página.

Con las APIs de HTTP podemos hacer peticiones en segundo plano, iniciadas o no por el usuario, y sin que provoquen cargar otra página completa en el navegador. Esto permite actualizar partes concretas de la página actual modificando su DOM.

A esta forma de implementar webs[^1] se le llama [Ajax](https://developer.mozilla.org/en-US/docs/Web/Guide/AJAX), y utiliza las APIs `XMLHttpRequest` o `Fetch` para hacer las peticiones HTTP desde JavaScript[^2].

> 🔍 **Nota:** _Para ver este tipo de peticiones en el navegador: botón derecho `➜` "Inspeccionar" `➜` "Red" `➜` filtrar por XHR._

> **🧠 Autoevaluación:** Una web hace `fetch` a un API de otro origen, que responde `200 OK`, pero el código recibe un error. ¿Cuál es la causa más probable?
> - [x] El navegador bloquea la respuesta porque el servidor no permite ese origen con CORS.
> - [ ] El API no admite JSON.
> - [ ] Las peticiones `fetch` solo funcionan con el mismo puerto.

[^1]: Frameworks como [React](https://react.dev/) y [Angular](https://angular.dev/), permiten crear aplicaciones web de una sola página (<abbr title="Single Page Application">SPA</abbr>), que están basadas en esta filosofía.

[^2]: Por defecto y por seguridad, los navegadores aplican la **política del mismo origen**: el JS de una página solo puede leer las respuestas de URLs de su mismo **origen**, es decir, mismo esquema, host y puerto (`http://localhost:3000` y `http://localhost:8080` son orígenes distintos). Ojo: el navegador sí envía la petición a otro origen, pero bloquea que el JS lea la respuesta. [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) permite que el servidor indique qué otros orígenes pueden leerlas.