# Git

## Cómo funciona

<link rel="stylesheet" href="files/git-por-dentro.css">

> **💡 Concepto:** Git no guarda las diferencias entre versiones, sino **instantáneas** completas del proyecto. Cada instantánea es un **commit**, y la historia entera se guarda en la carpeta oculta `.git`. Git es **distribuido**: cada copia del repositorio (la de tu ordenador, la de tus compañeros, la de GitHub) tiene la historia completa, y se sincronizan entre sí enviándose commits.

### Las zonas

Un cambio pasa por cuatro zonas antes de llegar a tus compañeros:

- **Directorio de trabajo**: los ficheros que editas.
- **Índice** (_staging_): lo que has elegido para el próximo commit.
- **Repositorio local**: los commits guardados en tu `.git`.
- **Remoto**: el repositorio compartido, por ejemplo en GitHub.

Pruébalo: edita algún fichero y llévalo hasta el remoto. Después, simula que una compañera sube algo antes que tú.

<div class="gpd" id="gpd-zonas">
<div class="zhost"></div>
<div class="gpd-botones">
<button data-c="edit">✏️ editar fichero</button>
<button data-c="add">git add</button>
<button data-c="commit">git commit</button>
<button data-c="push">git push</button>
<button data-c="other">👩 una compañera sube algo</button>
<button data-c="pull">git pull</button>
<button data-c="reset">↺ reiniciar</button>
</div>
<p class="gpd-pista"></p>
</div>

> **🧠 Autoevaluación:** Acabas de hacer `git commit`. ¿Pueden ver ya tus compañeros el cambio en GitHub?
> - [ ] Sí, el commit se sube automáticamente.
> - [x] No: el commit solo está en tu repositorio local hasta que hagas `git push`.
> - [ ] Solo si están en la misma rama.

### La huella de cada contenido

Git identifica cada contenido (ficheros, directorios y commits) por su **hash SHA-1**: 40 caracteres calculados a partir de cada byte del contenido. Ese hash es el nombre con el que Git lo guarda en `.git`. Escribe algo y compara su huella con la de «hola mundo»:

<div class="gpd" id="gpd-huella">
<input type="text" value="hola mundo" spellcheck="false" aria-label="Texto del que calcular la huella">
<div class="gpd-etiqueta">Huella del texto de arriba</div>
<div class="hashout live"></div>
<div class="gpd-etiqueta">Huella de «hola mundo»</div>
<div class="hashout ref"></div>
</div>

Cada commit guarda, además de la instantánea, la huella de su commit **padre**. Así la historia es una cadena: si alguien cambiara un commit antiguo, cambiaría su huella y la de todos los que vienen detrás, y Git lo detectaría.

> **🧠 Autoevaluación:** Cambias la `h` de «hola mundo» por una `H`. ¿Qué le ocurre a la huella?
> - [ ] Cambia solo el primer carácter.
> - [ ] No cambia, porque el texto es casi igual.
> - [x] Cambia por completo: cualquier cambio de un byte da una huella totalmente distinta.

### Ramas y HEAD

Una **rama** no es una copia de los ficheros: es solo un **puntero** a un commit, que avanza solo cada vez que haces un commit en ella. **HEAD** indica en qué rama (o commit) estás. Al mezclar una rama con `git merge` pueden darse dos casos:

- **Fast-forward**: si tu rama no ha avanzado desde que se creó la otra, basta con mover el puntero.
- **Commit de merge**: si las dos ramas han avanzado, Git crea un commit nuevo con dos padres.

Prueba con los botones (o escribiendo comandos) a crear una rama, hacer commits en ella y en `main`, y mezclarlas. Los commits a los que ya no apunta ninguna rama aparecen difuminados.

<div class="gpd" id="gpd-simulador">
<svg class="gsim"></svg>
<div class="gpd-botones">
<button data-q="git commit">commit</button>
<button data-q="git switch -c feature">switch -c feature</button>
<button data-q="git switch main">switch main</button>
<button data-q="git merge feature">merge feature</button>
<button data-q="git log">log</button>
<button data-q="clear">↺ reiniciar</button>
</div>
<input type="text" placeholder="git commit" spellcheck="false" autocomplete="off" aria-label="Comando git">
<div class="playcon"></div>
</div>

> **🧠 Autoevaluación:** ¿Qué hace Git al ejecutar `git switch -c feature`?
> - [x] Crea un puntero nuevo llamado `feature` al commit actual y mueve HEAD a él.
> - [ ] Copia todos los ficheros del proyecto en una carpeta nueva.
> - [ ] Crea un commit nuevo vacío.

> **🧠 Autoevaluación:** Desde `main` creas `feature`, haces dos commits en ella, vuelves a `main` (sin hacer commits) y ejecutas `git merge feature`. ¿Qué ocurre?
> - [ ] Git crea un commit de merge con dos padres.
> - [x] Fast-forward: `main` avanza hasta el último commit de `feature`, sin commits nuevos.
> - [ ] Hay un conflicto.

> **❓ Ejercicio:** _En el simulador, consigue una historia en la que `main` y `feature` hayan avanzado por separado, y mézclalas. ¿Cuántos padres tiene el commit resultante? Después, en el terminal de tu Codespace (lo crearás en el siguiente apartado), ejecuta `printf 'hola mundo' | git hash-object --stdin` y compara el resultado con la huella calculada en esta página._

<script src="files/git-por-dentro.js"></script>
