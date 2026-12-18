# JavaScript
## Web APIs

### DOM

#### Modificación

Puedes modificar las propiedades de los elementos del DOM con JavaScript. Pega el siguiente código en la consola JavaScript del navegador y observa el comportamiento.

```js
const webApis = document.getElementById('web-apis');
console.log('Antes de manipular:', webApis);

webApis.style.color = 'green';
webApis.textContent = 'Modificado desde JS';
webApis.classList.add('boring');
console.log('Después de manipular:', webApis);
```

> **❓ Ejercicio:** _En el siguiente Codepen, modifica el código de la función JS `refresh` para que modifique los elementos `title` y `message` del HTML via DOM con el contenido del mensaje `newMessage`._

<div class="codepen" data-height="360" data-theme-id="light" data-default-tab="js,result" data-editable="true" style="opacity:0" data-prefill='{}'>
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
<pre data-lang="js">const newMessage = {
  title: 'Aprendiendo DOM',
  message:
    'Estoy actualizando un elemento del HTML con un contenido en JS. Ese contenido es fijo en este ejemplo, pero podría venir de una respuesta del servidor de mensajes.'
};
// Actualiza la tarjeta con el contenido del mensaje
const refresh = function refresh() {
  const status = document.getElementById('status');
  status.textContent = `Actualizado a las ${new Date().toLocaleTimeString()}`;
};
document.getElementById('button').addEventListener('click', refresh);
</pre><pre data-lang="css">html { font-size: 75%; padding: 2rem; }</pre></div>