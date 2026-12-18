# JavaScript
## Web APIs
### HTTP
#### Fetch
##### `then` / `catch`

Con `then` configuramos una función que trata la respuesta, y con `catch` configuramos otra función que tratará posibles errores durante la recepción de la misma:

```js
fetch('URL', {
  method: 'POST',
  headers: {'Accept': 'application/json', 'Content-Type': 'application/json'},
  body: JSON.stringify({body: 'request'})
}).then(response => {
  if (response.ok) {
    return response.json();
  } else {
    throw new Error(`HTTP ${response.status}`);
  }
}).then(json => {
    console.log('Respuesta OK:', json);
    // A continuación viene código que usa objeto del json ...
}).catch(error => {
  console.error('Error inesperado:', error);
  // A continuación viene código que trata el error ...
});
```

> 🔍 **Nota:** _`fetch` solo rechaza la promesa (y salta al `catch`) si falla la red. Una respuesta `404` o `500` llega al `then` con `response.ok` a `false`: por eso lanzamos nosotros un `Error`. La cabecera `Content-Type` solo tiene sentido cuando la petición lleva cuerpo (`body`), como en este `POST`._

<div class="codepen" data-height="460" data-theme-id="light" data-default-tab="js" data-editable="true" style="opacity:0" data-prefill='{}'>
  <pre data-lang="html">&lt;body>
&lt;div class="card">
  &lt;div class="header">Mensajes&lt;/div>
  &lt;div class="body">
    &lt;div>
      &lt;h5 id="title">No tienes mensajes&lt;/h5>
      &lt;p id="message">&lt;span class="icon">💬&lt;/span>&lt;/p>
      &lt;button id="button" type="button">Actualizar&lt;/button>
    &lt;/div>
  &lt;/div>
  &lt;div id="status" class="footer">Sin actualizar&lt;/div>
&lt;/div>
&lt;/body></pre>
<pre data-lang="js">const request = function() {
  fetch('https://httpbin.org/delay/4?' + new URLSearchParams({user: 'pat', language: 'es'}), {
    method: 'GET',
    headers: {'Accept': 'application/json'}
  }).then(response => {
    if (response.ok) {
      return response.json();
    } else {
      throw new Error(`HTTP ${response.status}`);
    }
  }).then(object => {
    showMessages(object);
  }).catch(error => {
    showError(error);
  });
}
// Lógica para cambiar la interfaz de usuario en función
// de la respuesta recibida:
const button = document.getElementById('button');
const status = document.getElementById('status');
const showMessages = function(messages) {
  toggleButtonState('enabled');
  status.textContent = `0 mensajes - Actualizado a las ${new Date().toLocaleTimeString()}`;
}
const showError = function(error) {
  toggleButtonState('enabled');
  status.textContent = `⚠️ Error al actualizar (${error.message})`;
}
const showRefreshing = function() {
  toggleButtonState('disabled');
  status.innerHTML = '&lt;span class="loading">&lt;/span> Actualizando...';
}
const toggleButtonState = function(status) {
  button.disabled = status === 'disabled';
}
const refresh = function() {
  showRefreshing();
  request();
}
button.addEventListener('click', refresh);
</pre><pre data-lang="css">body { font-family: system-ui, sans-serif; font-size: 14px; margin: 1.5rem; }
.card { border: 1px solid #ccc; border-radius: 8px; max-width: 40rem; }
.header, .footer { padding: .5rem 1rem; background: #f3f3f3; color: #666; }
.body { padding: 1rem; text-align: center; }
button, input[type=submit] { padding: .4rem 1rem; border: 0; border-radius: 6px; background: #0b5ed7; color: white; cursor: pointer; }
button:disabled { opacity: .6; }
.icon { font-size: 4rem; }
.loading { display: inline-block; width: 1em; height: 1em; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: spin .75s linear infinite; vertical-align: -.15em; }
@keyframes spin { to { transform: rotate(360deg); } }</pre></div>

> **❓ Pregunta:** _¿Para qué crees que vale el `URLSearchParams` de la query de la URL? ¿Y las cabeceras HTTP? ([pista](../../tema2/http/peticiones.html))._

> **❓ Ejercicio:** _Añade trazas al código anterior para ver qué se ejecuta cuando la URL de la petición es:_
> 1. `https://httpbin.org/status/500`
> 1. `https://invalid.us/`
