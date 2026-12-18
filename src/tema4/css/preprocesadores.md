# CSS
## Pre-procesadores

Una web puede tener muchos estilos, que deberán ser consistentes cuando cambien. Para facilitar su mantenimiento, se crearon herramientas que permiten escribir las reglas de forma más modular o programática. La más usada es [Sass](https://sass-lang.com/), que utiliza la sintaxis SCSS (`.scss`) para extender el lenguaje CSS. Los navegadores solo entienden CSS, por lo que para usar estas extensiones es necesario pre-procesar (o compilar) sus ficheros y convertirlos a CSS antes de desplegar la web[^1].

> **💡 Concepto:** **Sass hoy.** Durante años Sass fue casi imprescindible, pero CSS ha incorporado lo que más se usaba de él: **variables** (_custom properties_), **anidamiento**, operaciones con `calc()` y mezcla de colores con `color-mix()`. Por eso hoy es **opcional**: sigue presente en muchos proyectos (y lo encontrarás en el trabajo), pero en uno nuevo puedes empezar con CSS puro y añadir Sass solo si necesitas lo que únicamente él ofrece (mixins, funciones, bucles…).

Algunas de las características de Sass son **similares** a otras de CSS:

<details><summary>Variables SCSS</summary>

```scss
/* SCSS */
$main-font: Helvetica, sans-serif;
p { font: 100% $main-font; }
```
</details>
<details><summary>Variables CSS</summary>

```css
/* CSS */
/* :root es el elemento raíz (html); sus variables están disponibles en toda la página */
:root { --main-font: Helvetica, sans-serif; }
p { font: 100% var(--main-font); }
```
</details>

<details><summary>Selector de hijos SCSS</summary>

```scss
/* SCSS */
nav {
  li { display: inline-block; }
}
```
</details>
<details><summary>Selector de hijos CSS</summary>

```css
/* CSS */
nav li { display: inline-block; }
/* CSS con anidamiento nativo (navegadores actuales) */
nav {
  li { display: inline-block; }
}
```

> 🔍 **Nota:** _CSS ya soporta el [anidamiento](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Nesting) de forma nativa, que era uno de los principales motivos para usar Sass._
</details>

<details><summary>Módulos SCSS</summary>

```scss
/* SCSS: hay otro fichero _base.scss */
@use 'base';
/* Aquí otras reglas SCSS */
```
</details>
<details><summary>Módulos CSS</summary>

```css
/* CSS: hay otro fichero base.css */
@import 'base.css';
/* Aquí otras reglas CSS */
```
</details>

<details><summary>Herencia SCSS</summary>

```scss
/* SCSS */
%message-common {
 border: 1px solid #ccc;
 padding: 10px;
 color: #333;
}
.message {
  @extend %message-common;
}
.success {
  @extend %message-common;
  border-color: green;
}
.error {
  @extend %message-common;
  border-color: red;
}
```
</details>
<details><summary>Herencia CSS</summary>

```css
/* CSS */
.message, .success, .error {
 border: 1px solid #ccc;
 padding: 10px;
 color: #333;
}
.success { border-color: green; }
.error { border-color: red; }
```
</details>


<details><summary>Operaciones SCSS</summary>

```scss
/* SCSS */
$initial-width: 30em;
div { width: $initial-width + 2em; }
```
</details>
<details><summary>Operaciones CSS</summary>

```css
/* CSS */
:root { --initial-width: 30em; }
div { width: calc(var(--initial-width) + 2em); }
```
</details>

<details><summary>Colores SCSS</summary>

```scss
/* SCSS */
@use 'sass:color';
$brand: darkgreen;
.button:hover { background: color.mix($brand, white, 80%); }
```
</details>
<details><summary>Colores CSS</summary>

```css
/* CSS */
:root { --brand: darkgreen; }
.button:hover { background: color-mix(in srgb, var(--brand) 80%, white); }
```
</details>

Estas otras características solo son posibles gracias al **pre-procesado**:

<details><summary>Interpolación SCSS</summary>

```scss
$small-screens: 36em;
@media (max-width: #{$small-screens}) {
  /* reglas para pantallas pequeñas */
  p { font-size: 150%; }
}
```
</details>
<details><summary>Mixins SCSS</summary>

```scss
@mixin theme($theme: darkgray) {
  background: $theme;
  box-shadow: 0 0 1px rgba($theme, .25);
  color: #fff;
}
.info { @include theme; }
.alert { @include theme($theme: darkred); }
.success { @include theme($theme: darkgreen); }
```
</details>
<details><summary>Funciones SCSS</summary>

```scss
@use 'sass:color';
@function greener($color) {
    @return color.adjust($color, $green: 50);
}
p { background: greener(gray); }
```
</details>
<details><summary>Directivas de control</summary>

```scss
$debug: true;
article {
    color: black;
    /* Para comprobar el diseño resaltando los bordes */
    @if ($debug) { border: 1px dotted red; }
}
```
</details>

---

<div class="codepen" data-prefill="{}" data-height="450" data-default-tab="css,result" data-theme-id="light" data-editable="true" style="opacity:0">
  <pre data-lang="html">&lt;body>
&lt;p>Este es un ejemplo de SCSS con el que puedes jugar directamente sin necesidad de compilar a CSS gracias a que la plataforma Codepen.io lo compila por ti. El mixin de ejemplo llamado "ellipsis" crea bloques de texto del ancho y número de líneas indicado. Si el contenido ocupa más que el número de líneas indicado, el texto se acorta y se muestra una elipsis ("…").&lt;/p>
&lt;/body></pre>
  <pre data-lang="scss">@mixin ellipsis($lines: 1, $width: 100%) {
  width: $width;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  line-clamp: $lines;
  -webkit-line-clamp: $lines;
  -webkit-box-orient: vertical;
}
/* 
2 líneas como mucho, de ancho 20rem 
*/
p { 
  @include ellipsis($lines: 2, $width: 20rem);
}</pre></div>

[^1]: Esto implica tener un sistema de construcción del proyecto que automatice la generación de los CSS finales.