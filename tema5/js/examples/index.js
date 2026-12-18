// Paso 1: obtener los elementos del HTML a manipular

const figure = document.getElementById('figure');
const photo = document.getElementById('photo');
const age = document.getElementById('age');
const gender = document.getElementById('gender');
const country = document.getElementById('country');
const name = document.getElementById('name');

// Paso 2: modificar los elementos de la UI para dar feedback al usuario de cuando se está en reposo o cargando datos

const showEmpty = function() {
  figure.classList.remove('animate-pulse', 'bg-gray-300', 'hidden');
  photo.src = '';
  photo.hidden = true;
  age.innerHTML = '';
  gender.innerHTML = '';
  country.innerHTML = '';
}

const showLoading = function() {
  figure.classList.remove('hidden');
  figure.classList.add('animate-pulse', 'bg-gray-300');
  photo.src = '';
  photo.hidden = true;
  age.innerHTML = '<div class="animate-pulse h-2.5 ms-2 bg-gray-200 rounded-full w-24"></div>';
  gender.innerHTML = age.innerHTML;
  country.innerHTML = age.innerHTML;
}

// Paso 3: para actualizar los elementos de la UI con los datos recibidos

const showPhoto = function(url) {
  photo.src = url;
  photo.onload = function() {
    photo.hidden = false;
    figure.classList.add('hidden');
  }
  photo.onerror = function() {
    photo.hidden = true;
    figure.classList.remove('animate-pulse', 'bg-gray-300', 'hidden');
  }
}

const showAge = function(value) {
  age.textContent = value || 'Desconocida';
}

const showGender = function(value) {
  gender.textContent = value || 'Desconocido';
}

const showCountry = function(value) {
  country.textContent = value || 'Desconocido';
}

// Paso 4: peticiones a las APIs para recuperar los datos

const getAge = function(name) {
  fetch(`https://api.agify.io/?name=${name}`).then(response => {
    if (response.ok) {
      return response.json();
    }
  }).then(object => {
    showAge(object && object.age);
  }).catch(error => showAge('Error'));
}

const getGender = function(name) {
  fetch(`https://api.genderize.io/?name=${name}`).then(response => {
    if (response.ok) {
      return response.json();
    }
  }).then(object => {
    showGender(object && object.gender);
  }).catch(error => showGender('Error'));
}

const getCountryCode = function(name) {
  fetch(`https://api.nationalize.io/?name=${name}`).then(response => {
    if (response.ok) {
      return response.json();
    }
  }).then(object => {
    getCountry(object && object.country.length && object.country[0].country_id);
  }).catch(error => showCountry('Error'));
}

const getCountry = function(code) {
  fetch(`https://restcountries.com/v3.1/alpha/${code}?fields=name,flag`).then(response => {
    if (response.ok) {
      return response.json();
    }
  }).then(object => {
    showCountry(object && (object.flag + " " + object.name.common));
  }).catch(error => showCountry('Error'));
}

const getPhoto = function(name) {
  showPhoto(`https://robohash.org/${name}.png`);
}

// Paso 5: añadimos el evento que dispara la obtención de datos

name.onkeyup = function() {
  const searchedName = name.value;
  if (searchedName.length > 2) {
    showLoading();
    // Para no lanzar peticiones innecesarias si el usuario está tecleando todavía
    setTimeout(() => {
      if (searchedName !== name.value) return;
      getAge(searchedName);
      getGender(searchedName);
      getCountryCode(searchedName);
      getPhoto(searchedName);
    }, 1000);
  } else  {
    showEmpty();
  }
}

// Paso 6: ejecutamos al cargar la página con el valor que ya tuviera el campo antes de teclear

name.onkeyup();