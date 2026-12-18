# Backend

## Spring

### OpenAPI

> **💡 Concepto:** [OpenAPI](https://www.openapis.org/) es un formato estándar (JSON o YAML) para describir un API REST: sus recursos, métodos, parámetros, [DTO](dto.md) y códigos de respuesta. Es el **contrato** del API escrito de forma que lo entienden tanto las personas como las máquinas: a partir de él se generan documentación interactiva, clientes y tests.

La librería [springdoc](https://springdoc.org/) genera la descripción OpenAPI a partir del propio código de los controladores, y la publica junto con una web interactiva (Swagger UI) para probar el API.

1. Añade esta dependencia al proyecto MVC. Lleva `<version>` porque Spring Boot no la gestiona (ver [Maven](maven.md)):

   ```xml
   <dependency>
     <groupId>org.springdoc</groupId>
     <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
     <version>3.3.0</version>
   </dependency>
   ```

1. Arranca la aplicación y abre:
   - [`/v3/api-docs`](http://localhost:8080/v3/api-docs): la descripción OpenAPI en JSON.
   - [`/swagger-ui.html`](http://localhost:8080/swagger-ui.html): la documentación interactiva (redirige a `/swagger-ui/index.html`).

1. La descripción se puede completar con anotaciones en los endpoints:

   ```java
   @Operation(summary = "Devuelve el contador indicado")
   @ApiResponse(responseCode = "200", description = "El contador existe")
   @ApiResponse(responseCode = "404", description = "El contador no existe")
   @GetMapping("/api/counters/{name}")
   public CounterDto counter(@PathVariable String name) { ... }
   ```

> 🔍 **Nota:** _Si tienes configurada la [autenticación con JWT](spring-seguridad-autenticacion.md), añade esta clase para que Swagger UI muestre el botón "Authorize", donde pegar un token obtenido con `/api/login`:_
> ```java
> @Configuration
> @SecurityScheme(name = "jwt", type = SecuritySchemeType.HTTP, scheme = "bearer", bearerFormat = "JWT")
> @OpenAPIDefinition(security = @SecurityRequirement(name = "jwt"))
> public class OpenApiConfig { }
> ```

> **🧠 Autoevaluación:** Un equipo de frontend necesita empezar a programar contra tu API antes de que esté terminada. ¿Qué les deberías pasar?
> - [x] La descripción OpenAPI del API.
> - [ ] El código fuente de los controladores.
> - [ ] Acceso a la base de datos.
>
> _El contrato les basta para saber qué enviar y qué recibir, e incluso para generar un servidor simulado. No necesitan conocer la implementación._

> **🧠 Autoevaluación:** Si un endpoint recibe y devuelve entidades en lugar de DTO, ¿qué ocurre con la descripción OpenAPI generada?
> - [ ] Nada: springdoc oculta los campos internos.
> - [ ] springdoc no es capaz de generarla.
> - [x] Los campos de la entidad (salvo los que se oculten expresamente, por ejemplo con `@JsonIgnore`) pasan a formar parte del contrato publicado.

> **❓ Ejercicio 1:** _Añade springdoc al proyecto MVC y prueba desde Swagger UI a crear, leer e incrementar un contador. ¿Qué códigos de respuesta aparecen documentados para cada endpoint?_

> **❓ Ejercicio 2:** _Documenta con `@Operation` y `@ApiResponse` los endpoints del API de contadores, incluyendo los códigos de error que implementaste en el apartado de [errores](spring-errores-api.md). Comprueba el resultado en Swagger UI._
