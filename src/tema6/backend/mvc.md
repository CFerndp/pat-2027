# Backend

## Patrón MVC

> **💡 Concepto:** Modelo-Vista-Controlador es el patrón de software que suele utilizarse para dividir la lógica de una aplicación web en tres responsabilidades. Así, cada parte se puede cambiar sin tocar las otras: por ejemplo, devolver JSON en lugar de HTML cambiando solo la vista.

- **Modelo:** representan los datos que se manejan en la lógica (datos peticiones y respuestas, datos obtenidos de sistemas externos, etc)<a name="modelo"></a>.

- **Vista:** convierte las respuestas al formato de presentación deseado (HTML, JSON, XML, PDF, CSV, etc.)<a name="vista"></a>.

- **Controlador:** acepta las peticiones, utiliza el modelo para procesar los datos, que acaba pasando a la vista para generar las respuestas<a name="controlador"></a>.

<object type="image/svg+xml" data="./files/img/mvc.excalidraw.svg" width="100%"></object>

Cualquier petición sigue siempre el mismo recorrido:

1. El **controlador** recibe la petición y extrae sus datos (ruta, parámetros, cuerpo).
1. Con esos datos, ejecuta la lógica y obtiene o modifica el **modelo**.
1. Entrega el modelo a la **vista**, que lo convierte en la respuesta.

### Un patrón, dos tipos de vista

El patrón es el mismo en una [aplicación SSR y en un API REST](tipos.md). Lo único que cambia es la vista: en SSR genera una página HTML completa, y en un API REST convierte los datos a JSON.

<object type="image/svg+xml" data="./files/img/mvc-ssr-api.svg" width="100%"></object>

Para verlo, este es el mismo caso de uso (consultar un contador) resuelto de las dos formas. En ambos, el modelo que recibe la vista es un **DTO de salida**, `CounterResponse`: solo los datos que el cliente puede ver (verás por qué en el [patrón DTO](dto.md)).

```java
public record CounterResponse(String name, Long total) { }
```

<details open><summary><strong>SSR: el controlador elige una plantilla...</strong></summary>

```java
@Controller public class CounterPageController {
  @GetMapping("/counters/{name}")
  public String counter(@PathVariable String name, Model model) {
    CounterResponse counter = new CounterResponse(name, 3L);  // ① lógica: obtener el modelo
    model.addAttribute("counter", counter);                     // ② dárselo a la vista
    return "counter";                                           // ③ vista: templates/counter.html
  }
}
```

```html
<!-- templates/counter.html -->
<p>El contador <b th:text="${counter.name}"></b> vale <span th:text="${counter.total}"></span>.</p>
```

```html
<!-- Respuesta que recibe el navegador -->
<p>El contador <b>visits</b> vale <span>3</span>.</p>
```
</details>

<details open><summary><strong>API REST: el controlador devuelve los datos...</strong></summary>

```java
@RestController public class CounterApiController {
  @GetMapping("/api/counters/{name}")
  public CounterResponse counter(@PathVariable String name) {
    return new CounterResponse(name, 3L);   // ① lógica  ②③ Spring lo convierte a JSON
  }
}
```

```json
{"name": "visits", "total": 3}
```
</details>

| | SSR | API REST |
|-|-----|----------|
| **Controlador** | Clase `@Controller`. El método devuelve el **nombre de la plantilla**. | Clase `@RestController`. El método devuelve el **DTO**. |
| **Modelo** | `CounterResponse`, guardado en el `Model` con un nombre. | `CounterResponse`, como valor de retorno. |
| **Vista** | Plantilla Thymeleaf que escribes tú. | Conversor JSON (Jackson) que pone Spring. |
| **Respuesta** | `text/html`: página lista para mostrar. | `application/json`: datos que el cliente presenta a su manera. |
| **Cliente típico** | Navegador. | JavaScript en el navegador, apps móviles, otros servidores. |

### Los datos que entran: DTO de entrada

El modelo también sirve para la información que **llega** en la petición. En un API REST, el cuerpo JSON se convierte en un **DTO de entrada** con solo los campos que el cliente puede enviar:

```java
public record CreateCounterRequest(String name, Long total) { }

@PostMapping("/api/counters")
@ResponseStatus(HttpStatus.CREATED)
public CounterResponse create(@RequestBody CreateCounterRequest request) {
  // ... crear el contador con request.name() y request.total()
  return new CounterResponse(request.name(), request.total());
}
```

En SSR ocurre lo mismo con los formularios: los campos enviados se recogen en un objeto, como el `ContactForm` del [formulario de contacto](spring-validaciones-ssr.md). En ambos casos, en ese objeto de entrada se ponen las [validaciones](spring-validaciones.md).

> 🔍 **Nota:** _Los ejemplos de esta página están simplificados para mostrar el patrón. Los programarás completos en [MVC SSR](spring-mvc-ssr.md) y [MVC API](spring-mvc-api.md), y en [DTO](spring-dto.md) separarás el modelo interno de los DTO._

> **🧠 Autoevaluación:** ¿Qué parte del patrón MVC recibe la petición HTTP?
> - [ ] El modelo
> - [x] El controlador
> - [ ] La vista

> **🧠 Autoevaluación:** Una aplicación SSR de contadores quiere ofrecer también sus datos a una app móvil. Siguiendo MVC, ¿qué hay que añadir?
> - [ ] Una aplicación nueva, porque el patrón MVC solo sirve para HTML.
> - [x] Controladores REST que reutilicen la misma lógica y modelo, y devuelvan los DTO como JSON en lugar de usar plantillas.
> - [ ] Plantillas Thymeleaf que generen JSON.
>
> _Separar responsabilidades permite cambiar la vista sin reescribir la lógica: la consulta del contador es la misma, solo cambia cómo se presenta._

> **🧠 Autoevaluación:** En un `@RestController`, ¿qué hace de vista?
> - [ ] El DTO que devuelve el método.
> - [ ] El propio controlador.
> - [x] El conversor que Spring usa para transformar el DTO en JSON.
>
> _El DTO es el modelo (los datos); la vista es lo que lo convierte al formato de la respuesta, en este caso JSON._

> **❓ Ejercicio:** _Para el caso de uso "incrementar un contador", indica qué recibiría y qué devolvería el controlador en versión SSR (un formulario con el incremento que, tras enviarse, muestra el nuevo valor) y en versión API REST (`POST /api/counters/{name}/increment/{increment}`). Señala en cada caso el controlador, el modelo (con sus DTO de entrada y salida) y la vista._
