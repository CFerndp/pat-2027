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
        mode: 'cors',
        headers: {'Accept': 'application/json', 'Content-Type': 'application/json'},
        body: JSON.stringify({body: 'request'}),
      });
      if (response.ok) {
        const object = await response.json();
        console.log('Respuesta OK:', object);
        return object;
      } else {
        console.log('Respuesta KO:', response.status);
        throw response;
      }
    } catch (error) {
      console.error('Error inesperado:', error);
      throw error;
    }
  }
  const responseObject = await request();
  ```

> **❓ Ejercicio:** _Cambia el código del ejemplo anterior para que en utilice `async` y `await`._
> <div class="codepen" data-height="460" data-theme-id="light" data-default-tab="js" data-editable="true" style="opacity:0" data-prefill='{}'>
>  <pre data-lang="html">&lt;body>
> &lt;div class="card">
>   &lt;div class="header">Mensajes&lt;/div>
>   &lt;div class="body">
>     &lt;div>
>       &lt;h5 id="title">No tienes mensajes&lt;/h5>
>       &lt;p id="message">&lt;span class="icon">💬&lt;/span>&lt;/p>
>       &lt;button id="button" type="button" onclick="refresh()">Actualizar&lt;/button>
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
>   status.innerHTML = `⚠️ Error al actualizar (${error})`;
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
> </pre><pre data-lang="css">html { font-size: 75%; padding: 2rem; }</pre></div>