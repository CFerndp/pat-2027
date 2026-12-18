# CSS
## Posición

### Float

Para que un elemento flote y los adyacentes lo envuelvan se utiliza `float` (y `clear`):

<div class="codepen" data-prefill="{}" data-height="350" data-theme-id="light" data-default-tab="css,result" data-editable="true" style="opacity:0">
<pre data-lang="html">&lt;body>
&lt;section class="container">
  &lt;aside class="floating">&lt;/aside>
  &lt;p>Este 1er párrafo está envolviendo al elemento verde que flota a a la izquierda. Si quisiéramos que flotara a la derecha habría que usar &lt;code>float: right;&lt;/code>.&lt;/p>
  &lt;p id="p2">Este 2do párrafo también envuelve al elemento flotante. Si no quisieramos que flotara, habría que poner a este elemento la propiedad CSS &lt;code>clear: both;&lt;/code>.&lt;/p>
&lt;/section>
&lt;/body></pre>
<pre data-lang="css">.floating {
  float: left;
  width: 80px;
  height: 140px;
  background-color: green;
  margin-right: 10px;
  margin-bottom: 10px;
}
.container {
  width: 280px;
  border: 5px solid gray;
  padding: 10px;
  margin: 18px 0 0 10px;
}
#p2 {
  /* clear: both; */
}
p {
  margin: 0 0 10px 0;
  font: 15px sans-serif;
}</pre></div>

Hoy `float` se usa casi solo para lo que ves arriba: que el texto envuelva una imagen o un recuadro. Para maquetar columnas se usan Flexbox y Grid, que veremos más adelante.

Un problema típico de `float` es que el contenedor **no crece** para contener al elemento flotante: si el texto es más corto que el recuadro verde, este se sale por debajo del borde gris. Para que el contenedor lo englobe basta con:

```css
.container { display: flow-root; }
```

> 🔍 **Nota:** _En código antiguo verás para esto la clase `.clearfix` (un pseudo-elemento `::after` con `clear: both`). Es un truco de la época en que no existía `display: flow-root`; hoy ya no hace falta._