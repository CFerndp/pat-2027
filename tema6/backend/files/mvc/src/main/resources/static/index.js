window.addEventListener('load', e => { if(!location.hash) location.hash = 'home'; });
window.addEventListener('hashchange', () => {
  // Código de inicialización de cada sección
  switch(location.hash) {
    case '#home':
      incrementCounter('home');
      break;
    case '#about':
      incrementCounter('about');
      break;
    case '#products':
      incrementCounter('products');
      break;
    case '#contact':
      incrementCounter('contact');
      break;
    case '#stats':
      incrementCounter('stats');
      break;
    default:
      break;
  }
});

function incrementCounter(counter) {
  fetch(request(`/api/counters/${counter}/increment/1`, 'POST'))
    .then(response => {
      if (response.status === 404) createCounter(counter);
      else if (!response.ok) throw response.status;
    }).catch(error => {
      console.error(`Error inesperado al incrementar contador "${counter}".`, error);
    });
}

function createCounter(counter) {
  fetch(request(`/api/counters`, 'POST', {name: counter, total: 1}))
    .then(response => {
      if (!response.ok) throw response.status;
    }).catch(error => {
      console.error(`Error inesperado al crear contador "${counter}".`, error);
    });
}

function readCounter(counter) {
  counter = counter || document.getElementById('counter-input').value;
  if (!counter) return;
  fetch(request(`/api/counters/${counter}`))
    .then(response => {
      if (response.ok) return response.json();
      else throw response.status;
    }).then(json => {
      document.getElementById('stats-result').textContent = `El valor de "${counter}" es: ${json.total}.`;
    }).catch(error => {
      document.getElementById('stats-result').textContent = `Error al leer "${counter}": ${error}`;
    });
}

function deleteCounter(counter) {
  counter = counter || document.getElementById('counter-input').value;
  if (!counter) return;
  fetch(request(`/api/counters/${counter}`, 'DELETE'))
    .then(response => {
      if (!response.ok) throw response.status;
      else document.getElementById('stats-result').textContent = `Contador "${counter}" borrado.`;
    }).catch(error => {
      document.getElementById('stats-result').textContent = `Error al borrar "${counter}": ${error}`;
    });
}

document.getElementById('login').addEventListener('submit', event => {
  event.preventDefault();
  fetch('/api/login', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      username: document.getElementById('username').value,
      password: document.getElementById('password').value
    })
  }).then(response => {
    if (!response.ok) throw response.status;
    return response.json();
  }).then(json => {
    sessionStorage.setItem('token', json.token);
    document.getElementById('login-result').textContent = 'Sesión iniciada.';
  }).catch(error => {
    document.getElementById('login-result').textContent = `Error al iniciar sesión: ${error}`;
  });
});

function request(url, method, body) {
  const headers = {
    'Authorization': 'Bearer ' + sessionStorage.getItem('token'),
    'Content-Type': 'application/json'
  }
  return new Request(url, {
    method: method || 'GET',
    body: body ? JSON.stringify(body) : undefined,
    headers
  });
}