# Backend

## Spring

### Validaciones

#### SSR

Vamos a crear un formulario y validar los campos introducidos por el usuario en el servidor, ya que es [obligatorio](../../tema5/js/vulnerabilidades-validaciones.html). En el proyecto MVC, haz los siguientes cambios:

1. Crea el fichero `contact.html` en el directorio de plantillas:

   ```html
   <!DOCTYPE html>
   <html lang="es" xmlns:th="http://www.thymeleaf.org">
   <head><meta charset="UTF-8"><title>Contacto</title></head>
   <body>
    <form action="#" th:action="@{/contact}" method="post">
     <p>
      <label for="email">Email: </label>
      <input type="text" name="email" id="email" th:value="!${success}? ${contact.email}">
     </p>
     <p>
      <label for="message">Mensaje: </label>
      <input type="text" name="message" id="message" th:value="!${success}? ${contact.message}">
     </p>
     <p><input type="submit" value="Enviar"></p>
    </form>
    <ul th:if="!${success}">
     <li th:each="err : ${#fields.errors('contact.*')}" th:text="${err}"></li>
    </ul>
    <p th:if="${success}" th:text="${success}"></p>
   </body>
   </html>
   ```

1. Crea el siguiente record dentro del directorio con la lógica de la aplicación MVC:

   ```java
   public record ContactForm(
     @NotBlank(message = "El mensaje no puede estar vacío")
     String message,
     @Email(message = "El formato del email es incorrecto")
     @NotBlank(message = "El email es obligatorio")
     String email
   ) {}
   ```

1. Añade estos endpoints/recursos a la clase `SsrController`:

   ```java
   @GetMapping("/contact")
   public String contact(Model model) {
     model.addAttribute("contact", new ContactForm("",""));
     return "contact";
   }

   @PostMapping("/contact")
   public String contact(
     @Valid @ModelAttribute("contact") 
     ContactForm contact, 
     BindingResult result,
     Model model
   ) {
     if (!result.hasErrors()) {
       model.addAttribute("success", 
         "Gracias " + contact.email() + ", tu mensaje ha sido recibido.");
     }
     return "contact";
   }
   ```

> **❓ Ejercicio 1:** _Compila y ejecuta el proyecto desde el IDE. Abre en un navegador la URL [`http://localhost:8080/contact`](http://localhost:8080/contact). Prueba todas las posibles situaciones de error._

> **❓ Ejercicio 2:** _Comprueba la diferencia entre `@NotNull` y `@NotBlank`. Añade una validación extra para que el tamaño del mensaje no supere los 20 caracteres usando `@Size`._