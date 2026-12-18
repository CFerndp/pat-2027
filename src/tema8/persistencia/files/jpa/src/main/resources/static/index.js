// TODO: añadir la lógica común y/o inicial de tu aplicación

// El API de contadores exige credenciales: sin usuario logado no se cuenta la visita
function incrementOrCreateCounter(counter) {
  if (!loggedUser) return;
  apiRequest(`/api/counters/${counter}/increment/1`, 'POST')
    .then(response => response.json())
    .then(json => {
      if (json.status === 404) {
        return apiRequest(`/api/counters`, 'POST', {name: counter, total: 1});
      } else if (json.status) {
        throw json;
      }
    }).then(response => {
      if (response && response.status !== 201) { throw response; }
    }).catch(error => {
      console.error(`Error inesperado al incrementar contador "${counter}".`, error);
    });
}

var loggedUser;
var loggedPassword; // solo en memoria: se pierde al recargar la página

document.getElementById("login-button").onclick = function() {
  if (!document.getElementById("login-form").reportValidity()) return;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  apiRequest(`/api/users/${email}/login`, null, null, email, password)
    .then(response => response.json())
    .then(json => {
      document.getElementById("login").hidden = true;
      document.getElementById("status").hidden = false;
      if (json.email) {
        document.getElementById("action").value = 'Salir';
        document.getElementById("message").textContent = json.email;
        document.getElementById("password").value = '';
        loggedUser = json;
        loggedPassword = password;
      } else if (json.status === 401) {
        document.getElementById("action").value = 'Volver';
        document.getElementById("message").textContent = 'Credenciales incorrectas';
      } else {
        throw json;
      }
    }).catch(error => {
      document.getElementById("login").hidden = true;
      document.getElementById("status").hidden = false;
      document.getElementById("action").value = 'Reintentar';
      document.getElementById("message").textContent = 'Error inesperado';
      console.error(`Error inesperado al hacer login`, error);
    });
};

document.getElementById("action").onclick = function() {
  document.getElementById("login").hidden = false;
  document.getElementById("status").hidden = true;
  loggedUser && apiRequest(`/api/users/${loggedUser.email}/logout`).finally(_ => {});
  loggedUser = null;
  loggedPassword = null;
};

document.getElementById("email").addEventListener("keyup", function(event) {
  if(event.key === 'Enter') {
    event.preventDefault();
    document.getElementById("password").focus();
  }
});

document.getElementById("password").addEventListener("keyup", function(event) {
  if(event.key === 'Enter') {
    event.preventDefault();
    document.getElementById("login-button").click();
  }
});

// Si no se indican credenciales, se envían las del usuario logado (el API autentica cada petición)
const apiRequestWithoutLogout = apiRequest;
apiRequest = function apiRequest(path, method, body, user, password) {
  if (user === undefined && loggedUser) {
    user = loggedUser.email;
    password = loggedPassword;
  }
  return apiRequestWithoutLogout(path, method, body, user, password).then(response => {
    response.status === 401 && loggedUser && document.getElementById("action").click();
    return response;
  });
}