# Backend

## Despliegue

### Microservicios

Cada funcionalidad se despliega en un servidor separado (microservicio), lo cual facilita:

- Escalar horizontalmente cada funcionalidad en función de su demanda[^1].
- Construir cada funcionalidad con la tecnología más adecuada, y evolucionarlas independientemente del resto[^2].
- Evitar que los problemas en un microservicio afecten al resto del sistema, el cual puede seguir dando el servicio básico.

<object type="image/svg+xml" data="./files/img/microservices.excalidraw.svg" width="100%"></object>

Pero esas ventajas tienen un coste, porque lo que antes eran llamadas a métodos dentro de un proceso pasan a ser llamadas por la red:

- **Latencia**: cada llamada entre servicios añade milisegundos (y una petición puede encadenar varias).
- **Consistencia**: cada microservicio tiene su propia base de datos, así que ya no hay una transacción que abarque todo. Los datos de distintos servicios pueden estar desincronizados durante un tiempo, y hay que diseñar qué pasa si una operación falla a medias.
- **Operación**: hay que desplegar, versionar, configurar y [monitorizar](despliegue-monitorizacion.md) decenas de procesos en lugar de uno.
- **Resiliencia**: la red y los demás servicios fallan, así que cada llamada necesita [timeouts](spring-cliente.md#timeouts), reintentos (solo en operaciones que se puedan repetir sin efectos dobles) y un _circuit breaker_[^3], que deja de llamar durante un rato a un servicio que está fallando para no saturarlo ni bloquearse esperándolo.

Por eso suele empezarse con un [monolito](despliegue-monolitico.md) y extraer microservicios solo cuando una parte lo necesita de verdad.

[^1]: Para ello se suelen empaquetar en [contenedores](https://es.wikipedia.org/wiki/Virtualizaci%C3%B3n_a_nivel_de_sistema_operativo) y desplegar en plataformas que gestionan el hardware, como [Kubernetes](https://kubernetes.io/).

[^2]: Pero manteniendo la definición de sus APIs ("contratos" con el resto de servicios y clientes).

[^3]: Ver la explicación del patrón de [Martin Fowler](https://martinfowler.com/bliki/CircuitBreaker.html). En Java se suele implementar con librerías como [Resilience4j](https://resilience4j.readme.io/).
