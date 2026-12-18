# Persistencia
## Spring Data
### Entidades

Representan las propiedades de una **tabla del modelo**, indicando sus tipos, nombres y restricciones. Al mismo tiempo, estos objetos contendrán los datos de sus filas cuando hagamos consultas sobre la tabla.

```java
@Entity public class Counter {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY) public Long id;

  @Column(nullable = false, unique = true) public String name;

  @Column(nullable = false) public Long total;
}
```

> **❓ Ejercicio 1:** _Añade la clase anterior al proyecto JPA, en un paquete llamado "entity". Arranca la aplicación, entra en la [consola de la BD](http://localhost:8080/h2-console), y explica la correspondencia entre lo que hay en BD y lo definido en la entidad._

> **❓ Ejercicio 2:** _Añade las entidades `User` y `Operation` al proyecto JPA para que se correspondan con su esquema de BD [ya diseñado](relacionales.md). Comprueba el resultado en la consola de la BD, ejecutando `SCRIPT NODATA`, y señala las diferencias con respecto al [codificado manualmente](sql.md)._

> ⚠️ **Importante**: _`user` es una palabra reservada en SQL, así que la entidad `User` no puede crear una tabla con ese nombre. Indica otro con `@Table`: `@Entity @Table(name = "users") public class User { ... }`._

> **❓ Ejercicio 3:** _Si nuestra aplicación necesitase datos iniciales en la BD, podemos añadirlos en el fichero `src/main/resources/data.sql`. Crea ese fichero con el siguiente contenido, y comprueba en la consola de la BD que se han añadido al re-arrancar la aplicación:_
> ```sql
> INSERT INTO users (email, credentials, role) VALUES ('admin@e.m', 'Basic YWRtaW5AZS5tOmFkbWlu', 'ADMIN');
> INSERT INTO users (email, credentials, role) VALUES ('boss@e.m', 'Basic Ym9zc0BlLm06Ym9z', 'USER');
> INSERT INTO users (email, credentials, role) VALUES ('user@e.m', 'Basic dXNlckBlLm06dXNlcg==', 'USER');
> ```

> ⚠️ **Importante**: _Guardar así las credenciales es inseguro, y solo se hace para simplificar los primeros ejercicios. En el apartado de [contraseñas](vulnerabilidades-claves.md) se ve cómo hacerlo correctamente._

