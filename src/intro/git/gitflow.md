# Git
## Git flow

> **💡 Concepto:** Un **flujo de trabajo con ramas** (_branching strategy_) es el convenio que elige cada equipo para organizar las ramas del repo: qué ramas existen, para qué sirve cada una, desde dónde se crean y a dónde se mezclan. Sin él, con varias personas trabajando a la vez, nadie sabría qué versión del código está en producción ni dónde hay que hacer cada cambio.

Hay dos flujos muy extendidos: **GitHub Flow**, sencillo y pensado para desplegar continuamente, y **Git Flow**, más estructurado y habitual en empresas con varios entornos y versiones planificadas.

### GitHub Flow

Propone: ❶ la rama `main` siempre tiene el código válido y desplegable, ❷ los cambios se hacen en ramas nuevas desde `main`, ❸ las Pull Requests (PR) permiten solicitar la incorporación de los cambios en `main`, ❹ tras la revisión de la PR, los cambios se mezclan en `main`.

<object type="image/svg+xml" data="./files/github-flow.svg" width="100%"></object>

Practícalo con el repo de los apartados anteriores:

1. Desde el terminal del Codespace anterior teclea:
   ```bash
   cd /workspaces/ci-cd
   git checkout -b feat/add-body
   ```

1. Desde el editor del Codespace actualiza la línea `<body><p>Hola {usuario}</p></body>` del fichero `src/index.html`.

1. Desde el terminal del Codespace teclea:
   ```bash
   git add .
   git commit -m "feat: add body"
   git push origin feat/add-body
   ```

1. Crea una nueva PR de `feat/add-body ➜ main` en Github (`https://github.com/{usuario}/ci-cd/pull/new/feat/add-body`), revísala y mezcla.

1. Desde el terminal del Codespace teclea:
   ```bash
   git checkout main
   git pull origin main
   ```

> **❓ Pregunta:** _¿Para qué han valido los comandos `git checkout -b`, `git checkout` y `git pull`? ¿Cuáles son los beneficios de usar este flujo de trabajo en el contexto de un desarrollo colaborativo?_
> <details><summary><em>Diagrama de git y Gitflow</em></summary><br>
> <object type="image/svg+xml" data="./files/git.excalidraw.svg" width="100%"></object>
> </details>
> <br>

> **🧠 Autoevaluación:** En GitHub Flow, ¿dónde se hacen los cambios antes de llegar a `main`?
> - [ ] Directamente en `main`, para que todo el equipo los vea cuanto antes.
> - [ ] En un repositorio distinto que luego se copia sobre el original.
> - [x] En una rama nueva creada desde `main`, que se integra mediante una Pull Request revisada.

### Git Flow en una empresa

GitHub Flow funciona muy bien cuando cada cambio aprobado puede ir a producción en minutos. Pero en muchas empresas, antes de llegar a los clientes, el código pasa por varios **entornos**, que son copias de la aplicación, cada una con su servidor y su base de datos:

| Entorno | Para qué sirve | Quién lo usa | Datos |
|---------|----------------|--------------|-------|
| 💻 **Local** | Programar y probar cada cambio. | Cada desarrollador. | De prueba, en su ordenador. |
| 🔵 **Desarrollo (DEV)** | Ver todos los cambios del equipo juntos y detectar pronto si chocan. | El equipo de desarrollo. | De prueba, compartidos. |
| 🟡 **Staging o preproducción (PRE)** | Probar la siguiente versión en un entorno idéntico a producción antes de publicarla. | QA, producto, a veces el cliente. | Parecidos a los reales, anonimizados. |
| 🟢 **Producción (PRO)** | Dar servicio a los clientes. | Los usuarios reales. | Reales. |

**Git Flow** asigna una rama a cada entorno, de modo que mirando una rama se sabe qué hay desplegado en él:

<object type="image/svg+xml" data="./files/gitflow-empresa.svg" width="100%"></object>

| Rama | Vive... | Se crea desde | Se mezcla en | Se despliega en |
|------|---------|---------------|--------------|-----------------|
| `main` | Siempre | — | — | 🟢 Producción. Cada mezcla lleva una etiqueta de versión (`v1.1.0`). |
| `develop` | Siempre | `main`, al empezar | — | 🔵 Desarrollo, en cada mezcla. |
| `feature/*` | Lo que dure la tarea | `develop` | `develop`, con una PR | Solo local; la CI pasa los tests en la PR. |
| `release/*` | Unos días | `develop`, cuando se decide cerrar versión | `main` **y** `develop` | 🟡 Staging, para que QA la pruebe. |
| `hotfix/*` | Horas | `main` | `main` **y** `develop` | Directo a producción, tras probarse. |

> 🔍 **Nota:** _Los nombres cambian de una empresa a otra (`dev` en lugar de `develop`, `master` en lugar de `main`, una rama `staging` permanente en lugar de ramas `release/*`...), pero la idea es la misma: **cuanto más arriba en el diagrama, más estable** es el código._

#### Un día en el equipo

Así viaja un cambio desde que se pide hasta que llega a los clientes:

