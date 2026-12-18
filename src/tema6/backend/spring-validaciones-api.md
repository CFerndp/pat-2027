# Backend

## Spring

### Validaciones

#### API

> **💡 Concepto:** Un API no puede fiarse de lo que le llega: cualquiera puede enviarle un JSON a mano, sin pasar por el frontend. Por eso valida cada petición **antes** de ejecutar la lógica. Las reglas de formato forman parte del contrato del API, así que se escriben en el **[DTO de entrada](dto.md)**, junto a los campos a los que se aplican.

No todas las comprobaciones son iguales ni van en el mismo sitio:

| Tipo de regla | Ejemplo | Dónde va | Si falla |
|---------------|---------|----------|----------|
| **Formato** | El nombre no está vacío y tiene como mucho 20 caracteres. | Anotaciones en el **DTO de entrada**. | `400 Bad Request` |
| **Negocio** | No existe ya un contador con ese nombre. | En la **lógica** (controlador o servicio), porque necesita consultar datos. | `409 Conflict`, `404 Not Found`... |
| **Permisos** | Solo un administrador puede borrar contadores. | En la [seguridad](spring-seguridad-autorizacion.md). | `401` o `403` |

Las reglas de formato se comprueban sin consultar nada más que el propio dato. Por eso pueden declararse con anotaciones y Spring las aplica solo.

##### Anotar el DTO de entrada

