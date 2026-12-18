// TODO: añadir lógica particular de esta página

incrementOrCreateCounter('signup');

console.log('El usuario actualmente logado es:', loggedUser);

document.getElementById("signup").onclick = function() {
  if (!document.getElementById("signup-form").reportValidity()) return;
  const result = document.getElementById("signup-result");
  const email = document.getElementById("signup-email");
  const password = document.getElementById("signup-password");
  const passwordConfirmation = document.getElementById("signup-password-confirmation");
  if (password.value !== passwordConfirmation.value) {
    password.value = '';
    passwordConfirmation.value = '';
    result.textContent = 'Las claves no coinciden, vuelve a introducirlas.';
    return;
  }
  apiRequest(`/api/users`, 'POST', {email: email.value}, email.value, password.value)
    .then(response => response.json())
    .then(json => {
      if (json.email) {
        email.value = '';
        password.value = '';
        passwordConfirmation.value = '';
        result.textContent = `Usuario ${json.email} registrado. Ya puedes logarte con él.`;
      } else if (json.status === 409) {
        result.textContent = 'Ya existe un usuario registrado con mismo email.';
      } else {
        throw json;
      }
    }).catch(error => {
      result.textContent = 'Error inesperado al hacer el alta.';
      console.error(`Error inesperado al hacer el alta`, error);
    });
};