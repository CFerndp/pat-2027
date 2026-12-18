# web-ejercicios-pat

Repositorio que genera la web con la documentación de los ejercicios y prácticas de la asignatura "Programación de Aplicaciones Telemáticas". Está basado en [mdBook](https://rust-lang.github.io/mdBook/) y utiliza [peaceiris/actions-mdbook](https://github.com/peaceiris/actions-mdbook) para automatizar la generación y despliegue de la web en Github-Pages. Además, se ha incluido código que personaliza la presentación de las listas de tareas y preguntas.

## Test

Para probar en local:

1. Descargar el binario de [mdBook 0.4.52](https://github.com/rust-lang/mdBook/releases/tag/v0.4.52) (la versión 0.5 cambia el HTML de notas al pie e iconos del que depende `theme/`)
2. Ejecutar en este directorio:
   ```bash
   mdbook serve --open
   ```

## Elementos interactivos

Las páginas nuevas siguen el orden **concepto ➜ autoevaluación ➜ ejemplo práctico ➜ ejercicios**. `theme/theme.js` convierte estas citas de Markdown en elementos interactivos:

- **Concepto clave**, que se resalta:
  ```markdown
  > **💡 Concepto:** Un DTO es un objeto sin lógica que transporta datos...
  ```
- **Autoevaluación**, con corrección inmediata. Se escribe como una lista de tareas en la que `[x]` marca la respuesta correcta; los párrafos que van detrás se muestran como explicación al responder:
  ```markdown
  > **🧠 Autoevaluación:** ¿Pregunta?
  > - [ ] Opción incorrecta
  > - [x] Opción correcta
  >
  > _Explicación que aparece al responder._
  ```
- **Ejercicio**, al que se añade un cuadro de respuesta que se guarda en el navegador y se puede imprimir para entregar:
  ```markdown
  > **❓ Ejercicio 1:** _Enunciado..._
  ```

Las respuestas se guardan en `localStorage` según su posición en la página. Para no descolocar las respuestas que ya tienen guardadas los alumnos, los ejercicios nuevos se añaden al **final** de las páginas existentes. El progreso de cada página (ejercicios respondidos y autoevaluaciones hechas) se muestra en el índice lateral.

## Contribuir

Basta con crear una PR contra la rama `main`, aprobar y mezclar para que se despliegue.