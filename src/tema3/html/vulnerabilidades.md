# HTML
## Vulnerabilidades

**HTML Injection** consiste en introducir código HTML malicioso en un formulario o parámetro de la URL que luego será utilizado como contenido en la propia web[^1]. Cuando lo inyectado es JavaScript[^2] se llama **XSS** (_Cross-Site Scripting_): el script se ejecuta en el navegador de la víctima con los permisos de la web legítima y puede, por ejemplo, robar sus cookies de sesión. Otro uso malicioso, que no necesita JavaScript, es inyectar un `iframe` que simula la página de "sesión caducada" de la web legítima para que la víctima vuelva a escribir sus credenciales, que llegarán al servidor del atacante (es un tipo de _phishing_)[^4].

A continuación vamos a demostrar la vulnerabilidad en una página que procesa el envío de un formulario[^3]:

<iframe src="./files/form-xss.html" width="100%" height="165" style="background:white;"></iframe>

1. Envía un comentario normal.
2. Envía este otro comentario: 
   ```html
   <img src='does-not-exist' onerror="alert('Enviando cookies: ' + document.cookie)">
   ```
3. Envía este otro: 
   ```html
   <iframe src="form-clickjacking.html" width="100%" height="175" style="background:white;" onload="this.scrollIntoView()"></iframe>
   ```

> **❓ Pregunta:** _¿Con qué cosa que ya hemos visto se podría arreglar esta vulnerabilidad?_

<details><summary>Defensas actuales (mira después de responder)</summary>

Las defensas actuales se combinan entre sí:
- **Escapar** siempre el contenido que viene del usuario al generar el HTML (los motores de plantillas como Thymeleaf lo hacen por defecto) y, en JavaScript, insertarlo con `textContent` en lugar de `innerHTML` (lo veremos en el tema de JavaScript).
- La cabecera HTTP **`Content-Security-Policy`** (CSP), que indica al navegador de qué orígenes puede cargar scripts, marcos, etc., y bloquea los scripts en línea como el `onerror` anterior.
- El atributo **`sandbox`** en los `iframe` que muestran contenido de terceros.
</details>

[^1]: Para que eso ocurra la aplicación web debe almacenar el contenido malicioso del atacante y/o servirlo a otros usuarios víctimas.

[^2]: Usando los eventos de un elemento HTML o insertando una sección `<script>`.

[^3]: El ejemplo usa una web estática que no es capaz de almacenar datos ni utiliza credenciales para su acceso, por lo que no se produce ningún riesgo. Un uso práctico de la vulnerabilidad requiere de una aplicación web real (bancos, foros, redes sociales, etc.).

[^4]: No hay que confundirlo con el _clickjacking_, en el que el atacante carga la web legítima en un `iframe` transparente encima de su propia página para que la víctima pulse en ella sin saberlo. Contra el _clickjacking_ se usa la cabecera `Content-Security-Policy: frame-ancestors`, que vimos en el apartado de marcos.
