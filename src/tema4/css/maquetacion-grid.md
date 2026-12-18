# CSS
## Maquetación

### Grid

Para diseños que requieren colocar elementos en ambas dimensiones es más sencillo utilizar [Grid](https://css-tricks.com/snippets/css/complete-guide-grid/). Se activa con `display: grid` en el contenedor. 

Se trata de colocar los elementos en la cuadrícula definida en el contenedor. Existen muchas formas de definir la cuadrícula, a continuación vemos un ejemplo que utiliza nombres de áreas:

- Con la propiedad `grid-template-columns` en el contenedor, se definen las proporciones de las columnas[^1].
- Con la propiedad `grid-template-areas` en el contenedor, se definen las áreas disponibles en la cuadrícula.
- Con la propiedad `grid-area` en el elemento a colocar, se le asigna a una de las áreas indicadas en la propiedad anterior.

<div class="codepen" data-prefill="{}" data-height="350" data-theme-id="light" data-default-tab="css,result" data-editable="true" style="opacity:0">
  <pre data-lang="html">&lt;body>
  &lt;header class="header">Cabecera&lt;/header>
  &lt;article class="content">Contenido&lt;/article>
  &lt;aside class="sections">Secciones del sitio web&lt;/aside>
  &lt;aside class="index">Índice del contenido&lt;/aside>
  &lt;footer class="footer">Pie de página&lt;/footer>
&lt;/body></pre>
  <pre data-lang="css">body {
  display: grid;
  grid-template-columns: 2fr 3fr 1fr;
  grid-template-areas:
    "header   header header"
    "sections main   main"
    "footer   footer footer";
  gap: 7px;
  padding: 12px;
  text-align: center;
  font: 12px sans-serif;
}
body * {
  padding: 10px;
}
.header {
  background: tomato;
  grid-area: header;
}
.footer {
  background: lightgreen;
  grid-area: footer;
}
.content {
  text-align: left;
  background: deepskyblue;
  grid-area: main;
}
.sections {
  background: gold;
  grid-area: sections;
}
.index {
  background: hotpink;
  grid-area: index;
  display: none;
}</pre></div>

> **❓ Ejercicio:** _Estudia la CSS y el diseño para añadir un índice a la derecha del contenido._

> **🧠 Autoevaluación:** ¿Cuándo es preferible Grid a Flexbox?
> - [x] Cuando hay que colocar elementos en filas y columnas a la vez.
> - [ ] Cuando los elementos van en una sola fila.
> - [ ] Nunca: Grid está obsoleto.

[^1]: Utiliza la unidad `fr` para definir el ancho de las columnas proporcionalmente al espacio disponible. En vez de columnas, se puede definir la altura de las filas pero usando `grid-template-rows`.