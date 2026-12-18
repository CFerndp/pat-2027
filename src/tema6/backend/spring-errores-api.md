# Backend

## Spring

### Errores

#### API

Las respuestas JSON de error se pueden definir localmente dentro de cada `RestController` o bien desde un manejador global de excepciones no capturadas (anotado con `@ControllerAdvice`). Vamos a personalizar las respuestas de error del API de contadores para los siguientes casos de error:

- Se proporcionan datos incorrectos para crear un contador.
- Se intenta crear un contador que ya existe.
- Se intenta usar un contador que no existe.

Para ello, sobre el proyecto MVC realiza los siguientes cambios:

1. Añade esta excepción para el primer caso de error:

   ```java
   public class InvalidCounterException extends RuntimeException {
     private List<FieldError> errors;
     public InvalidCounterException(BindingResult result) {
       this.errors = result.getFieldErrors();
     }
     public List<FieldError> getErrors() {
       return errors;
     }
   }
   ```

1. Añade este record al modelo para personalizar la respuesta JSON de error:
   
   ```java
   public record FieldErrorDto(String error, String field, Object rejectedValue) { }
   ```

1. Añade esta función dentro de `CounterRestController` para controlar localmente los errores de tipo `InvalidCounterException`:

   ```java
   @ExceptionHandler(InvalidCounterException.class)
   @ResponseStatus(HttpStatus.BAD_REQUEST)
   public List<FieldErrorDto> invalidCounter(InvalidCounterException ex) {
     return ex.getErrors().stream().map(error -> new FieldErrorDto(
         error.getDefaultMessage(), error.getField(), error.getRejectedValue()
       )).toList();
   }
   ```

1. Añade esta clase para controlar globalmente todos los errores de tipo `ResponseStatusException`. La propia excepción ya trae el cuerpo de error en formato [`ProblemDetail`](#problemdetail) (`ex.getBody()`), con su código de estado:

   ```java
   @ControllerAdvice
   public class GlobalExceptionHandler {
     @ResponseBody
     @ExceptionHandler(ResponseStatusException.class)
     public ProblemDetail handleStatusException(ResponseStatusException ex) {
       return ex.getBody();
     }
   }
   ```

   Por ejemplo, un contador que no existe responde `404` con `Content-Type: application/problem+json` y el cuerpo `{"status":404,"title":"Not Found"}`.

> **❓ Ejercicio 1:** _Modifica el código de la función `create` de `CounterRestController` para que, en caso de que la validación falle, lance la excepción `InvalidCounterException(bindingResult)`._

> **❓ Ejercicio 2:** _Modifica el código de la función `create` de `CounterRestController` para que, en caso de que el contador ya exista, lance la excepción `ResponseStatusException(HttpStatus.CONFLICT)`._

> **❓ Ejercicio 3:** _Modifica el código de las funciones `counter` e `increment` de `CounterRestController` para que, en caso de que no exista el contador, lancen la excepción `ResponseStatusException(HttpStatus.NOT_FOUND)`._



#### ProblemDetail

> **💡 Concepto:** Cada API inventando su propio formato de error obliga a los clientes a tratar cada caso por separado. El estándar [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html) define un formato JSON común para los errores (`Content-Type: application/problem+json`) con los campos `type`, `title`, `status`, `detail` e `instance`, que se pueden ampliar con campos propios.

Spring implementa ese estándar con la clase `ProblemDetail`. Por ejemplo, el manejador del primer caso de error quedaría así:

```java
@ExceptionHandler(InvalidCounterException.class)
public ProblemDetail invalidCounter(InvalidCounterException ex) {
  ProblemDetail problem = ProblemDetail.forStatusAndDetail(
    HttpStatus.BAD_REQUEST, "Hay campos incorrectos en el contador");
  problem.setTitle("Contador incorrecto");
  problem.setProperty("errors", ex.getErrors().stream().map(error ->
    new FieldErrorDto(error.getDefaultMessage(), error.getField(), error.getRejectedValue())
  ).toList());
  return problem;
}
```

Y su respuesta a `POST /api/counters` con `{"name": "", "total": 0}` (`Content-Type: application/problem+json`):

```json
{
  "detail": "Hay campos incorrectos en el contador",
  "status": 400,
  "title": "Contador incorrecto",
  "errors": [ { "error": "must not be blank", "field": "name", "rejectedValue": "" } ]
}
```

Los campos que no se rellenan no se envían: `type` vale por defecto `about:blank` (el error no tiene una página que lo documente) y se omite, igual que `instance`.

Los errores que genera el propio Spring MVC (una URL que no existe, un método no soportado...) se pueden devolver en el mismo formato con esta propiedad:

```properties
spring.mvc.problemdetails.enabled=true
```

Con ella, `PUT /api/counters` responde `405` con `{"detail":"Method 'PUT' is not supported.","status":405,"title":"Method Not Allowed"}`, y una URL inexistente `404` con `{"detail":"No static resource api/nope.","status":404,"title":"Not Found"}`, en lugar del JSON propio de Spring Boot (`timestamp`, `status`, `error`, `path`).

> 🔍 **Nota:** _Esa propiedad afecta a toda la aplicación: las URL inexistentes también devuelven JSON al navegador, en lugar de la [página de error SSR](spring-errores-ssr.md) `error/404.html`. Por eso el proyecto MVC, que tiene las dos partes, no la activa._

> **🧠 Autoevaluación:** ¿Qué ventaja tiene devolver los errores en formato ProblemDetail?
> - [x] Cualquier cliente sabe dónde buscar el código, el título y el detalle del error, sea cual sea el API.
> - [ ] Las respuestas de error ocupan menos.
> - [ ] Evita que se produzcan errores en el servidor.

> **❓ Ejercicio 4:** _Cambia `invalidCounter` para que devuelva `ProblemDetail`. Comprueba con Postman que el `Content-Type` de todas las respuestas de error del API de contadores (`400`, `404` y `409`) es `application/problem+json`. Después, activa `spring.mvc.problemdetails.enabled=true` y compara la respuesta a `PUT /api/counters` (`405`) y a una URL inexistente con y sin la propiedad._
