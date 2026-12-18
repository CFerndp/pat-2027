# Backend

## Spring

### Seguridad

El módulo de [Spring Security](https://docs.spring.io/spring-security/reference/index.html) añade mecanismos de [autenticación](https://docs.spring.io/spring-security/reference/servlet/authentication/index.html) (identificación del usuario), [autorización](https://docs.spring.io/spring-security/reference/servlet/authorization/index.html) (control de acceso) y protección frente a vulnerabilidades web como [CSRF](../../tema5/js/vulnerabilidades-csrf.html)[^1]. Algunos de ellos permiten construir las aplicaciones separando totalmente su lógica principal de su lógica de acceso (que suele delegarse en servicios externos usando SSO[^2], OAuth[^3] u OIDC[^4]). Cada vez más servicios permiten además entrar sin contraseña con _passkeys_[^5].

> **❓ Ejercicio:** _Para habilitar Spring Security, con soporte para autenticar con tokens JWT, añade la siguiente dependencia al proyecto MVC (ver [Maven](maven.md)):_
> ```xml
> <dependency>
>   <groupId>org.springframework.boot</groupId>
>   <artifactId>spring-boot-starter-security-oauth2-resource-server</artifactId>
> </dependency>
> ```

[^1]: Por ejemplo, añade un campo oculto a los formularios con un token que será requerido cuando se procese en el servidor. Ese campo distinguirá aquellas peticiones legítimas de las realizadas [maliciosamente](../../tema5/js/vulnerabilidades-csrf.html#token).

[^2]: [Single Sign-On](https://es.wikipedia.org/wiki/Single_Sign-On) (SSO) no es un protocolo sino un objetivo: que los usuarios solo se tengan que autenticar una vez para utilizar un conjunto de servicios. Se puede conseguir con distintos protocolos: el clásico en empresas es [SAML](https://es.wikipedia.org/wiki/Security_Assertion_Markup_Language), que intercambia mensajes XML firmados, aunque hoy también es muy habitual conseguirlo con OIDC[^4]. El flujo de SAML es este: <details><summary><i class="fa fa-picture-o" aria-hidden="true"></i></summary><br><object type="image/svg+xml" data="./files/img/sso.excalidraw.svg" width="100%"></object><br></details>

[^3]: [OAuth 2](https://es.wikipedia.org/wiki/OAuth) es un protocolo de **autorización**, no de autenticación: permite a los usuarios autorizar a terceras aplicaciones a que accedan a sus datos en otro servicio sin darles sus credenciales. La aplicación recibe un _access token_, que puede ser un JWT o un identificador opaco: OAuth no fija su formato. Usa un mecanismo diferente dependiendo de si quien accede es una aplicación por sí misma (client credentials) o en nombre de una persona (authorization code, cuyo flujo es este: <details><summary><i class="fa fa-picture-o" aria-hidden="true"></i></summary><br><object type="image/svg+xml" data="./files/img/oauth.excalidraw.svg" width="100%"></object><br></details>).

[^4]: [OpenID Connect](https://openid.net/developers/how-connect-works/) (OIDC) es una capa sobre OAuth 2 que añade la **autenticación**: además del access token, devuelve un _ID token_ (siempre un JWT) con información estandarizada del usuario identificado. Es lo que hay detrás de botones como "Iniciar sesión con Google".

[^5]: Las [passkeys](https://passkeys.dev/) sustituyen la contraseña por un par de claves guardado en el dispositivo (desbloqueado con huella, cara o PIN), y Spring Security ya [las soporta](https://docs.spring.io/spring-security/reference/servlet/authentication/passkeys.html).
