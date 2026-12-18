# CSS
## Maquetación

### Flexbox

Con [Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) podemos colocar los elementos con respecto a una de las dimensiones (la horizontal o la vertical), y a lo largo de esa dimensión controlar la proporción que ocupa cada elemento[^1]. Para ello se utiliza la propiedad `flex: flex-grow flex-shrink flex-basis;` en los elementos de un contenedor con `display: flex`:

- `flex-grow`: indica en qué proporción crecerá el elemento respecto del resto cuando sobre espacio.
- `flex-shrink`: indica en qué proporción encogerá el elemento respecto del resto cuando falte espacio.
- `flex-basis`: indica el tamaño inicial para el elemento antes de redistribuir el espacio.

<div class="codepen" data-prefill="{}" data-height="350" data-theme-id="light" data-default-tab="css,result" data-editable="true" style="opacity:0">
<pre data-lang="html">&lt;body>
&lt;nav>
 &lt;ul class="container">
  &lt;li>&lt;a href="#">Inicio&lt;/a>&lt;/li>
  &lt;li>&lt;a href="#">Nosotros&lt;/a>&lt;/li>
  &lt;li>&lt;a href="#">Productos&lt;/a>&lt;/li>
  &lt;li>&lt;a href="#">Contacto&lt;/a>&lt;/li>
 &lt;/ul>
&lt;/nav>
&lt;/body></pre>
<pre data-lang="css">.container {
  display: flex;
  list-style: none;
  margin: 0;
  background: dodgerblue;
  padding: 0;
}
.container li {
  flex: 0 1 0;
}
.container li:first-child {
}
.container a {
  font: 9px sans-serif;
  text-align: center;
  text-decoration: none;
  display: block;
  padding: 9px;
  color: white;
  user-select: none;
}
.container li:hover {
  background: royalblue;
}
</pre></div>

1. Añade `justify-content: center;` al contenedor para centrar los elementos.

1. Los elementos no están ocupando todo el espacio disponible en la dimensión horizontal[^2] porque tienen un valor de `flex-grow` igual a 0. Cambia el valor a 1 en la propiedad `flex` para que crezcan todos con la misma proporción.

1. Si, por ejemplo, quisiéramos que ocupara 4 veces más "Inicio" usaríamos `flex: 4 1 0;`. Añade esa propiedad al primer elemento.

1. Para simular una situación en la que se encoge el elemento, podemos poner un tamaño inicial grande al resto: usa `flex: 1 4 0;` en el primero y `flex: 1 1 180px;` en el resto.

   > **❓ Ejercicio 1:** _Comprueba visualmente que encoger 4 veces el primer elemento es igual a hacer 4 veces más grande el resto de elementos._

Vamos a combinar los conceptos de [pseudoclase](../../tema4/css/pseudoclases.html), [posición](../../tema4/css/posicion-position.html) y maquetación, que ya hemos visto, para crear un sub-menú desplegable al pasar el ratón por encima de los menús anteriores.

> **❓ Ejercicio 2:** _Coloca el siguiente HTML, que representa un sub-menú, dentro de uno de los menús anteriores (después del `</a>`):_
> <details><summary><em>1. HTML del sub-menú...</em></summary>
>
> ```html
> <ul class="submenu">
>   <li><a href="#">Submenú 1</a></li>
>   <li><a href="#">Submenú 2</a></li>
> </ul>
> ```
> </details>
>
> <details><summary><em>2. Añade y completa las <code>?</code> del siguiente CSS...</em></summary>
>
> ```css
> .submenu {
>   display: none;
>   list-style: none;
>   padding: 0;
>   background: dodgerblue;
>   position: ?
> }
> .submenu > li:? {
>   background: royalblue;
> }
> .container > li:? > .submenu {
>   display: block;
> }
> ```
> </details>
> <br>

> **🧠 Autoevaluación:** Un contenedor flex de 500px tiene tres elementos con `flex: 1 1 0` y uno con `flex: 2 1 0`. ¿Cuánto mide el último?
> - [ ] 125px
> - [x] 200px
> - [ ] 250px
>
> _El espacio se reparte en 1 + 1 + 1 + 2 = 5 partes de 100px, y el último se queda con 2._

#### Ejemplo: centrar un elemento

Centrar algo en horizontal **y** en vertical era uno de los problemas clásicos de CSS. Con Flexbox bastan tres líneas en el **contenedor**:

```css
.container {
  display: flex;
  justify-content: center; /* centra en el eje principal (horizontal, por defecto) */
  align-items: center;     /* centra en el eje cruzado (vertical) */
}
```

- `justify-content` reparte los hijos a lo largo del **eje principal**, el que marca `flex-direction` (`row` por defecto, es decir, horizontal).
- `align-items` los coloca en el **eje cruzado**, el perpendicular (vertical cuando la dirección es `row`).

<div class="codepen" data-prefill="{}" data-height="330" data-theme-id="light" data-default-tab="css,result" data-editable="true" style="opacity:0">
<pre data-lang="html">&lt;div class="container">
  &lt;div class="card">¡Estoy centrada!&lt;/div>
&lt;/div></pre>
<pre data-lang="css">.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 260px;  /* sin altura, no hay espacio vertical en el que centrar */
  background: aliceblue;
  border: 2px dashed steelblue;
}
.card {
  padding: 1rem 2rem;
  background: dodgerblue;
  color: white;
  font: bold 16px sans-serif;
  border-radius: 8px;
}</pre></div>

1. Cambia `justify-content` a `flex-start`, `flex-end` y `space-between`, y observa cómo se mueve la tarjeta en horizontal.

1. Añade `flex-direction: column;` al contenedor. Ahora el eje principal es el vertical: comprueba que la tarjeta sigue centrada, pero que `justify-content` y `align-items` se han intercambiado los papeles.

1. Duplica la tarjeta dos veces en el HTML y añade `gap: 1rem;` al contenedor para separarlas sin usar márgenes.

> **🧠 Autoevaluación:** Un contenedor con `display: flex` y `flex-direction: column` tiene un único hijo. ¿Qué propiedad lo centra **horizontalmente**?
> - [ ] `justify-content: center`
> - [x] `align-items: center`
> - [ ] `text-align: center`
>
> _Con `column`, el eje principal es el vertical; el horizontal pasa a ser el eje cruzado, que controla `align-items`._

[^1]: Usar tamaños fijos no ayuda a adaptar el contenido a diferentes tamaños de pantalla. Usando proporciones podremos encoger o crecer en función del espacio disponible en cada pantalla.

[^2]: Para cambiar la dimensión sobre la que se distribuyen los elementos usa `flex-direction: column;` en el contenedor. Si no se indica, se utiliza por defecto la dimensión horizontal `flex-direction: row;`.