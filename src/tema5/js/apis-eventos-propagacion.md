# JavaScript
## Web APIs

### Eventos

#### Propagación (burbuja)

Cuando pulsas un botón, no solo lo pulsas a él: también estás pulsando el elemento que lo contiene, y el que contiene a este, y así hasta el `document`. Por eso, en el DOM, un evento no se queda en el elemento donde se produce.

> **💡 Concepto:** Un evento se dispara primero en el elemento donde ocurre, el **objetivo** (`event.target`), y después **sube por todos sus antepasados** hasta llegar a `document` y `window`, ejecutando los _listeners_ que encuentre por el camino. A esto se le llama **propagación en burbuja** (_event bubbling_): como una burbuja que sube desde el fondo hasta la superficie.

```
          window        ▲
            │           │ ④
         document       │
            │           │ ③
          <body>        │
            │           │ ②
     <div class="card">
            │           │ ①
   <button>  ← click: aquí empieza (event.target)
```

En el siguiente ejemplo, el botón, la tarjeta y el `body` escuchan el evento `click`. Pulsa en distintos sitios y observa el orden en que se ejecutan:

<div class="codepen" data-prefill="{}" data-height="420" data-theme-id="light" data-default-tab="js,result" data-editable="true" style="opacity:0">
<pre data-lang="html">&lt;div class="card">
  Tarjeta
  &lt;button>Botón&lt;/button>
&lt;/div>
&lt;ol id="log">&lt;/ol></pre>
<pre data-lang="css">body { font: 14px sans-serif; padding: 1rem; background: #f3f3f3; }
.card { padding: 1.5rem; background: lightyellow; border: 2px solid gold; }
button { margin-left: 1rem; }</pre>
<pre data-lang="js">const log = document.getElementById('log');
let lastClick;
const logEvent = (event, text) => {
  if (event !== lastClick) { log.innerHTML = ''; lastClick = event; } // nuevo click: registro limpio
  log.insertAdjacentHTML('beforeend', `&lt;li>${text} (target: ${event.target.tagName}, currentTarget: ${event.currentTarget.tagName})&lt;/li>`);
};

document.querySelector('button').addEventListener('click', (event) => logEvent(event, 'listener del botón'));
document.querySelector('.card').addEventListener('click', (event) => logEvent(event, 'listener de la tarjeta'));
document.body.addEventListener('click', (event) => logEvent(event, 'listener del body'));</pre></div>

- `event.target` es siempre el elemento donde se produjo el evento (el botón, si lo pulsas a él).
- `event.currentTarget` es el elemento cuyo _listener_ se está ejecutando en ese momento, que va cambiando según sube la burbuja.

#### Detener la propagación

A veces no interesa que el evento siga subiendo. Por ejemplo, si al pulsar la tarjeta se abre su detalle, pulsar el botón "Borrar" de dentro no debería abrirlo también. Para eso está `event.stopPropagation()`:

```js
button.addEventListener('click', (event) => {
  event.stopPropagation(); // la tarjeta y el body ya no se enteran
  deleteItem();
});
```

> 🔍 **Nota:** _No hay que confundirlo con `event.preventDefault()`, que **no** detiene la propagación, sino la acción que el navegador haría por defecto: seguir un enlace, enviar un formulario, marcar una casilla…_

#### Delegación de eventos

La burbuja permite un patrón muy útil: en lugar de registrar un _listener_ en cada elemento de una lista, se registra **uno solo en el contenedor**, y se mira en `event.target` qué elemento concreto se ha pulsado:

```js
document.getElementById('list').addEventListener('click', (event) => {
  const button = event.target.closest('button.delete');
  if (!button) return;                // el click no fue en un botón de borrar
  button.closest('li').remove();
});
```

Así funciona también con los elementos que se [añadan después](apis-dom-creacion.md) a la lista, sin tener que registrarles nada.

> 🔍 **Nota:** _Antes de la burbuja, el evento hace el camino contrario, de `window` hacia el objetivo: es la **fase de captura**. Por defecto los listeners se ejecutan en la burbuja, pero se pueden registrar en la captura con `addEventListener('click', fn, true)`. Se usa muy poco._

> **🧠 Autoevaluación:** Un `<button>` está dentro de un `<div>`, y ambos tienen un listener de `click`. Al pulsar el botón, ¿qué ocurre?
> - [ ] Solo se ejecuta el listener del botón.
> - [ ] Se ejecuta primero el del `div` y luego el del botón.
> - [x] Se ejecuta primero el del botón y luego el del `div`.
>
> _El evento empieza en el objetivo y sube por sus antepasados._

> **🧠 Autoevaluación:** En el listener del `div` del caso anterior, ¿qué valen `event.target` y `event.currentTarget`?
> - [x] `target` es el botón y `currentTarget` es el `div`.
> - [ ] Los dos son el `div`.
> - [ ] Los dos son el botón.

> **🧠 Autoevaluación:** Una lista tiene 500 elementos y cada uno debe reaccionar al pulsarlo. ¿Qué es más eficiente?
> - [ ] Registrar 500 listeners, uno por elemento.
> - [x] Registrar un único listener en la lista y usar `event.target` (delegación).
> - [ ] Usar `stopPropagation()` en todos los elementos.

> **❓ Ejercicio:** _En el ejemplo anterior, añade `event.stopPropagation()` en el listener de la tarjeta. ¿Qué listeners se ejecutan ahora al pulsar el botón? ¿Y al pulsar la tarjeta fuera del botón? Explica por qué._
