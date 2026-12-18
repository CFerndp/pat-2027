# JavaScript
## Vulnerabilidades

### <abbr title="Cross-Site Request Forgery">CSRF</abbr>

Esta vulnerabilidad explota las posibles [cookies](../../tema2/http/cookies.html) de sesión que tiene abiertas la víctima. El atacante crea cuidadosamente un enlace o formulario para que apunte a una URL que realiza una operación en la web vulnerable. Esa operación será automáticamente autorizada gracias a la presencia de la cookie de sesión de dicha web.

Un ejemplo básico sería incluir esto en un correo electrónico o en una web maliciosa:
```html
<a href='https://banco.com/retirar?cantidad=1000&destino=cuenta-del-atacante'>
  Pulsa aquí para ver tu regalo
</a>
```
<details><summary>Diagrama CSRF</summary><br>
<object type="image/svg+xml" data="./files/csrf.excalidraw.svg" width="100%"></object>
</details>

Para prevenir el CSRF:
1. Añadir un paso de confirmación del usuario para evitar la autorización automática.
1. **Nunca cambiar el estado con `GET`**: retirar dinero, borrar o modificar datos debe hacerse con `POST`, `PUT` o `DELETE`. Un simple enlace o una imagen solo pueden lanzar peticiones `GET`.
1. Utilizar cookies con [`SameSite`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies#samesite_attribute):
   - `Strict`: la cookie no se envía en ninguna petición que venga de otro sitio.
   - `Lax`: no se envía en peticiones desde otro sitio, **salvo** al navegar con `GET` (pulsar un enlace). Por eso no protege al ejemplo anterior: otro motivo para no cambiar estado con `GET`. Chrome y Edge aplican `Lax` por defecto a las cookies que no indican `SameSite`, pero Firefox y Safari no, así que hay que indicarlo siempre en la cookie.
1. Programáticamente incluir un token y/o cabecera HTTP especial en las peticiones legítimas, que el servidor validará para autorizar la operación<a name="token"></a>. Al contrario que las cookies, estos tokens/cabeceras no se envían automáticamente, y el atacante no dispone de sus valores para incluirlos en su petición. Spring Security lo hace por defecto en las aplicaciones con sesión: añade un token CSRF oculto a cada formulario y rechaza los `POST`/`PUT`/`DELETE` que no lo traigan.

> 🔍 **Nota:** _[CORS](apis-http.md) no protege contra CSRF: solo impide que el JS de otro origen **lea** la respuesta, pero la petición llega al servidor y se ejecuta igualmente (con la cookie incluida). Las APIs que reciben el token JWT en la cabecera `Authorization` no sufren CSRF, porque el navegador no añade esa cabecera automáticamente._

> **🧠 Autoevaluación:** ¿Por qué funciona un ataque CSRF?
> - [x] Porque el navegador envía automáticamente las cookies de sesión de la web víctima.
> - [ ] Porque el atacante roba la contraseña del usuario.
> - [ ] Porque el atacante inyecta JavaScript en la web víctima.
