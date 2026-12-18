# Backend

## Despliegue

### Monolítico

Todas las funcionalidades de un servicio se despliegan en un único servidor/proceso (monolito). Se gestiona como una entidad indivisible que escala replicando el proceso completo o aumentando la capacidad de su servidor (escalado vertical).

> **💡 Concepto:** Un monolito no es un error de diseño: es más sencillo de desarrollar, probar, desplegar y depurar. Para la mayoría de aplicaciones nuevas, un **monolito modular** (bien dividido internamente en módulos) es el punto de partida recomendado, y se extraen microservicios solo cuando hay una necesidad clara.

<object type="image/svg+xml" data="./files/img/monolith.excalidraw.svg" width="100%"></object>