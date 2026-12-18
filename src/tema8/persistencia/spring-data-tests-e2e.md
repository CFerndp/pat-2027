# Persistencia
## Spring Data
### Tests
#### E2E

Para probar todas las capas de la aplicación levantando el servidor y configurando también una BD en memoria, se utilizan la siguientes anotaciones:

```java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureRestTestClient
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
class CounterControllerTest {
  @Autowired RestTestClient client;

  @Test void nonExistingCounterTest() {
    // When ...
    client.get().uri("/api/counters/does-not-exist")
      .headers(headers -> headers.setBasicAuth("admin@e.m", "admin"))
      .exchange()
    // Then ...
      .expectStatus().isNotFound();
  }
}
```

- `RANDOM_PORT` arranca el servidor en un puerto libre, y `@AutoConfigureRestTestClient` prepara un `RestTestClient` que apunta a él (como en los [tests E2E del API](../../tema7/tests/herramientas-e2e-api.md)).
- `@AutoConfigureTestDatabase` sustituye la BD del fichero `dbdata` por una BD en memoria nueva, que se rellena con `data.sql` al arrancar. Así los tests no dependen de los datos que haya en tu BD de desarrollo ni los modifican.
