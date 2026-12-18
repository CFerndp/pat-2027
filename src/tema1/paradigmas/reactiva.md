# Paradigmas de programación

## Declarativa

### Reactiva

Los resultados se obtienen transformando un "stream" de eventos (datos) y propagando (reaccionando a) los cambios automáticamente.

<details open><summary>Máximo valor en lista de enteros...</summary>

```js
import { fromEvent, scan, map } from "https://esm.sh/rxjs@7.8.2";

const output = document.querySelector("output");
const button = document.querySelector("button");

fromEvent(button, "click")
  .pipe(map(ev => ev.clientX), scan((total, n) => total < n ? n : total))
  .subscribe((max) => {
    output.textContent = "Max X = " + max;
  });
```
> 🔍 **Nota:** _[documentación](https://rxjs.dev/guide/overview) de `rxjs`._
</details>

<details onclick='setTimeout(function(){__CPEmbed(".cp-later")},1)'><summary>Prueba aquí...</summary><br>
<div class="cp-later" data-prefill="{}" data-height="400" data-theme-id="light" data-default-tab="js,result" data-editable="true" style="opacity:0">
<pre data-lang="html" >
&lt;button&gt;Click me in different places&lt;/button&gt;
&lt;output&gt;&lt;/output&gt;
</pre>
<pre data-lang="js">
import { fromEvent, scan, map } from "https://esm.sh/rxjs@7.8.2";
const output = document.querySelector("output");
const button = document.querySelector("button");
fromEvent(button, "click")
  .pipe(map(ev =&gt; ev.clientX), scan((total, n) =&gt; total &lt; n ? n : total))
  .subscribe((max) =&gt; { output.textContent = "Max X = " + max; });
</pre>
</div>
</details>

> 🔍 **Nota:** _En Java, el JDK define las interfaces de los streams reactivos en `java.util.concurrent.Flow` (`Publisher`, `Subscriber`), y librerías como [Project Reactor](https://projectreactor.io/) (`Flux`, `Mono`), la base de Spring WebFlux, ofrecen operadores similares a los de `rxjs`. Desde Java 21, los hilos virtuales permiten atender muchas peticiones concurrentes con código secuencial normal, por lo que son una alternativa a la programación reactiva cuando el objetivo es solo el rendimiento._

> **🧠 Autoevaluación:** En el ejemplo de rxjs, ¿cuándo se ejecuta la función pasada a `subscribe`?
> - [ ] Una sola vez, al cargar la página.
> - [ ] Solo cuando se llama a una función `max()`.
> - [x] Cada vez que llega un nuevo evento `click` al stream.
