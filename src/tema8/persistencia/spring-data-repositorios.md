# Persistencia
## Spring Data
### Repositorios

Representan **las operaciones** de persistencia que se pueden realizar sobre las entidades. La interfaz `CrudRepository` de Spring Data JPA ya viene con las operaciones básicas para crear, leer, actualizar y borrar (<abbr title="Create Read Update Delete">CRUD</abbr>) su entidad asociada. Para ver cómo se usa, vamos a mejorar el API de contadores para que los guarde en BD:

1. Crea el repositorio CRUD de la entidad `Counter` en un paquete llamado "repository":<a name="crud"></a>
   ```java
   public interface CounterRepository extends CrudRepository<Counter, Long> {}
   ```
2. Crea el controlador del API REST de contadores en un paquete llamado "controller":
   ```java
   @RestController public class CounterController {
     @Autowired CounterRepository counterRepository;

     @PostMapping("/api/counters") @ResponseStatus(HttpStatus.CREATED)
     public Counter create(@RequestBody Counter newCounter) { return null; }

     @GetMapping("/api/counters/{name}")
     public Counter read(@PathVariable String name) { return null; }

     @PostMapping("/api/counters/{name}/increment/{increment}")
     public Counter increment(@PathVariable String name, @PathVariable Long increment) { return null; }

     @DeleteMapping("/api/counters/{name}")
     public void delete(@PathVariable String name) { }
   }
   ```

> **❓ Ejercicio 1:** _Implementa el método `create` utilizando la operación de guardar entidad de `counterRepository`[^1]. Arranca la aplicación JPA y llama al endpoint del API para crear un contador. Reinicia la aplicación y vuelve a crear el mismo contador. Explica el comportamiento ayudándote de las trazas del servidor._

> **❓ Ejercicio 2:** _Para implementar el método `read` necesitamos consultar por nombre, y `CounterRepository` no tiene esa consulta particular. Para añadir una, basta con crear un [método con nombre específico](https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html#jpa.query-methods.query-creation) en el repositorio: `Optional<Counter> findByName(String name)`. Añádelo a `CounterRepository` y úsalo para implementar `read`[^3]. ¿Cuál sería su `select` equivalente?_

> **❓ Ejercicio 3:** _Implementa el método `increment`, primero leyendo (ejercicio 2), y luego guardando (ejercicio 1) la entidad **incrementada**._

> **❓ Ejercicio 4:** _JPA permite utilizar SQL para consultas más complejas que no puedan hacerse con los mecanismos anteriores. Para implementar `delete`[^2], añade el siguiente método al repositorio, y completa su "SQL" para que borre por nombre del contador: `@Query(value = "SQL", nativeQuery = true) @Transactional @Modifying int deleteByNameSql(String name)` (importa el `@Transactional` de Spring, `org.springframework.transaction.annotation.Transactional`)._

> **🧠 Autoevaluación:** ¿Qué hace Spring Data con el método `Optional<Counter> findByName(String name)` declarado en el repositorio?
> - [x] Genera automáticamente la consulta a partir del nombre del método.
> - [ ] Nada: hay que implementarlo en una clase.
> - [ ] Lanza un error, porque solo existen los métodos de `CrudRepository`.

[^1]: Su valor ha sido inyectado automáticamente por el contenedor de Spring con la implementación automática del repositorio del punto 1.

[^2]: Para borrar por nombre, también podríamos usar la misma mecánica del ejercicio 2, pero con "delete": `@Transactional void deleteByName(String name)`.

[^3]: `Optional` obliga a tratar el caso de que no exista ningún contador con ese nombre, en lugar de recibir un `null` que puede acabar en un `NullPointerException`. Por ejemplo, para responder 404: `counterRepository.findByName(name).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND))`.