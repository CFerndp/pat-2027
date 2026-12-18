# JavaScript
## Web APIs

### HTTP

#### XMLHttpRequest

El objeto [`XMLHttpRequest`](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest) nos permite hacer una llamada HTTP con JavaScript. Es la API original de Ajax: hoy se usa [Fetch](apis-http-fetch.md), pero la encontrarás en código antiguo:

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
  const xhr = new XMLHttpRequest();
  // Configuramos la petición que queremos hacer
  xhr.open('POST', 'https://httpbin.org/delay/4?' + new URLSearchParams({user: 'pat', language: 'es'}));
  xhr.setRequestHeader('Accept', 'application/json');
  xhr.setRequestHeader('Content-Type', 'application/json');
  // Configuramos una función para tratar la respuesta cuando llegue
  xhr.addEventListener('load', () => {
    if (xhr.status === 200) {
      showMessages(JSON.parse(xhr.responseText));
    } else {
      showError(xhr.status, xhr.responseText);
    }
  });
  // Ahora hacemos la petición, de forma asíncrona y en segundo plano:
  xhr.send(JSON.stringify({body: 'request'}));
  console.log('Este log se escribe inmediatamente sin esperar a que llegue la respuesta a la petición anterior');
}
// Lógica para cambiar la interfaz de usuario en función
// de la respuesta recibida:
const button = document.getElementById('button');
const status = document.getElementById('status');
const showMessages = function(messages) {
  toggleButtonState('enabled');
  status.textContent = `0 mensajes - Actualizado a las ${new Date().toLocaleTimeString()}`;
}
const showError = function(error, message) {
  toggleButtonState('enabled');
  status.innerHTML = `⚠️ Error al actualizar (${error})`;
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
@keyframes spin { to { transform: rotate(360deg); } }
form > div { margin-bottom: .8rem; }
label { display: block; margin-bottom: .2rem; }
input[type=text], input[type=url], input[type=number], input[type=file], textarea { width: 100%; box-sizing: border-box; padding: .4rem; border: 1px solid #ccc; border-radius: 6px; }</pre></div>

> **❓ Pregunta:** _¿Para qué crees que vale el `URLSearchParams` de la query de la URL? ¿Y las cabeceras HTTP? ([pista](../../tema2/http/peticiones.html))._

> **❓ Ejercicio:** _El evento `load` nos permite procesar la respuesta cuando llega, ya venga con un [código HTTP de éxito o de fallo](../../tema2/http/respuestas.html). Pero si la conexión TCP fallara o se produjera un timeout, no se notificaría por el evento `load`. Cambia el dominio de la URL a uno que no exista, y comprueba el comportamiento. Para arreglar el problema, escucha también el evento `error`._