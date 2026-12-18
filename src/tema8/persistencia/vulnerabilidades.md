# Persistencia
## Vulnerabilidades

Una de las vulnerabilidades típicas en BD relacionales es [SQL Injection](https://es.wikipedia.org/wiki/Inyecci%C3%B3n_SQL). Ocurre cuando un usuario malicioso introduce, en algún lugar del interfaz de la aplicación, un trozo de SQL que el programa acaba utilizando para llamar a la BD. 

Las librerías que implementan JPA protegen de ella **siempre que los datos se pasen como parámetros**: cuando generan el SQL a partir de un repositorio (`findByName`) o de una consulta con parámetros (`:name`), envían los valores por separado y la BD nunca los interpreta como SQL. Pero si se construye una consulta JPQL concatenando texto (`"SELECT c FROM Counter c WHERE c.name = '" + name + "'"`), la aplicación es igual de vulnerable que con SQL. Además, hay situaciones[^1] en las que es necesario codificar específicamente las SQL que se envían a la BD desde el programa. A continuación, exploramos esta vulnerabilidad utilizando directamente el cliente JDBC[^2] de forma correcta e incorrecta.

```java
@DataJpaTest class JdbcTemplateTest {
  @Autowired JdbcTemplate jdbc;
  String maliciousUserCredentials = "'wrong credentials' OR ID = 1";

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
    // When ... Then ...
    assertThrows(EmptyResultDataAccessException.class,
        () -> jdbc.queryForMap(parameterizedSql, maliciousUserCredentials));
  }
}
```

> 🔍 **Nota:** _`assertThrows(ExpectedException.class, () -> ...)` hace que el test falle si el código del segundo parámetro **no** lanza esa excepción. Es la forma de JUnit de comprobar errores esperados, sin `try/catch`._

> **❓ Pregunta:** _¿Cómo se te ocurriría explotar la vulnerabilidad SQL Injection? ¿Qué tiene en común con la [HTML Injection](../../tema3/html/vulnerabilidades.md), que verás en el tema de HTML?_

> **🧠 Autoevaluación:** ¿Cuál es la forma correcta de incluir un dato del usuario en una SQL?
> - [ ] Concatenándolo a la SQL después de quitarle las comillas.
> - [ ] Validándolo solo en el navegador.
> - [x] Pasándolo como parámetro (`?`) de una consulta parametrizada.

[^1]: Por ejemplo, cuando la BD ya existe de antes, y tiene un modelo de datos difícil de representar con entidades. O cuando hay que usar SQLs específicas para optimizar el rendimiento.

[^2]: `JdbcTemplate` es el cliente JDBC de Spring Framework (módulo `spring-jdbc`), no de Spring Data. Desde Spring 6.1 existe también `JdbcClient`, con una API más fluida: `jdbcClient.sql("SELECT * FROM USERS WHERE CREDENTIALS = ?").param(credentials).query(User.class).optional()`. Los dos protegen de SQL Injection solo si se usan con parámetros.