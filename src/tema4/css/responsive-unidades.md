# CSS
## Diseño adaptable

### Unidades relativas

Utilizar dimensiones fijas/absolutas (píxeles) para definir los tamaños de la letra, los márgenes, paddings, anchos y/o altos de los elementos no es lo más adecuado si quieres ser capaz de reconfigurar fácilmente las proporciones en función del tamaño de pantalla. Es mejor usar unidades relativas. Las más utilizadas[^1] son las relativas al tamaño de la tipografía del navegador[^2]: 

- `rem`, relativa al tamaño de la letra inicial de la página, y 
- `em`, relativa al tamaño de la letra en el elemento.

<div class="codepen" data-prefill="{}" data-height="450" data-default-tab="css,result" data-theme-id="light" data-editable="true" style="opacity:0">
  <pre data-lang="html">&lt;body>
&lt;section class="relativas">
  &lt;aside class="floating">&lt;/aside>
  &lt;p>Este contenedor está utilizando unidades &lt;strong>em&lt;/strong> para definir los tamaños de letras, márgenes, paddings, altos y anchos.&lt;/p>
  &lt;p>Si reconfiguramos el tamaño de la fuente, este contenedor modifica sus tamaños en la misma proporción. Cuando esta página se vea en pantallas o muy grandes o muy pequeñas, puede ser interesante cambiar esas proporciones para mejorar la legibilidad y el uso. Por ejemplo, aumentar el tamaño de un botón para que sea más fácil pulsarlo.&lt;/p>
&lt;/section>
&lt;section class="pixels">
  &lt;aside class="floating">&lt;/aside>
  &lt;p>Este contenedor está utilizando unidades de &lt;strong>píxeles&lt;/strong> para definir los tamaños de letras, márgenes, paddings, altos y anchos.&lt;/p>
  &lt;p>Si reconfiguramos el tamaño de la fuente, este contenedor permanece igual con las mismas dimensiones. Eso puede ser interesante cuando se diseña la página para una resolución fija. Pero si esta página se viera en una pantalla pequeña puede que los botones no sean lo suficientemente grandes para pulsarlos con facilidad.&lt;/p>
&lt;/section>
&lt;/body></pre>
  <pre data-lang="css">html {
  font-family: sans-serif;
  font-size: 100%;
}
.relativas .floating {
  float: left;
  width: 5em;
  height: 9em;
  background-color: green;
  margin-right: 1em;
  margin-bottom: 1em;
}
.relativas {
  width: 20em;
  border: 5px solid gray;
  padding: 1em;
  margin: 1em;
}
.relativas p {
  margin: 0 0 1em 0;
}
.pixels .floating {
  float: left;
  width: 80px;
  height: 144px;
  background-color: green;
  margin-right: 16px;
  margin-bottom: 16px;
}
.pixels {
  width: 320px;
  border: 5px solid gray;
  padding: 16px;
  margin: 16px;
}
.pixels p {
  margin: 0 0 16px 0;
}</pre></div>

En el ejemplo anterior, la propiedad `font-size` nos permite reconfigurar las proporciones del primer contenedor fácilmente, pero no del segundo. Ahora está al 100%, lo que indica que se está usando el valor por defecto de este navegador (o el configurado por el usuario). Añade la siguiente media query para ver lo fácil que es cambiar sus proporciones en caso de necesidad:

```css
/* En pantallas estrechas (móviles), todo un 25 % más grande para pulsar mejor */
@media (width <= 30rem) {
  body { font-size: 125%; }
}
```

Para ver la utilidad de lo anterior, vamos a ver lo que implicaría cambiar el segundo contenedor para ajustar sus proporciones en la misma medida que el primero.

> **❓ Ejercicio:** _Las reglas CSS del segundo contenedor utilizan la clase `pixels`. Como consecuencia todas sus proporciones se han desajustado solo con el cambio del tamaño de fuente. Para arreglarlo, añade dentro de la media query reglas para `.pixels` que multipliquen por 1,25 todos sus píxeles._

> **🧠 Autoevaluación:** Con `html { font-size: 100% }` (16px por defecto), un elemento con `font-size: 2em` está dentro de un padre de 20px. ¿Cuánto mide `1rem` en ese elemento?
> - [x] 16px
> - [ ] 20px
> - [ ] 40px
>
> _`rem` siempre es relativo a la raíz (`html`). En cambio, `2em` en ese elemento son 40px, porque es relativo al padre._

En lugar de cambiar el tamaño a saltos con media queries, la función `clamp(mínimo, preferido, máximo)` lo hace crecer de forma **continua** con el ancho de la ventana, sin bajar del mínimo ni pasar del máximo:

```css
h1 { font-size: clamp(1.5rem, 1rem + 2vw, 3rem); }
```

Otras unidades relativas útiles:
- `vw` y `vh`: 1 % del ancho y del alto de la ventana gráfica.
- `dvh`: como `vh`, pero tiene en cuenta que en el móvil la barra del navegador aparece y desaparece. Para que algo ocupe toda la pantalla se usa `min-height: 100dvh`.
- `ch`: el ancho del carácter "0" de la fuente. Con `max-width: 65ch` los párrafos no pasan de unos 65 caracteres por línea, que es lo más cómodo de leer.

[^1]: Otra unidad relativa ampliamente utilizada es `%`: porcentaje relativo a la misma propiedad en el elemento padre (contenedor). Por ejemplo, un elemento con `width: 50%;` ocupará la mitad del ancho disponible en el contenedor.

[^2]: Cada navegador tiene un tamaño de letra razonable para las dimensiones del dispositivo en el que se ejecuta. Además, el usuario puede establecer otro tamaño que se ajuste más a sus necesidades. Utilizar este tamaño como referencia para la página web suele ser lo más adecuado.
