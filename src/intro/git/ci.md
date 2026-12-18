# Git
## CI

La integración continua consiste en la ejecución automática de pruebas y la obtención de sus informes cada vez que cambia el código.

1. Crea un nuevo workflow **llamado `ci.yml`** desde las Github-Actions del repo (`https://github.com/{usuario}/ci-cd/actions/new`) `➜` "set up a workflow yourself" con el siguiente contenido:
   ```yaml
   name: CI
   on:
     push:
       branches: [ "main" ]
   jobs:
     html-validator:
       runs-on: ubuntu-latest
       steps:
       - uses: actions/checkout@v7
       - uses: actions/setup-java@v6
         with:
           distribution: temurin
           java-version: 25
       - name: HTML validator
         run: |
           curl -sL -o vnu.jar https://github.com/validator/validator/releases/download/latest/vnu.jar
           java -jar vnu.jar src/index.html
   ```

1. Guarda los cambios en el repo dando a "Commit changes..." `➜` "Commit changes" y comprueba el resultado de la ejecución en las Actions del repo (`https://github.com/{usuario}/ci-cd/actions`).

> **❓ Pregunta:** _¿Por qué se ha disparado la ejecución de la CI? ¿Cuál ha sido el resultado de la ejecución de la CI y qué objetivo ha tenido?_


