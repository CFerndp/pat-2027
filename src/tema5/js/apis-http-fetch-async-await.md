# JavaScript
## Web APIs
### HTTP
#### Fetch
##### `async` / `await`

Con `await` esperamos a que la operación asíncrona termine (la promesa), y con `async` marcamos aquellas funciones que en su interior tienen operaciones asíncronas (tienen `await` y/o retornan promesas). Con este sistema se consigue un código sin [funciones anidadas](https://stackoverflow.com/questions/70777325/how-to-escape-this-callback-hell) más sencillo de seguir:

```js
const request = async function() {
  try {
    const response = await fetch('URL', {
      method: 'POST',
      headers: {'Accept': 'application/json', 'Content-Type': 'application/json'},
      body: JSON.stringify({body: 'request'}),
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const object = await response.json();
    console.log('Respuesta OK:', object);
    return object;
  } catch (error) {
    console.error('Error inesperado:', error);
    throw error;
  }
}
// Una función async siempre devuelve una promesa, así que quien la llama también espera:
const responseObject = await request();
```

> ⚠️ **Importante**: _`await` solo se puede usar dentro de una función `async`... salvo en la consola del navegador y en los [módulos](apis.md#módulos) (`<script type="module">`), donde se permite a nivel superior, como en la última línea. En un `<script>` clásico esa línea da `SyntaxError`: usa `request().then(object => ...)` o llámala desde otra función `async`._

> 🔍 **Nota:** _Dos opciones de `fetch` muy útiles: `AbortSignal.timeout(ms)` cancela la petición si tarda demasiado (`await fetch(url, { signal: AbortSignal.timeout(5000) })` lanza un error a los 5 s), y `Promise.all` lanza varias peticiones a la vez y espera a todas: `const [a, b] = await Promise.all([fetch(url1), fetch(url2)]);`._

> **❓ Ejercicio:** _Cambia el código del ejemplo anterior para que utilice `async` y `await`._
> <div class="codepen" data-height="460" data-theme-id="light" data-default-tab="js" data-editable="true" style="opacity:0" data-prefill='{}'>
>  <pre data-lang="html">&lt;body>
> &lt;div class="card">
>   &lt;div class="header">Mensajes&lt;/div>
>   &lt;div class="body">
>     &lt;div>
>       &lt;h5 id="title">No tienes mensajes&lt;/h5>
>       &lt;p id="message">&lt;span class="icon">💬&lt;/span>&lt;/p>
>       &lt;button id="button" type="button">Actualizar&lt;/button>
>     &lt;/div>
>   &lt;/div>
>   &lt;div id="status" class="footer">Sin actualizar&lt;/div>
> &lt;/div>
> &lt;/body></pre>
> <pre data-lang="js">const request = async function() {
>   // Completar ...
> }
> // Lógica para cambiar la interfaz de usuario en función
> // de la respuesta recibida:
> const button = document.getElementById('button');
> const status = document.getElementById('status');
> const showMessages = function(messages) {
>   toggleButtonState('enabled');
>   status.textContent = `0 mensajes - Actualizado a las ${new Date().toLocaleTimeString()}`;
> }
> const showError = function(error) {
>   toggleButtonState('enabled');
>   status.textContent = `⚠️ Error al actualizar (${error.message})`;
> }
> const showRefreshing = function() {
>   toggleButtonState('disabled');
>   status.innerHTML = '&lt;span class="loading">&lt;/span> Actualizando...';
> }
> const toggleButtonState = function(status) {
>   button.disabled = status === 'disabled';
> }
> const refresh = function() {
>   showRefreshing();
>   request();
> }
> button.addEventListener('click', refresh);
> </pre><pre data-lang="css">html { font-size: 75%; padding: 2rem; }</pre></div>

> **❓ Ejercicio:** _Consume el API de contadores del [backend del curso](../../tema6/backend/spring-mvc-api.md). Crea una página con un campo de texto y un botón que, usando `fetch` con `async`/`await`, pida `GET http://localhost:8080/api/counters/{name}` con el nombre escrito, y muestre a partir de la respuesta (`{ "name": "visits", "total": 3 }`) el texto `El valor de "visits" es: 3.` Ten en cuenta que:_
> 1. _El API está protegido con JWT: obtén un token con `POST /api/login` (por ejemplo, desde Postman) y envíalo en la cabecera `Authorization: Bearer <token>`._
> 1. _La página se sirve desde otro origen (por ejemplo, Live Preview en `http://127.0.0.1:3000`), así que el navegador bloqueará la respuesta hasta que [configures CORS en Spring](../../tema6/backend/spring-seguridad-cors.md)._
> 1. _Si la respuesta no es correcta (por ejemplo, un `401` porque el token no es válido o ha caducado), muestra un mensaje de error con el código HTTP._
