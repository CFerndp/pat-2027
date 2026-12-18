# Backend

## Spring

### MVC

#### API

Al anotar una clase con `@RestController`, automáticamente se configura para procesar las peticiones y respuestas en formato JSON. Los objetos del [modelo](mvc.md#modelo) que viajan en ellas son [DTO](dto.md): sus campos son exactamente los del JSON.

Vamos a crear un API REST que registra contadores para analítica de uso:

| Método | URL | Descripción |
|--------|-----|-------------|
| `POST` | `/api/counters` | Crea un contador con el nombre y valor inicial proporcionado en el cuerpo |
| `GET`  | `/api/counters/{name}` | Devuelve el valor actual del contador indicado |
| `POST` | `/api/counters/{name}/increment/{increment}` | Actualiza el valor del contador con el incremento indicado |

1. Crea el siguiente record dentro del directorio con la lógica de la aplicación MVC. Es el DTO del contador: define el **contrato** del API, es decir, qué JSON se envía y se recibe:

   ```java
   public record CounterDto(String name, Long total) { }
   ```

   ```json
   {"name": "visits", "total": 0}
   ```

   Spring convierte automáticamente el JSON del cuerpo de la petición en un `CounterDto` (`@RequestBody`), y el `CounterDto` devuelto por el método en el JSON de la respuesta. Por eso los nombres de los campos del record y del JSON tienen que coincidir.

1. Crea la siguiente clase dentro del directorio con la lógica de la aplicación MVC:

   ```java
   @RestController public class CounterRestController {
     private final Map<String, CounterDto> counters = new ConcurrentHashMap<>();

     @PostMapping("/api/counters")
     @ResponseStatus(HttpStatus.CREATED)
     public CounterDto create(@RequestBody CounterDto newCounter) {
        counters.put(newCounter.name(), newCounter);
        return newCounter;
     }

     @GetMapping("/api/counters/{name}")
     public CounterDto counter(@PathVariable String name) {
       return counters.get(name);
     }

     @PostMapping("/api/counters/{name}/increment/{increment}")
     public CounterDto increment(@PathVariable String name, 
                                      @PathVariable Integer increment) {
       CounterDto currentCounter = counters.get(name);
       CounterDto incrementedCounter = 
         new CounterDto(name, currentCounter.total() + increment);
       counters.put(name, incrementedCounter);
       return incrementedCounter;
     }
   }
   ```

Así queda cada parte del [patrón MVC](mvc.md) en este API:

| Parte | En el código |
|-------|--------------|
| Controlador | `CounterRestController` y sus métodos anotados con `@PostMapping` o `@GetMapping`. |
| Modelo | `CounterDto`, tanto el que llega en el cuerpo como el que se devuelve. |
| Vista | El conversor JSON de Spring, que transforma el `CounterDto` devuelto. |

> 🔍 **Nota:** _Para empezar, `CounterDto` se usa para todo: lo que entra, lo que se guarda en el `Map` y lo que sale. Es lo más sencillo, pero obliga a que los tres coincidan siempre. En [DTO](spring-dto.md) los separarás en un DTO de entrada (`CreateCounterRequest`), uno de salida (`CounterResponse`) y un modelo interno (`Counter`)._

> **🧠 Autoevaluación:** El cliente envía `POST /api/counters` con el cuerpo `{"nombre": "visits", "total": 0}`. ¿Qué recibe el método `create`?
> - [ ] Un error de compilación.
> - [x] Un `CounterDto` con `name` a `null` y `total` a `0`, porque el campo `nombre` no existe en el DTO y se ignora.
> - [ ] Un `CounterDto` con `name` igual a `"visits"`, porque Spring adivina el campo.
>
> _El DTO es el contrato: si el JSON no usa sus nombres, el dato no llega. Aquí, además, el `ConcurrentHashMap` no admite claves `null`, así que la petición acaba en un `500`. En [Validaciones](spring-validaciones-api.md) verás cómo rechazar estas peticiones con un `400`._

> **❓ Ejercicio 1:** _Compila y ejecuta el proyecto desde el IDE. Utilizando [Postman](https://www.postman.com/) u otra aplicación para hacer peticiones HTTP, prueba el API llamando a `http://localhost:8080/api/counters*` con el método, path y cuerpo correctos._

> **❓ Ejercicio 2:** _Crea un nuevo endpoint/recurso para que se pueda eliminar un contador dado utilizando la anotacion `@DeleteMapping`._

> **❓ Ejercicio 3:** _Spring atiende cada petición en un hilo distinto, por eso el `Map` es un `ConcurrentHashMap` (un `HashMap` se puede corromper con escrituras simultáneas). Aun así, ¿qué problema de concurrencia sigue teniendo `increment` si llegan dos incrementos a la vez? ¿Cómo lo arreglarías? (pista: `computeIfPresent`)_