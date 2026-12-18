# Tests

## Herramientas

### Para unitarios

Los tests unitarios, además de avisar rápidamente de que los cambios están rompiendo el comportamiento requerido, también sirven para documentar los requisitos: cada test describe un caso que el código debe cumplir.

En Java, la librería estándar es [JUnit](https://junit.org/). Viene incluida en los proyectos de Spring Boot (con la dependencia `spring-boot-starter-test` o `spring-boot-starter-webmvc-test`; ver [Maven](../../tema6/backend/maven.md)), y los tests se guardan en `src/test/java`, en el mismo paquete que la clase que prueban.

Por ejemplo, este test define los requisitos del juego [FizzBuzz](https://es.wikipedia.org/wiki/Fizz_buzz): para cada número se devuelve `"Fizz"` si es múltiplo de 3, `"Buzz"` si es múltiplo de 5, `"FizzBuzz"` si lo es de ambos y, si no, el propio número:

```java
import static org.junit.jupiter.api.Assertions.assertEquals;

class FizzBuzzTest {

  @Test
  void returnsTheNumberIfNotMultipleOf3Or5() {
    assertEquals("1", FizzBuzz.fizzBuzz(1));
  }

  @Test
  void returnsFizzIfMultipleOf3() {
    assertEquals("Fizz", FizzBuzz.fizzBuzz(3));
  }

  @Test
  void returnsBuzzIfMultipleOf5() {
    assertEquals("Buzz", FizzBuzz.fizzBuzz(5));
  }

  @ParameterizedTest
  @CsvSource({"15, FizzBuzz", "30, FizzBuzz", "9, Fizz", "10, Buzz", "7, 7"})
  void coversAllCases(int number, String expected) {
    assertEquals(expected, FizzBuzz.fizzBuzz(number));
  }
}
```

- `@Test` marca cada método como un test independiente, y su nombre explica el requisito que comprueba.
- `assertEquals(expected, actual)` hace que el test falle si los dos valores no coinciden. Es un método estático de la clase `Assertions` de JUnit; el `import static` permite escribirlo sin el prefijo `Assertions.`.
- `@ParameterizedTest` ejecuta el mismo test con varios datos de entrada: aquí, cada línea de `@CsvSource` es un caso distinto.

> **🧠 Autoevaluación:** ¿Por qué el test anterior es unitario y no de integración?
> - [ ] Porque usa `assertEquals`.
> - [x] Porque prueba una sola clase aislada, sin arrancar Spring, servidor ni BD.
> - [ ] Porque tiene menos de cinco métodos.
>
> _Por eso tarda milisegundos y, si falla, el problema solo puede estar en `FizzBuzz`._

> **❓ Ejercicio:** _En el proyecto MVC, crea el test anterior en `src/test/java` y una clase `FizzBuzz` con el método `public static String fizzBuzz(int number)` que de momento devuelva `null`. Ejecuta los tests (fallarán) y completa el método hasta que pasen todos. ¿Qué metodología de desarrollo+pruebas has seguido?_
