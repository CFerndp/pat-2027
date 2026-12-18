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

1. Añade esta clase para controlar globalmente todos los errores de tipo `ResponseStatusException`:

   ```java
   @ControllerAdvice
   public class GlobalExceptionHandler {
     @ResponseBody
     @ExceptionHandler(ResponseStatusException.class)
     public ResponseEntity handleStatusException(ResponseStatusException ex) {
       return new ResponseEntity<>(ex.getStatusCode());
     }
   }
   ```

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

Y su respuesta:

```json
{
  "title": "Contador incorrecto",
  "status": 400,
  "detail": "Hay campos incorrectos en el contador",
  "errors": [ { "error": "must not be blank", "field": "name", "rejectedValue": "" } ]
}
```

> **🧠 Autoevaluación:** ¿Qué ventaja tiene devolver los errores en formato ProblemDetail?
> - [x] Cualquier cliente sabe dónde buscar el código, el título y el detalle del error, sea cual sea el API.
> - [ ] Las respuestas de error ocupan menos.
> - [ ] Evita que se produzcan errores en el servidor.

> **❓ Ejercicio 4:** _Cambia `invalidCounter` y `GlobalExceptionHandler` para que devuelvan `ProblemDetail` (en el segundo, `ResponseStatusException` ya tiene uno: `ex.getBody()`). Comprueba con Postman que el `Content-Type` de las respuestas de error es `application/problem+json`._
