# Backend

## Diseño API REST

> **💡 Concepto:** Una API [REST](https://developer.mozilla.org/en-US/docs/Glossary/REST) organiza la funcionalidad en **recursos** (sustantivos identificados por una URL) sobre los que se aplican las **operaciones** que ya define HTTP (sus métodos). La respuesta indica el resultado con su **código de estado**.

**Recursos.** Las URLs nombran cosas, no acciones, y normalmente en plural: `/api/counters` es la colección y `/api/counters/visits` es un elemento de ella. Las relaciones se expresan anidando: `/api/counters/visits/operations`.

**Métodos.** Cada método HTTP tiene un significado y unas garantías[^1]:

| Método | Uso típico | Seguro | Idempotente |
|--------|------------|:------:|:-----------:|
| `GET` | Leer un recurso o una colección | ✔ | ✔ |
| `POST` | Crear un recurso o ejecutar una operación | | |
| `PUT` | Reemplazar un recurso completo | | ✔ |
| `PATCH` | Modificar parte de un recurso | | |
| `DELETE` | Borrar un recurso | | ✔ |

- **Seguro:** no modifica nada en el servidor. Se puede repetir, cachear o precargar sin miedo.
- **Idempotente:** repetirlo N veces deja el servidor igual que hacerlo una vez. Por eso los clientes y los proxies pueden **reintentar** automáticamente una petición idempotente si se corta la conexión.

**Códigos de estado.** Los más usados en una API ([repaso](../../tema2/http/respuestas.md)):

| Código | Cuándo |
|--------|--------|
| `200 OK` | Operación correcta con cuerpo en la respuesta |
| `201 Created` | Se ha creado un recurso |
| `204 No Content` | Operación correcta sin cuerpo (por ejemplo, un `DELETE`) |
| `400 Bad Request` | Los datos enviados son incorrectos |
| `401 Unauthorized` / `403 Forbidden` | No autenticado / autenticado pero sin permiso |
| `404 Not Found` | El recurso no existe |
| `409 Conflict` | Choca con el estado actual (por ejemplo, ya existe) |
| `500 Internal Server Error` | Fallo inesperado en el servidor |

Por ejemplo, el API de contadores que construiremos usa `POST` para incrementar (`POST /api/counters/{name}/increment/{increment}`), porque **incrementar no es idempotente**: si un cliente reintenta la petición, el contador se incrementa dos veces. Con `PUT`, el cliente supondría que reintentar es inocuo.

> **🧠 Autoevaluación:** ¿Qué método es el adecuado para fijar el valor de un contador a 10 (`{"total": 10}`), sustituyendo el valor anterior?
> - [x] `PUT`, porque repetirlo deja el contador igual: a 10.
> - [ ] `POST`, porque modifica datos.
> - [ ] `GET`, porque devuelve el contador actualizado.
>
> _Fijar un valor es idempotente, así que encaja con `PUT`. Incrementarlo no lo es, y por eso se usa `POST`._

> **🧠 Autoevaluación:** ¿Cuál de estas URLs sigue mejor las convenciones REST para borrar el contador `visits`?
> - [ ] `POST /api/deleteCounter?name=visits`
> - [ ] `GET /api/counters/visits/delete`
> - [x] `DELETE /api/counters/visits`
>
> _La URL identifica el recurso y el método indica la acción. Un `GET` que borra es especialmente peligroso: los navegadores y buscadores pueden lanzar `GET` por su cuenta._

> **🧠 Autoevaluación:** Un cliente intenta crear el contador `visits`, que ya existe. ¿Qué código debería devolver el API?
> - [ ] `200 OK`
> - [ ] `404 Not Found`
> - [x] `409 Conflict`
> - [ ] `500 Internal Server Error`
>
> _La petición es correcta, pero choca con el estado actual del servidor. Un `500` indicaría un fallo del propio servidor, que no es el caso._

> **❓ Ejercicio:** _Diseña la API REST (método, URL, código de éxito y códigos de error) de una biblioteca que permita: listar libros, consultar un libro, dar de alta un libro, prestar un libro a un usuario y devolverlo. Justifica el método elegido para prestar y devolver._

[^1]: Están definidas en la [especificación de HTTP](https://httpwg.org/specs/rfc9110.html#method.definitions).
