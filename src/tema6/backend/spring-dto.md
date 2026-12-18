# Backend

## Spring

### DTO

> **💡 Concepto:** En Java, los [`record`](https://docs.oracle.com/en/java/javase/25/language/records.html) son ideales para implementar [DTO](dto.md): son inmutables, no tienen lógica y generan `equals`, `hashCode` y `toString` automáticamente. Spring los convierte de/a JSON sin configuración adicional en los `@RequestBody` y en los valores de retorno de un `@RestController`.

Hasta ahora, el [API de contadores](spring-mvc-api.md) utilizaba `CounterDto` para todo: lo que entra, lo que se guarda y lo que sale. Supongamos que el modelo interno necesita guardar también quién creó el contador y cuándo se modificó por última vez. Vamos a crear una nueva versión del API (`/api/v2`) que separa el modelo de sus DTO:

1. Crea el modelo interno dentro del directorio con la lógica de la aplicación MVC:

   ```java
   public record Counter(String name, Long total, String owner, Instant updated) { }
   ```

1. Crea los DTO en un paquete llamado "dto":

   ```java
   // Entrada: lo que el cliente PUEDE enviar
   public record CreateCounterRequest(String name, Long total) { }
   ```

   ```java
   // Salida: lo que el cliente PUEDE ver
   public record CounterResponse(String name, Long total) {
     public static CounterResponse from(Counter counter) {
       return new CounterResponse(counter.name(), counter.total());
     }
   }
   ```

1. Crea el controlador, que solo recibe y devuelve DTO:

   ```java
   @RestController public class CounterControllerV2 {
     private final Map<String, Counter> counters = new ConcurrentHashMap<>();

     @PostMapping("/api/v2/counters")
     @ResponseStatus(HttpStatus.CREATED)
     public CounterResponse create(@RequestBody CreateCounterRequest request) {
       Counter counter = new Counter(
         request.name(), request.total(),
         "anonymous",          // lo decide el servidor, no el cliente
         Instant.now());
       counters.put(counter.name(), counter);
       return CounterResponse.from(counter);
     }

     @GetMapping("/api/v2/counters/{name}")
     public CounterResponse read(@PathVariable String name) {
       return CounterResponse.from(counters.get(name));
     }
   }
   ```

El mapeo se ha puesto en un método estático del DTO de salida (`CounterResponse.from`), así queda en un único sitio y es fácil de encontrar.

> 🔍 **Nota:** _Como el DTO de entrada define qué acepta el API, también es donde se declara **qué valores son válidos** (nombre obligatorio, total no negativo...). Lo verás en [Validaciones](spring-validaciones-api.md)._

> **🧠 Autoevaluación:** ¿Qué ocurriría si `create` recibiese directamente `@RequestBody Counter counter`?
> - [ ] Nada: el resultado sería el mismo.
> - [x] El cliente podría enviar `owner` y `updated` y falsear su valor.
> - [ ] Spring rechazaría la petición porque `Counter` tiene más campos.
>
> _Es una asignación masiva: todos los campos del modelo pasan a formar parte del contrato de entrada, también los que solo debería decidir el servidor._

> **🧠 Autoevaluación:** ¿Por qué el endpoint devuelve `CounterResponse` en lugar de `Counter`?
> - [ ] Porque Spring no sabe convertir un `record` con `Instant` a JSON.
> - [ ] Porque es más rápido.
> - [x] Para decidir explícitamente qué se expone y poder cambiar `Counter` sin romper a los clientes.

> **❓ Ejercicio 1:** _Arranca la aplicación y crea un contador con `POST /api/v2/counters` enviando el cuerpo `{"name": "visits", "total": 0, "owner": "hacker"}`. ¿Qué ha pasado con `owner`? ¿Qué devuelve el `GET`?_

> **❓ Ejercicio 2:** _Renombra el campo `total` del modelo `Counter` a `count`. ¿Qué tienes que cambiar para que los clientes del API no noten el cambio? ¿Pasaría lo mismo en el API de `CounterDto`?_

> **❓ Ejercicio 3:** _Añade el endpoint `PATCH /api/v2/counters/{name}` que reciba en el cuerpo un DTO `IncrementRequest(Long increment)` y actualice `total` y `updated`. Añade `updated` también a la respuesta, sin exponer `owner`._
