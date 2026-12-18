# Backend

## Despliegue

### Monolítico

Todas las funcionalidades de un servicio se despliegan en un único servidor/proceso (monolito). Se gestiona como una entidad indivisible que escala replicando el proceso completo o aumentando la capacidad de su servidor (escalado vertical).

> **💡 Concepto:** Un monolito no es un error de diseño: es más sencillo de desarrollar, probar, desplegar y depurar. Para la mayoría de aplicaciones nuevas, un **monolito modular** (bien dividido internamente en módulos) es el punto de partida recomendado, y se extraen microservicios solo cuando hay una necesidad clara.

<object type="image/svg+xml" data="./files/img/monolith.excalidraw.svg" width="100%"></object>

#### Desplegar el proyecto MVC

Una aplicación Spring Boot se despliega como un único **jar ejecutable**, que lleva dentro el código, todas sus librerías y el servidor web ([embebido](jakarta.md)):

1. Se empaqueta con Maven (ejecuta también los tests):

   ```bash
   ./mvnw package
   ```

   El resultado es `target/mvc-0.0.1-SNAPSHOT.jar` (el nombre sale del `artifactId` y la `version` del `pom.xml`).

1. En el servidor solo hace falta Java 25 para arrancarlo:

   ```bash
   java -jar target/mvc-0.0.1-SNAPSHOT.jar
   ```

1. La configuración de cada entorno no se toca dentro del jar: se pasa con [variables de entorno](spring-configuracion.md), que tienen prioridad sobre los ficheros de propiedades. Por ejemplo, para usar el perfil `prd` con su propio secreto JWT y puerto:

   ```bash
   SPRING_PROFILES_ACTIVE=prd JWT_SECRET=un-secreto-aleatorio-de-al-menos-32-bytes SERVER_PORT=8081 \
     java -jar target/mvc-0.0.1-SNAPSHOT.jar
   ```

En la práctica, ese jar no se suele copiar a mano a un servidor: se sube a una plataforma como servicio (PaaS) como Heroku, Render, Fly.io, Azure App Service o Google Cloud Run, que lo arranca, le pasa las variables de entorno, reparte el tráfico entre sus réplicas y lo reinicia si falla (consultando su [endpoint de salud](despliegue-monitorizacion-actuator.md)).

> 🔍 **Nota:** _Por defecto, Tomcat atiende cada petición en un hilo del sistema operativo, y el número de hilos limita cuántas peticiones simultáneas puede esperar (por ejemplo, a la BD o a otro API). Con Java 21 o superior, `spring.threads.virtual.enabled=true` hace que use **hilos virtuales**, mucho más ligeros, y el mismo monolito aguanta muchas más peticiones concurrentes sin cambiar el código._
