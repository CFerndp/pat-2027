# Backend
## Maven

Ningún proyecto se programa desde cero: a lo largo del curso usarás librerías para crear APIs web, validar datos, proteger endpoints, acceder a bases de datos o documentar el API. Alguien tiene que descargarlas, en la versión correcta y con todo lo que ellas a su vez necesitan. De eso se encarga **Maven**.

> **💡 Concepto:** [Maven](https://maven.apache.org/) es la herramienta de **construcción** y **gestión de dependencias** de Java. Lees en un fichero, el `pom.xml`, qué librerías necesita tu proyecto; Maven las descarga de un repositorio público, compila tu código, ejecuta los tests y empaqueta la aplicación, siempre con los mismos comandos.

### El `pom.xml`

Cada proyecto Maven tiene en su raíz un fichero `pom.xml` (_Project Object Model_). Este es un resumen del proyecto MVC del curso:

```xml
<project>
  <modelVersion>4.0.0</modelVersion>

  <!-- ❶ El "padre": Spring Boot fija las versiones de cientos de librerías -->
  <parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.2.1</version>
  </parent>

  <!-- ❷ Las coordenadas de TU proyecto -->
  <groupId>edu.comillas.icai.gitt.pat.spring</groupId>
  <artifactId>mvc</artifactId>
  <version>0.0.1-SNAPSHOT</version>

  <properties>
    <java.version>25</java.version>
  </properties>

  <!-- ❸ Las librerías que necesita -->
  <dependencies>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-test</artifactId>
      <scope>test</scope>
    </dependency>
  </dependencies>

  <!-- ❹ Plugins: cómo se construye (aquí, un jar ejecutable) -->
  <build>
    <plugins>
      <plugin>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-maven-plugin</artifactId>
      </plugin>
    </plugins>
  </build>
</project>
```

Cada librería (y cada proyecto) se identifica con tres **coordenadas**:

| Coordenada | Qué es | Ejemplo |
|------------|--------|---------|
| `groupId` | Organización, como un paquete Java al revés. | `org.springframework.boot` |
| `artifactId` | Nombre de la librería. | `spring-boot-starter-webmvc` |
| `version` | Versión concreta. | `4.2.1` |

Se suelen escribir juntas, separadas por `:`, por ejemplo `com.google.guava:guava:33.8.0-jre`.

### De dónde salen las librerías

<object type="image/svg+xml" data="./files/img/maven-flujo.svg" width="100%" style="max-width:820px"></object>

1. Maven lee las dependencias del `pom.xml`.
2. Las busca primero en tu **repositorio local**, la carpeta `~/.m2/repository` de tu ordenador.
3. Si no están, las descarga de **[Maven Central](https://central.sonatype.com/)**, el repositorio público donde se publican casi todas las librerías Java, y las guarda en `~/.m2` para la próxima vez.

Por eso la primera compilación de un proyecto tarda (descarga cientos de ficheros) y las siguientes son rápidas. La carpeta `~/.m2` se comparte entre todos tus proyectos: si dos proyectos usan la misma versión de una librería, se descarga una sola vez.

### Dependencias transitivas

Las librerías también usan otras librerías. Si tu proyecto depende de `spring-boot-starter-validation`, Maven descarga también todo lo que éste necesita, y lo que necesitan esas, etc. Son las **dependencias transitivas**. Puedes ver el árbol completo con:

```bash
./mvnw dependency:tree
```

```text
edu.comillas.icai.gitt.pat.spring:mvc:jar:0.0.1-SNAPSHOT
\- org.springframework.boot:spring-boot-starter-validation:jar:4.2.1:compile
   \- org.springframework.boot:spring-boot-validation:jar:4.2.1:compile
      +- org.apache.tomcat.embed:tomcat-embed-el:jar:11.0.30:compile
      \- org.hibernate.validator:hibernate-validator:jar:9.1.6.Final:compile
         \- jakarta.validation:jakarta.validation-api:jar:3.1.1:compile
```

Una sola línea en el `pom.xml` ha traído Hibernate Validator, que es quien de verdad comprueba las anotaciones como `@NotBlank`. El proyecto MVC completo declara diez dependencias, pero acaba usando más de cien.

### Spring Boot: starters y versiones gestionadas

Si te fijas, las dependencias de Spring del `pom.xml` **no llevan `<version>`**. Las fija el padre `spring-boot-starter-parent`: cada versión de Spring Boot trae una lista de versiones de librerías que se han probado juntas. Así no tienes que averiguar qué versión de Hibernate Validator funciona con qué versión de Spring.

- Los **starters** (`spring-boot-starter-*`) son dependencias "paquete": cada una agrupa todo lo necesario para una funcionalidad. Las que irás añadiendo en el curso:

| Starter | Para qué | Lo verás en |
|---------|----------|-------------|
| `spring-boot-starter-webmvc` | Controladores, API REST, servidor Tomcat embebido | [Spring MVC](spring-mvc.md) |
| `spring-boot-starter-thymeleaf` | Plantillas HTML (SSR) | [SSR](spring-mvc-ssr.md) |
| `spring-boot-starter-validation` | `@Valid`, `@NotBlank`... | [Validaciones](spring-validaciones.md) |
| `spring-boot-starter-security-oauth2-resource-server` | Seguridad con JWT | [Seguridad](spring-seguridad.md) |
| `spring-boot-starter-restclient` | Llamar a otras APIs con `RestClient` | [Cliente HTTP](spring-cliente.md) |
| `spring-boot-starter-actuator` | Salud y métricas | [Spring Actuator](despliegue-monitorizacion-actuator.md) |
| `spring-boot-starter-test` | JUnit, Mockito, AssertJ (`scope` test) | [Tests](../../tema7/tests/herramientas-unit-junit.md) |
| `spring-boot-starter-data-jpa` | Acceso a bases de datos con JPA | [Spring Data](../../tema8/persistencia/spring-data.md) |
| `spring-boot-starter-flyway` | Migraciones de base de datos | [Migraciones](../../tema8/persistencia/spring-data-migraciones.md) |

- Las librerías que **no** gestiona Spring Boot sí necesitan `<version>`. Por ejemplo, la de [OpenAPI](spring-openapi.md) (`springdoc-openapi-starter-webmvc-ui`). Si la olvidas, Maven se niega a construir:

```text
[ERROR] 'dependencies.dependency.version' for com.google.guava:guava:jar is missing.
```

### Ámbitos (`scope`)

No todas las dependencias se necesitan siempre:

| `scope` | Disponible en | Ejemplo |
|---------|---------------|---------|
| `compile` (por defecto) | Código, tests y el jar final | `spring-boot-starter-webmvc` |
| `test` | Solo en `src/test`; no va al jar | `spring-boot-starter-test` |
| `runtime` | Al ejecutar, pero no al compilar | El driver de la base de datos (`h2`) |

### Comandos

Los proyectos que genera Spring Boot traen el **wrapper** `mvnw` (`mvnw.cmd` en Windows): un pequeño script que descarga la versión correcta de Maven la primera vez. No hace falta instalar Maven; todo el equipo usa la misma versión.

```bash
./mvnw compile            # Descarga dependencias y compila src/main
./mvnw test               # Compila y ejecuta los tests
./mvnw package            # Tests + crea el jar en target/
./mvnw spring-boot:run    # Arranca la aplicación
./mvnw dependency:tree    # Muestra el árbol de dependencias
```

Cada comando ejecuta una **fase** y todas las anteriores: `package` incluye `compile` y `test`. Para saltarse los tests (solo si sabes por qué): `./mvnw package -DskipTests`.

> 🔍 **Nota:** _En IntelliJ, tras editar el `pom.xml` aparece un icono de Maven flotante ("Load Maven Changes"): púlsalo para que el IDE descargue las dependencias nuevas. También tienes la pestaña "Maven" a la derecha, con todas las fases para ejecutarlas con doble clic._

### Añadir una dependencia, paso a paso

Imagina que quieres convertir nombres de contador como `pageVisits` en `page-visits`. La librería [Guava](https://github.com/google/guava) de Google ya lo hace:

1. **Búscala** en [Maven Central](https://central.sonatype.com/artifact/com.google.guava/guava) y copia el fragmento de la pestaña "Maven" con la última versión.
2. **Pégala** dentro de `<dependencies>` en el `pom.xml`. Como Spring Boot no gestiona Guava, lleva versión:
   ```xml
   <dependency>
     <groupId>com.google.guava</groupId>
     <artifactId>guava</artifactId>
     <version>33.8.0-jre</version>
   </dependency>
   ```
3. **Recarga** Maven en IntelliJ (o ejecuta `./mvnw compile`).
4. **Úsala**:
   ```java
   import com.google.common.base.CaseFormat;

   String slug = CaseFormat.LOWER_CAMEL.to(CaseFormat.LOWER_HYPHEN, "pageVisits");   // "page-visits"
   ```

Para una dependencia de Spring Boot es igual, pero sin `<version>`. Es lo que harás en el apartado de [Validaciones](spring-validaciones.md) con `spring-boot-starter-validation`.

> **🧠 Autoevaluación:** ¿Por qué `spring-boot-starter-validation` no lleva `<version>` en el `pom.xml`?
> - [ ] Porque Maven siempre descarga la última versión.
> - [x] Porque el padre `spring-boot-starter-parent` fija una versión probada con el resto de Spring.
> - [ ] Porque los starters no tienen versión.
>
> _Si no hay padre que la gestione (como con Guava o springdoc), la versión es obligatoria y Maven da error si falta._

> **🧠 Autoevaluación:** Añades JUnit con `<scope>test</scope>`. ¿Qué ocurre?
> - [ ] No se puede usar en ninguna parte.
> - [x] Se puede usar en `src/test`, pero no en `src/main` ni se incluye en el jar.
> - [ ] Se incluye en el jar para poder ejecutar los tests en producción.

> **🧠 Autoevaluación:** Clonas el proyecto de un compañero y ejecutas `./mvnw test` sin tener Maven instalado. ¿Qué pasa?
> - [ ] Falla: hay que instalar Maven antes.
> - [x] El wrapper descarga Maven y después las dependencias que falten en `~/.m2`.
> - [ ] Falla: las dependencias deberían estar subidas al repo.
>
> _Igual que `node_modules` en npm, las librerías no se suben a git: se descargan a partir del `pom.xml`._

> **❓ Ejercicio:** _En el proyecto que generaste en [Spring MVC](spring-mvc.md), ejecuta `./mvnw dependency:tree` y busca qué servidor web embebido trae `spring-boot-starter-webmvc`. Después añade Guava como se explica arriba y usa `CaseFormat` en un endpoint `GET /api/slug?name=pageVisits` que devuelva `page-visits`. ¿Qué error da Maven si quitas la `<version>`?_
