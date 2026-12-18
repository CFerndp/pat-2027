# HTTP
## Respuestas

Las respuestas HTTP tienen un formato similar al de las peticiones, y están compuestas por: línea de estado (`HTTP/{version} {código} {descripción}`), cabeceras y cuerpo. Los códigos de estado se agrupan en 5 categorías: `1xx` informativo, `2xx` éxito, `3xx` redirección, `4xx` error del cliente y `5xx` error del servidor.

1. Un ejemplo de respuesta `1xx` se produce cuando se cambia de protocolo de comunicación con el servidor, como en el caso de WebSockets[^1]. Este servidor solo acepta conexiones seguras, así que usa `openssl` (como en el último paso de [Conexiones](conexiones.md)) para hacer la siguiente petición:
   ```bash
   openssl s_client -quiet -connect echo.websocket.org:443
   ```
   ```http
   GET / HTTP/1.1
   Host: echo.websocket.org
   Upgrade: websocket
   Connection: Upgrade
   Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
   Sec-WebSocket-Version: 13

   ```

1. La respuesta `2xx` más común es `200 OK` que suele venir acompañada de un cuerpo. Éste se envía de manera similar al visto en un `POST` y va acompañado de las mismas cabeceras. Usa este `telnet` para hacer las siguientes peticiones:
   ```bash
   telnet httpbin.org 80
   ```
   ```http
   GET /image/png HTTP/1.0
   Host: httpbin.org

   ```
   ```http
   GET /gzip HTTP/1.0
   Host: httpbin.org

   ```
   > **❓ Pregunta:** _Si tuvieras que implementar un navegador web ¿qué cabeceras HTTP de la respuesta mirarías para saber interpretar y procesar cada uno de los cuerpos de las respuestas anteriores?_

1. Un caso típico de redirección `3xx` sucede cuando se navega a una web usando `http` para redirigir a `https`. Usa este `telnet` para hacer la siguiente petición:
   ```bash
   telnet github.com 80
   ```
   ```http
   HEAD / HTTP/1.1
   Host: github.com

   ```
   > **❓ Pregunta:** _En la respuesta anterior, ¿a qué URL se indica al cliente que se redirija? Razona por qué en este caso de uso es lógico que sea redirección permanente, y no temporal._

1. Los errores `4xx` corresponden a peticiones incorrectas, y normalmente repetirlas no va a hacer que funcione <a name="4xx"></a>. El ejemplo típico es cuando se solicita un recurso inexistente: `404 Not Found`. Otro ejemplo ocurre cuando una web solicita credenciales para acceder. Usa este `telnet` para hacer las siguientes peticiones:
   ```bash
   telnet httpbin.org 80
   ```
   ```http
   GET /basic-auth/user/pass HTTP/1.0
   Host: httpbin.org

   ```
   ```http
   GET /basic-auth/user/pass HTTP/1.0
   Host: httpbin.org
   Authorization: Basic dXNlcjpwYXNz

   ```
   > **❓ Pregunta:** _La autenticacion básica no cifra el usuario y password de manera segura[^2]<a name="basic-auth"></a>. Para asegurar que no se comprometen ¿qué otra cosa deberíamos usar con este tipo de autenticación?_

1. Los errores `5xx` corresponden a problemas en el servidor, como servidor sobrecargado o errores de implementación del servicio. Usa este `telnet` para hacer la siguiente petición, que simula un servidor sobrecargado:
   ```bash
   telnet httpbin.org 80
   ```
   ```http
   GET /status/503 HTTP/1.0
   Host: httpbin.org

   ```

> **🧠 Autoevaluación:** ¿Qué familia de códigos indica un error en la petición del cliente, que no se arreglará repitiéndola igual?
> - [ ] `3xx`
> - [x] `4xx`
> - [ ] `5xx`

[^1]: [WebSocket](https://en.wikipedia.org/wiki/WebSocket) es otro protocolo de comunicación al nivel de HTTP pero que no sigue el modelo petición-respuesta y usa tramas binarias para intercambiar la información.

[^2]: En el esquema de autenticación básica el `user:password` se codifica en [Base64](https://en.wikipedia.org/wiki/Base64).