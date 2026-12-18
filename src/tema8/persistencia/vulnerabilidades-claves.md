# Persistencia
## Vulnerabilidades
### Contraseñas

> **💡 Concepto:** Las contraseñas **nunca** se guardan tal cual ni cifradas, sino como un **hash** calculado con un algoritmo lento y con **sal** (un valor aleatorio distinto para cada usuario). Para comprobar una contraseña se vuelve a calcular su hash y se compara. Así, si alguien roba la BD, no puede recuperar las contraseñas originales.

En el API de contadores, la columna `credentials` guarda la cabecera `Basic YWRtaW5AZS5tOmFkbWlu`. Es [Base64](https://en.wikipedia.org/wiki/Base64), que se decodifica sin ninguna clave: equivale a guardar `admin@e.m:admin` en texto plano.

| Forma de guardarla | Si roban la BD... |
|--------------------|-------------------|
| Texto plano o Base64 | Tienen todas las contraseñas |
| Cifrada | Las tienen todas si también roban la clave de cifrado |
| Hash rápido (MD5, SHA-256) | Pueden probar miles de millones de contraseñas por segundo |
| **Hash lento con sal (BCrypt, Argon2)** | Cada intento es costoso, y una misma contraseña da hashes diferentes en cada usuario |

Spring proporciona estos algoritmos en la librería `spring-security-crypto`, sin necesidad de configurar todo Spring Security:

```xml
<dependency>
  <groupId>org.springframework.security</groupId>
  <artifactId>spring-security-crypto</artifactId>
</dependency>
```

```java
PasswordEncoder encoder = new BCryptPasswordEncoder();
String hash = encoder.encode("admin");   // $2a$10$6LS6VEXiczf7ZR9HpI3fe.vS21DNLT...
boolean ok = encoder.matches("admin", hash);   // true
```

> **🧠 Autoevaluación:** Se llama dos veces a `encoder.encode("admin")`. ¿Qué ocurre?
> - [x] Devuelve dos hashes diferentes, porque cada uno usa una sal aleatoria que se guarda dentro del propio hash.
> - [ ] Devuelve el mismo hash las dos veces, si no, no se podría comprobar la contraseña.
> - [ ] La segunda vez lanza una excepción.
>
> _Por eso se comprueba con `matches` (que extrae la sal del hash guardado) y no comparando hashes con `equals`._

> **❓ Ejercicio:** _Modifica el API de contadores para guardar las contraseñas con BCrypt:_
> 1. _Añade la dependencia anterior y genera con `encoder.encode` el hash de cada contraseña de `data.sql`. Sustituye con ellos los valores de la columna `credentials`._
> 2. _Añade `User findByEmail(String email)` a `UserRepository`._
> 3. _Cambia `authenticate` en `CounterService` para que: decodifique la cabecera `Authorization` (`Base64.getDecoder()`), separe el email y la contraseña por `:`, busque el usuario por email, y compruebe la contraseña con `encoder.matches`._
> 4. _Comprueba que el test E2E con el usuario `admin@e.m` sigue funcionando, y que en la [consola de la BD](http://localhost:8080/h2-console) ya no se pueden leer las contraseñas._
