# Persistencia
## Spring Data
### Tests
#### Integración

Para probar sólo las entidades y sus repositorios, se utiliza la anotación `@DataJpaTest` que automáticamente configura una BD en memoria cuyos datos se resetean en cada test.

```java
@DataJpaTest class OperationRepositoryTest {
  @Autowired OperationRepository operationRepository;

  @Test void jpaTest() {
    // Given ...
    User user = new User();
    user.id = 1L;
    Counter counter = new Counter();
    counter.id = 200L;
    Operation operation = new Operation();
    operation.type = "creación";
    operation.date = Timestamp.from(Instant.now());
    operation.counter = counter;
    operation.user = user;
    // When ...
    DataIntegrityViolationException error = null;
    try { 
      operationRepository.save(operation); 
    } catch (DataIntegrityViolationException e) { error = e; }
    // Then ...
    assertNotNull(error);
  }
}
```

> **❓ Pregunta:** _Teniendo en cuenta el modelo de datos de contadores, ¿qué característica está probando el test anterior?_