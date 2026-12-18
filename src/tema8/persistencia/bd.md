# Persistencia
## Bases de datos

Dependiendo de la naturaleza de los datos y su aplicación, se utilizan diferentes tipos de bases de datos. Los dos principales son las relacionales y NoSQL.

| | Relacionales | NoSQL |
|-|--------------|-------|
| **Datos** | Para guardar la información estructuradamente en tablas, filas y columnas predefinidas. | Permiten guardar datos heterogéneos sin una estructura fija predeterminada. |
| **Reglas** | Permiten establecer restricciones y relaciones entre sus datos, que la propia BD hace cumplir. | En general no hay claves ajenas ni restricciones entre colecciones: es la aplicación la que mantiene la coherencia (salvo en las de grafos, cuyo modelo son precisamente las relaciones[^4]). |
| [**Transacciones**](spring-data-transacciones.md) | Aseguran la integridad de sus datos durante las transacciones. | Muchas priorizan la escalabilidad y la disponibilidad, y garantizan menos (por ejemplo, la atomicidad solo dentro de un documento). Otras sí tienen transacciones ACID, como MongoDB desde la versión 4. |
| **Lenguaje** | Utilizan [SQL](sql.md) para gestionar sus datos. | Cada proveedor define su propio lenguaje para interactuar con sus datos. |
| **Ejemplos** | PostgreSQL, MySQL, Oracle, SQL Server. | MongoDB, Elasticsearch[^1], Redis/Valkey[^2], InfluxDB[^3], Neo4j[^4]. |

Hoy la frontera es menos nítida: [PostgreSQL](https://www.postgresql.org/), la opción relacional más habitual por defecto en proyectos nuevos, también guarda documentos JSON con el tipo `JSONB`, series temporales con la extensión TimescaleDB, o vectores con la extensión [pgvector](https://github.com/pgvector/pgvector)[^5]. Por eso, muchas aplicaciones empiezan con una BD relacional y solo añaden una NoSQL cuando tienen una necesidad concreta.

> **🧠 Autoevaluación:** Necesitas guardar pedidos con sus líneas y clientes, garantizando que un pedido nunca apunte a un cliente inexistente. ¿Qué tipo de BD encaja mejor?
> - [x] Relacional
> - [ ] Clave-valor
> - [ ] Series temporales

[^1]: Optimizada para búsquedas de texto en sus contenidos.

[^2]: Bases de datos de clave-valor en memoria, suelen usarse como cachés distribuidas guardando datos que previamente fueron costosos de recuperar de otras fuentes. [Valkey](https://valkey.io/) es la alternativa de código abierto a Redis que mantiene la Linux Foundation.

[^3]: Especializadas en guardar datos conteniendo una marca de tiempo (series temporales), permiten analizar y visualizar el comportamiento con el tiempo de servidores, sensores, precios, clima, etc. Otro ejemplo es TimescaleDB, sobre PostgreSQL.

[^4]: Basada en grafos: guarda entidades (nodos) y las relaciones entre ellas como datos de primer nivel, para generar recomendaciones, optimizar flujos, detectar patrones o anomalías, etc.

[^5]: Las **BD vectoriales** guardan vectores numéricos (_embeddings_) que representan el significado de un texto o una imagen, y buscan los más parecidos a uno dado. Son la base de muchas aplicaciones de IA, por ejemplo para buscar los documentos que se pasan como contexto a un modelo de lenguaje (RAG).
