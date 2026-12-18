# Backend

## Spring

### Trazas

Permiten monitorizar la ejecución de la aplicación para detectar problemas. Para añadir trazas al código:

```java
private static final Logger logger = LoggerFactory.getLogger(MyClass.class);  // uno por clase
logger.error("Cuando se produce un error inesperado en la lógica que hay que revisar", exception);
logger.warn("Cuando la lógica detecta algo que hay que mantener");
logger.info("Información importante para hacer seguimiento de la ejecución");
logger.debug("Información que ayuda a identificar problemas");
logger.trace("Trazas de ayuda durante el {}", "desarrollo");
```

> 🔍 **Nota:** _La configuración por defecto del `logger` sólo pinta las trazas de nivel `info` o superior (`warn` y `error`) por la salida estándar. En caso de necesidad, se puede cambiar dicho nivel con la siguiente configuración de la aplicación Spring:_
> ```properties
> logging.level.root=debug
> ```

Ejemplos de trazas:

```log
Fecha traza                   NIVEL PID    --- [           hilo] Clase/nombre del logger        : Texto de la traza
2026-12-18T13:22:03.284+01:00 ERROR 224744 --- [           main] o.s.b.d.LoggingFailureAnalysisReporter   : APPLICATION FAILED TO START ... Web server failed to start. Port 18457 was already in use.
2026-12-18T13:21:13.196+01:00  WARN 222952 --- [           main] o.s.core.events.SpringDocAppInitializer  : SpringDoc /swagger-ui.html endpoint is enabled by default. To disable it in production, set the property 'springdoc.swagger-ui.enabled=false'
2026-12-18T13:21:13.155+01:00  INFO 222952 --- [           main] e.c.i.g.pat.spring.mvc.MvcApplication    : Started MvcApplication in 1.989 seconds (process running for 2.192)
2026-12-18T13:21:13.312+01:00  INFO 222952 --- [   scheduling-1] e.c.i.g.p.s.mvc.tasks.ScheduledTasks     : XKCD: Internet Friends - Hello, internet friends.
2026-12-18T13:22:00.830+01:00 DEBUG 224388 --- [io-18457-exec-1] o.s.web.servlet.DispatcherServlet        : POST "/api/login", parameters={}
```

> 🔍 **Nota:** _En producción, las trazas suelen enviarse a una herramienta que las agrega y las busca. Para que esta las entienda sin interpretar el texto, Spring Boot puede escribirlas en JSON (logging estructurado) con `logging.structured.format.console=ecs` (también admite `logstash` y `gelf`)._

> **🧠 Autoevaluación:** Con la configuración por defecto, ¿cuál de estas trazas no aparece en la salida?
> - [ ] `logger.error(...)`
> - [ ] `logger.warn(...)`
> - [x] `logger.debug(...)`
