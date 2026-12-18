# Backend

## Spring

### Seguridad

#### Autorización

Spring Security permite crear usuarios con diferentes roles, de modo que se pueda configurar su acceso a los recursos de forma diferente. Para ello se utilizan las siguientes anotaciones:

- `@PreAuthorize("hasRole('ROLE')")`: para permitir el acceso solo a usuarios con rol 'ROLE' a los endpoints/recursos con esta anotación.

- `@EnableMethodSecurity`: en la clase de configuración de Spring Security, para habilitar la anterior anotación.

Con JWT, los roles viajan dentro del token en el _claim_ `roles`. Por defecto Spring solo lee los permisos del _claim_ `scope` (y les pone el prefijo `SCOPE_`), así que hay que indicarle también dónde están los roles y que les añada el prefijo `ROLE_` que espera `hasRole`. Para ello, añade este bean a `SecurityConfig`, que combina los dos (es el que usa el proyecto MVC y el que se explica en [claims a medida](spring-seguridad-autenticacion.md)):

```java
@Bean public JwtAuthenticationConverter jwtAuthenticationConverter() {
  JwtGrantedAuthoritiesConverter roles = new JwtGrantedAuthoritiesConverter();
  roles.setAuthoritiesClaimName("roles");   // ["USER", "ADMIN"]
  roles.setAuthorityPrefix("ROLE_");        // ➜ ROLE_USER, ROLE_ADMIN
  JwtGrantedAuthoritiesConverter scopes = new JwtGrantedAuthoritiesConverter();
                                            // "counters:read" ➜ SCOPE_counters:read
  JwtAuthenticationConverter converter = new JwtAuthenticationConverter();
  converter.setJwtGrantedAuthoritiesConverter(jwt -> {
    List<GrantedAuthority> authorities = new ArrayList<>(roles.convert(jwt));
    authorities.addAll(scopes.convert(jwt));
    return authorities;
  });
  return converter;
}
```

> **❓ Ejercicio:** _Añade la anotación `@EnableMethodSecurity` a la clase `SecurityConfig` y un nuevo usuario con rol `ADMIN`. Anota uno de los recursos del proyecto MVC con `@PreAuthorize("hasRole('ADMIN')")`. Obtén un token para cada usuario con `/api/login` e intenta acceder con cada uno de ellos. Explica el diferente código de error HTTP devuelto cuando hay un error de autenticación de cuando hay un error de autorización._