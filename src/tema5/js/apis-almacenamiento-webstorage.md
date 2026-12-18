# JavaScript
## Web APIs

### Almacenamiento

#### Web Storage

Existen dos tipos:

- `sessionStorage`: los datos son de cada **pestaña**: otra pestaña con la misma página no los ve, y se borran al cerrarla.
- `localStorage`: los datos se comparten entre todas las pestañas del mismo origen y permanecen hasta que el usuario o la aplicación JavaScript los borra.

En ambos casos:

- `setItem('key', 'value')`: para guardar.
- `getItem('key')`: para recuperar lo guardado.
- `removeItem('key')`: para borrar una clave. También existe `clear()`, que borra **todas** las del origen, incluidas las que guarden otras partes de la aplicación: úsalo con cuidado.

Solo guardan cadenas: para guardar objetos se convierten con `JSON.stringify` y se leen con `JSON.parse`.

> **❓ Ejercicio:** _En el siguiente ejemplo queremos que si el servidor falla al enviar el mensaje, que éste se guarde localmente para no perderlo y reintentar el envío en otro momento. Implementa las funciones `autoSaved` y `autoRestored` para que, respectivamente, guarden y lean el mensaje introducido por el usuario. Usa `localStorage` con la clave `storageKey`, y el método `jsonMessage` para guardar su valor como JSON._

<div class="codepen" data-height="350" data-theme-id="light" data-default-tab="js,result" data-editable="true" style="opacity:0" data-prefill='{}'>
  <pre data-lang="html">&lt;form id="form" novalidate>
  &lt;div>
    &lt;label for="title">Título&lt;/label>
    &lt;input type="text" id="title" name="title" required>
    &lt;div class="error">
      El título es obligatorio
    &lt;/div>
  &lt;/div>
  &lt;div>
    &lt;label for="body">Cuerpo&lt;/label>
    &lt;textarea id="body" name="body" rows="3" required>&lt;/textarea>
    &lt;div class="error">
      El texto del cuerpo es obligatorio
    &lt;/div>
  &lt;/div>
  &lt;div>
    &lt;button id="send" type="submit">Enviar&lt;/button>
  &lt;/div>
  &lt;div id="status" class="secondary">&lt;/div>
&lt;/form></pre>
  <pre data-lang="css">body { font-family: system-ui, sans-serif; font-size: 14px; margin: 1.5rem; }
button, input[type=submit] { padding: .4rem 1rem; border: 0; border-radius: 6px; background: #0b5ed7; color: white; cursor: pointer; }
button:disabled { opacity: .6; }
.loading { display: inline-block; width: 1em; height: 1em; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: spin .75s linear infinite; vertical-align: -.15em; }
@keyframes spin { to { transform: rotate(360deg); } }
form > div { margin-bottom: .8rem; }
label { display: block; margin-bottom: .2rem; }
input[type=text], input[type=url], input[type=number], input[type=file], textarea { width: 100%; box-sizing: border-box; padding: .4rem; border: 1px solid #ccc; border-radius: 6px; }
.error { display: none; color: #c00; font-size: .9em; }
.validated :invalid { border-color: #c00; }
.validated :invalid ~ .error { display: block; }
.secondary { color: #666; }</pre>
  <pre data-lang="js">// Servidor mensajes (status/500 falla, status/200 funciona):
const serverUrl = 'https://httpbin.org/status/500';
// Elementos a manipular
const title = document.getElementById('title');
const body = document.getElementById('body');
// EJERCICIO: funcionalidad de guardado en el local storage
const storageKey = 'message';
const autoSaved = () => {};
const autoRestored = () => {};
title.addEventListener('change', autoSaved);
body.addEventListener('change', autoSaved);
// Al terminar de cargar la página, restauramos el mensaje guardado
window.addEventListener('load', function() {
  const message = autoRestored() || {};
  title.value = message.title || '';
  body.value = message.body || '';
});
const jsonMessage = 
  () => JSON.stringify({title: title.value, body: body.value});
// Funcionalidad de envío
const send = document.getElementById('send');
const status = document.getElementById('status');
const form = document.getElementById('form');
form.addEventListener('submit', function(event) {
  event.preventDefault(); // lo enviamos nosotros con fetch, sin recargar la página
  status.textContent = '';
  form.classList.add('validated');
  form.checkValidity() &amp;&amp; sendRequest();
});
const sendRequest = async function() {
  send.innerHTML = 
    '&lt;span class="loading">&lt;/span> Enviando';
  send.disabled = true;
  try {
    const response = await fetch(
      serverUrl, 
      { method: 'POST', body: jsonMessage() }
    );
    if (response.ok) { success(); } else { failure(); }
  } catch(error) {
    failure();
  } finally {
    send.textContent = 'Enviar';
    send.disabled = false;
    form.classList.remove('validated');
  }
}
const success = function() {
  localStorage.removeItem(storageKey);
  form.reset();
  status.innerHTML = 
    '✅ ¡Mensaje enviado!';
}
const failure = function() {
  status.innerHTML = 
    '❗ Fallo al enviar.';
}
</pre></div>

