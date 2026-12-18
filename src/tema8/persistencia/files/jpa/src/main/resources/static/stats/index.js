// TODO: añadir lógica particular de esta página

incrementOrCreateCounter('stats');

console.log("El usuario actualmente logado es:", loggedUser);

// Completo el menú de contadores en el HTML

const counter = document.getElementById("counter");
document.querySelectorAll('nav a').forEach(a =>
  counter.innerHTML += `<option value="${a.getAttribute('href').substring(1)}">${a.textContent}</option>`
);

// Añado lógica a los botones del HTML

const result = document.getElementById("stats-result");
document.getElementById("read").onclick = function() {
  apiRequest(`/api/counters/${counter.value}`)
    .then(response => response.json())
    .then(json => {
      if (json.total !== undefined) {
        result.textContent = `El valor del contador "${json.name}" es: ${json.total}.`;
      } else if (json.status === 404) {
        result.textContent = `El contador "${counter.value}" no existe todavía.`;
      } else if (json.status === 401) {
        result.textContent = `Tienes que estar logado para consultar contadores`;
      } else {
        throw json;
      }
    })
    .catch(error => {
      result.textContent = `Error inesperado al consultar contador "${counter.value}".`;
      console.error(result.textContent, error);
    });
};

document.getElementById("delete").onclick = function() {
  apiRequest(`/api/counters/${counter.value}`, 'DELETE')
    .then(response => {
      if (response.status === 200) {
        result.textContent = `El contador "${counter.value}" ha sido borrado.`;
      } else if (response.status === 401) {
        result.textContent = `Tienes que estar logado para borrar contadores`;
      } else if (response.status === 403) {
        result.textContent = `No tienes permisos para borrar contadores`;
      } else {
        throw response;
      }
    })
    .catch(error => {
      result.textContent = `Error inesperado al borrar contador "${counter.value}".`;
      console.error(result.textContent, error);
    });
};