# Backend

## Despliegue

### Monitorización

> **💡 Concepto:** Monitorizar es saber, sin esperar a que se quejen los usuarios, si una aplicación desplegada **está viva**, **cómo se comporta** (tiempos de respuesta, errores, memoria) y **qué ha pasado** cuando algo falla. Toda aplicación en producción lo necesita, también un monolito.

**En un monolito**, como el proyecto MVC de este tema, todo está en un único proceso, así que la monitorización es sencilla. Basta con que la propia aplicación responda a tres preguntas, y es justo lo que hace [Spring Actuator](despliegue-monitorizacion-actuator.md):

- ¿Está arrancada y puede atender peticiones? ➜ un endpoint de **salud** (_health_) que la plataforma de despliegue consulta periódicamente para reiniciarla si deja de responder.
- ¿Cómo va? ➜ **métricas** de peticiones, errores, memoria o CPU.
- ¿Qué ha fallado? ➜ las [**trazas**](spring-trazas.md) (logs) de la aplicación.

**En microservicios**, lo mismo se multiplica: decenas de procesos, cada uno con varias instancias, y peticiones que atraviesan varios de ellos. Ya no basta con mirar cada aplicación por separado, y hacen falta servicios externos para:

- Conocer el estado de cada servidor, y poder balancear la carga uniformemente o escalar horizontalmente.
- Agregar las trazas de todas las instancias de un mismo microservicio[^1].
- Obtener métricas de uso y alertar de posibles problemas[^2].
- Hacer seguimiento de las peticiones y los errores extremo a extremo[^3].

<object type="image/svg+xml" data="./files/img/monitoring.excalidraw.svg" width="100%"></object>

> **🧠 Autoevaluación:** ¿Necesita monitorización una aplicación desplegada como un único monolito?
> - [ ] No, solo los microservicios necesitan monitorización.
> - [x] Sí: hay que saber si está viva y cómo se comporta, aunque basta con lo que expone la propia aplicación.
> - [ ] Solo si tiene más de mil usuarios.
>
> _Lo que cambia con los microservicios no es la necesidad, sino la complejidad: hay que agregar los datos de muchos procesos y seguir peticiones que pasan por varios._

### OpenTelemetry

> **💡 Concepto:** [OpenTelemetry](https://opentelemetry.io/) (OTel) es un estándar abierto para generar y enviar los datos de monitorización de una aplicación. Define **cómo se instrumenta** el código y **en qué formato** salen los datos, pero no los almacena ni los muestra: eso lo hacen herramientas como las anteriores. Así se puede cambiar de herramienta sin tocar el código de la aplicación.

OpenTelemetry trabaja con tres tipos de datos, las llamadas _señales_:

| Señal | Qué responde | Ejemplo |
|-------|--------------|---------|
| **Trazas** (_traces_) | ¿Por dónde ha pasado esta petición y cuánto ha tardado en cada paso? | `POST /api/counters` → servicio de contadores (12 ms) → BD (8 ms) |
| **Métricas** (_metrics_) | ¿Cómo se comporta el sistema en conjunto? | Peticiones por segundo, % de errores, uso de CPU |
| **Logs** | ¿Qué ha ocurrido exactamente en un momento dado? | `ERROR Contador "visits" no encontrado` |

Una **traza** es el recorrido completo de una petición, y se compone de **spans**: cada uno es un paso (una llamada HTTP, una consulta a la BD…) con su inicio, su duración y el span que lo originó. Para seguir una petición entre microservicios, cada uno reenvía al siguiente un identificador de traza en la cabecera HTTP `traceparent`[^4]. Así, aunque una petición atraviese cinco servicios, se puede ver entera en una sola línea de tiempo.

El flujo habitual es: la aplicación se instrumenta con una librería o un agente de OpenTelemetry (en Java, sin cambiar el código), envía sus datos a un **collector**, y este los reparte a las herramientas de almacenamiento y visualización (Jaeger para trazas, Prometheus para métricas, ELK para logs, o servicios en la nube).

En Spring Boot, las métricas y trazas se generan con [Micrometer](https://micrometer.io/), que ya está incluido en [Actuator](despliegue-monitorizacion-actuator.md), y se envían en formato OpenTelemetry añadiendo una dependencia:

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-opentelemetry</artifactId>
</dependency>
```

Por defecto envía los datos a un collector en `http://localhost:4318`. Si en lugar de eso se quiere que Prometheus lea directamente las métricas de la aplicación, se añade la dependencia `io.micrometer:micrometer-registry-prometheus` y Actuator publica el endpoint `/actuator/prometheus` con todas las métricas en el formato de texto de Prometheus (por ejemplo, `http_server_requests_seconds_count{method="POST",status="200",uri="/api/login"} 1`).

> **🧠 Autoevaluación:** Un usuario se queja de que una petición tarda 3 segundos. La petición pasa por tres microservicios y una BD. ¿Qué señal te ayuda a encontrar dónde se pierde el tiempo?
> - [ ] Las métricas, porque miden el uso de CPU.
> - [x] Las trazas, porque muestran cuánto tarda cada paso de esa petición concreta.
> - [ ] Los logs, porque registran todas las peticiones.
>
> _Las métricas dan la visión agregada ("el percentil 99 es de 3 s"), pero solo la traza descompone una petición concreta en sus pasos._

> **🧠 Autoevaluación:** ¿Qué ventaja da instrumentar una aplicación con OpenTelemetry en lugar de con la librería propia de una herramienta concreta?
> - [ ] OpenTelemetry guarda los datos más rápido.
> - [ ] OpenTelemetry incluye su propia interfaz para ver las trazas.
> - [x] Se puede cambiar la herramienta que almacena y muestra los datos sin modificar la aplicación.

[^1]: Por ejemplo, mediante el uso de [ELK](https://www.elastic.co/es/elastic-stack/).

[^2]: Por ejemplo, mediante el uso de [Prometheus](https://prometheus.io/).

[^3]: Por ejemplo, mediante el uso de [Jaeger](https://www.jaegertracing.io/).

[^4]: Definida por el estándar [W3C Trace Context](https://www.w3.org/TR/trace-context/), por ejemplo: `traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01`.