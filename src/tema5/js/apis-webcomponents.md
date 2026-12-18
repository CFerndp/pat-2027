# JavaScript
## Web APIs

### Web Components

Son un [conjunto de APIs](https://developer.mozilla.org/en-US/docs/Web/API/Web_components) que nos permiten crear nuevas etiquetas HTML con su propia funcionalidad. Por ejemplo, podemos crear la etiqueta `<snap-shot>` que encapsule la funcionalidad del ejemplo anterior con la webcam. Luego, esta etiqueta se podrá utilizar como cualquier otra del HTML estándar en aquellas páginas que lo necesiten[^1].

A continuación, se muestra el ejemplo anterior de la webcam pero implementado con [este Web Component](https://cferndp.github.io/pat-2027/tema5/js/files/snap-shot.js).

<div class="codepen" data-height="460" data-theme-id="light" data-default-tab="html,result" data-editable="true" style="opacity:0" data-prefill='{"scripts": ["https://cferndp.github.io/pat-2027/tema5/js/files/snap-shot.js"]}' data-allow="camera; display-capture; geolocation; microphone">
  <pre data-lang="html">&lt;body>
&lt;div class="card">
  &lt;div class="body">
    &lt;div>
      &lt;snap-shot id="snapshot">Cámara no disponible o sin permisos&lt;/snap-shot>
    &lt;/div>
    &lt;div>
      &lt;button id="photo" type="button">
        📷 Foto
      &lt;/button>
    &lt;/div>
  &lt;/div>
&lt;/div>
&lt;/body></pre>
  <pre data-lang="css">body { font-family: system-ui, sans-serif; font-size: 14px; margin: 1.5rem; }
.card { border: 1px solid #ccc; border-radius: 8px; max-width: 40rem; }
.header, .footer { padding: .5rem 1rem; background: #f3f3f3; color: #666; }
.body { padding: 1rem; text-align: center; }
button, input[type=submit] { padding: .4rem 1rem; border: 0; border-radius: 6px; background: #0b5ed7; color: white; cursor: pointer; }
button:disabled { opacity: .6; }
.card { width: 32.2rem;}</pre>
  <pre data-lang="js">// El elemento del web component
const snapshot = document.getElementById("snapshot");
const photo = document.getElementById("photo");
// Para alternar el botón entre foto y descarga
photo.addEventListener('click', function() {
  try {
    const photoMode = photo.textContent.indexOf('Foto') > -1;
    photoMode ? snapshot.capturePhoto() : snapshot.downloadPhoto();
    photo.innerHTML = photoMode ? 
      '💾 Descargar' : 
      '📷 Foto';
  } catch(err) {
    photo.disabled = true;
    photo.innerHTML = 
      '⚠️ Pulsa en "Edit on Codepen"';
  }
});</pre></div>

[^1]: Por ejemplo, en páginas que quieran hacer un login de usuarios basado en reconocimiento facial.