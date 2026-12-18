# CSS
## CSS moderno

CSS ha cambiado mucho en los últimos años. Esta página es solo un **mapa**: para que sepas que estas herramientas existen y las reconozcas cuando las veas. Todas funcionan ya en los navegadores actuales. Al final hay un ejemplo que las combina.

### Cascada, especificidad y `@layer`

Cuando varias reglas dan valor a la misma propiedad de un elemento, el navegador decide cuál gana en este orden: primero las marcadas con `!important`, luego la **capa** (`@layer`), luego la **especificidad** del selector (`#id` > `.clase` o `:pseudo-clase` > `etiqueta`) y, si empatan, la que aparece **la última**.

Las capas permiten ordenar el CSS por bloques (base, componentes, utilidades…) de modo que una capa posterior gana a otra anterior **aunque su selector sea menos específico**. Las reglas sin capa ganan a todas las capas.

```css
@layer base, components;                         /* orden: components gana a base */
@layer base       { #plans button { background: gray; } }
@layer components { button { background: green; } }  /* gana: verde */
```

### `:is()`, `:where()` y `:has()`

- `:is(h1, h2, h3) a` agrupa selectores: equivale a `h1 a, h2 a, h3 a`.
- `:where()` es igual pero con especificidad **cero**, muy fácil de sobrescribir (útil en estilos base).
- `:has()` es el "selector padre": elige un elemento según lo que contiene. Por ejemplo, `.card:has(input:checked)` selecciona la tarjeta que contiene una casilla marcada.

### Variables y anidamiento

CSS ya tiene variables (`--brand: green;` y `var(--brand)`) y anidamiento de reglas (con `&` para referirse al selector padre). Se explican en [Pre-procesadores](./preprocesadores.md), junto a sus equivalentes en Sass.

### Container queries

Una media query pregunta por el tamaño de la **ventana**; una _container query_ pregunta por el tamaño del **contenedor**. Así un componente se adapta al hueco en el que lo pongas (una columna estrecha, una barra lateral…), sin importar la pantalla:

```css
.actions { container-type: inline-size; }              /* este elemento es un contenedor */
@container (width < 12rem) { button { width: 100%; } } /* si el contenedor es estrecho */
```

### `clamp()`

`clamp(mínimo, preferido, máximo)` da un valor fluido con límites, sin media queries. Lo viste en [Unidades relativas](./responsive-unidades.md).

### Modo oscuro: `color-scheme` y `light-dark()`

`color-scheme: light dark` indica que la página admite ambos temas: el navegador adapta sus propios colores (fondo, formularios, barras de scroll) a la preferencia del usuario. Con `light-dark(claro, oscuro)` eliges tú cada color sin escribir media queries:

```css
:root { color-scheme: light dark; }
body  { background: light-dark(white, #1e1e1e); color: light-dark(#222, #eee); }
```

### Colores: `oklch()` y `color-mix()`

`oklch(luminosidad croma tono)` describe el color como lo percibimos: si cambias solo el tono, el color parece igual de claro, lo que facilita crear paletas. `color-mix()` mezcla dos colores en la proporción que indiques:

```css
:root { --brand: oklch(55% 0.15 160); }                             /* verde */
.card:hover { background: color-mix(in oklch, var(--brand) 20%, white); } /* verde muy claro */
```

### `subgrid`

Un elemento de una rejilla puede ser a su vez rejilla y **heredar las filas o columnas de su padre** con `subgrid`. Así, en varias tarjetas puestas en fila, los títulos, textos y botones quedan alineados entre sí aunque los textos tengan distinta longitud.

---

En este ejemplo aparecen todas las anteriores (busca los comentarios en el CSS):

<div class="codepen" data-prefill="{}" data-height="480" data-theme-id="light" data-default-tab="css,result" data-editable="true" style="opacity:0">
<pre data-lang="html">&lt;main id="plans" class="cards">
  &lt;article class="card">
    &lt;h3>Básico&lt;/h3>
    &lt;p>Para empezar.&lt;/p>
    &lt;div class="actions">&lt;button>Elegir&lt;/button>&lt;/div>
  &lt;/article>
  &lt;article class="card">
    &lt;h3>Profesional con soporte prioritario&lt;/h3>
    &lt;p>&lt;label>&lt;input type="checkbox"> Marca esta casilla&lt;/label>&lt;/p>
    &lt;div class="actions">&lt;button>Elegir&lt;/button>&lt;/div>
  &lt;/article>
  &lt;article class="card">
    &lt;h3>Empresa&lt;/h3>
    &lt;p>Para organizaciones grandes con muchos equipos y necesidades especiales.&lt;/p>
    &lt;div class="actions">&lt;button>Elegir&lt;/button>&lt;/div>
  &lt;/article>
&lt;/main></pre>
<pre data-lang="css">/* @layer: el orden de las capas decide, no la especificidad */
@layer base, components;
@layer base {
  :root {
    color-scheme: light dark;          /* admite tema claro y oscuro */
    --brand: oklch(55% 0.15 160);      /* variable con un color oklch */
  }
  body {
    font-family: sans-serif;
    background: light-dark(white, #1e1e1e);
    color: light-dark(#222, #eee);
  }
  :is(h3, p) { margin: 0; }            /* :is agrupa selectores */
  #plans button { background: gray; }  /* muy específico, pero pierde: capa anterior */
}
@layer components {
  .cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
    gap: 1rem;
  }
  .card {
    display: grid;
    grid-row: span 3;
    grid-template-rows: subgrid;       /* filas alineadas entre tarjetas */
    gap: .5rem;
    padding: 1rem;
    border: 2px solid var(--brand);
    border-radius: .5rem;
    /* anidamiento nativo + :has() */
    &:has(input:checked) {
      background: color-mix(in oklch, var(--brand) 25%, transparent);
    }
    h3 { font-size: clamp(1rem, 8cqi, 1.4rem); }  /* clamp con % del contenedor */
  }
  .actions { container-type: inline-size; }  /* contenedor para @container */
  button {
    background: var(--brand);          /* gana al #plans button de la capa base */
    color: white;
    border: 0;
    padding: .5rem 1rem;
    border-radius: .3rem;
  }
  @container (width &lt; 12rem) {
    button { width: 100%; }            /* contenedor estrecho: botón a todo el ancho */
  }
}</pre></div>

> **❓ Ejercicio:** _En el ejemplo anterior: (1) marca la casilla y explica qué selector cambia el fondo de la tarjeta; (2) cambia el ancho de la ventana y observa cuándo los botones pasan a ocupar todo el ancho; (3) activa el tema oscuro (herramientas para desarrolladores ➜ "Rendering" ➜ `prefers-color-scheme: dark`) y comprueba qué colores cambian; (4) quita la línea de `subgrid` y fíjate en la posición de los botones._

> **🧠 Autoevaluación:** En `@layer base, components;`, la capa `base` tiene `#plans button { color: red; }` y la capa `components` tiene `button { color: blue; }`. ¿De qué color es el botón?
> - [ ] Rojo, porque `#plans button` es más específico.
> - [x] Azul, porque `components` se declaró después y el orden de las capas pesa más que la especificidad.
> - [ ] Depende de cuál de las dos reglas esté escrita más abajo en el fichero.
>
> _Entre capas distintas manda el orden de las capas; la especificidad solo desempata dentro de la misma capa._
