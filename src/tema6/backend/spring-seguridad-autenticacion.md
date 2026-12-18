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

Un JWT son tres partes en Base64 separadas por puntos: `header.claims.signature`. Por ejemplo, este es el contenido de un token del API de contadores:

```json
{ "sub": "admin", "roles": ["USER", "ADMIN"], "iat": 1796829371, "exp": 1796832971 }
```

> **🧠 Autoevaluación:** El contenido de un JWT está codificado en Base64, no cifrado. ¿Qué impide entonces que un usuario edite su token para darse el rol `ADMIN`?
> - [x] La firma: al cambiar el contenido deja de coincidir, y el servidor rechaza el token.
> - [ ] Nada: por eso no se deben poner roles en un JWT.
> - [ ] La caducidad del token.

> **🧠 Autoevaluación:** ¿Por qué los JWT incluyen una caducidad (`exp`) corta, de minutos u horas?
> - [ ] Para que ocupen menos.
> - [ ] Porque el algoritmo de firma solo es seguro durante un tiempo.
> - [x] Porque el servidor no guarda estado y no puede "cerrar la sesión" de un token robado: solo deja de valer cuando caduca.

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

     @Bean public AuthenticationManager authenticationManager(UserDetailsService users) {
       return new ProviderManager(new DaoAuthenticationProvider(users));
     }

     @Bean public UserDetailsService users() {
       UserDetails user = User.withDefaultPasswordEncoder()
           .username("user").password("password").roles("USER").build();
       return new InMemoryUserDetailsManager(user);
     }
   }
   ```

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

     @Autowired AuthenticationManager authenticationManager;
     @Autowired JwtEncoder jwtEncoder;
     @Value("${jwt.minutes}") long minutes;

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

[^1]: Por defecto, Spring acepta tokens hasta 60 segundos después de su caducidad, para tolerar pequeñas diferencias entre los relojes de quien emite el token y quien lo valida.

[^2]: Los JWT usan la variante de Base64 para URLs, que cambia `+` y `/` por `-` y `_`. Por eso hay que deshacer ese cambio antes de usar `atob`.
