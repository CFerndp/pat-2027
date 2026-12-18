# CSS
## Posición

### Position

El elemento se puede posicionar estableciendo la distancia a alguno de los lados (`top`, `right`, `bottom` y/o `left`) de la referencia indicada en su propiedad `position`:

<div class="codepen" data-prefill="{}" data-height="350" data-theme-id="light" data-default-tab="css,result" data-editable="true" style="opacity:0">
<pre data-lang="html">&lt;body>
&lt;section class="container">
  &lt;aside class="positioned">&lt;/aside>
  &lt;p>La propiedad &lt;code>position: relative;&lt;/code> permite mover el elemento respecto de la posición en la que hubiera estado originalmente. Los elementos adyacentes no responden a la nueva posición, solo al hueco original en el que hubiera estado el elemento.&lt;/p>
  &lt;p>Por el contrario, usando &lt;code>position: absolute;&lt;/code>, los elementos adyacentes ignoran al elemento por completo colocándose como si no existiera. En este caso, el elemento se posiciona respecto al contenedor (si éste tiene un valor de &lt;code>position: relative;&lt;/code>) o respecto a la ventana.&lt;/p>
  &lt;p>&lt;code>position: fixed;&lt;/code> es similar al anterior pero en este caso lo fijamos a la ventana de modo que siempre permanece visible incluso al hacer scroll.&lt;/p>
&lt;/section>
&lt;/body></pre>
<pre data-lang="css">.positioned {
  width: 80px;
  height: 140px;
  background-color: green;
  z-index: -1;
  position: relative;
  top: 10px;
  left: 10px;
}
.container {
  width: 280px;
  border: 5px dashed gray;
  padding: 10px;
  margin: 18px 0 0 10px;
}
p {
  margin: 0 0 10px 0;
  font: 15px sans-serif;
}</pre></div>

1. Cambia el CSS del elemento verde para que use una posición absoluta.

1. Cambia el CSS del contenedor para que tenga una posición relativa.

1. Cambia el CSS del elemento verde para que use una posición fija y haz scroll.

1. Quita la propiedad `z-index` del elemento verde.

> **❓ Ejercicio:** _Para cada uno de los casos anteriores, identifica el punto de referencia utilizado para recolocar el elemento verde. Explica qué hace la propiedad eliminada en el último punto._
> <details><summary><em>Esquema...</em></summary><br>
> <object type="image/svg+xml" data="./img/css.position.svg" width="100%"></object>
> </details>

Existe un último valor, `position: sticky`, que mezcla `relative` y `fixed`: el elemento se queda en su sitio normal hasta que, al hacer scroll, llega a la distancia indicada (por ejemplo `top: 0`) y a partir de ahí se queda "pegado" mientras su contenedor siga visible. Es lo habitual para cabeceras de tablas o menús:

<div class="codepen" data-prefill="{}" data-height="300" data-theme-id="light" data-default-tab="css,result" data-editable="true" style="opacity:0">
<pre data-lang="html">&lt;section class="list">
  &lt;h3 class="sticky">Cabecera pegajosa&lt;/h3>
  &lt;p>Haz scroll dentro de este recuadro.&lt;/p>
  &lt;p>La cabecera se queda arriba...&lt;/p>
  &lt;p>...mientras el resto del contenido se desplaza.&lt;/p>
  &lt;p>Párrafo 4&lt;/p>
  &lt;p>Párrafo 5&lt;/p>
  &lt;p>Párrafo 6&lt;/p>
  &lt;p>Párrafo 7&lt;/p>
&lt;/section></pre>
<pre data-lang="css">.sticky {
  position: sticky;
  top: 0;
  margin: 0;
  padding: 8px;
  background-color: green;
  color: white;
}
.list {
  height: 200px;
  overflow: auto;
  border: 5px dashed gray;
  font: 15px sans-serif;
}</pre></div>
