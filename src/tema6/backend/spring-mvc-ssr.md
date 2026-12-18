# Backend

## Spring

### MVC

#### SSR

Para generar la presentación en el servidor, normalmente se utiliza un lenguaje para procesar textos. Spring permite configurar uno de entre [varias librerías](https://docs.spring.io/spring-framework/reference/web/webmvc-view.html). En nuestro caso usaremos [Thymeleaf](https://www.thymeleaf.org/doc/articles/standarddialect5minutes.html).

Vamos a crear un endpoint/recurso SSR `/greeting?name=your-name` que devuelva un HTML mostrando un párrafo con el texto "¡Hola, tu-nombre!". Sobre el proyecto MVC generado anteriormente:

1. Crea el fichero `greeting.html` en el directorio de plantillas:

    ```html
    <!DOCTYPE html>
    <html lang="es" xmlns:th="http://www.thymeleaf.org">
    <head><meta charset="UTF-8"><title>Saludo</title></head>
    <body><p th:text="'¡Hola, ' + ${name} + '!'"></p></body>
    </html>
    ```

1. Crea la siguiente clase dentro del directorio con la lógica de la aplicación MVC:

    ```java
    @Controller public class SsrController {
      @GetMapping("/greeting") public String greeting(
        @RequestParam(name="name", required=false, defaultValue="Mundo") String name, 
        Model model
      ) {
        model.addAttribute("name", name);
        return "greeting";
      }
    }
    ```

> ⚠️ **Importante**: _Todos los fragmentos de código Java de esta web no incluyen los correspondientes `imports`. Tras copiarlos y pegarlos, es necesario importarlos en el IntelliJ pulsando <kbd>alt</kbd>`+`<kbd>↲</kbd> sobre la clase en rojo no reconocida._

> **❓ Ejercicio 1:** _Compila y ejecuta el proyecto desde el IDE. Abre en un navegador la URL [`http://localhost:8080/greeting?name=your-name`](http://localhost:8080/greeting?name=your-name). Pon un punto de ruptura dentro de la función `greeting` y ejecuta en modo depuración. Comprueba qué pasa cuando no se envía ningún nombre. Modifica el código para que el nombre sea obligatorio._

> **❓ Ejercicio 2:** _Identifica qué partes del código se corresponden con las partes del [flujo MVC](mvc.html)._


