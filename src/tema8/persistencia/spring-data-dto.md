# Persistencia
## Spring Data
### DTO

> **💡 Concepto:** Las entidades representan **tablas**, y los [DTO](../../tema6/backend/dto.md) representan el **contrato del API**. Si un controlador devuelve entidades, el API queda atado al esquema de la BD y puede mostrar datos que no debería.

En el endpoint de operaciones del [apartado de relaciones](spring-data-relaciones.md), cada `Operation` del JSON incluye su `User` completo, **con sus credenciales** salvo que se hayan marcado con `@JsonIgnore`. Devolver entidades directamente causa estos problemas:

- **Fuga de datos:** se serializan todos los campos de la entidad y de sus relaciones.
- **Acoplamiento:** al renombrar una columna o añadir una relación cambia el JSON y se rompen los clientes.
- **Serialización de relaciones:** con relaciones bidireccionales (`@OneToMany` + `@ManyToOne`) la serialización entra en un bucle infinito, y con relaciones perezosas (`LAZY`) hace consultas a la BD sin que se note o, si la sesión de JPA ya está cerrada, lanza excepciones[^1].

La solución es que el controlador **solo conozca DTO**, y que el servicio haga el mapeo entidad ➜ DTO **dentro de la transacción**:

```
CounterController ⇄ (DTO) ⇄ CounterService ⇄ (entidades) ⇄ Repositorios
```

1. Crea el DTO de salida de las operaciones en un paquete llamado "dto":

   ```java
   public record OperationDto(String type, Instant date, String user, String counter) {
     public static OperationDto from(Operation operation) {
       return new OperationDto(operation.type, operation.date,
                               operation.user.email, operation.counter.name);
     }
   }
   ```

1. Añade a `OperationRepository` una consulta que navega por la relación con el contador:

   ```java
   List<Operation> findByCounterName(String name);
   ```

1. Añade a `CounterService` el método que devuelve los DTO:

   ```java
   @Transactional(readOnly = true)
   public List<OperationDto> operations(String name, User user) {
     return operationRepository.findByCounterName(name).stream()
                         .map(OperationDto::from)
                         .toList();
   }
   ```

> **🧠 Autoevaluación:** ¿Por qué se hace el mapeo en el servicio y no en el controlador?
> - [x] Porque el servicio está dentro de la transacción, puede navegar las relaciones de forma segura y así el controlador no depende de las entidades.
> - [ ] Porque los `record` no pueden usarse en los controladores.
> - [ ] Porque es obligatorio en Spring Data.
>
> _Con `spring.jpa.open-in-view=false` (como en el proyecto JPA), fuera de la transacción la sesión de JPA ya está cerrada y acceder a una relación perezosa lanza `LazyInitializationException`. Con el valor por defecto (`true`) funcionaría, pero con consultas ocultas durante la generación del JSON. Además, con el mapeo en el servicio, un cambio en las entidades no afecta a la capa web._

> **🧠 Autoevaluación:** ¿Qué SQL genera Spring Data para `findByCounterName`?
> - [ ] Una `SELECT` sobre `operation` con `WHERE name = ?`.
> - [ ] Una `SELECT` sobre `counter`, sin consultar la tabla `operation`.
> - [x] Una `SELECT` sobre `operation` con un `JOIN` a `counter` y `WHERE counter.name = ?`.
>
> _El nombre del método navega la relación `counter` y filtra por su campo `name`, así que necesita un `JOIN`. Puedes comprobarlo en las trazas con `spring.jpa.show-sql=true`. También verás consultas extra para cargar el usuario y el contador de cada operación, porque las relaciones `@ManyToOne` se cargan siempre (`EAGER`) por defecto. El ejercicio 3 lo evita._

> **❓ Ejercicio 1:** _Cambia el endpoint `GET /api/counters/{name}/operations` para que devuelva `List<OperationDto>` usando el nuevo método del servicio. Comprueba que en la respuesta ya no aparecen las credenciales._

> **❓ Ejercicio 2:** _Crea los DTO `CreateCounterRequest` y `CounterResponse` (como en la [versión sin BD](../../tema6/backend/spring-dto.md)) y úsalos en el resto del API. Al terminar, ninguna clase del paquete `controller` debe importar el paquete `entity`._

> **❓ Ejercicio 3:** _Spring Data también puede construir los DTO directamente en la consulta, lo que se conoce como [proyección](https://docs.spring.io/spring-data/jpa/reference/repositories/projections.html). Añade este método a `OperationRepository` y úsalo en el servicio en lugar del mapeo. Activa `spring.jpa.show-sql=true` y compara las SQL generadas en los dos casos._
> ```java
> @Query("""
>   SELECT new edu.comillas.icai.gitt.pat.spring.jpa.dto.OperationDto(
>            o.type, o.date, o.user.email, o.counter.name)
>   FROM Operation o WHERE o.counter.name = :name""")
> List<OperationDto> operationsOfCounter(String name);
> ```

[^1]: Las anotaciones `@JsonIgnore` o `@JsonManagedReference` permiten esquivar algunos de estos problemas, pero mezclan detalles del API en las entidades. Usar DTO evita ese acoplamiento.
