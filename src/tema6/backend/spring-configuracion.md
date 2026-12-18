# Backend

## Spring

### Configuración

La lógica de una aplicación suele necesitar datos de configuración (URLs, credenciales, modos de funcionamiento, etc.). Estos datos pueden cambiar a menudo, por ejemplo, dependiendo del entorno en el que se ejecuta: desarrollo, pruebas, producción, etc. Para no tener que recompilar la aplicación cada vez que cambian, es conveniente externalizarlos en el fichero de propiedades de la aplicación Spring.

Spring permite utilizar diferentes perfiles de configuración:

- Los ficheros `application-{profile}.properties` contendrán las propiedades de configuración específicas para cada perfil.

- El fichero `application.properties` contendrá las propiedades de configuración comunes a todos los perfiles.

- La variable de entorno `SPRING_PROFILES_ACTIVE=profile` permite indicar los perfiles cuyas propiedades se cargarán al arrancar la aplicación.

Para leer las propiedades anteriores en el código se utiliza la anotación `@Value`. Por ejemplo, el siguiente código inyectaría `value` en `propertyAbc` si la propiedad `a.b.c=value` se hubiera cargado de los ficheros de propiedades al arrancar:

```java
@Value("${a.b.c}") private String propertyAbc;
```

Cuando hay varias propiedades relacionadas, es más cómodo agruparlas en un `record` anotado con `@ConfigurationProperties`, indicando su prefijo. Spring rellena cada campo con la propiedad del mismo nombre (y convierte los tipos):

```properties
jwt.secret=change-this-secret-to-a-random-one-of-32-bytes-or-more
jwt.minutes=60
```

```java
@ConfigurationProperties("jwt")
public record JwtProperties(String secret, long minutes) { }
```

El record se registra con `@EnableConfigurationProperties(JwtProperties.class)` en una clase de configuración, y a partir de ahí se inyecta como cualquier otro bean (`jwtProperties.minutes()`).

Además de los ficheros, Spring lee las propiedades de las **variables de entorno**, y estas tienen prioridad. El nombre de la variable es el de la propiedad en mayúsculas, cambiando los puntos por `_`: la variable `JWT_SECRET` sobrescribe `jwt.secret`, y `SERVER_PORT` sobrescribe `server.port`. Así, el mismo jar se configura distinto en cada entorno sin tocar sus ficheros, y los secretos no se guardan en el repositorio:

```bash
JWT_SECRET=otro-secreto-de-al-menos-32-bytes-de-longitud java -jar target/mvc-0.0.1-SNAPSHOT.jar
```

> **❓ Ejercicio 1:** _Externaliza alguna configuración del código del proyecto MVC._

> **❓ Ejercicio 2:** _Crea un fichero de propiedades para un nuevo perfil y añade las propiedades externalizadas anteriormente con otros valores. Arranca la aplicación para que utilice el nuevo perfil._

> **🧠 Autoevaluación:** ¿Por qué no conviene escribir en el código las credenciales de la BD?
> - [ ] Porque Java no permite cadenas largas.
> - [ ] Porque ralentiza el arranque.
> - [x] Porque cambian según el entorno y quedarían expuestas en el repositorio.
