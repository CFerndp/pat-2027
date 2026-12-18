# Backend

## Jakarta EE

Cada lenguaje de programación define su propia arquitectura de aplicaciones web. [Jakarta Enterprise Edition](https://jakarta.ee/specifications/platform/11/) es la definida por la comunidad Java (antes se llamaba Java EE, y desde 2017 la gestiona la Eclipse Foundation; Spring Boot 4 se basa en Jakarta EE 11). Añade a la edición Java Standard (Java SE) funcionalidades extra para poder ejecutar aplicaciones en un servidor.

<object type="image/svg+xml" data="./files/img/jakarta-ee.excalidraw.svg" width="100%"></object>

Este entorno de ejecución permite tratar concurrentemente varias peticiones y respuestas, dirigirlas a las  aplicaciones MVC desplegadas en él, y que las excepciones en cada una no afecten al resto.

<object type="image/svg+xml" data="./files/img/concurrencia.excalidraw.svg" width="100%"></object>

Hay dos formas de montar ese entorno de ejecución:

| | Servidor de aplicaciones | Servidor embebido (Spring Boot) |
|-|--------------------------|---------------------------------|
| **Qué se instala** | Un servidor (WildFly, GlassFish, Tomcat...) en el que se despliegan una o varias aplicaciones empaquetadas como `.war` | Nada: el servidor (Tomcat por defecto) va dentro de la propia aplicación |
| **Qué se ejecuta** | Un proceso del servidor con varias aplicaciones dentro | Un jar ejecutable (`java -jar app.jar`): un proceso por aplicación |
| **Quién elige versiones** | El servidor fija las versiones de las librerías Jakarta EE | Cada aplicación elige las suyas |

Hoy lo más habitual es el servidor embebido: cada aplicación es independiente, se arranca igual en el portátil que en producción y encaja con el [despliegue](despliegue-monolitico.md) en contenedores o plataformas en la nube.