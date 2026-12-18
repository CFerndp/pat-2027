# Persistencia
## SQL

Es el [lenguaje](https://es.wikipedia.org/wiki/SQL) con el que se interactúa con la BD para: especificar el esquema del modelo de datos, manipular y consultar los datos, y controlar el acceso.

> 🔍 **Referencia:** _Para repasar la sintaxis de SQL y probar ejemplos en el navegador, consulta el [tutorial de SQL de W3Schools](https://www.w3schools.com/sql/default.asp) (en inglés)._

<script>
function populate() {
  const files = [{name: "db.sql"}];
  files.forEach(file => file.content = document.getElementById(file.name).textContent);
  document.getElementById('oc-editor').contentWindow.postMessage({
    eventType: 'populateCode', language: 'mysql', files: files
  }, "*");
}
</script>

<iframe id="oc-editor" frameBorder="0" height="450px" width="100%" onload="populate()" src="https://onecompiler.com/embed/mysql?hideLanguageSelection=true&hideNew=true&hideNewFileOption=true&hideTitle=true&hideStdin=true&listenToEvents=true"></iframe>

<pre id="db.sql" hidden>-- Esquema de base de datos:
CREATE TABLE COUNTER (
  ID     INTEGER PRIMARY KEY,
  NAME VARCHAR(200) NOT NULL UNIQUE,
  TOTAL  INTEGER NOT NULL
);

CREATE TABLE USERS (
  ID    INTEGER PRIMARY KEY,
  EMAIL VARCHAR(256) NOT NULL UNIQUE,
  CREDENTIALS VARCHAR(20) NOT NULL
);

CREATE TABLE OPERATION (
  ID          INTEGER PRIMARY KEY,
  USER_ID  INTEGER NOT NULL,
  COUNTER_ID INTEGER NOT NULL,
  TYPE        VARCHAR(20) NOT NULL,
  DATE       DATETIME NOT NULL,
  FOREIGN KEY (USER_ID) 
          REFERENCES USERS(ID),
  FOREIGN KEY (COUNTER_ID) 
          REFERENCES COUNTER(ID)
);

-- Para añadir datos:
INSERT INTO USERS (ID, EMAIL, CREDENTIALS)
  VALUES (1, 'admin@e.m', 'YWRtaW5AZS5tOmFkbWlu');
INSERT INTO USERS (ID, EMAIL, CREDENTIALS)
  VALUES (2, 'boss@e.m', 'Ym9zc0BlLm06Ym9z');
INSERT INTO USERS (ID, EMAIL, CREDENTIALS)
  VALUES (3, 'user@e.m', 'dXNlckBlLm06dXNlcg==');
INSERT INTO USERS (ID, EMAIL, CREDENTIALS)
  VALUES (4, 'guest@e.m', 'dXNlckBlLm06dXNlcg==');
INSERT INTO USERS (ID, EMAIL, CREDENTIALS)
  VALUES (5, 'test@e.m', 'dXNlckBlLm06dXNlcg==');

INSERT INTO COUNTER (ID, NAME, TOTAL)
  VALUES (1, 'visits', 0);
INSERT INTO COUNTER (ID, NAME, TOTAL)
  VALUES (2, 'clicks', 0);

INSERT INTO OPERATION (ID, USER_ID, COUNTER_ID, TYPE, DATE)
  VALUES (1, 1, 1, 'CREATE', '2023-01-01 00:00:00');
INSERT INTO OPERATION (ID, USER_ID, COUNTER_ID, TYPE, DATE)
  VALUES (2, 1, 2, 'CREATE', '2023-02-14 00:00:00');
INSERT INTO OPERATION (ID, USER_ID, COUNTER_ID, TYPE, DATE)
  VALUES (3, 2, 2, 'UPDATE', '2023-03-11 00:00:00');

-- Para actualizar:
UPDATE COUNTER 
  SET TOTAL = TOTAL + 1 
  WHERE NAME = 'clicks';

-- Para consultar:
SELECT NAME, TOTAL FROM COUNTER 
  WHERE NAME = 'clicks';

-- Para borrar:
DELETE FROM USERS
  WHERE EMAIL = 'user@e.m';

</pre>

> **❓ Ejercicio 1:** _Explica qué devolvería la siguiente consulta SQL[^1]:_
> ```sql
> SELECT USERS.EMAIL, OPERATION.TYPE, COUNTER.NAME
> FROM USERS
> INNER JOIN OPERATION ON USERS.ID = OPERATION.USER_ID
> INNER JOIN COUNTER ON OPERATION.COUNTER_ID = COUNTER.ID
> ORDER BY USERS.ID;
> ```
> <details><summary><em>Diagrama...</em></summary><br>
> <object type="image/svg+xml" data="./files/img/select.excalidraw.svg" width="100%"></object>
> <em>Un <code>SELECT</code> con varias tablas se puede ver como una lista de correspondencias de la <a href="https://es.wikipedia.org/wiki/Correspondencia_matem%C3%A1tica">Teoría de Conjuntos</a>.</em>
> </details>
> <br>

> **❓ Ejercicio 2:** _Crea una consulta que devuelva la fecha de creación del contador `'visits'`._

> **❓ Ejercicio 3:** _Una aplicación que deje constancia de quien realiza cada operación ¿qué dos operaciones de BD tendría que realizar cuando alguien cree un contador? ¿En qué orden? En caso de que falle la última operación ¿qué habría que hacer para dejar los datos consistentes?_

> **❓ Ejercicio 4:** _Intenta borrar el contador `'visits'` y explica el resultado._


[^1]: `JOIN` añade datos de otras tablas a los elementos de la tabla indicada en el `FROM`, emparejándolos según la condición del `ON`. Con `INNER JOIN` solo aparecen las filas que tienen correspondencia en las dos tablas (en código antiguo verás lo mismo escrito como `FROM USERS, OPERATION ... WHERE USERS.ID = OPERATION.USER_ID`). Con `LEFT JOIN` aparecen además las filas de la tabla de la izquierda que no tienen ninguna. Por ejemplo, la siguiente SQL lista todos los usuarios, hayan o no hecho operaciones (al contrario que la `SELECT` del ejercicio 1, que sólo puede mostrar los que tienen operaciones/correspondencias): <details><summary><i class="fa fa-picture-o" aria-hidden="true"></i></summary><br>
```sql
SELECT USERS.EMAIL, OPERATION.TYPE, COUNTER.NAME 
FROM USERS 
LEFT JOIN OPERATION ON USERS.ID = OPERATION.USER_ID 
LEFT JOIN COUNTER ON OPERATION.COUNTER_ID = COUNTER.ID
ORDER BY USERS.ID;
```
<object type="image/svg+xml" data="./files/img/join.excalidraw.svg" width="100%"></object>
</details>