# Backend

## Spring

### Cliente HTTP

> **💡 Concepto:** Un backend también hace de **cliente** de otros sistemas: llama a sus API REST para completar su propia lógica. Por ejemplo, llamar al API de un proveedor para hacer un pedido automáticamente cuando detecta que el stock está bajo. Como cualquier llamada por red, puede tardar o fallar, así que siempre hay que fijar **timeouts** y tratar las **respuestas de error**.

Spring incluye para ello el cliente HTTP `RestClient`[^1]. Se añade con esta dependencia (ver [Maven](maven.md)):

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-restclient</artifactId>
</dependency>
```

Spring Boot crea un `RestClient.Builder` ya configurado (conversión JSON, timeouts...). Lo habitual es construir con él un `RestClient` e inyectarlo donde se necesite:

```java
@Configuration
public class HttpClientConfig {
  @Bean
  public RestClient httpClient(RestClient.Builder builder) {
    return builder.build();
  }
}
```

Una llamada se escribe encadenando el método, la URL, las cabeceras y el cuerpo, y termina con `retrieve()` y el tipo de la respuesta:

```java
ResponseDto response = httpClient.post()        // o get(), put(), patch(), delete()
    .uri("https://...url...")
    .header("X-Custom-Header", "value")
    .contentType(MediaType.APPLICATION_JSON)
    .body(new RequestDto())                    // se convierte a JSON
    .retrieve()
    .body(ResponseDto.class);                  // el JSON de la respuesta se convierte a ResponseDto
```

#### Errores

Si la respuesta es `4xx` o `5xx`, `retrieve()` lanza una excepción: `HttpClientErrorException` (`4xx`) o `HttpServerErrorException` (`5xx`), las dos hijas de `RestClientResponseException`. Si el servidor no responde a tiempo o no se puede conectar, lanza `ResourceAccessException`:

```java
try {
  XkcdDto xkcd = httpClient.get().uri("https://xkcd.com/info.0.json").retrieve().body(XkcdDto.class);
} catch (RestClientResponseException e) {
  logger.error("Error {} en la respuesta del API", e.getStatusCode());
} catch (Exception e) {
  logger.error("Error inesperado en la llamada del API", e);
}
```

También se puede decidir qué hacer con ciertos códigos con `onStatus`, sin capturar la excepción genérica:

```java
XkcdDto xkcd = httpClient.get().uri("https://xkcd.com/{num}/info.0.json", num)
    .retrieve()
    .onStatus(status -> status.value() == 404, (request, response) -> {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No existe el cómic " + num);
    })
    .body(XkcdDto.class);
```

#### Timeouts

Los timeouts del `RestClient.Builder` de Spring Boot se configuran con propiedades:

```properties
# Tiempo máximo para establecer la conexión
spring.http.clients.connect-timeout=5s
# Tiempo máximo esperando la respuesta
spring.http.clients.read-timeout=5s
```

> ⚠️ **Importante**: _Estas propiedades solo se aplican a los clientes creados con el `RestClient.Builder` que inyecta Spring. Un cliente creado a mano con `RestClient.create()` no las usa: si el otro servidor no responde, el hilo se queda esperando hasta que la conexión se corte._

#### Cliente declarativo

En lugar de escribir cada llamada, se puede declarar una interfaz con anotaciones `@HttpExchange` (muy parecidas a las de un `@RestController`), y Spring genera su implementación:

```java
@HttpExchange
public interface XkcdClient {
  @GetExchange("/info.0.json")
  XkcdDto latest();

  @GetExchange("/{num}/info.0.json")
  XkcdDto comic(@PathVariable int num);
}
```

Se registra en una clase de configuración, dentro de un grupo cuya URL base se lee de las propiedades:

```java
@Configuration
@ImportHttpServices(group = "xkcd", types = XkcdClient.class)
public class HttpClientConfig { ... }
```

```properties
spring.http.serviceclient.xkcd.base-url=https://xkcd.com
```

A partir de ahí, `XkcdClient` se inyecta como cualquier otro bean y se usa con `xkcdClient.latest()`. Los errores se tratan igual que con `RestClient`: por ejemplo, un `404` lanza `HttpClientErrorException.NotFound`.

> **❓ Ejercicio 1:** _Crea una tarea nueva en la clase `ScheduledTasks` que se ejecute una vez cada 5 minutos para imprimir en el log de la aplicación el último comic de XKCD llamando a su [API](https://xkcd.com/info.0.json) con `RestClient`, sólo si éste ha cambiado._

> **🧠 Autoevaluación:** El API del proveedor deja de responder (acepta la conexión pero nunca contesta). ¿Qué le pasa a una llamada hecha con el `RestClient` construido con el `RestClient.Builder` de Spring Boot y `spring.http.clients.read-timeout=5s`?
> - [ ] Se queda esperando indefinidamente.
> - [x] A los 5 segundos lanza una `ResourceAccessException`, que hay que capturar.
> - [ ] Devuelve `null` como cuerpo de la respuesta.

> **❓ Ejercicio 2:** _Cambia la tarea anterior para que use el cliente declarativo `XkcdClient`. Añade un método que obtenga un cómic por su número y comprueba qué excepción se lanza al pedir uno que no existe (por ejemplo, el `999999`)._

[^1]: Las versiones anteriores de Spring usaban `RestTemplate`, que está obsoleto (_deprecated_) desde Spring Framework 7.1. Lo verás en muchos ejemplos de Internet, pero en código nuevo usa `RestClient`.
