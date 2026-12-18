# Backend

## Jakarta EE

### Patrón DI

Jakarta EE también define un sistema para crear y proporcionar automáticamente los objetos comunes del servicio a las aplicaciones que se ejecutan en el servidor.

<object type="image/svg+xml" data="./files/img/di.excalidraw.svg" width="100%"></object>

La inyección de dependencias es un patrón que ayuda a generar código más configurable, reusable y testeable. Todos los objetos son instanciados por el sistema de DI e inyectados en tiempo de ejecución. En el caso de Jakarta EE, esto se realiza utilizando [anotaciones](https://en.wikipedia.org/wiki/Java_annotation) e [interfaces](https://en.wikipedia.org/wiki/Interface_(Java)) Java.

> **🧠 Autoevaluación:** ¿Qué ventaja da la inyección de dependencias a la hora de hacer tests?
> - [x] Permite sustituir una dependencia por una versión de prueba sin cambiar el código que la usa.
> - [ ] Hace que el código se ejecute más rápido.
> - [ ] Evita tener que escribir tests.
