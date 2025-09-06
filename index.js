// cargar usuarios desde localStorage (si es que existen)
let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

// referenciar a elementos del DOM
const form = document.getElementById('formRegistro');
const nombreInput = document.getElementById('nombre');
const edadInput = document.getElementById('edad');
const mensajeEl = document.getElementById('mensaje');
const listaEl = document.getElementById('listaUsuarios');
const sinUsuariosEl = document.getElementById('sinUsuarios');

//mostrar mensajes (error/success)
function mostrarMensaje(texto, tipo = '') {
  mensajeEl.textContent = texto;
  mensajeEl.className = tipo;
  setTimeout(() => {
    mensajeEl.textContent = '';
    mensajeEl.className = '';
  }, 3000);
}

//leer dats del formulario
function pedirDatosUsuarioDesdeFormulario() {
  const nombre = nombreInput.value.trim();
  const edad = parseInt(edadInput.value, 10); // seguimos validando que sea un numero
  return { nombre, edad };
}

//guardar usuarios en localstorage
function guardarUsuarios() {
  localStorage.setItem('usuarios', JSON.stringify(usuarios));
}

//procesar el registro
function procesarRegistro(event) {
  event.preventDefault();
  const usuario = pedirDatosUsuarioDesdeFormulario();

  if (!usuario.nombre) {
    mostrarMensaje('Por favor ingresa un nombre válido.', 'error');
    nombreInput.focus();
    return;
  }

  if (isNaN(usuario.edad) || !Number.isInteger(usuario.edad)) {
    mostrarMensaje('Por favor ingresa una edad válida (número entero).', 'error');
    edadInput.focus();
    return;
  }

  if (usuario.edad < 18){
    mostrarMensaje('Debes ser mayor de edad para registrarte.', 'error');
    return;
  }

  usuarios.push(usuario);
  guardarUsuarios(); //guardar en el localStorage
  mostrarMensaje(`Registro exitoso, bienvenido ${usuario.nombre}!`, 'success');

  form.reset();
  nombreInput.focus();
  renderizarUsuarios();
}

//renderizar lista de usuario
function renderizarUsuarios() {
  listaEl.innerHTML = '';
  if (usuarios.length === 0){
    sinUsuariosEl.style.display = 'block';
    return;
  }
  sinUsuariosEl.style.display = 'none';

  usuarios.forEach((u, index) => {
    const li = document.createElement('li');
    li.textContent = `${index + 1}. ${u.nombre} - ${u.edad} años`;

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.className = 'small-btn';
    btnEliminar.addEventListener('click', () => {
      usuarios.splice(index, 1);
      guardarUsuarios(); //actualizar en localStorage
      renderizarUsuarios();
      mostrarMensaje(`Usuario ${u.nombre} eliminnado`, 'success');
    });

    li.appendChild(btnEliminar);
    listaEl.appendChild(li);
  });
}

//eventos
form.addEventListener('submit', procesarRegistro);

//renderizar usuarios ..inicial
renderizarUsuarios();
