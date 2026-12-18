# Git
## CI/CD

Combinando ambos procesos es posible automatizar los despliegues de nuevas versiones con la certeza de que no tienen fallos y que, en caso de haberlos, se impida la integración de los cambios y su despliegue.

1. Modifica esta sección del workflow de CI con:
   ```yaml
   on:
     pull_request:
       branches: [ "main" ]
     workflow_call:
   ```

1. Modifica el comienzo de esta sección del workflow de CD con:
   ```yaml
   jobs:
     ci:
       uses: ./.github/workflows/ci.yml
     deploy:
       needs: [ci]
   ```

1. Sube los cambios y comprueba el resultado en las Actions del repo (`https://github.com/{usuario}/ci-cd/actions`).
   > **❓ Pregunta:** _¿Puedes explicar los cambios anteriores a partir del resultado observado?_

1. Modifica el fichero `./src/index.html` para que la CI pase, sube los cambios y comprueba el resultado en las Actions del repo y en la web desplegada.
   
   > **❓ Pregunta:** _¿Qué Actions se ejecutan al hacer una PR y cuáles se ejecutan al mezclar cambios en `main`? ¿Por qué representa un problema subir directamente los cambios a `main` en lugar de usar una PR?_

1. Protege la rama `main` con un _ruleset_ de Github (`https://github.com/{usuario}/ci-cd/settings/rules`) `➜` "New ruleset" `➜` "New branch ruleset" y usa estos valores (y pulsa "Create")[^1]:
   - Ruleset name: `main`
   - Enforcement status: `Active` (por defecto aparece `Disabled` y las reglas no se aplicarían)
   - Target branches: añade como objetivo la rama por defecto (`main`)
   - ☑️ Require a pull request before merging, con "Required approvals" a `0` (como trabajas solo, no puedes aprobar tus propias PR)
   - ☑️ Require status checks to pass, y añade el check `html-validator` (el nombre del job de la CI; si no aparece en la lista, escríbelo y pulsa `+`). Si no añades ningún check, la regla no bloquea nada.

   > **❓ Pregunta:** _¿Qué ocurre ahora al intentar hacer cambios directamente en `main`? ¿y al hacer una PR conteniendo un cambio que no pasa la CI?_

> ⚠️ **Importante**: _para o borra el [Codespace](https://github.com/codespaces) al terminar de usarlo._

> **🧠 Autoevaluación:** ¿Qué es la integración continua (CI)?
> - [ ] Desplegar en producción cada noche.
> - [x] Compilar y pasar los tests automáticamente con cada cambio que se sube al repositorio.
> - [ ] Revisar el código a mano antes de cada versión.

[^1]: Los [rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) son el sistema actual de Github. También existe la protección clásica de ramas (`https://github.com/{usuario}/ci-cd/settings/branches` `➜` "Add classic branch protection rule"), que permite configurar las mismas reglas.
