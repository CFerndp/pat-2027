# HTML
## Metadatos

El elemento `head` contiene información para procesar el documento: 
- La codificación de caracteres usada
- Los estilos asociados[^1]
- Los scripts necesarios[^2]
- La descripción que muestran los buscadores y las redes sociales al compartir el enlace[^3]
- El icono de la pestaña y el color de la interfaz del navegador en el móvil
- La configuración de la ventana gráfica del navegador, etc. 

Un `head` actual típico se parece a este:

```html
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tienda de bicis</title>
  <!-- Texto bajo el título en los resultados de los buscadores -->
  <meta name="description" content="Bicis de montaña y de paseo con envío gratis.">
  <!-- Open Graph: título e imagen de la tarjeta al compartir en redes y mensajería -->
  <meta property="og:title" content="Tienda de bicis">
  <meta property="og:image" content="https://example.com/img/share.png">
  <!-- Color de la barra del navegador en el móvil -->
  <meta name="theme-color" content="#0b7285">
  <!-- Icono de la pestaña (favicon) -->
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="styles.css">
</head>
```

> 🔍 **Nota:** _Quizá veas en webs antiguas `<meta name="keywords" content="...">`. Los buscadores lo ignoran desde hace años porque se abusaba de él, así que no merece la pena añadirlo._

A continuación vemos en detalle dos de ellos: la codificación y la ventana gráfica.

[^1]: Mediante la etiqueta `<link>` o `<style>`.

[^2]: Mediante la etiqueta `<script>`.

[^3]: Mediante `<title>`, `<meta name="description">` y las etiquetas `og:*` del protocolo [Open Graph](https://ogp.me/). Con `<meta name="robots">` se puede además pedir a los buscadores que no indexen la página.