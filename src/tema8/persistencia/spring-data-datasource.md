# Persistencia
## Spring data
### Datasource

Representa **la conexión** (URL, credenciales, etc.) a una base de datos específica usando su driver JDBC. A continuación, vamos a crear un proyecto Spring Data JPA y configurar su base de datos[^1].

1. [Genera el esqueleto](https://start.spring.io/#!type=maven-project&language=java&packaging=jar&jvmVersion=25&groupId=edu.comillas.icai.gitt.pat.spring&artifactId=jpa&name=jpa&description=JPA&packageName=edu.comillas.icai.gitt.pat.spring.jpa&dependencies=web,data-jpa,h2) del proyecto y ábrelo en IntelliJ.

2. Añade la siguiente configuración al fichero de propiedades de la aplicación Spring Boot:
   ```properties
   spring.datasource.url=jdbc:h2:file:./dbdata
   spring.datasource.username=sa
   spring.h2.console.enabled=true
   spring.jpa.generate-ddl=true
   spring.sql.init.mode=always
   spring.sql.init.continue-on-error=true
   spring.jpa.defer-datasource-initialization=true
   spring.jpa.open-in-view=false
   ```

   La última propiedad desactiva _open-in-view_, que Spring Boot activa por defecto (y avisa de ello en las trazas al arrancar): mantener abierta la sesión de JPA durante toda la petición HTTP, incluso mientras se genera el JSON de la respuesta. Es cómodo, pero esconde consultas a la BD fuera de la capa de servicio, y mantiene ocupada una conexión durante toda la petición. Al desactivarlo, todo acceso a la BD debe ocurrir dentro de los servicios y sus [transacciones](spring-data-transacciones.md) (lo verás en [relaciones](spring-data-relaciones.md) y [DTO](spring-data-dto.md)).

3. Arranca la aplicación Spring Boot, y conéctate a la [consola de administración de la BD](http://localhost:8080/h2-console) utilizando las propiedades del datasource anteriores.

[^1]: Normalmente, las bases de datos son procesos (servidores) independientes de las aplicaciones (clientes) que los usan. Para simplificar, utilizaremos una [BD embebida](http://www.h2database.com/html/main.html) en la propia aplicación: <details><summary><i class="fa fa-picture-o" aria-hidden="true"></i></summary><br><object type="image/svg+xml" data="./files/img/h2.excalidraw.svg" width="100%"></object></details>.
