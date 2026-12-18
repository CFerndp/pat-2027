# Backend

## Patrón DTO

> **💡 Concepto:** Un [_Data Transfer Object_](https://martinfowler.com/eaaCatalog/dataTransferObject.html) (DTO) es un objeto **sin lógica** cuyo único propósito es **transportar datos** entre sistemas (por ejemplo, entre cliente y servidor). Los DTO definen el **contrato** del API: qué datos entran y qué datos salen.

En el [patrón MVC](mvc.md#modelo), el modelo representa los datos con los que trabaja la lógica. Pero no todos esos datos deben salir por la red, ni todo lo que llega por la red debe poder modificar el modelo. Por eso se separan en dos tipos de objetos:

| | Modelo interno (dominio, entidad) | DTO |
|-|-----------------------------------|-----|
| **Propósito** | Representar el negocio | Transportar datos |
| **Lógica** | Puede tener reglas e invariantes | Ninguna |
| **Cambia cuando...** | Cambia el negocio o la BD | Cambia el contrato del API |
| **Lo conocen** | Solo el servidor | El cliente y el servidor |

Normalmente cada caso de uso tiene sus propios DTO:

- **DTO de entrada (petición):** solo incluye los campos que el cliente **puede enviar**. Es donde se ponen las [validaciones](spring-validaciones.md).
- **DTO de salida (respuesta):** solo incluye los campos que el cliente **puede ver**.

```
         petición                                                      respuesta
Cliente ──JSON──▶ DTO entrada ─mapeo─▶ Modelo ─lógica─▶ Modelo ─mapeo─▶ DTO salida ──JSON──▶ Cliente
```

Por ejemplo, para registrar usuarios y consultar su perfil:

| Modelo `User` | DTO `UserRegistration` (entrada) | DTO `UserProfile` (salida) |
|------------------|---------------------------------|------------------------------|
| `id`             |                                 |                              |
| `email`          | `email`                         | `email`                      |
| `name`         | `name`                        | `name`                     |
| `passwordHash`      | `password`                         |                              |
| `role`            |                                 |                              |
| `createdAt`      |                                 | `createdAt`                  |

Separar el modelo de los DTO tiene estas ventajas:

1. **Seguridad:** no se _exponen_ datos sensibles (claves, identificadores internos) ni se permiten _asignaciones masivas_, es decir, que el cliente modifique campos que no debería, como `role`[^1].
2. **Desacoplamiento:** se puede cambiar el modelo interno o la BD sin romper los clientes del API.
3. **Adaptación:** cada respuesta tiene la forma que necesita su cliente, agregando, aplanando u omitiendo datos.

Su inconveniente es que hay más clases y más código de **mapeo**, que convierte entre DTO y modelo[^2].

> **🧠 Autoevaluación:** El cliente envía `{"email": "a@e.m", "name": "Ana", "password": "1234", "role": "ADMIN"}` al endpoint de registro, que usa el DTO `UserRegistration`. ¿Con qué rol se crea el usuario?
> - [x] El que decida el servidor, porque `role` no está en el DTO y se ignora.
> - [ ] `ADMIN`, porque viene en la petición.
> - [ ] Ninguno: la petición falla siempre que llegan campos desconocidos.
>
> _El DTO de entrada actúa como filtro: lo que no está en el contrato no llega al modelo. Algunos frameworks pueden configurarse para rechazar los campos desconocidos, pero por defecto suelen ignorarlos._

> **🧠 Autoevaluación:** ¿Dónde tiene más sentido comprobar que `email` no está vacío y tiene formato de email?
> - [x] En el DTO de entrada.
> - [ ] En el DTO de salida.
> - [ ] En la vista.
>
> _Las validaciones de formato describen qué datos acepta el API, así que pertenecen al contrato de entrada. Las reglas de negocio, como que el email no esté ya registrado, se comprueban en la lógica._

> **🧠 Autoevaluación:** Se cambia el nombre de la columna `passwordHash` de la BD a `password_hash`. ¿Qué clientes del API se ven afectados?
> - [ ] Todos, porque cambia el modelo.
> - [ ] Solo los que consultan el perfil.
> - [x] Ninguno: solo cambia el modelo y su mapeo, los DTO siguen igual.
>
> _Este es el desacoplamiento: el contrato (los DTO) no cambia aunque cambie el modelo interno._

> **❓ Ejercicio:** _El modelo interno de un contador es `Counter(name, total, owner, lastModified)`. El `owner` lo asigna el servidor a partir del usuario autenticado, y `lastModified` se actualiza en cada cambio. Diseña los DTO de entrada y de salida para crear un contador, consultarlo e incrementarlo. Justifica qué campos incluyes en cada uno._

[^1]: Es la vulnerabilidad [_Mass Assignment_](https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html), incluida en el [OWASP API Top 10](https://owasp.org/API-Security/editions/2023/en/0xa3-broken-object-property-level-authorization/).

[^2]: El mapeo puede escribirse a mano, que suele bastar, o generarse con librerías como [MapStruct](https://mapstruct.org/).
