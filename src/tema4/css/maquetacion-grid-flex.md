# CSS
## Maquetación

### Grid y Flexbox juntos

Grid y Flexbox no compiten: **se complementan**. En la práctica, casi todas las páginas usan los dos a la vez:

> **💡 Concepto:** **Grid** decide el esqueleto de la página, es decir, **dónde va cada zona** (cabecera, menú lateral, contenido, pie) en filas y columnas. Dentro de cada zona, **Flexbox** coloca su contenido: alinea y reparte en una dimensión los elementos de esa zona (los enlaces de un menú, los botones de una barra, las tarjetas de una lista).

Esto es posible porque un elemento puede ser **a la vez** hijo de un grid (y ocupar un área) y contenedor flex de sus propios hijos:

```
body  ➜ display: grid     (cabecera / lateral / contenido / pie)
├── header ➜ display: flex  (logo a la izquierda, menú a la derecha)
├── aside  ➜ display: flex  (enlaces en columna)
├── main   ➜ display: flex  (tarjetas que se reparten y bajan de línea)
└── footer ➜ display: flex  (texto centrado)
```

En el siguiente ejemplo, el `body` define las áreas con Grid, y cada zona usa Flexbox para ajustar su contenido:

<div class="codepen" data-prefill="{}" data-height="560" data-theme-id="light" data-default-tab="css,result" data-editable="true" style="opacity:0">
<pre data-lang="html">&lt;body>
  &lt;header>
    &lt;strong class="logo">MiTienda&lt;/strong>
    &lt;nav>
      &lt;a href="#">Inicio&lt;/a>
      &lt;a href="#">Productos&lt;/a>
      &lt;a href="#">Contacto&lt;/a>
    &lt;/nav>
  &lt;/header>
  &lt;aside>
    &lt;a href="#">Novedades&lt;/a>
    &lt;a href="#">Ofertas&lt;/a>
    &lt;a href="#">Más vendidos&lt;/a>
  &lt;/aside>
  &lt;main>
    &lt;article class="card">&lt;h3>Producto 1&lt;/h3>&lt;button>Comprar&lt;/button>&lt;/article>
    &lt;article class="card">&lt;h3>Producto 2&lt;/h3>&lt;button>Comprar&lt;/button>&lt;/article>
    &lt;article class="card">&lt;h3>Producto 3&lt;/h3>&lt;button>Comprar&lt;/button>&lt;/article>
    &lt;article class="card">&lt;h3>Producto 4&lt;/h3>&lt;button>Comprar&lt;/button>&lt;/article>
  &lt;/main>
  &lt;footer>© 2027 MiTienda&lt;/footer>
&lt;/body></pre>
<pre data-lang="css">* { box-sizing: border-box; }

/* ===== GRID: el esqueleto de la página ===== */
body {
  display: grid;
  grid-template-areas:
    "header header"
    "aside  main"
    "footer footer";
  grid-template-columns: 160px 1fr;
  grid-template-rows: auto 1fr auto;
  min-height: 100dvh; /* toda la altura visible de la pantalla */
  margin: 0;
  font: 14px sans-serif;
}
header { grid-area: header; }
aside  { grid-area: aside; }
main   { grid-area: main; }
footer { grid-area: footer; }

/* ===== FLEX: el contenido de cada zona ===== */
header {
  display: flex;
  justify-content: space-between; /* logo a un lado, menú al otro */
  align-items: center;            /* centrados en vertical */
  padding: 0 1rem;
  height: 56px;
  background: dodgerblue;
  color: white;
}
header nav { display: flex; gap: 1rem; }
header a { color: white; text-decoration: none; }

aside {
  display: flex;
  flex-direction: column; /* enlaces uno debajo de otro */
  gap: .5rem;
  padding: 1rem;
  background: aliceblue;
}

main {
  display: flex;
  flex-wrap: wrap;        /* si no caben, bajan a la siguiente línea */
  gap: 1rem;
  align-content: flex-start;
  padding: 1rem;
}
.card {
  flex: 1 1 180px;        /* crecen y encogen a partir de 180px */
  display: flex;          /* ¡un hijo flex que es a su vez contenedor flex! */
  flex-direction: column;
  justify-content: space-between;
  min-height: 120px;
  padding: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
}
.card h3 { margin: 0; }

footer {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 40px;
  background: #333;
  color: white;
}</pre></div>

Fíjate en el reparto de responsabilidades:

| Zona | Grid decide… | Flexbox decide… |
|------|--------------|-----------------|
| `header` | Que ocupa todo el ancho, arriba. | Logo a la izquierda y menú a la derecha (`space-between`), centrados en vertical. |
| `aside` | Que es la columna izquierda de 160px. | Enlaces en columna, separados con `gap`. |
| `main` | Que ocupa el resto del espacio. | Tarjetas que crecen, encogen y bajan de línea (`flex-wrap`). Dentro de cada tarjeta, el botón queda abajo. |
| `footer` | Que ocupa todo el ancho, abajo. | Texto centrado en ambos ejes. |

Prueba lo siguiente en el ejemplo:

1. Estrecha el panel de resultado y observa que el grid **no cambia** (el lateral sigue midiendo 160px), pero las tarjetas de `main` se reorganizan solas en menos columnas.

1. Escribe un nombre de producto mucho más largo en una tarjeta. Gracias a `justify-content: space-between` en `.card`, los botones de todas las tarjetas de una misma fila siguen alineados abajo.

1. Añade esta [media query](responsive-mediaqueries.md) al final del CSS para que, en pantallas estrechas, el lateral pase debajo de la cabecera. Solo cambia el grid; el contenido de cada zona sigue igual:

   ```css
   @media (max-width: 500px) {
     body {
       grid-template-areas: "header" "aside" "main" "footer";
       grid-template-columns: 1fr;
       grid-template-rows: auto auto 1fr auto; /* ahora hay 4 filas */
     }
     aside { flex-direction: row; }
   }
   ```

> **🧠 Autoevaluación:** Quieres que el menú de la cabecera tenga el logo a la izquierda y los enlaces a la derecha. ¿Qué es más adecuado?
> - [ ] Un `grid-template-areas` nuevo en el `body`.
> - [x] `display: flex` y `justify-content: space-between` en el `header`.
> - [ ] `position: absolute` en los enlaces.
>
> _Es una alineación en una sola dimensión dentro de una zona: un trabajo para Flexbox. Grid se reserva para el esqueleto._

> **🧠 Autoevaluación:** ¿Puede un elemento ser a la vez un área de un grid y un contenedor flex?
> - [x] Sí: `display: flex` afecta a cómo coloca a sus hijos, y `grid-area` a dónde se coloca él dentro del grid.
> - [ ] No: un elemento solo puede tener un tipo de maquetación.
> - [ ] Solo si se usa `display: grid flex`.

> **❓ Ejercicio:** _Añade al layout una zona `ads` a la derecha de `main`, de 200px de ancho y que llegue de la cabecera al pie. Dentro, coloca tres anuncios en columna, que se repartan la altura disponible a partes iguales. ¿Qué parte has resuelto con Grid y cuál con Flexbox?_
