# JavaScript
## Web APIs

### Webcam

Por explorar otras de las muchas [APIs Web](https://developer.mozilla.org/en-US/docs/Web/API) disponibles, vamos a utilizar las de la [Webcam](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) y [Canvas](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D) para hacernos una foto.

> 🔍 **Nota:** _Por privacidad, `getUserMedia` solo está disponible en un [contexto seguro](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts): páginas servidas por HTTPS (o desde `localhost`), y siempre pide permiso al usuario. Además, dentro de un `iframe` (como este CodePen embebido) solo funciona si la página que lo contiene le concede ese permiso; si falla, ábrelo en CodePen._

<div class="codepen" data-height="460" data-theme-id="light" data-default-tab="js,result" data-editable="true" style="opacity:0" data-prefill='{}' data-allow="camera; display-capture; geolocation; microphone">
  <pre data-lang="html">&lt;body>
&lt;div class="card">
  &lt;div class="body">
    &lt;div>
      &lt;video id="video">Cámara no disponible&lt;/video>
      &lt;canvas id="canvas" hidden>&lt;/canvas>
    &lt;/div>
    &lt;div>
      &lt;button id="photo" type="button">
        📷 Foto
      &lt;/button>
    &lt;/div>
  &lt;/div>
&lt;/div>
&lt;/body></pre>
  <pre data-lang="css">html { font-size: 50%; padding: 2rem; }
video, canvas { width: 30em; border-radius: 1em; padding: 0.5em; border: 1px dashed; }
canvas { border-color: black; }
video { border-color: transparent; }
.card { width: 32.2rem;}</pre>
  <pre data-lang="js">// El elemento vídeo muestra el stream de la cámara
const video = document.getElementById("video");
// El elemento canvas pinta una instantánea del stream
const canvas = document.getElementById("canvas");
const photo = document.getElementById("photo");
// API de la webcam para obtener su stream
navigator.mediaDevices
  .getUserMedia({ video: true, audio: false })
  .then((stream) => {
    video.srcObject = stream;
    video.play();
  }).catch((err) => {
    photo.disabled = true;
    photo.innerHTML = 
      '⚠️ Pulsa en "Edit on Codepen"';
  });
// API del canvas que pinta la imagen actual del vídeo
const takePhoto = function() {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const context = canvas.getContext("2d");
  context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
}
// Para descargar la imagen capturada
const download = function() {
  const link = document.createElement('a');
  link.download = 'photo.png';
  link.href = canvas.toDataURL();
  link.click();
}
// Para alternar el botón entre foto y descarga
photo.addEventListener('click', function() {
  const photoMode = photo.textContent.indexOf('Foto') > -1;
  photoMode ? takePhoto() : download();
  video.hidden = photoMode;
  canvas.hidden = !photoMode;
  photo.innerHTML = photoMode ? 
    '💾 Descargar' : 
    '📷 Foto';
});</pre></div>