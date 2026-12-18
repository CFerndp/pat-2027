# CSS
## Modelo de caja

> **💡 Concepto:** En CSS, **todo elemento HTML es una caja rectangular**, aunque no lo parezca (un párrafo, un enlace, una imagen…). Cada caja tiene cuatro capas, de dentro a fuera: **contenido**, **relleno** (`padding`), **borde** (`border`) y **margen** (`margin`). Entender cómo se suman estas capas es la base de todo lo demás en CSS: tamaños, separaciones, alineación y maquetación.

<object type="image/svg+xml" data="./files/img/modelo-caja.svg" width="100%" style="max-width:760px"></object>

- **Contenido:** el texto o la imagen. Su tamaño se controla con `width` y `height`.
- **Padding:** espacio entre el contenido y el borde. Se pinta con el fondo de la caja.
- **Border:** la línea que rodea la caja, con su grosor, estilo y color.
- **Margin:** espacio fuera del borde que separa la caja de las demás. Siempre es transparente.

En el siguiente ejemplo puedes ver las cuatro capas en un párrafo:

<div class="codepen" data-prefill="{}" data-height="410" data-theme-id="light" data-default-tab="result" data-editable="true" style="opacity:0">
  <pre data-lang="html">&lt;body>&lt;p>
El &lt;strong>contenido&lt;/strong> de este elemento HTML es este texto que estás leyendo. El &lt;strong>padding&lt;/strong> es el espacio en color blanco de 25 píxeles que hay desde el cuadro del contenido hasta el recuadro verde (arriba, abajo, a la izquierda y a la derecha). El &lt;strong>borde&lt;/strong> es el recuadro verde que tiene un ancho de 10 píxeles. Por último, el &lt;strong>margen&lt;/strong> es el espacio en gris de 40 píxeles que hay entre el borde verde y el límite de la ventana (arriba, a la izquierda y a la derecha). Si no se indica su ancho y alto, el elemento HTML ocupa todo el ancho de su elemento padre contenedor, que en este caso es el &lt;code>body&lt;/code>. Por eso, cuando cambia el ancho de la ventana, el elemento reajusta el contenido manteniendo las dimensiones del padding, borde y margen.
&lt;/p>&lt;/body></pre>
  <pre data-lang="css">body { background-color: gray; }
p {
  background-color: white;
  border: 10px solid green;
  padding: 25px;
  margin: 40px;
}</pre></div>

1. Añade un `width: 140px;` al elemento en la CSS y comprueba que deja de extenderse a lo ancho de su elemento padre, y su contenido se reajusta hacia abajo.

1. Añade un `height: 140px;` al elemento en la CSS y comprueba que deja de extenderse a lo alto de su elemento padre. Al fijarse todas las dimensiones del elemento, el contenido no tiene por donde crecer y desborda.

1. Añade un `overflow: hidden;` al elemento en la CSS y comprueba deja de desbordar pero no se ve todo el texto.

1. Modifica el `overflow: scroll;` y comprueba que ahora puedes ver todo el texto.

### ¿Cuánto mide realmente una caja?

Por defecto (`box-sizing: content-box`), `width` y `height` se refieren **solo al contenido**: el padding y el borde se suman por fuera. Por eso, una caja con `width: 200px`, `padding: 20px` y `border: 5px` ocupa en pantalla 200 + 20 × 2 + 5 × 2 = **250 px** de ancho, más su margen.

Con `box-sizing: border-box`, en cambio, `width` incluye el padding y el borde, y es el contenido el que se encoge: la misma caja mide exactamente **200 px**. Es mucho más intuitivo, y por eso casi todos los proyectos lo activan para todos los elementos al principio de su CSS:

```css
*, *::before, *::after { box-sizing: border-box; }
```

<div class="codepen" data-prefill="{}" data-height="300" data-theme-id="light" data-default-tab="css,result" data-editable="true" style="opacity:0">
  <pre data-lang="html">&lt;div class="box content">content-box&lt;/div>
&lt;div class="box border">border-box&lt;/div></pre>
  <pre data-lang="css">.box {
  width: 200px;
  padding: 20px;
  border: 5px solid green;
  margin: 10px;
  background-color: lightyellow;
}
.content { box-sizing: content-box; } /* mide 250px */
.border  { box-sizing: border-box; }  /* mide 200px */</pre></div>

> 🔍 **Nota:** _Para ver la caja de cualquier elemento, ábrelo con el inspector del navegador (botón derecho ➜ "Inspeccionar"). En la pestaña de estilos aparece un diagrama con el tamaño del contenido, el padding, el borde y el margen. Es la herramienta más útil para entender por qué algo no se coloca donde esperas._

> **🧠 Autoevaluación:** Una caja tiene `width: 100px; padding: 10px; border: 2px solid; margin: 20px;` y el `box-sizing` por defecto. ¿Qué ancho ocupa su borde exterior?
> - [ ] 100 px
> - [x] 124 px
> - [ ] 164 px
>
> _100 de contenido + 10 × 2 de padding + 2 × 2 de borde = 124 px. El margen (20 × 2) queda fuera del borde: con él, la caja necesita 164 px de espacio._

> **🧠 Autoevaluación:** Quieres separar dos tarjetas entre sí sin que el fondo de cada una crezca. ¿Qué propiedad usas?
> - [ ] `padding`
> - [x] `margin`
> - [ ] `border`
>
> _El padding queda dentro de la caja y toma su fondo; el margen es espacio exterior y transparente._
