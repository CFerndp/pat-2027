# JavaScript
## Web APIs

### Eventos

#### Ejemplo

El siguiente ejemplo necesita que se añadan eventos a los elementos del formulario para completar su correcto funcionamiento:

1. Mostrar el número de caracteres restantes que quedan al escribir el cuerpo.
1. Previsualizar la imagen seleccionada, bien mediante fichero, o bien mediante URL.
1. Antes de enviar el formulario, validar que se ha proporcionado una imagen válida.

<div class="codepen" data-height="400" data-theme-id="light" data-default-tab="js,result" data-editable="true" style="opacity:0" data-prefill='{}'>
  <pre data-lang="html">&lt;form id="form" action="/form" method="post" enctype="multipart/form-data">
  &lt;div>
    &lt;div>
      &lt;div>
        &lt;label for="title">Título&lt;/label>
        &lt;input type="text" id="title" name="title" maxlength="40" required>
        &lt;div class="error">
          El título es obligatorio
        &lt;/div>
      &lt;/div>
      &lt;div>
        &lt;label for="body">Cuerpo&lt;/label>
        &lt;textarea placeholder="Máximo 220 caracteres" id="body" name="body" rows="3" maxlength="220" required>&lt;/textarea>
        &lt;div class="error">
          El texto del cuerpo es obligatorio
        &lt;/div>
      &lt;/div>
    &lt;/div>
  &lt;/div>
  &lt;div>
    &lt;div>
      &lt;div>
        &lt;div>
          &lt;div>
            &lt;label for="file">Subir imagen de fichero...&lt;/label>
            &lt;input type="file" id="file" name="file" accept="image/png, image/jpeg, image/svg+xml">
            &lt;div class="error">
              Selecciona un fichero de imagen: png, jpg, svg.
            &lt;/div>
          &lt;/div>
          &lt;div>
            &lt;label for="url">Subir imagen de URL...&lt;/label>
            &lt;input type="url" id="url" name="url">
            &lt;div class="error">
              Indica una URL de imagen válida
            &lt;/div>
          &lt;/div>
        &lt;/div>
      &lt;/div>
      &lt;div class="secondary">
        &lt;figure style="width: 11rem">
          &lt;img id="image" style="max-width: 100%" alt="Sin imagen">
        &lt;/figure>
      &lt;/div>
    &lt;/div>
  &lt;/div>
  &lt;div>
    &lt;input type="submit" value="Enviar">
  &lt;/div>
&lt;/form></pre>
  <pre data-lang="css">body { font-family: system-ui, sans-serif; font-size: 14px; margin: 1.5rem; }
button, input[type=submit] { padding: .4rem 1rem; border: 0; border-radius: 6px; background: #0b5ed7; color: white; cursor: pointer; }
button:disabled { opacity: .6; }
form > div { margin-bottom: .8rem; }
label { display: block; margin-bottom: .2rem; }
input[type=text], input[type=url], input[type=number], input[type=file], textarea { width: 100%; box-sizing: border-box; padding: .4rem; border: 1px solid #ccc; border-radius: 6px; }
.error { display: none; color: #c00; font-size: .9em; }
.validated :invalid { border-color: #c00; }
.validated :invalid ~ .error { display: block; }
.secondary { color: #666; }</pre>
  <pre data-lang="js">// Elementos a los que añadir eventos:
const body = document.getElementById('body');
const file = document.getElementById('file');
const url = document.getElementById('url');
const form = document.getElementById('form');
const image = document.getElementById('image');
// Para saber si la imagen ha cargado bien o ha fallado
image.addEventListener('load', () => image.ok = true);
image.addEventListener('error', () => image.ok = false);
// Funciones a utilizar al capturar los eventos:
// 1. Para presentar el número de caracteres restantes
const remainingCharacters = () =>
  document.querySelector('label[for="body"]').textContent = 
    `Cuerpo (${220 - body.value.length} caracteres restantes)`;
// 2. Para presentar la imagen de URL
const showImageFromUrl = () => updateImage(url.value);
const updateImage = (src) => {
  image.src = src;
  url.setCustomValidity('');
}
// 3. Para presentar la imagen de fichero
const showImageFromFile = () => {
  const reader = new FileReader();
  reader.addEventListener('load', (event) => updateImage(event.target.result));
  file.files &amp;&amp; file.files.length &amp;&amp; reader.readAsDataURL(file.files[0]);
};
// 4. Para saber si la imagen es correcta
const validateImage = () => {
  // Válida si hay imagen Y además se ha cargado bien
  const isValid = Boolean(image.getAttribute('src') &amp;&amp; image.ok);
  url.setCustomValidity(isValid ? '' : 'Imagen incorrecta');
  form.classList.add('validated');
  return isValid;
};
// Tarea 1: actualiza el número de caracteres restantes a medida que se escribe el cuerpo
// Tarea 2: actualiza la imagen cuando cambie el campo de fichero o URL
// Tarea 3: comprueba que la imagen es válida antes de enviar el formulario
</pre></div>

> **❓ Ejercicio 1:** _Escucha al evento `input` en el elemento `body` para que al introducir un carácter en él (tecleando, pegando o dictando) se actualice el número de caracteres restantes (llamando a la función `remainingCharacters`)._

> **❓ Ejercicio 2:** _Escucha al evento `change` en los elementos `file` y `url` para que cuando cambien su valor, se previsualice la imagen a su derecha (llamando a las funciones `showImageFromFile` y `showImageFromUrl`, respectivamente)._

> **❓ Ejercicio 3:** _Escucha al evento `submit` en el elemento `form` para validar que la imagen es correcta antes del envío (llamando a la función `validateImage`). En caso de no ser válida, tendrás que parar el envío llamando a `event.preventDefault()`[^1]._

> **❓ Ejercicio 4:** _Si el usuario rellenara los dos campos para proporcionar la imagen, ambos se enviarían al servidor. Para evitar eso, cuando se seleccione una imagen por uno de ellos habría que resetear el otro campo. Añade al código del ejercicio 2: `url.value = ''` o `file.value = ''`._

[^1]: En código antiguo verás la forma `form.onsubmit = function() { ...; return false; }`: devolver `false` para el envío solo cuando se asigna así; con `addEventListener` no tiene efecto y hay que usar `event.preventDefault()`.
