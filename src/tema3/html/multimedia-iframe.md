# HTML
## Multimedia

### Marco

A veces, es interesante embeber otra página web dentro de la actual para proporcionar funcionalidad desarrollada en otros servicios. Realiza, de una en una, las siguientes modificaciones sobre la etiqueta [`<iframe>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe) del siguiente HTML:

<div class="codepen" data-prefill="{}" data-height="300" data-theme-id="light" data-default-tab="html,result" data-editable="true" style="opacity:0">
<pre data-lang="html">&lt;body>
&lt;p>
Texto antes
&lt;iframe src="URL (absoluta o relativa)" >&lt;/iframe>
Texto después
&lt;/p>
&lt;/body>
</pre>
</div>

1. Cambia el valor del atributo `src` a: 
   ```url
   https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.043120802949!2d-3.71490468429349!3d40.430044062753005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4228662ebd8eeb%3A0xd7c09eaa5e0b0c59!2sEscuela%20T%C3%A9cnica%20Superior%20de%20Ingenier%C3%ADa%20(ICAI)!5e0!3m2!1ses!2ses!4v1673823476079!5m2!1ses!2ses
   ```

1. Añade el atributo `width="200"`.

1. Añade el atributo `height="300"`.

1. Cambia el valor del atributo `src` a `"https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe"`[^1].

Un `iframe` real debería llevar además algunos atributos:

```html
<iframe src="https://www.google.com/maps/embed?pb=..." width="400" height="300"
        title="Mapa de la ETSI ICAI"
        loading="lazy"
        sandbox="allow-scripts allow-same-origin"
        allow="fullscreen"></iframe>
```

- `title`: describe el contenido del marco para los lectores de pantalla (accesibilidad).
- `loading="lazy"`: no lo carga hasta que el usuario se acerca a él con el scroll.
- `sandbox`: aísla la página embebida. Vacío lo bloquea casi todo (scripts, formularios, ventanas emergentes…), y cada valor (`allow-scripts`, `allow-forms`…) devuelve un permiso concreto.
- `allow`: indica qué funciones del navegador puede usar (`fullscreen`, `camera`, `geolocation`…).

> **❓ Pregunta:** _¿Cuáles son las ventajas para los creadores al [incrustar su vídeo con un marco](https://support.google.com/youtube/answer/171780?hl=en) en vez de añadirlo directamente con la etiqueta `<video>` que vimos anteriormente?_

[^1]: Las webs pueden impedir que otras intenten embeberlas usando la cabecera HTTP `Content-Security-Policy: frame-ancestors 'none'` (o la antigua `X-Frame-Options: deny`) por temas de seguridad o robo de contenido.