# Persistencia
## Spring Data
### Relaciones

La capacidad de **asociar datos entre tablas** es una de las características de las BD relacionales. Por ejemplo, nuestro [modelo](relacionales.md) define una relación N a 1 de las operaciones con sus usuarios y contadores. Sin embargo, dichas relaciones todavía no se han especificado en nuestras [entidades JPA](spring-data-entidades.md). Para verlo, vamos a implementar un nuevo endpoint que devuelva todas las operaciones que se han realizado sobre un contador.

> **❓ Ejercicio 1:** _Implementa en el API un recurso `GET /api/counters/{name}/operations` que devuelva la lista de `Operation` cuyo `counterId` sea igual al del contador indicado en la petición. Prueba el nuevo endpoint, e indica el inconveniente de la respuesta JSON generada._

Antes de anotarlas, conviene distinguir los tipos de relación según **cuántas filas** de una tabla se asocian con cuántas de la otra:

| Tipo | Significado | Ejemplo en el modelo | Cómo se guarda en la BD |
|------|-------------|----------------------|-------------------------|
| **1-1** | Cada fila se asocia con, como mucho, una fila de la otra tabla. | Un usuario y su perfil (foto, biografía…). | Una clave ajena **única** en una de las dos tablas. |
| **N-1** | Muchas filas se asocian con la misma fila de la otra tabla. | Muchas operaciones son de **un** usuario. | Una clave ajena en la tabla del lado "muchos" (`operation.user_id`). |
| **1-N** | La misma relación vista desde el otro lado. | **Un** usuario tiene muchas operaciones. | Nada nuevo: es la misma clave ajena de N-1, recorrida al revés. |
| **N-N** | Muchas filas de cada lado se asocian con muchas del otro. | Un usuario marca muchos contadores como favoritos, y un contador es favorito de muchos usuarios. | Una **tabla intermedia** con dos claves ajenas (`favorite(user_id, counter_id)`). |

> **💡 Concepto:** N-1 y 1-N **no son dos relaciones distintas**, sino la misma vista desde cada extremo. En la BD solo existe una clave ajena, siempre en la tabla del lado "muchos". Un N-N, en cambio, no cabe en una columna, y por eso necesita su propia tabla.

Para definir las relaciones entre las entidades se utilizan anotaciones que siguen esos mismos tipos: `@OneToOne`, `@ManyToOne`, `@OneToMany` y `@ManyToMany`. Por ejemplo, para las relaciones N-1 de nuestro modelo:

```java
@Entity public class Operation {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY) public Long id;
  @ManyToOne(optional = false) public User user;
  @ManyToOne(optional = false) public Counter counter;
  @Column(nullable = false) public String type;
  @Column(nullable = false) public Instant date;
}
```

> **❓ Ejercicio 2:** _Cambia la entidad `Operation` del proyecto JPA para que tenga las relaciones anteriores, y arregla el resto del código del API para que siga funcionando. Vuelve a probar el endpoint de operaciones del ejercicio 1, y observa los cambios en la respuesta JSON._

La BD, además de relacionar filas en diferentes tablas, evita[^1] que dichas referencias se rompan al actualizar o borrar. A continuación, vemos cómo las anotaciones JPA han incluido automáticamente dichas referencias y restricciones en la BD.

