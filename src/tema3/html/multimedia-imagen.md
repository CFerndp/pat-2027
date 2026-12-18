# HTML
## Multimedia

### Imagen

Realiza, de una en una, las siguientes modificaciones sobre la etiqueta [`<img>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img) del siguiente HTML:

<div class="codepen" data-prefill="{}" data-height="300" data-theme-id="light" data-default-tab="html,result" data-editable="true" style="opacity:0">
<pre data-lang="html">&lt;body>
&lt;p>
Texto antes &lt;img src="URL image (absoluta o relativa)"> Texto después 
&lt;/p>
&lt;/body>
</pre>
</div>

1. Añade el atributo `alt="Este texto aparece cuando la imagen no se puede cargar"`.

1. Cambia el valor del atributo `src` a `"https://upload.wikimedia.org/wikipedia/commons/b/bb/Wikipedia_wordmark.svg"`.

1. Añade el atributo `width="100"`.

1. Añade el atributo `height="100"`.

> **❓ Pregunta:** _¿Qué efecto tiene sobre la imagen el cambiar las dimensiones del elemento `img`?_

El atributo `alt` es, sobre todo, una cuestión de **accesibilidad**: es lo que leen los lectores de pantalla y lo que usan los buscadores para saber qué hay en la imagen. Debe describir lo que la imagen aporta ("Logotipo de Wikipedia"), no "imagen" o el nombre del fichero. Si la imagen es puramente decorativa, se pone `alt=""` (vacío) para que el lector de pantalla la salte; omitir el atributo es un error.

Indicar `width` y `height` también tiene una ventaja aunque luego CSS cambie el tamaño: el navegador conoce la **proporción** de la imagen antes de descargarla y le reserva el hueco, así el texto no "salta" cuando la imagen termina de cargar.
