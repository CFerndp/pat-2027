# Backend

## Spring

### Seguridad

#### Autenticación

> **💡 Concepto:** Hay varias formas de que el servidor sepa quién hace cada petición. Puede mantener una **cookie de sesión** (con el estado guardado en el servidor) o recibir el usuario y la contraseña en cada petición ([**autenticación básica**](../../tema2/http/respuestas.html#basic-auth)). Las API REST suelen usar **tokens**: el cliente envía una vez sus credenciales y recibe un token firmado, que después manda en cada petición en la cabecera `Authorization: Bearer <token>`. El formato más habitual es [JWT](https://www.jwt.io/introduction). Su contenido (usuario, roles, caducidad) lo puede leer cualquiera, pero solo el servidor puede firmarlo.

| | Cookie de sesión | Autenticación básica | Token (JWT) |
|-|------------------|----------------------|-------------|
| **Qué viaja** | Identificador de sesión | Usuario y contraseña | Token firmado |
| **Estado en servidor** | Sí, la sesión | No | No |
| **Caduca** | Sí | No | Sí |
| **Riesgo típico** | [CSRF](../../tema5/js/vulnerabilidades-csrf.md) | Exponer la contraseña | Robo del token ([XSS](../../tema5/js/vulnerabilidades-xss.md)) |

##### Anatomía de un JWT

Un JWT son tres partes en Base64 separadas por puntos: `header.claims.signature`.

<object type="image/svg+xml" data="./files/img/jwt-partes.svg" width="100%"></object>

1. **Header:** indica el algoritmo con el que se ha firmado (`HS256`, HMAC con SHA-256).
1. **Payload:** los datos del token, llamados **claims** (afirmaciones). Es la parte que decide qué sabe el servidor de quien hace la petición.
1. **Firma:** se calcula con el header, el payload y un secreto que solo conoce el servidor. Al recibir un token, el servidor vuelve a calcularla y la compara: si alguien ha tocado un solo carácter, no coincide.

El estándar ([RFC 7519](https://www.rfc-editor.org/rfc/rfc7519)) define unos **claims registrados**, con nombres cortos porque el token viaja en cada petición:

| Claim | Significado | Ejemplo |
|-------|-------------|---------|
| `sub` | _Subject_: a quién identifica el token. | `"admin"` |
| `iss` | _Issuer_: quién lo ha emitido. | `"pat-counters"` |
| `aud` | _Audience_: para qué API es válido. | `"counters-api"` |
| `iat` | _Issued at_: cuándo se emitió (segundos desde 1970). | `1796829371` |
| `exp` | _Expiration_: a partir de cuándo deja de valer. | `1796832971` |
| `nbf` | _Not before_: antes de cuándo todavía no vale. | `1796829371` |
| `jti` | _JWT ID_: identificador único del token. | `"7f3a…"` |

Además, cada aplicación puede añadir sus propios claims, como `roles`. Este es el payload de un token del API de contadores:

```json
{ "sub": "admin", "roles": ["USER", "ADMIN"], "iat": 1796829371, "exp": 1796832971 }
```

El flujo completo es siempre el mismo:

1. El cliente envía usuario y contraseña **una sola vez** a `POST /api/login`.
1. El servidor las comprueba y devuelve un token firmado con los claims que decida.
1. El cliente guarda el token y lo envía en cada petición: `Authorization: Bearer <token>`.
1. En cada petición, el servidor comprueba la firma y la caducidad, y usa los claims sin consultar ninguna base de datos.

> **🧠 Autoevaluación:** El contenido de un JWT está codificado en Base64, no cifrado. ¿Qué impide entonces que un usuario edite su token para darse el rol `ADMIN`?
> - [x] La firma: al cambiar el contenido deja de coincidir, y el servidor rechaza el token.
> - [ ] Nada: por eso no se deben poner roles en un JWT.
> - [ ] La caducidad del token.

> **🧠 Autoevaluación:** ¿Por qué los JWT incluyen una caducidad (`exp`) corta, de minutos u horas?
> - [ ] Para que ocupen menos.
> - [ ] Porque el algoritmo de firma solo es seguro durante un tiempo.
> - [x] Porque el servidor no guarda estado y no puede "cerrar la sesión" de un token robado: solo deja de valer cuando caduca.

##### Emitir y validar tokens en Spring

En Spring, el módulo _OAuth2 Resource Server_ de Spring Security valida los JWT de cada petición. En el proyecto MVC, el propio servidor también los emite cuando recibe unas credenciales correctas:

1. La configuración de seguridad protege `/api/**` con JWT y deja público `/api/login`. El token se firma con un secreto (HS256) de al menos 32 bytes, que se lee de las propiedades:

   ```java
   @Configuration @EnableWebSecurity
   public class SecurityConfig {
     @Value("${jwt.secret}") String secret;

     @Bean public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
       http.authorizeHttpRequests(authorize -> authorize
             .requestMatchers("/api/login").permitAll()
             .requestMatchers("/api/**", "/actuator/**").authenticated()
             .anyRequest().permitAll())
           .oauth2ResourceServer(oauth2 -> oauth2.jwt(Customizer.withDefaults()))
           .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
           .csrf(csrf -> csrf.ignoringRequestMatchers("/api/**"));
       return http.build();
     }

     private SecretKey key() {
       return new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
     }
     @Bean public JwtEncoder jwtEncoder() { return NimbusJwtEncoder.withSecretKey(key()).build(); }
     @Bean public JwtDecoder jwtDecoder() { return NimbusJwtDecoder.withSecretKey(key()).build(); }

     @Bean public PasswordEncoder passwordEncoder() {
       return PasswordEncoderFactories.createDelegatingPasswordEncoder();
     }

     @Bean public AuthenticationManager authenticationManager(UserDetailsService users, PasswordEncoder encoder) {
       DaoAuthenticationProvider provider = new DaoAuthenticationProvider(users);
       provider.setPasswordEncoder(encoder);
       return new ProviderManager(provider);
     }

     @Bean public UserDetailsService users(PasswordEncoder encoder) {
       UserDetails user = User.withUsername("user")
           .password(encoder.encode("password")).roles("USER").build();
       return new InMemoryUserDetailsManager(user);
     }
   }
   ```

   Las contraseñas nunca se guardan tal cual: el `PasswordEncoder` guarda un _hash_ (por defecto, bcrypt) precedido del algoritmo usado, por ejemplo `{bcrypt}$2a$10$...`. Al hacer login, se calcula el hash de la contraseña recibida y se compara con el guardado.

   ```properties
   jwt.secret=change-this-secret-to-a-random-one-of-32-bytes-or-more
   jwt.minutes=60
   ```

1. El endpoint de login comprueba las credenciales y devuelve un token firmado con el usuario, sus roles y la caducidad:

   ```java
   @RestController
   public class LoginController {
     public record Credentials(String username, String password) { }
     public record Token(String token) { }

     private final AuthenticationManager authenticationManager;
     private final JwtEncoder jwtEncoder;
     private final long minutes;

     // Inyección por constructor: las dependencias son final y la clase se puede crear en un test sin Spring
     public LoginController(AuthenticationManager authenticationManager, JwtEncoder jwtEncoder,
                            @Value("${jwt.minutes}") long minutes) {
       this.authenticationManager = authenticationManager;
       this.jwtEncoder = jwtEncoder;
       this.minutes = minutes;
     }

     @PostMapping("/api/login")
     public Token login(@RequestBody Credentials credentials) {
       Authentication authentication;
       try {
         authentication = authenticationManager.authenticate(
           UsernamePasswordAuthenticationToken.unauthenticated(credentials.username(), credentials.password()));
       } catch (AuthenticationException e) {
         throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
       }
       Instant now = Instant.now();
       JwtClaimsSet claims = JwtClaimsSet.builder()
         .subject(authentication.getName())
         .issuedAt(now)
         .expiresAt(now.plus(minutes, ChronoUnit.MINUTES))
         .claim("roles", authentication.getAuthorities().stream()
           .map(GrantedAuthority::getAuthority)
           .filter(role -> role.startsWith("ROLE_"))
           .map(role -> role.substring("ROLE_".length())).toList())
         .build();
       JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
       return new Token(jwtEncoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue());
     }
   }
   ```

Con `STATELESS`, Spring no crea una sesión para recordar al usuario: cada petición al API se autentica solo con su token. Las páginas SSR (como `/contact`) quedan públicas, porque el navegador no envía tokens al navegar.

> ⚠️ **Importante**: _El secreto firma todos los tokens: quien lo conozca puede fabricar tokens válidos para cualquier usuario. Nunca lo subas al repositorio; en producción léelo de una variable de entorno (`jwt.secret=${JWT_SECRET}`)._

> **❓ Ejercicio 1:** _Añade las clases y propiedades anteriores al proyecto MVC. Con Postman, haz `POST /api/login` con el cuerpo `{"username": "user", "password": "password"}`. Copia el token recibido y decodifica su contenido en la consola JavaScript del navegador con `atob(token.split('.')[1].replaceAll('-', '+').replaceAll('_', '/'))`[^2]. ¿Qué información contiene? ¿Qué ocurre si las credenciales son incorrectas?_

> **❓ Ejercicio 2:** _Llama al API de contadores `http://localhost:8080/api/counters*` sin token, con el token en la cabecera `Authorization: Bearer <token>`, y con un token al que le hayas cambiado un carácter. Explica el código de respuesta y la cabecera `WWW-Authenticate` de cada caso._

> **❓ Ejercicio 3:** _Pon `jwt.minutes=1`, reinicia la aplicación y obtén un token nuevo. Comprueba cuánto tiempo sigue siendo válido. ¿Es exactamente un minuto?_[^1]

##### Claims a medida: más allá de los roles

Lo que va en el token lo decide el servidor al emitirlo. Como el servidor lo recibe en cada petición, todo lo que guardes en él estará disponible sin consultar nada más. Es útil para tres tipos de información:

| Tipo | Ejemplo de claim | Para qué sirve |
|------|------------------|----------------|
| **Identidad** | `"name": "Ana Pérez"`, `"email": "ana@pat.icai"` | Mostrar quién está conectado, registrar quién hizo cada cambio. |
| **Permisos finos** | `"scope": "counters:read counters:write"` | Autorizar acciones concretas, no solo perfiles completos como `ADMIN`. |
| **Contexto** | `"department": "marketing"` | Decidir según atributos del usuario: su departamento, empresa, plan contratado... |

Un rol agrupa muchos permisos (un `ADMIN` puede hacer de todo), mientras que los permisos indican acciones sueltas (`counters:delete`). Así se puede dar a alguien permiso para borrar contadores sin hacerlo administrador.

###### ① Añadir los claims al emitir el token

En `LoginController`, los datos de cada usuario salen de un perfil. Aquí es un `Map` para simplificar; en una aplicación real vendría de la [base de datos](../../tema8/persistencia/persistencia.md):

```java
public record UserProfile(String name, String email, String department, List<String> permissions) { }

private final Map<String, UserProfile> profiles = Map.of(
  "user",  new UserProfile("Ana Pérez",  "ana@pat.icai",  "marketing", List.of("counters:read")),
  "admin", new UserProfile("Luis Gómez", "luis@pat.icai", "it",
                           List.of("counters:read", "counters:write", "counters:delete")));
```

```java
UserProfile profile = profiles.get(authentication.getName());
JwtClaimsSet claims = JwtClaimsSet.builder()
  .issuer("pat-counters")                                    // claim registrado: quién lo emite
  .subject(authentication.getName())
  .issuedAt(now)
  .expiresAt(now.plus(minutes, ChronoUnit.MINUTES))
  .claim("roles", roles)                                     // como antes
  .claim("name", profile.name())                             // identidad
  .claim("email", profile.email())
  .claim("department", profile.department())                 // contexto
  .claim("scope", String.join(" ", profile.permissions()))   // permisos finos
  .build();
```

El token del administrador contiene ahora:

```json
{
  "iss": "pat-counters", "sub": "admin", "iat": 1797591634, "exp": 1797595234,
  "roles": ["ADMIN", "USER"],
  "name": "Luis Gómez", "email": "luis@pat.icai", "department": "it",
  "scope": "counters:read counters:write counters:delete"
}
```

###### ② Leer los claims en un controlador

Con `@AuthenticationPrincipal`, Spring inyecta el token ya validado (`Jwt`) en el método. El endpoint `/api/me` devuelve los datos del usuario conectado en un [DTO de salida](spring-dto.md):

```java
@RestController
public class MeController {
  public record MeResponse(String username, String name, String email,
                           String department, List<String> roles) { }

  @GetMapping("/api/me")
  public MeResponse me(@AuthenticationPrincipal Jwt jwt) {
    return new MeResponse(jwt.getSubject(), jwt.getClaimAsString("name"),
      jwt.getClaimAsString("email"), jwt.getClaimAsString("department"),
      jwt.getClaimAsStringList("roles"));
  }
}
```

```json
{"username": "user", "name": "Ana Pérez", "email": "ana@pat.icai", "department": "marketing", "roles": ["USER"]}
```

De la misma forma, al crear un contador se puede guardar como `owner` el `jwt.getSubject()`, en lugar del `"anonymous"` del [ejemplo de DTO](spring-dto.md).

###### ③ Autorizar con los claims

El claim `scope` es el nombre estándar para los permisos. Spring lo entiende por defecto y convierte cada permiso en una autoridad con el prefijo `SCOPE_`. Para tener a la vez los roles y los permisos, el conversor de [autorización](spring-seguridad-autorizacion.md) combina los dos:

```java
@Bean public JwtAuthenticationConverter jwtAuthenticationConverter() {
  JwtGrantedAuthoritiesConverter roles = new JwtGrantedAuthoritiesConverter();
  roles.setAuthoritiesClaimName("roles");                  // ["ADMIN"] ➜ ROLE_ADMIN
  roles.setAuthorityPrefix("ROLE_");
  JwtGrantedAuthoritiesConverter scopes = new JwtGrantedAuthoritiesConverter();
                                                           // "counters:delete" ➜ SCOPE_counters:delete
  JwtAuthenticationConverter converter = new JwtAuthenticationConverter();
  converter.setJwtGrantedAuthoritiesConverter(jwt -> {
    List<GrantedAuthority> authorities = new ArrayList<>(roles.convert(jwt));
    authorities.addAll(scopes.convert(jwt));
    return authorities;
  });
  return converter;
}
```

Así se puede exigir un permiso concreto, o incluso cualquier otro claim, porque el `principal` es el propio `Jwt`:

```java
@DeleteMapping("/api/v2/counters/{name}")
@PreAuthorize("hasAuthority('SCOPE_counters:delete')")            // un permiso
public void delete(@PathVariable String name) { ... }

@GetMapping("/api/v2/stats")
@PreAuthorize("principal.getClaimAsString('department') == 'marketing'")   // un atributo
public Map<String, Integer> stats() { ... }
```

| Petición | `user` (marketing, `counters:read`) | `admin` (it, todos los permisos) |
|----------|-------------------------------------|----------------------------------|
| `DELETE /api/v2/counters/visits` | `403` | `200` |
| `GET /api/v2/stats` | `200` | `403` |

###### ④ Validar quién emitió el token

Si el servidor añade `iss`, también debe exigirlo al validar. Así rechaza tokens emitidos por otro sistema, aunque compartieran el secreto por error:

```java
@Bean public JwtDecoder jwtDecoder() {
  NimbusJwtDecoder decoder = NimbusJwtDecoder.withSecretKey(key()).build();
  decoder.setJwtValidator(JwtValidators.createDefaultWithIssuer("pat-counters"));  // firma, exp e iss
  return decoder;
}
```

Un token con otro emisor recibe `401` con `WWW-Authenticate: Bearer error="invalid_token", error_description="… The iss claim is not valid"`.

##### Qué no meter en un token

Un claim se lee sin la clave y viaja en cada petición, así que no todo debe ir en el token:

| ¿Va en el token? | Ejemplo | Por qué |
|------------------|---------|---------|
| ✅ Sí | Identificador, nombre, roles, permisos, departamento | Pocos datos, cambian poco y se usan en casi todas las peticiones. |
| ❌ No | Contraseñas, DNI, datos de salud o bancarios | Cualquiera que vea el token puede leerlos. |
| ❌ No | Listas grandes, como todos los contadores del usuario | El token viaja en cada petición, y los servidores limitan el tamaño de las cabeceras (unos 8 KB). |
| ⚠️ Con cuidado | Datos que cambian a menudo, como el `total` de un contador | El token es una foto del momento en que se emitió: hasta que caduca, sigue diciendo lo mismo. |

> **🧠 Autoevaluación:** A un usuario le quitan el permiso `counters:delete` mientras tiene un token válido durante 60 minutos más. ¿Qué ocurre?
> - [ ] Pierde el permiso al instante, porque Spring consulta los perfiles en cada petición.
> - [x] Puede seguir borrando contadores hasta que caduque su token, porque el permiso va dentro del token firmado.
> - [ ] El token deja de ser válido porque su contenido ya no coincide con el perfil.
>
> _Es el precio de no guardar estado: el servidor confía en lo que dice el token. Por eso conviene que caduque pronto, y en las aplicaciones reales se combina con un token de refresco que se renueva consultando los datos actuales._

> **🧠 Autoevaluación:** ¿Qué diferencia hay entre `hasRole('ADMIN')` y `hasAuthority('SCOPE_counters:delete')`?
> - [ ] Ninguna, son dos formas de escribir lo mismo.
> - [x] La primera exige un perfil completo; la segunda, solo el permiso para esa acción concreta.
> - [ ] `hasRole` solo funciona con sesiones y `hasAuthority` solo con JWT.

> **🧠 Autoevaluación:** Un compañero propone guardar en el token la lista de todos los contadores que ha creado el usuario, para no consultarlos. ¿Qué le dirías?
> - [ ] Que es buena idea, porque evita consultas.
> - [x] Que no: el token crecería sin límite, viajaría en cada petición y no se enteraría de los contadores nuevos hasta renovarse.
> - [ ] Que solo es buena idea si se cifra el token.

> **❓ Ejercicio 4:** _Añade los claims `name`, `email`, `department` y `scope` al token, el conversor que combina roles y permisos, y el endpoint `/api/me`. Obtén un token para cada usuario, decodifícalo y comprueba la respuesta de `/api/me`. Protege `DELETE /api/counters/{name}` con `hasAuthority('SCOPE_counters:delete')` en lugar de `hasRole('ADMIN')` y comprueba que ahora puedes darle ese permiso a `user` sin hacerlo administrador._

> **❓ Ejercicio 5:** _Añade el `iss` al token y su validación al `JwtDecoder`. Después, cambia el emisor en `LoginController` a `"otro"` sin cambiar el decoder: ¿qué responde el API con los tokens nuevos? ¿Y con los que obtuviste antes del cambio? Explica por qué._

[^1]: Por defecto, Spring acepta tokens hasta 60 segundos después de su caducidad, para tolerar pequeñas diferencias entre los relojes de quien emite el token y quien lo valida.

[^2]: Los JWT usan la variante de Base64 para URLs, que cambia `+` y `/` por `-` y `_`. Por eso hay que deshacer ese cambio antes de usar `atob`.
