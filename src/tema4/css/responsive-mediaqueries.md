# CSS
## Diseño adaptable

### Media queries

Además de hacer diseños que se adaptan al espacio disponible, hay situaciones en las que es mejor tener un diseño con diferente disposición de los contenidos. Por ejemplo: para pantallas muy grandes o muy pequeñas, cuando el dispositivo está en una orientación diferente, si la pantalla es táctil, etc. 

Para ello se utilizan "media queries" que aplican ciertas reglas CSS solo si se cumple la condición indicada: `@media (condición) { reglas CSS ... }`. Hay varias [condiciones](https://developer.mozilla.org/en-US/docs/Web/CSS/Media_Queries/Using_media_queries), las más utilizadas son `min-width` y `max-width` que consultan el ancho actual de la ventana gráfica de la página.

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
    "sections main   index"
    "footer   footer footer";
  gap: 7px;
  padding: 12px;
  text-align: center;
  font: 12px sans-serif;
}
@media (max-width: 400px) {
  body {
    grid-template-columns: 1fr;
    grid-template-areas:
      "header"
      "sections"
      "index"
      "main"
      "footer";
  }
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
}</pre></div>

> **❓ Ejercicio:** _En el ejemplo anterior, localiza la "media query" e intenta explicar qué hace._

> 🔍 **Nota:** _Para probar las media queries puedes modificar el ancho de la ventana del navegador manualmente o usar las herramientas para desarrolladores: Botón derecho `➜` "Inspeccionar" `➜` "Diseño adaptable" o "Barra de herramientas de dispositivos" (icono de móvil/tablet)._