Estas son las anotaciones de [Bean Validation](https://jakarta.ee/specifications/bean-validation/) más usadas:

| Anotación | Comprueba que el valor... |
|-----------|---------------------------|
| `@NotNull` | No es `null`. |
| `@NotBlank` | Es un texto con al menos un carácter que no sea un espacio. |
| `@Size(min, max)` | Tiene una longitud (texto) o un número de elementos (lista) entre esos límites. |
| `@Pattern(regexp)` | Cumple una expresión regular. |
| `@Email` | Tiene formato de email. |
| `@Positive`, `@PositiveOrZero`, `@Min`, `@Max` | Es un número dentro de ese rango. |
| `@Past`, `@Future` | Es una fecha anterior o posterior a la actual. |

Con ellas, los DTO del [API `/api/v2`](spring-dto.md) quedarían así:

```java
public record CreateCounterRequest(
  @NotBlank @Size(max = 20)
  @Pattern(regexp = "[a-z0-9-]+", message = "solo minúsculas, números y guiones")
  String name,

  @NotNull @PositiveOrZero
  Long total
) { }
```

```java
public record IncrementRequest(@NotNull @Positive @Max(1000) Long increment) { }
```

Fíjate en que cada caso de uso tiene sus propias reglas. Al crear, el nombre es obligatorio; al incrementar ni siquiera se envía, porque va en la URL. Si las validaciones estuvieran en el modelo interno `Counter`, no se podrían distinguir los casos. Es una razón más para tener un DTO por caso de uso.

> 🔍 **Nota:** _Las anotaciones van en el DTO de **entrada**. El DTO de salida lo construye el propio servidor, así que no hay nada que validar en él._

##### Activar la validación en el controlador

Las anotaciones no hacen nada por sí solas: hay que pedir a Spring que valide el objeto con `@Valid` en el parámetro:

```java
@PostMapping("/api/v2/counters")
@ResponseStatus(HttpStatus.CREATED)
public CounterResponse create(@Valid @RequestBody CreateCounterRequest request) {
  if (counters.containsKey(request.name()))                      // regla de negocio
    throw new ResponseStatusException(HttpStatus.CONFLICT);
  Counter counter = new Counter(request.name(), request.total(), "anonymous", Instant.now());
  counters.put(counter.name(), counter);
  return CounterResponse.from(counter);
}
```

Si alguna validación falla, Spring **no llega a ejecutar el método** y responde `400 Bad Request`. Dentro del método ya puedes dar por hecho que el formato es correcto, y solo quedan las reglas de negocio.

> **❓ Ejercicio:** _En el API REST de contadores comprueba qué ocurre cuando se crea uno sin nombre ni valor inicial. Corrige el comportamiento utilizando las anotaciones `@Valid`, `@NotBlank` y `@NotNull`._

##### Decirle al cliente qué ha fallado

Por defecto, la respuesta del `400` no indica qué campo está mal:

```json
{"timestamp": "2026-12-18T10:59:40.791Z", "status": 400, "error": "Bad Request", "path": "/api/v2/counters"}
```

Cuando falla la validación de un `@RequestBody`, Spring lanza la excepción `MethodArgumentNotValidException`. Puedes capturarla en el [manejador global de errores](spring-errores-api.md) y devolver un [ProblemDetail](spring-errores-api.md#problemdetail) con la lista de campos incorrectos. Así sirve para todos los DTO del API:

```java
@ControllerAdvice
public class GlobalExceptionHandler {
  @ResponseBody
  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ProblemDetail handleInvalidBody(MethodArgumentNotValidException ex) {
    ProblemDetail problem = ProblemDetail.forStatusAndDetail(
      HttpStatus.BAD_REQUEST, "Hay campos incorrectos en la petición");
    problem.setTitle("Petición incorrecta");
    problem.setProperty("errors", ex.getBindingResult().getFieldErrors().stream().map(error ->
      new FieldErrorDto(error.getDefaultMessage(), error.getField(), error.getRejectedValue())
    ).toList());
    return problem;
  }
}
```

Ahora, al enviar `{"name": "Visits!", "total": -1}`, el cliente recibe:

```json
{
  "title": "Petición incorrecta",
  "status": 400,
  "detail": "Hay campos incorrectos en la petición",
  "errors": [
    { "error": "solo minúsculas, números y guiones", "field": "name", "rejectedValue": "Visits!" },
    { "error": "must be greater than or equal to 0", "field": "total", "rejectedValue": -1 }
  ]
}
```

La respuesta de error también es un DTO (`FieldErrorDto`), con su propio contrato. El frontend puede usar `field` para marcar en rojo el campo correspondiente del formulario.

> 🔍 **Nota:** _El mensaje por defecto depende del idioma de la petición (cabecera `Accept-Language`): con `es` sería "debe ser mayor que o igual a 0". El atributo `message` de cada anotación permite fijar uno propio, como en `@Pattern`._

##### Parámetros de la URL

Los `@PathVariable` y `@RequestParam` también se pueden validar, anotándolos directamente y sin necesidad de `@Valid`:

```java
@GetMapping("/api/v2/counters/{name}")
public CounterResponse read(@PathVariable @Size(max = 20) String name) { ... }
```

Si no se cumple, Spring también responde `400`, en este caso con la excepción `HandlerMethodValidationException`.

> **🧠 Autoevaluación:** Un cliente intenta crear el contador `visits`, que ya existe. ¿Dónde se detecta y qué código devuelve el API?
> - [ ] En el DTO, con una anotación, devolviendo `400`.
> - [x] En la lógica, consultando los contadores existentes, devolviendo `409`.
> - [ ] En la seguridad, devolviendo `403`.
>
> _El formato del nombre es correcto, así que pasa la validación del DTO. Saber si ya existe requiere consultar los datos: es una regla de negocio._

> **🧠 Autoevaluación:** El frontend ya comprueba con HTML y JavaScript que el nombre no esté vacío. ¿Hace falta validarlo también en el DTO?
> - [ ] No, sería duplicar código.
> - [x] Sí: cualquiera puede llamar al API directamente, sin pasar por el frontend.
> - [ ] Solo si el API es público.
>
> _Las validaciones del frontend mejoran la experiencia de uso, pero no protegen nada. La única validación en la que se puede confiar es la del servidor._

> **🧠 Autoevaluación:** Se olvida poner `@Valid` en el parámetro `@RequestBody CreateCounterRequest request`. ¿Qué ocurre al enviar `{"name": ""}`?
> - [ ] Spring responde `400`, porque el DTO tiene `@NotBlank`.
> - [x] El método se ejecuta con el nombre vacío y `total` a `null`, porque nadie ha pedido validar.
> - [ ] La aplicación no arranca.

> **❓ Ejercicio 2:** _Añade las validaciones anteriores a `CreateCounterRequest` e `IncrementRequest` del API `/api/v2`, y el manejador de `MethodArgumentNotValidException` a `GlobalExceptionHandler`. Prueba con Postman: un nombre con mayúsculas, un `total` negativo, un cuerpo vacío `{}` y un incremento de `5000`. ¿Qué devuelve cada caso? ¿Y si envías `"total": "abc"`?_

> **❓ Ejercicio 3:** _Diseña el DTO de entrada `UserRegistration(email, name, password)` del [patrón DTO](dto.md) con sus validaciones: email con formato válido, nombre obligatorio de como mucho 50 caracteres, y contraseña de al menos 12 caracteres. ¿Qué regla del registro no puede expresarse con anotaciones? ¿Dónde la comprobarías y qué código HTTP devolverías?_
