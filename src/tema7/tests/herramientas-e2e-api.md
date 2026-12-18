# Tests

## Herramientas

### Para E2E

#### API

Para interfaces REST, existen herramientas gráficas como Postman que permiten probar manual y [automáticamente](https://medium.com/better-practices/from-manual-to-automated-testing-the-roadblocks-and-the-journey-6333dfacc5ae). Spring Boot también facilita hacer tests E2E levantando automáticamente el servidor. Como el API está protegido con [JWT](../../tema6/backend/spring-seguridad-autenticacion.md), el test hace primero login para obtener un token:

> 🔍 **Nota:** _Desde Spring Boot 4, `TestRestTemplate` está en un módulo aparte. Añade al `pom.xml` las dependencias `spring-boot-restclient` y `spring-boot-resttestclient` (grupo `org.springframework.boot`) con `<scope>test</scope>`._

```java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.DEFINED_PORT)
class CounterRestControllerE2ETest {
  private final TestRestTemplate restTemplate = new TestRestTemplate();
  private final HttpHeaders headers = new HttpHeaders();

  @BeforeEach public void login() {
    LoginController.Token token = restTemplate.postForObject(
      "http://localhost:8080/api/login",
      new LoginController.Credentials("admin", "password"),
      LoginController.Token.class);
    headers.setBearerAuth(token.token());
    headers.setContentType(MediaType.APPLICATION_JSON);
  }

  @Test public void existingCounterTest() {
    // Given ...
    String counter = "{\"name\":\"visits\",\"total\":0}";
    restTemplate.exchange(
      "http://localhost:8080/api/counters", HttpMethod.POST,
      new HttpEntity<>(counter, headers), String.class);
    // When ...
    ResponseEntity<String> response = restTemplate.exchange(
      "http://localhost:8080/api/counters/visits",
      HttpMethod.GET, new HttpEntity<>(headers), String.class);
    // Then ...
    Assertions.assertEquals(HttpStatus.OK, response.getStatusCode());
    Assertions.assertEquals(counter, response.getBody());
  }
}
```

> **❓ Ejercicio:** _Añade la clase anterior a los tests del proyecto MVC, e implementa un test que verifique la respuesta cuando se intenta recuperar un contador no existente, y otro que la verifique cuando no se envía token. Vuelve a ejecutar los tests con informe de cobertura para ver si ha aumentado._
