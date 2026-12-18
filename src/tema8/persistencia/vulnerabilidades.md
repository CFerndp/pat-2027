# Persistencia
## Vulnerabilidades

Una de las vulnerabilidades típicas en BD relacionales es [SQL Injection](https://es.wikipedia.org/wiki/Inyecci%C3%B3n_SQL). Ocurre cuando un usuario malicioso introduce, en algún lugar del interfaz de la aplicación, un trozo de SQL que el programa acaba utilizando para llamar a la BD. 

Las librerías que implementan JPA no están expuestas, ya que son ellas las que generan el SQL final, y escapan automáticamente los parámetros que se les pasa. Pero hay situaciones[^1] en las que es necesario codificar específicamente las SQL que se envían a la BD desde el programa. A continuación, exploramos esta vulnerabilidad utilizando directamente el cliente JDBC[^2] de forma correcta e incorrecta.

```java
@DataJpaTest class JdbcTemplateTest {
  @Autowired JdbcTemplate jdbc;
  String maliciousUserCredentials = "'credenciales incorrectas' OR ID = 1";

  @Test void vulnerableCodeSqlInjectionTest() {
    // Given ...
    String sql = "SELECT * FROM USERS WHERE CREDENTIALS = " + maliciousUserCredentials;
    // When ...
    Map<String, Object> authenticatedUser = jdbc.queryForMap(sql);
    // Then ...
    assertNotNull(authenticatedUser);
    assertEquals(1L, authenticatedUser.get("ID"));
  }

  @Test void protectedCodeSqlInjectionTest() {
    // Given ...
    String parameterizedSql = "SELECT * FROM USERS WHERE CREDENTIALS = ?";
    EmptyResultDataAccessException userNotFoundError = null;
    Map<String, Object> authenticatedUser = null;
    // When ...
    try {
      authenticatedUser = jdbc.queryForMap(parameterizedSql, maliciousUserCredentials);
    } catch (EmptyResultDataAccessException e) { userNotFoundError = e; }
    // Then ...
    assertNull(authenticatedUser);
    assertNotNull(userNotFoundError);
  }
}
```

> **❓ Pregunta:** _¿Cómo se te ocurriría explotar la vulnerabilidad SQL Injection? ¿Qué tiene en común con la [HTML Injection](../../tema3/html/vulnerabilidades.md), que verás en el tema de HTML?_

> **🧠 Autoevaluación:** ¿Cuál es la forma correcta de incluir un dato del usuario en una SQL?
> - [ ] Concatenándolo a la SQL después de quitarle las comillas.
> - [ ] Validándolo solo en el navegador.
> - [x] Pasándolo como parámetro (`?`) de una consulta parametrizada.

[^1]: Por ejemplo, cuando la BD ya existe de antes, y tiene un modelo de datos difícil de representar con entidades. O cuando hay que usar SQLs específicas para optimizar el rendimiento.

[^2]: `JdbcTemplate` es el cliente que facilita Spring Data.