1. **La tarea.** En el gestor de tareas (Jira, GitHub Issues...) hay una tarea `PAT-12: añadir login`. La desarrolladora crea una rama con ese identificador desde `develop`:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/PAT-12-login
   ```
1. **El trabajo.** Hace commits pequeños con mensajes claros (`feat: add login form`) y los sube con `git push`.
1. **La revisión.** Abre una PR `feature/PAT-12-login ➜ develop`. La [CI](ci.md) ejecuta los tests y otra persona revisa el código. Las reglas de [protección de ramas](cicd.md) impiden mezclar si los tests fallan o falta la aprobación.
1. **La integración.** Al mezclar la PR, `develop` se despliega solo en el entorno de **desarrollo**, donde se prueba junto al resto de cambios del equipo.
1. **La versión.** Al final del _sprint_ se decide publicar. Se crea `release/1.1.0` desde `develop`, que se despliega en **staging**. Ahí QA prueba la versión completa. En esa rama solo entran correcciones, nunca funcionalidades nuevas, que siguen llegando a `develop` para la versión siguiente.
1. **La publicación.** Con el visto bueno, `release/1.1.0` se mezcla en `main`, se etiqueta `v1.1.0` y el [CD](cd.md) la despliega en **producción**. También se mezcla en `develop`, para no perder las correcciones hechas en staging.
1. **La urgencia.** Si aparece un error grave en producción, no se puede esperar a la siguiente versión. Se crea `hotfix/1.0.1` desde `main`, se corrige, se prueba y se mezcla en `main` (etiqueta `v1.0.1`) y en `develop`.

Las versiones suelen seguir [versionado semántico](https://semver.org/lang/es/) (`MAYOR.MENOR.PARCHE`): un _hotfix_ sube el parche (`1.0.0 ➜ 1.0.1`), una versión con funcionalidades nuevas sube el menor (`1.0.1 ➜ 1.1.0`), y un cambio que rompe la compatibilidad sube el mayor (`2.0.0`).

#### ¿Qué flujo elegir?

| | GitHub Flow | Git Flow |
|-|-------------|----------|
| **Ramas permanentes** | `main` | `main` y `develop` |
| **Cuándo se publica** | En cada PR mezclada, varias veces al día. | En versiones planificadas, cada pocas semanas. |
| **Entornos intermedios** | Pocos o ninguno; se confía en los tests automáticos. | Desarrollo y staging antes de producción. |
| **Encaja con** | Aplicaciones web con buena CI/CD y equipos pequeños. | Equipos grandes, clientes que validan cada versión, sectores regulados (banca, salud) o apps móviles que pasan revisión. |
| **Inconveniente** | Exige tests muy fiables: lo que se mezcla llega a producción. | Más ramas y más mezclas; las ramas largas dan más conflictos. |

Muchos equipos usan una mezcla de los dos, como GitHub Flow con un entorno de staging que se despliega desde `main` antes de producción. Lo importante es que todo el equipo siga el mismo convenio y que esté automatizado con [CI/CD](cicd.md).

> **🧠 Autoevaluación:** En Git Flow, QA encuentra un error en `release/1.1.0` mientras está en staging. ¿Dónde se corrige?
> - [ ] En `main`, porque es donde acabará la versión.
> - [x] En la propia `release/1.1.0`; al publicarla se mezclará en `main` y en `develop`.
> - [ ] En una `feature/*` nueva desde `develop`, y se espera a la siguiente versión.
>
> _La rama de release existe para estabilizar la versión: admite correcciones, pero no funcionalidades nuevas. Al mezclarla también en `develop`, la corrección no se pierde._

> **🧠 Autoevaluación:** Producción tiene un fallo grave en el cobro y `develop` contiene funcionalidades a medio probar. ¿Qué haces?
> - [ ] Mezclar `develop` en `main` para publicar cuanto antes.
> - [ ] Corregirlo en `develop` y esperar a la siguiente versión.
> - [x] Crear `hotfix/*` desde `main`, corregir, y mezclarla en `main` y en `develop`.
>
> _Partir de `main` garantiza que solo se publica la corrección, sin arrastrar el trabajo sin terminar de `develop`._

> **🧠 Autoevaluación:** ¿Qué entorno debe parecerse lo más posible a producción?
> - [ ] Desarrollo, porque es donde se integra todo.
> - [x] Staging, porque es la última prueba antes de llegar a los clientes.
> - [ ] Local, porque es donde se programa.
>
> _Si staging no se parece a producción (otra versión de base de datos, otra configuración...), los errores aparecerán por primera vez delante de los clientes._

> **❓ Ejercicio:** _Aplica Git Flow en el repo `ci-cd`: ❶ crea la rama `develop` desde `main` y súbela; ❷ crea `feature/add-footer` desde `develop`, añade un `<footer>` a `src/index.html` y mézclala en `develop` con una PR; ❸ crea `release/1.0.0` desde `develop` y mézclala en `main` con otra PR; ❹ etiqueta la versión con `git tag -a v1.0.0 -m "v1.0.0"` y `git push origin v1.0.0`; ❺ comprueba que `develop` y `main` tienen el mismo código. ¿Qué cambiarías en el workflow de [CD](cd.md) para que `develop` se desplegase en otro entorno distinto de producción?_
