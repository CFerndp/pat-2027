# CSS
## Diseño adaptable

### Imágenes

Las imágenes normalmente no van a tener las dimensiones exactas para que encajen en el diseño, el cual además puede tener dimensiones variables si es adaptable. Para asegurar que las imágenes grandes no desbordan o creen barras de scroll, se añade la siguiente regla CSS para todos los `img`:

<div class="codepen" data-prefill="{}" data-height="350" data-default-tab="css,result" data-theme-id="light" data-editable="true" style="opacity:0">
  <pre data-lang="html">&lt;body>
  &lt;figure>
    &lt;img alt="Imagen grande" src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/1_6E9A4589.jpg/1280px-1_6E9A4589.jpg">
    &lt;figcaption>Imagen más grande que el contenedor&lt;/figcaption>
  &lt;/figure>
&lt;/body></pre>
  <pre data-lang="css">img {
  max-width: 100%;
  display: block;
}
figure {
  border: 10px solid green;
  width: 250px;
  text-align: center;
  font-family: sans-serif;
}</pre></div>

Además de que no desborde, conviene que el navegador **no descargue más de lo necesario**:

- `srcset` ofrece varias versiones de la imagen con su ancho real (`w`) y `sizes` indica qué ancho ocupará en pantalla; el navegador elige la más pequeña que se vea nítida en ese dispositivo.
- `loading="lazy"` retrasa la descarga hasta que la imagen se acerca a la zona visible.
- `<picture>` permite ofrecer formatos modernos, mucho más ligeros que JPEG o PNG (AVIF, WebP), y el navegador usa el primero que entienda:

```html
<picture>
  <source srcset="photo.avif" type="image/avif">
  <source srcset="photo.webp" type="image/webp">
  <img src="photo.jpg" alt="Descripción" width="800" height="600" loading="lazy">
</picture>
```

Para recortar la imagen a una proporción fija sin deformarla se usan `aspect-ratio` (la proporción de la caja) y `object-fit: cover` (la imagen la rellena recortando lo que sobra):

<div class="codepen" data-prefill="{}" data-height="420" data-default-tab="html,result" data-theme-id="light" data-editable="true" style="opacity:0">
  <pre data-lang="html">&lt;img class="thumbnail"
     src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/1_6E9A4589.jpg/500px-1_6E9A4589.jpg"
     srcset="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/1_6E9A4589.jpg/330px-1_6E9A4589.jpg 330w,
             https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/1_6E9A4589.jpg/500px-1_6E9A4589.jpg 500w,
             https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/1_6E9A4589.jpg/960px-1_6E9A4589.jpg 960w"
     sizes="(width &lt;= 400px) 100vw, 300px"
     width="6720" height="4480" loading="lazy"
     alt="Paisaje del lugar más frío de la República Checa"></pre>
  <pre data-lang="css">.thumbnail {
  width: 300px;
  max-width: 100%;
  height: auto;       /* anula el height del HTML para que mande aspect-ratio */
  aspect-ratio: 1;    /* caja cuadrada */
  object-fit: cover;  /* prueba también con contain y fill */
}</pre></div>

> 🔍 **Nota:** _Para ver qué versión ha descargado el navegador, inspecciona la imagen y consulta la propiedad `currentSrc` en la consola, o mira la pestaña "Red" de las herramientas para desarrolladores._