> **❓ Ejercicio 3:** _Intenta borrar un contador con el API REST. Explica porqué ahora falla mirando los logs del servidor. Añade esta anotación `@OnDelete(action = OnDeleteAction.CASCADE)` al campo `counter` de la entidad `Operation`. Vuelve a intentar borrar el contador anterior, y explica el resultado mirando los contenidos de la tabla `Operation` en la [consola de BD](http://localhost:8080/h2-console)._

#### 1-N: recorrer la relación desde el otro lado

La relación N-1 de `Operation` con `User` también se puede recorrer al revés: desde un usuario, obtener sus operaciones. Para ello se añade a `User` una lista anotada con `@OneToMany`, indicando con `mappedBy` el atributo de `Operation` que ya guarda la relación:

```java
@Entity @Table(name = "users") public class User {
  // ... id, email, credentials, role
  @OneToMany(mappedBy = "user") @JsonIgnore
  public List<Operation> operations;
}
```

Esta lista **no crea ninguna columna nueva**: Hibernate rellena `user.operations` consultando la misma clave ajena `operation.user_id`. Se marca con `@JsonIgnore` para que el JSON de un usuario no incluya sus operaciones, cada una de ellas con su usuario, y así indefinidamente[^2].

#### N-N: tabla intermedia

Para que cada usuario pueda marcar contadores como favoritos se usa `@ManyToMany`. Con `@JoinTable` se elige el nombre de la tabla intermedia y de sus columnas:

```java
@Entity @Table(name = "users") public class User {
  // ...
  @ManyToMany @JsonIgnore
  @JoinTable(name = "favorite",
      joinColumns = @JoinColumn(name = "user_id"),
      inverseJoinColumns = @JoinColumn(name = "counter_id"))
  public Set<Counter> favorites;
}
```

Igual que `operations`, se marca con `@JsonIgnore`: el API devuelve el `User` al hacer login, y al generar ese JSON la sesión de JPA ya está cerrada, así que leer la relación perezosa fallaría (ver la nota[^2]).

Al arrancar, Hibernate crea esta tabla, cuya clave primaria es la pareja de claves ajenas, de modo que un mismo contador no puede ser favorito dos veces del mismo usuario:

```sql
create table favorite (
  counter_id bigint not null references counter,
  user_id  bigint not null references users,
  primary key (counter_id, user_id)
)
```

Para marcar un favorito basta con añadir el contador al conjunto y guardar el usuario: `user.favorites.add(counter); userRepository.save(user);`. Hibernate inserta la fila en `favorite`.

> 🔍 **Nota:** _Si la relación N-N necesita datos propios (por ejemplo, **cuándo** se marcó el favorito), la tabla intermedia se convierte en una entidad más, `Favorite`, con dos relaciones N-1. Es lo que ya ocurre con `Operation`: relaciona usuarios y contadores, y además guarda el tipo y la fecha._

> **🧠 Autoevaluación:** En la BD, ¿dónde se guarda la relación "un usuario tiene muchas operaciones"?
> - [ ] En una columna de `user` con la lista de identificadores de sus operaciones.
> - [x] En la columna `user_id` de la tabla `operation`.
> - [ ] En una tabla intermedia `user_operation`.
>
> _El lado "muchos" guarda la clave ajena. `@OneToMany(mappedBy = …)` solo permite recorrerla desde el otro lado._

> **🧠 Autoevaluación:** Un alumno se matricula en muchas asignaturas y cada asignatura tiene muchos alumnos. ¿Cómo se representa en la BD?
> - [ ] Con una clave ajena `course_id` en la tabla `student`.
> - [ ] Con una clave ajena `student_id` en la tabla `course`.
> - [x] Con una tabla intermedia `enrollment(student_id, course_id)`.

> **❓ Ejercicio 4:** _Añade la relación `favorites` a la entidad `User` del proyecto JPA y comprueba en la [consola de BD](http://localhost:8080/h2-console), con `SCRIPT NODATA`, la tabla intermedia que se ha creado. Implementa `POST /api/counters/{name}/favorite`, que marque el contador como favorito del usuario autenticado, y `GET /api/users/{email}/favorites`, que devuelva sus nombres. Hazlo desde un método `@Transactional` del servicio: en la página siguiente verás por qué._

> **💡 Concepto:** Devolver entidades desde el API tiene inconvenientes. En el apartado de [DTO](spring-data-dto.md) se ve cómo evitarlo.

[^1]: A esta característica se le llama [integridad referencial](https://es.wikipedia.org/wiki/Integridad_referencial).

[^2]: Las relaciones `@OneToMany` y `@ManyToMany` son **perezosas** (_lazy_) por defecto: la lista no se carga de la BD hasta que se accede a ella, y para eso hace falta que la sesión de JPA siga abierta. Por defecto, Spring Boot la mantiene abierta durante toda la petición HTTP (`spring.jpa.open-in-view=true`), así que el acceso funciona incluso en el controlador o al generar el JSON, pero lanzando consultas a la BD sin que se note. En el proyecto JPA lo [desactivamos](spring-data-datasource.md) (`spring.jpa.open-in-view=false`): entonces la sesión se cierra al terminar la transacción, y acceder fuera de ella a una relación perezosa no cargada lanza `LazyInitializationException`. Es otro motivo para devolver [DTO](spring-data-dto.md), construidos dentro de la transacción, en lugar de entidades.
