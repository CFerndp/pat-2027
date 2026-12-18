// Puedes usar esta función para llamar al API REST de tu aplicación
function apiRequest(path, method, body, user, password) {
  return fetch(path, {
    method: method || 'GET',
    headers: {
      'Authorization': 'Basic ' + btoa((user || '') + ':' + (password || '')),
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: body && JSON.stringify(body) || null
  });
}

// Puedes usar esta función para mostrar una seccion concreta usando JS, ejemplo: showSection('editor')
function showSection(id) {
  if (id) return window.location.hash = id;
  const initialPage = window.location.hash || document.querySelector('nav a').getAttribute('href');
  loadPage(initialPage.substring(1), document.querySelector('main'));
}

// Puedes usar esta función para crear elementos del DOM a partir de un html:
// const row = htmlToElement('<tr><td>celda</td></tr>');
// row.onclick = e => console.log(e.target);
// document.getElementById('table').appendChild(row);
function htmlToElement(html) {
  var template = document.createElement('template');
  template.innerHTML = html.trim();
  return template.content.firstChild;
}

// Funciones privadas sin uso externo
function loadPage(id, parent) {
  fetch(`${id}/index.html`)
    .then(response => {
      if (response.ok) return response.text();
      else throw response;
    }).then(html => {
      parent.innerHTML = `<link rel="stylesheet" href="${id}/index.css">${html}`;
      loadScript(id, parent);
    }).catch(error => {
      console.warn('No se puede descargar la página', id, error);
      isNaN(id) && loadPage(error.status || 500, parent);
    });
}

function loadScript(id, parent) {
  fetch(`${id}/index.js`)
    .then(response => {
      if (response.ok) return response.text();
      else throw response;
    }).then(js => {
      const script = document.createElement("script");
      script.text = `(function() { ${js} })();//# sourceURL=${location.origin}/${id}/index.js`;
      parent.appendChild(script);
    }).catch(error => {
      console.warn('No se puede descargar el script', id, error);
    });
}

window.addEventListener('hashchange', () => showSection());
window.addEventListener('load', () => showSection());