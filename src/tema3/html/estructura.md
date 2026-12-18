# HTML
## Estructura

Un documento HTML está formado por 4 etiquetas base que delimitan las siguientes partes de su estructura: tipo de documento[^1], elemento raíz[^2], metadatos y contenido visible.

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Título obligatorio</title>
    <style>/* Tema 7: CSS */</style>
    <script>/* Tema 8: JavaScript */</script>
  </head>
  <body>
    <!-- Este tema -->
  </body>
</html>
```

> **❓ Ejercicio:** _Copia y pega el HTML anterior en este [validador](https://validator.w3.org/nu/#textarea). Prueba a quitar el título o el idioma para ver su utilidad._

> **🧠 Autoevaluación:** ¿Para qué sirve el atributo `lang` del elemento `<html>`?
> - [x] Indica el idioma del contenido, lo que usan los lectores de pantalla y los buscadores.
> - [ ] Traduce automáticamente la página.
> - [ ] Cambia el idioma del navegador.

[^1]: `<!DOCTYPE html>` no indica ninguna "versión" ni hace que el navegador valide nada: solo le dice que use el **modo estándar**. Sin él, el navegador entra en **modo de compatibilidad** (_quirks mode_) e imita fallos de navegadores antiguos, con lo que el CSS se comporta de forma distinta. Las dos etiquetas `<meta>` (codificación y ventana gráfica) se explican en el apartado de metadatos.

[^2]: El atributo con el idioma es importante para los lectores de pantalla (accesibilidad).