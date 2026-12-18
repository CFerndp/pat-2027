# Tests

## Metodologías

Existen varias estrategias para implementar los tests durante el desarrollo del software. Estas son tres de ellas:

- **Test-Driven Development (TDD):** utiliza un ciclo de 3 pasos consistente en ❶ implementar el test unitario, ❷ implementar el código que hace que no falle el test, ❸ hacer modificaciones progresivas para mejorar su calidad y mantenimiento.

- **Behavior-Driven Development (BDD):** define los escenarios para probar el comportamiento esperado por los usuarios utilizando un lenguaje natural entendible por todos[^1].

- **Spec-Driven Development (SDD):** antes de programar se escribe una **especificación** precisa de lo que debe hacer el software: requisitos, contratos de las APIs (por ejemplo, en [OpenAPI](../../tema6/backend/spring-openapi.md)), casos límite y criterios de aceptación. La especificación es la fuente de verdad: de ella se derivan el código y los tests, y se actualiza antes que ellos cuando algo cambia[^2]. Hoy se usa mucho al **programar con asistentes de IA**: en lugar de pedirle código con instrucciones sueltas, se le da la especificación, se le pide que la implemente junto con sus tests, y se revisa el resultado contra ella.

Por otro lado, se suelen dividir los casos a probar en función de los parámetros de entrada que puede recibir el software a testear, validando el comportamiento para:

- Valores válidos e inválidos.
- Valores límite: máximos, mínimos, etc.
- Combinaciones de parámetros con valores inusuales.
- Valores que pueden afectar al rendimiento o la seguridad.

> **🧠 Autoevaluación:** En TDD, ¿qué se escribe primero?
> - [ ] El código de la funcionalidad.
> - [ ] La documentación.
> - [x] El test, que al principio falla.

> **🧠 Autoevaluación:** Vas a pedir a un asistente de IA que implemente el endpoint de alta de contadores. Siguiendo SDD, ¿qué le das primero?
> - [ ] Solo el nombre del endpoint: la IA deducirá el resto.
> - [x] La especificación: método y URL, DTO de entrada y salida, validaciones, códigos de respuesta y casos de error.
> - [ ] El código de otro endpoint para que lo copie.
>
> _Con una especificación clara, el resultado de la IA se puede comprobar punto por punto (y convertir en tests). Sin ella, la IA rellena los huecos con suposiciones._

[^1]: Suele estructurarse en pasos "given-when-then", por ejemplo: "dado" que estamos en la página de login, "cuando" el usuario introduce incorrectamente sus credenciales, "entonces" se muestra el mensaje de error 'Usuario o contraseña incorrectos'.

[^2]: TDD y BDD también parten de los requisitos, pero los expresan directamente como tests. En SDD la especificación es un documento propio, más amplio, del que salen tanto los tests como el código.
