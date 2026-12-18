# Backend

## Spring

### Errores

#### SSR

Para definir páginas personalizadas de error:

1. Añade la siguiente propiedad a la configuración de la aplicación Spring Boot, para deshabilitar las páginas de error por defecto:

   ```properties
   server.error.whitelabel.enabled=false
   ```

2. Crea la página `error.html` en el directorio de plantillas. Esta se mostrará cuando se produzca un error no controlado:
   ```html
   <!DOCTYPE html>
   <html lang="es">
   <head><meta charset="UTF-8"><title>Error</title></head>
   <body><p>Se ha producido un error.</p></body>
   </html>
   ```

3. Crea la página `error/404.html` en el directorio de plantillas. Esta se mostrará cuando se intente acceder a un recurso no existente:
   ```html
   <!DOCTYPE html>
   <html lang="es">
   <head><meta charset="UTF-8"><title>No encontrado</title></head>
   <body><p>Recurso no encontrado.</p></body>
   </html>
   ```

> **❓ Ejercicio 1:** _Ejecuta el proyecto desde el IDE. Abre en un navegador la URL [`http://localhost:8080/does-not-exist`](http://localhost:8080/does-not-exist). Comprueba la diferencia antes y después de aplicar los cambios anteriores._

> **❓ Ejercicio 2:** _Provoca una excepción en el código del endpoint/recurso [`http://localhost:8080/greeting`](http://localhost:8080/greeting) y comprueba el resultado antes y después de aplicar los cambios anteriores._
