# Backend

## Jakarta EE

### Estándares

Jakarta EE se compone de diferentes especificaciones para cada parte de la arquitectura: despachar las peticiones a sus endpoints<a name="mapping"></a>, validación de los datos, consultas a bases de datos, envío de mensajes asíncronos, generación de HTML, JSON, etc. Cada especificación define solo el API (interfaces y anotaciones); varios productos la implementan, y una aplicación puede cambiar de implementación sin cambiar su código.

Las especificaciones se aprueban mediante el [proceso de especificación de Jakarta EE](https://jakarta.ee/about/jesp/) de la Eclipse Foundation. Hasta Java EE 8 se usaba el proceso de Oracle, en el que cada especificación era una <abbr title="Java Specification Request">JSR</abbr>; por eso aún se ven nombres antiguos como JAX-RS o JSP en muchos ejemplos.

<object type="image/svg+xml" data="./files/img/jakarta-specs.svg" width="100%"></object>

| Especificación (nombre actual) | Nombre antiguo | Para qué sirve | En Spring |
|--------------------------------|----------------|----------------|-----------|
| Jakarta Servlet | Servlet API | Recibir peticiones HTTP y enviar respuestas | Base de Spring MVC |
| Jakarta REST | JAX-RS | Definir endpoints REST con anotaciones | Spring usa sus propias anotaciones (`@GetMapping`...) |
| Jakarta Validation | Bean Validation | Validar datos con anotaciones (`@NotBlank`...) | Se usa tal cual |
| Jakarta Persistence | JPA | Guardar objetos en una base de datos relacional | Se usa tal cual (Spring Data JPA) |
| Jakarta Messaging | JMS | Enviar y recibir mensajes asíncronos | Spring JMS |
| Jakarta Pages / Jakarta Faces | JSP / JSF | Generar HTML en el servidor | Spring suele usar Thymeleaf |
| Jakarta JSON Binding | JSON-B | Convertir objetos de/a JSON | Spring usa Jackson |
| Jakarta CDI | CDI | [Inyección de dependencias](jakarta-di.md) | Spring usa su propio contenedor |

> 🔍 **Nota:** _JDBC, el API para conectarse a una base de datos, no es parte de Jakarta EE sino de Java SE._
