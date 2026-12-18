# Persistencia
## Spring Data
### Servicios

Hasta ahora, el controlador usaba directamente `CounterRepository`. Funciona mientras cada endpoint toque una sola entidad, pero en cuanto una operación implica varias, el controlador empieza a acumular lógica que no es suya. Para evitarlo, el backend se organiza en **tres capas**, cada una con una única responsabilidad:

| Capa | Responsabilidad | Sabe de… | No sabe de… |
|------|-----------------|----------|-------------|
| **Controlador** (`@RestController`) | Traducir HTTP: leer la URL, las cabeceras y el JSON, y elegir el código de respuesta. | HTTP y [DTO](spring-data-dto.md). | BD, tablas o SQL. |
| **Servicio** (`@Service`) | La **lógica de negocio**: qué pasos tiene cada operación, en qué orden y con qué reglas. Agrupa esos pasos en una [transacción](spring-data-transacciones.md). | Entidades y repositorios. | HTTP (peticiones, cabeceras, JSON). |
| **Repositorio** (`CrudRepository`) | Leer y guardar **una** entidad. | Su entidad y su tabla. | Las demás entidades o las reglas de negocio. |

<object type="image/svg+xml" data="./files/img/capas-servicio.svg" width="100%" style="max-width:760px"></object>

> **💡 Concepto:** Un servicio **usa varios repositorios** porque una operación de negocio casi nunca afecta a una sola tabla. Cada repositorio es una pieza pequeña y reutilizable (guardar un contador, buscar un usuario); el servicio las combina en una operación completa ("incrementar un contador y dejar constancia de quién lo hizo"), que el controlador invoca con una sola llamada.

Así:

- Varios controladores (el API REST, una página SSR o una [tarea programada](../../tema6/backend/spring-scheduling.md)) pueden reutilizar la misma operación del servicio sin duplicar código.
- La operación completa se ejecuta en una sola [transacción](spring-data-transacciones.md): o se guardan todos los cambios, o ninguno.
- Cada capa se puede [testear](spring-data-tests.md) por separado.

Para el caso del API de contadores, si quisiéramos registrar las operaciones realizadas, necesitaríamos: ❶ saber quién hace la operación (entidad `User`), ❷ realizar la operación (entidad `Counter`), ❸ registrar la operación (entidad `Operation`). Por ejemplo, un método del servicio que **reinicia** un contador a cero quedaría así; cada paso usa un repositorio distinto:

```java
public Counter reset(String name, User user) {    // ❶ el usuario ya viene autenticado
  Counter counter = counterRepository.findByName(name);       // ❷ leer el contador...
  if (counter == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
  counter.total = 0L;
  counterRepository.save(counter);                                 //    ...y guardarlo modificado

  Operation operation = new Operation();                       // ❸ registrar quién lo hizo
  operation.counterId = counter.id;
  operation.userId = user.id;
  operation.type = "RESET";
  operation.date = Timestamp.from(Instant.now());
  operationRepository.save(operation);
  return counter;
}
```

Y el controlador queda reducido a traducir HTTP y delegar:

```java
@PostMapping("/api/counters/{name}/reset")
public Counter reset(@PathVariable String name, @RequestHeader("Authorization") String credentials) {
  User user = service.authenticate(credentials);
  return service.reset(name, user);
}
```

A continuación, refactorizamos el resto del API para dividirlo en:

```
CounterController ➜ CounterService ➜ UserRepository/CounterRepository/OperationRepository
```

1. Crea los `UserRepository` y `OperationRepository` igual que el de [contadores](spring-data-repositorios.md#crud).

1. Crea la siguiente clase en el paquete `service`:
   ```java
   @Service public class CounterService {
     @Autowired UserRepository userRepository;
     @Autowired CounterRepository counterRepository;
     @Autowired OperationRepository operationRepository;

     public User  authenticate(String credentials) { throw new ResponseStatusException(HttpStatus.UNAUTHORIZED); }
     public Counter create(Counter newCounter, User user) { return null; }
     public Counter read(String name, User user) { throw new ResponseStatusException(HttpStatus.NOT_FOUND); }
     public Counter increment(Counter counter, Long increment, User user) { return null; }
     public void     delete(Counter counter, User user) { }
   }
   ```

> **❓ Ejercicio 1:** _Implementa `authenticate` para que devuelva el usuario cuyas credenciales coinciden con las pasadas. En caso de que no haya ninguna coincidencia, lanza la excepción indicada._

> **❓ Ejercicio 2:** _Implementa `create` para que además de guardar el contador nuevo, registre la operación en BD indicando el contador, el usuario, el tipo de operación y su fecha._

> **❓ Ejercicio 3:** _Implementa `read` para que además de obtener el contador por nombre, registre la operación en BD igual que antes. En caso de que no exista el contador, lanza la excepción indicada._

> **❓ Ejercicio 4:** _Implementa `increment` para que además de actualizar el contador, registre la operación en BD igual que antes._

> **❓ Ejercicio 5:** _Implementa `delete` para que además de eliminar el contador, registre la operación en BD igual que antes._

> **❓ Ejercicio 6:** _Modifica `CounterController` para que utilice `CounterService`. Para cada recurso del API REST: añade el parámetro `@RequestHeader("Authorization") String credentials` para autenticar al usuario de la petición, y utiliza los métodos del servicio para implementar su funcionalidad. Prueba el API con autenticación básica: usuario `admin@e.m` y clave `admin`._

> **❓ Ejercicio 7:** _Obtén la excepción que se produce al crear dos contadores con mismo nombre. Crea un `@ExceptionHandler` en `CounterController` para que cuando se produzca retorne un `@ResponseStatus(HttpStatus.CONFLICT)`._

> **🧠 Autoevaluación:** ¿Dónde debe ir la regla "al incrementar un contador, registrar quién lo hizo"?
> - [ ] En el controlador, porque es quien recibe la petición.
> - [x] En el servicio, que usa `CounterRepository` y `OperationRepository` dentro de la misma transacción.
> - [ ] En `CounterRepository`, sobrescribiendo su método `save`.
>
> _Si estuviera en el controlador, otra forma de incrementar (por ejemplo, una tarea programada) podría olvidarse de registrar la operación. En el servicio se cumple siempre._

> **🧠 Autoevaluación:** ¿Por qué `CounterService` no recibe un `HttpServletRequest` ni devuelve un `ResponseEntity`?
> - [ ] Porque Spring no lo permite en clases `@Service`.
> - [x] Porque el servicio no debe depender de HTTP: así lo pueden reutilizar otros controladores o tareas, y se testea sin servidor.
> - [ ] Porque los servicios solo pueden devolver entidades.
