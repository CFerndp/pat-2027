# Backend

## Spring

### Seguridad

#### CORS

> **💡 Concepto:** Por seguridad, el navegador **bloquea** que el JavaScript de una web lea las respuestas de otro origen (esquema + dominio + puerto)[^1]. [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) es el mecanismo con el que el **servidor** declara qué otros orígenes sí pueden llamarle. Lo decide el servidor, pero lo aplica el navegador.

Es lo que ocurre cuando el frontend se sirve desde un origen (por ejemplo, `http://127.0.0.1:3000` con Live Preview) y el API desde otro (`http://localhost:8080`). Antes de las peticiones con cuerpo JSON o cabeceras propias, el navegador envía una petición de comprobación (_preflight_) con el método `OPTIONS`. El servidor responde con cabeceras `Access-Control-Allow-*`, y el navegador solo continúa si el origen está permitido.

En Spring se configura así:

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
  @Override public void addCorsMappings(CorsRegistry registry) {
    registry.addMapping("/api/**")
            .allowedOrigins("http://127.0.0.1:3000")
            .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE");
  }
}
```

Si el proyecto usa Spring Security, hay que activar también `.cors(Customizer.withDefaults())` en su configuración, para que la petición _preflight_ no se rechace antes por falta de autenticación.

> **🧠 Autoevaluación:** ¿Protege CORS a tu API de un atacante que la llama con `curl` o Postman?
> - [ ] Sí, el servidor rechaza los orígenes no permitidos.
> - [x] No: CORS lo aplica el navegador, y `curl` o Postman lo ignoran.
> - [ ] Solo si se configura `allowedMethods`.
>
> _CORS protege a los **usuarios** de que una web maliciosa use su navegador para leer datos de otra web. Para proteger el API hacen falta autenticación y autorización._

> **❓ Ejercicio:** _Descomprime el [frontend de contadores](../../tema7/tests/files/frontend.zip) y, en su `index.js`, cambia las URLs `/api/...` (incluida la de login) por `http://localhost:8080/api/...`. Ábrelo con Live Preview de VS Code con el proyecto MVC arrancado. Inicia sesión desde el formulario de la página y observa el error en la consola del navegador. Añade la configuración CORS anterior al proyecto MVC, poniendo en `allowedOrigins` el origen exacto que aparece en la barra de direcciones (`localhost` y `127.0.0.1` son orígenes distintos), y comprueba en la pestaña "Red" la petición `OPTIONS` y sus cabeceras._

[^1]: Es la [política del mismo origen](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy) que verás en detalle en el [tema de JavaScript](../../tema5/js/apis-http.md).
