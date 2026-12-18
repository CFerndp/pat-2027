# Backend

## Despliegue

### Monitorización

#### Spring Actuator

[Spring Actuator](https://docs.spring.io/spring-boot/reference/actuator/index.html) es una dependencia que añade a la aplicación endpoints para monitorizarla. Es todo lo que necesita un monolito como el proyecto MVC: la aplicación informa ella misma de su estado, sin herramientas externas. Se añade al `pom.xml` como cualquier otra dependencia (ver [Maven](maven.md)):

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

Para habilitarla es necesaria esta configuración:

```properties
management.endpoints.web.exposure.include=*
management.endpoint.health.show-details=always
management.endpoint.health.probes.enabled=true
```

Los endpoints más útiles en un monolito:

| Endpoint | Para qué sirve |
|----------|----------------|
| `/actuator/health` | Estado general de la aplicación y de lo que usa (disco, BD…). Devuelve `UP` o `DOWN`. |
| `/actuator/health/liveness` | ¿Está viva? Si responde `DOWN`, la plataforma de despliegue debe **reiniciarla**. |
| `/actuator/health/readiness` | ¿Puede atender peticiones? Si responde `DOWN` (por ejemplo, mientras arranca), no se le envía tráfico, pero no se reinicia. |
| `/actuator/metrics` | Lista de métricas disponibles. Por ejemplo, `http.server.requests` (peticiones atendidas, con su URI, estado y duración), `jvm.memory.used` o `logback.events` (número de trazas por nivel). |
| `/actuator/loggers` | Consultar y **cambiar en caliente** el nivel de las [trazas](spring-trazas.md), sin reiniciar. |

Las métricas se pueden filtrar por etiquetas. Por ejemplo, `/actuator/metrics/http.server.requests?tag=status:404` muestra solo las peticiones que han acabado en `404`.

> ⚠️ **Importante**: _`exposure.include=*` publica todos los endpoints, incluidos algunos con información sensible como `/actuator/env` (la configuración). Está bien para aprender, pero en producción se exponen solo los necesarios (por ejemplo, `health` y `metrics`) y siempre protegidos._

> **🧠 Autoevaluación:** La aplicación está arrancando y aún no ha terminado de conectarse a la BD. ¿Qué deberían responder sus endpoints de salud?
> - [x] `liveness` `UP` y `readiness` `DOWN`: está viva, pero todavía no debe recibir peticiones.
> - [ ] `liveness` `DOWN` y `readiness` `UP`.
> - [ ] Los dos `DOWN`, para que se reinicie.
>
> _Si `liveness` dijera `DOWN`, la plataforma la reiniciaría en bucle sin dejarla terminar de arrancar._

> **❓ Ejercicio:** _Añade la dependencia anterior a tu proyecto MVC. Re-arranca el servidor, prueba los siguientes endpoints, e intenta explicar para qué podrían valer:_
> - [`/actuator/health`](http://localhost:8080/actuator/health)
> - [`/actuator/metrics`](http://localhost:8080/actuator/metrics)
> - [`/actuator/metrics/process.cpu.usage`](http://localhost:8080/actuator/metrics/process.cpu.usage)

> 🔍 **Nota:** _Con la [autenticación JWT](spring-seguridad-autenticacion.md), las rutas `/actuator/**` piden token, así que el navegador recibirá un `401`. Pruébalas desde Postman con la cabecera `Authorization: Bearer <token>`._
