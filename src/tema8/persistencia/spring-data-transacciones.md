# Persistencia
## Spring Data
### Transacciones

Son un **conjunto de operaciones** en las que se asegura que, en caso de que falle una de ellas, los cambios realizados por las anteriores se deshagan, evitando dejar la BD inconsistente o con valores discrepantes en sus nodos (en bases de datos distribuidas).

El ejemplo clásico es una transferencia bancaria: restar 100 € de una cuenta y sumarlos a otra son dos `UPDATE`. Si el servidor se cae entre los dos, sin transacción el dinero desaparece; con transacción, la BD deshace el primero y es como si la transferencia no hubiera empezado.

En el API de contadores pasa lo mismo: la operación sobre el contador y su registro deben ir en la misma transacción. Si el registro falla, hay que deshacer el cambio en el contador para que no quede sin su correspondiente registro de autoría.

<object type="image/svg+xml" data="./files/img/transaccion.svg" width="100%" style="max-width:760px"></object>

#### Un fallo real, paso a paso

Supón que en `increment` de `CounterService` se olvida rellenar la fecha de la operación. La columna `date` es `nullable = false`, así que guardar la operación falla:

```java
public Counter increment(Counter counter, Long increment, User user) {
  counter.total += increment;
  counterRepository.save(counter);          // ① UPDATE counter: se guarda en la BD

  Operation operation = new Operation();
  operation.counterId = counter.id;
  operation.userId = user.id;
  operation.type = "UPDATE";            // ¡falta operation.date!
  operationRepository.save(operation);        // ② INSERT operation: falla
  return counter;
}
```

Sin transacción, cada `save` se confirma en la BD en cuanto se ejecuta. El cliente recibe un error, pero el contador **ya se ha incrementado**, y no hay ninguna operación que diga quién lo hizo: la BD queda inconsistente. Si el cliente reintenta, el contador se incrementa otra vez.

La solución es una sola anotación:

```java
@Transactional
public Counter increment(Counter counter, Long increment, User user) {
  // ... mismo código
}
```

Ahora Spring abre una transacción al entrar en el método y:

- Si el método termina bien, hace `COMMIT`: se guardan los dos cambios a la vez.
- Si lanza una excepción, hace `ROLLBACK`: se deshace también el `UPDATE` del contador, y la BD queda exactamente como estaba.

> 🔍 **Nota:** _`@Transactional` solo hace `ROLLBACK` automático con excepciones no comprobadas (`RuntimeException` y sus hijas), como las que lanzan los repositorios o `ResponseStatusException`. Además, solo funciona cuando el método se llama desde **otra** clase (por ejemplo, el controlador llamando al servicio), porque Spring lo intercepta desde fuera._

> **🧠 Autoevaluación:** Sin `@Transactional`, `increment` actualiza el contador y luego falla al guardar la operación. ¿Cómo queda la BD?
> - [ ] Como estaba: la BD deshace sola el cambio al detectar el error.
> - [x] Con el contador incrementado y sin ninguna operación que lo registre.
> - [ ] Con la operación guardada y el contador sin incrementar.
>
> _Sin transacción, cada `save` se confirma por separado. La BD no sabe que los dos cambios forman una unidad._

> **❓ Ejercicio 1:** _Añade una excepción al código que guarda la operación en `CounterService`, y comprueba el comportamiento en la [consola de BD](http://localhost:8080/h2-console)._

> **❓ Ejercicio 2:** _Añade la anotación `@Transactional` a las operaciones que lo necesiten en `CounterService`. Vuelve a realizar los pasos del ejercicio 1, y comprueba la diferencia de comportamiento._

> **🧠 Autoevaluación:** ¿Qué propiedad de las transacciones garantiza que se aplican todas sus operaciones o ninguna?
> - [x] Atomicidad
> - [ ] Durabilidad
> - [ ] Aislamiento
>
> _Es la "A" de ACID: atomicidad, consistencia, aislamiento y durabilidad._