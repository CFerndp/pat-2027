# JavaScript
## Web APIs

### DOM

#### Creación

Se pueden crear nuevos elementos en el documento HTML (o DOM) cargado, de dos maneras:

1. Utilizando la propiedad `innerHTML` del elemento contenedor/padre:

   <div class="codepen" data-height="350" data-theme-id="light" data-default-tab="js,result" data-editable="true" style="opacity:0" data-prefill='{}'>
     <pre data-lang="html">&lt;body>
   &lt;div class="card">
     &lt;div class="body">
       &lt;div>
         &lt;p id="container" style="font-size:6rem;">&amp;nbsp;&lt;/p>
         &lt;button id="button" type="button">¡Dame un icono!&lt;/button>
       &lt;/div>
     &lt;/div>
   &lt;/div>
   &lt;/body></pre>
     <pre data-lang="js">function refresh() {
  const icon = icons[Math.floor(Math.random() * icons.length)];
  const iconUrl =
    `https://www.compart.com/en/unicode/U+${icon.codePointAt(0).toString(16).toUpperCase()}`;
  const container = document.getElementById('container');
  container.innerHTML =
    `&lt;a href="${iconUrl}" target="_blank" title="Ficha de ${icon}">
       &lt;span>${icon}&lt;/span>
     &lt;/a>`;
};
// Lista de iconos (emojis)
const icons = ['🚀', '🐱', '🐶', '🌍', '🍕', '🎸', '⚽', '📚', '💡', '🎉', '🌈', '🍎', '🚲', '🎧', '🧩', '🦊', '🐢', '🌵', '☕', '🎨'];
document.getElementById('button').addEventListener('click', refresh);
</pre><pre data-lang="css">body { font-family: system-ui, sans-serif; font-size: 14px; margin: 1.5rem; }
.card { border: 1px solid #ccc; border-radius: 8px; max-width: 40rem; }
.header, .footer { padding: .5rem 1rem; background: #f3f3f3; color: #666; }
.body { padding: 1rem; text-align: center; }
button, input[type=submit] { padding: .4rem 1rem; border: 0; border-radius: 6px; background: #0b5ed7; color: white; cursor: pointer; }
button:disabled { opacity: .6; }</pre></div>

   > ⚠️ **Importante**: _Utilizar la propiedad `innerHTML` con **textos introducidos por usuarios**, abre la puerta a ataques de [inyección de HTML](../../tema3/html/vulnerabilidades.html)<a name="innerHTML"></a>. En esos casos es mejor usar `textContent` que automáticamente convierte los caracteres reservados en [entidades HTML](../../tema3/html/contenido-caracteres.html)._

1. Utilizando los métodos del API del DOM:

   ```js
   const element = document.createElement('a');
   element.href = '/dir/file.html';
   element.target = '_blank';
   element.textContent = 'Enlace';
   const container = document.getElementById('container');
   container.appendChild(element);
   ```

   > **❓ Ejercicio:** _Modifica el código de la función JS `refresh` anterior para que, en vez de utilizar `innerHTML`, se utilice el API del DOM para crear los elementos del icono y del enlace._
