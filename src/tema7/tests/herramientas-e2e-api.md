# Tests

## Herramientas

### Para E2E

#### API

Para interfaces REST, existen herramientas gráficas como Postman que permiten probar manual y [automáticamente](https://medium.com/better-practices/from-manual-to-automated-testing-the-roadblocks-and-the-journey-6333dfacc5ae). Spring Boot también facilita hacer tests E2E levantando automáticamente el servidor. Como el API está protegido con [JWT](../../tema6/backend/spring-seguridad-autenticacion.md), el test hace primero login para obtener un token:

> 🔍 **Nota:** _`RestTestClient` (de Spring Framework 7) sustituye a `TestRestTemplate`, que está basado en el antiguo `RestTemplate`. Viene incluido en la dependencia `spring-boot-starter-webmvc-test` del proyecto._

```java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureRestTestClient
class CounterRestControllerE2ETest {
  @Autowired RestTestClient client;
  String token;

  @BeforeEach void login() {
    token = client.post().uri("/api/login")
      .contentType(MediaType.APPLICATION_JSON)
      .body(new LoginController.Credentials("admin", "password"))
      .exchange()
      .expectStatus().isOk()
      .expectBody(LoginController.Token.class)
      .returnResult().getResponseBody().token();
  }

  @Test void existingCounterTest() {
    // Given ...
    String counter = "{\"name\":\"visits\",\"total\":0}";
    client.post().uri("/api/counters")
      .headers(headers -> headers.setBearerAuth(token))
      .contentType(MediaType.APPLICATION_JSON)
      .body(counter)
      .exchange();
    // When ...
    client.get().uri("/api/counters/visits")
      .headers(headers -> headers.setBearerAuth(token))
      .exchange()
    // Then ...
      .expectStatus().isOk()
      .expectBody().json(counter);
  }
}
```

- `RANDOM_PORT` arranca el servidor en un puerto libre cualquiera, así el test no choca con la aplicación si ya la tienes arrancada en el 8080.
- `@AutoConfigureRestTestClient` prepara un `RestTestClient` que ya apunta a ese puerto, por eso las URL son relativas (`/api/counters`).
- `RestTestClient` hace la petición (`exchange()`) y comprueba la respuesta encadenando expectativas: `expectStatus()` para el código y `expectBody()` para el contenido.

> **❓ Ejercicio:** _Añade la clase anterior a los tests del proyecto MVC, e implementa un test que verifique la respuesta cuando se intenta recuperar un contador no existente, y otro que la verifique cuando no se envía token. Vuelve a ejecutar los tests con informe de cobertura para ver si ha aumentado._
