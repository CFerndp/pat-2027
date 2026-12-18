# Tests

## Herramientas

### Para integración

Los tests de integración se realizan sobre varios componentes y, por tanto, son más lentos y está menos acotado el problema detectado por ellos. Pero a veces, es difícil aislar el código a testear unitariamente[^1] o, simplemente, interesa probar el comportamiento conjunto.

En el caso de Spring Boot, la [dependencia](../../tema6/backend/maven.md) [`spring-boot-starter-webmvc-test`](https://docs.spring.io/spring-boot/reference/testing/index.html) nos incluye varias librerías que nos facilitan la creación de tests unitarios y de integración. Por ejemplo, `@WebMvcTest` y `MockMvc` nos permiten probar los componentes que implementan un endpoint REST sin necesidad de levantar el servidor:

```java
@WebMvcTest(CounterRestController.class)
@Import(SecurityConfig.class)
class CounterRestControllerIntegrationTest {
  @Autowired private MockMvc mockMvc;

  @Test @WithMockUser(roles = "ADMIN")
  void createCounterOkTest() throws Exception {
    // Given ...
    String counter = "{\"name\":\"visits\",\"total\":0}";
    // When ...
    this.mockMvc
        .perform(MockMvcRequestBuilders.post("/api/counters")
           .contentType(MediaType.APPLICATION_JSON)
           .content(counter))
    // Then ...
        .andExpect(MockMvcResultMatchers.status().isCreated())
        .andExpect(MockMvcResultMatchers.content().string(counter));
  }
}
```

Como el API está protegido con [Spring Security](../../tema6/backend/spring-seguridad-autorizacion.md), `@Import(SecurityConfig.class)` carga nuestra configuración de seguridad (`@WebMvcTest` solo carga la capa web), y `@WithMockUser(roles = "ADMIN")` ejecuta el test como si hubiera un usuario autenticado con ese rol, sin necesidad de hacer login ni de enviar un token.

> 🔍 **Nota:** _Desde Spring Framework 6.2 existe también `MockMvcTester`, una variante de `MockMvc` que comprueba la respuesta con aserciones de [AssertJ](https://assertj.github.io/doc/) (`assertThat(mockMvc.post().uri("/api/counters")...).hasStatus(HttpStatus.CREATED)`), sin `perform` ni `andExpect`. Para sustituir un componente por un "mock"[^1] dentro del contexto de Spring se usa `@MockitoBean` (la antigua `@MockBean` ya no existe en Spring Boot 4)._

> **❓ Ejercicio:** _Añade la clase anterior a los tests del proyecto MVC, e implementa un test que verifique la respuesta cuando la petición de crear contador es incorrecta. Ejecuta los tests con informe de cobertura: botón derecho sobre la clase `CounterRestControllerIntegrationTest` `➜` "Run with Coverage"._

[^1]: Para ello, se suelen utilizar "mocks" que reemplazan a los componentes de los que depende el código a probar con versiones simples que devuelven resultados controlados por el propio test. Una librería que ayuda a crear dichos "mocks" es [Mockito](https://site.mockito.org/).