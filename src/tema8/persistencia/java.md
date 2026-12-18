# Persistencia
## JDBC y JPA

SQL se ha de ejecutar directamente en la BD. Para usarlo desde un programa es necesario enviarlo. 

[JDBC](https://es.wikipedia.org/wiki/Java_Database_Connectivity) permite a una **aplicación Java** comunicarse con una base de datos relacional mediante sentencias SQL. Cada proveedor de BD proporciona su implementación (o "driver") de JDBC[^1]. 

Trabajar solo con JDBC obliga a escribir a mano el SQL de cada operación y a copiar, campo a campo, cada fila del resultado a un objeto Java (y al revés al guardar). Ese trabajo repetitivo es el que automatiza un ORM.

> **💡 Concepto:** Un [ORM](https://es.wikipedia.org/wiki/Asignaci%C3%B3n_objeto-relacional) (_Object-Relational Mapping_) traduce automáticamente entre **objetos** del programa y **filas** de una BD relacional. El programador trabaja con clases y objetos, y el ORM genera el SQL y convierte los resultados. Existe en casi todos los lenguajes: Hibernate (Java), Entity Framework (C#), SQLAlchemy (Python), Prisma (JavaScript)…

| En el programa | En la BD |
|----------------|----------|
| Clase (`Counter`) | Tabla (`counter`) |
| Atributo (`name`) | Columna (`name`) |
| Objeto (`new Counter()`) | Fila |
| Referencia a otro objeto (`operation.user`) | Clave ajena (`user_id`) |
| `counterRepository.save(counter)` | `INSERT` o `UPDATE` |

[JPA](https://en.wikipedia.org/wiki/Jakarta_Persistence) es la especificación estándar de ORM en Java[^2]: define las anotaciones (`@Entity`, `@Id`, `@ManyToOne`…) y las operaciones, pero no las implementa. Sus implementaciones[^3] generan el SQL internamente y lo envían a la BD utilizando JDBC, así que evitan, en gran medida, escribir SQL directamente.

En Spring, todas estas piezas se apilan así:

```
Tu código (entidades y repositorios)
        ⬇
Spring Data JPA   ➜ genera los repositorios y las consultas por ti
        ⬇
JPA / Hibernate   ➜ el ORM: traduce objetos ⇄ filas y genera el SQL
        ⬇
JDBC (driver)     ➜ envía el SQL a la BD
        ⬇
BD (H2, PostgreSQL…)
```

En el día a día, [Spring Data JPA](spring-data.md) es **la forma de usar el ORM en Spring**: tú solo escribes entidades y repositorios, y Spring Boot configura Hibernate por debajo. Por eso se suele hablar de Spring Data como "el ORM de Spring", aunque estrictamente el ORM es Hibernate y Spring Data es la capa que lo hace más sencillo de usar.

> **🧠 Autoevaluación:** Llamas a `counterRepository.save(counter)` con un contador nuevo. ¿Quién genera la sentencia `INSERT`?
> - [ ] Spring Data JPA, que la escribe en el código del repositorio.
> - [x] Hibernate (el ORM), que traduce el objeto a SQL y lo envía a la BD mediante JDBC.
> - [ ] El driver JDBC, que convierte objetos Java en SQL.
>
> _JDBC solo transporta SQL ya escrito; quien traduce objetos a SQL es el ORM._

### Saltarse el ORM: SQL directo

El ORM cubre la mayoría de casos, pero a veces conviene escribir el SQL a mano: consultas con agregados o informes, funciones propias del motor de BD, u operaciones masivas que serían lentas objeto a objeto. Spring ofrece tres niveles, de más a menos ORM:

1. **JPQL con `@Query`**: parece SQL, pero trabaja con **entidades y atributos** (`Counter`, `c.total`), no con tablas. Hibernate lo traduce al SQL del motor:
   ```java
   @Query("SELECT c FROM Counter c WHERE c.total > :min ORDER BY c.total DESC")
   List<Counter> greaterThan(@Param("min") Long min);
   ```
2. **SQL nativo con `@Query(nativeQuery = true)`**: SQL real sobre **tablas y columnas**. Hibernate solo convierte las filas resultantes en entidades:
   ```java
   @Query(value = "SELECT * FROM counter WHERE total > :min ORDER BY total DESC", nativeQuery = true)
   List<Counter> greaterThan(@Param("min") Long min);
   ```
3. **`JdbcTemplate`** (o su versión más moderna y fluida, `JdbcClient`): sin ORM. Se escribe el SQL y se decide cómo convertir cada fila, por ejemplo a un [DTO](spring-data-dto.md) que no es ninguna entidad:
   ```java
   public record RankingDto(String counter, long operations) {}

   @Autowired JdbcTemplate jdbc;

   public List<RankingDto> ranking() {
     return jdbc.query("""
         SELECT c.name, COUNT(o.id) AS operations
         FROM counter c LEFT JOIN operation o ON o.counter_id = c.id
         GROUP BY c.name
         ORDER BY operations DESC
         """,
         (row, i) -> new RankingDto(row.getString("name"), row.getLong("operations")));
   }
   ```

> ⚠️ **Importante**: _Al escribir SQL a mano, los valores siempre se pasan como **parámetros** (`:min`, `?`), nunca concatenando texto. Si no, la aplicación queda expuesta a [SQL Injection](vulnerabilidades.md)._

El precio de saltarse el ORM es que el SQL nativo queda atado al dialecto de un motor de BD concreto, y que los cambios en las entidades ya no se reflejan solos en esas consultas.

> **🧠 Autoevaluación:** Necesitas un informe con el número de operaciones por contador, que no corresponde a ninguna entidad. ¿Qué opción encaja mejor?
> - [ ] Un método `findBy…` en el repositorio.
> - [x] Una consulta SQL escrita a mano (`JdbcTemplate` o `@Query` nativa) que devuelva un DTO.
> - [ ] Añadir una entidad `Report` con su tabla.
>
> _Los métodos derivados del nombre solo sirven para consultas sencillas sobre una entidad; los agregados se expresan mejor en SQL o JPQL._


[^1]: Dado que JDBC es un interfaz/contrato, una aplicación Java podría funcionar con diferentes BD relacionales (Oracle, PostgreSQL, etc.) con solo cambiar su "driver" JDBC. En la práctica, cada motor de BD usa un dialecto de SQL diferente que hace que sean necesarios cambios en el código de la aplicación.

[^2]: Antes se llamaba _Java Persistence API_. Al pasar Java EE a la Fundación Eclipse (Jakarta EE) se renombró a _Jakarta Persistence_, y desde su versión 3.0 (2020) sus anotaciones están en el paquete `jakarta.persistence` en lugar de `javax.persistence`.

[^3]: La más popular es [Hibernate](https://hibernate.org/orm/), que es la que usa Spring Boot por defecto. Otra conocida es [EclipseLink](https://eclipse.dev/eclipselink/).