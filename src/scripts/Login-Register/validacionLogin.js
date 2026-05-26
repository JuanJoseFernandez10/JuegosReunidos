const formulario = document.getElementById("formLogin");
const mensajeError = document.getElementById("mensajeErrorLogin");
const inputUsuario = formulario?.usuario;
const inputContraseña = formulario?.contraseña;

function limpiarEstilos() {
  if (inputUsuario) {
    inputUsuario.classList.remove("campo-error", "campo-exito");
    inputUsuario.style.borderColor = "";
  }
  if (inputContraseña) {
    inputContraseña.classList.remove("campo-error", "campo-exito");
    inputContraseña.style.borderColor = "";
  }
  if (mensajeError) mensajeError.textContent = "";
}

function marcarError(campo) {
  if (campo) {
    campo.classList.add("campo-error");
    campo.classList.remove("campo-exito");
    campo.style.borderColor = "#dc2626";
  }
}

function marcarExito(campo) {
  if (campo) {
    campo.classList.add("campo-exito");
    campo.classList.remove("campo-error");
    campo.style.borderColor = "#16a34a";
  }
}

function validarCamposObligatorios(usuario, contraseña) {
  if (!usuario || !contraseña) {
    if (!usuario) marcarError(inputUsuario);
    if (!contraseña) marcarError(inputContraseña);
    return "*Todos los campos son obligatorios.\n";
  }
  return "";
}

function validarLongitudUsuario(usuario) {
  if (usuario.length < 4) {
    marcarError(inputUsuario);
    return "*El usuario debe tener al menos 4 caracteres.\n";
  }
  marcarExito(inputUsuario);
  return "";
}

function validarLongitudContraseña(contraseña) {
  if (contraseña.length < 6) {
    marcarError(inputContraseña);
    return "*La contraseña debe tener al menos 6 caracteres.\n";
  }
  marcarExito(inputContraseña);
  return "";
}

function validarCredenciales(usuario, contraseña) {
  let datosGuardados = localStorage.getItem(usuario);

  if (!datosGuardados) {
    marcarError(inputUsuario);
    return "*Usuario no encontrado.\n";
  }

  try {
    let usuarioObj = JSON.parse(datosGuardados);

    if (usuarioObj.contraseña !== contraseña) {
      marcarError(inputContraseña);
      return "*Contraseña incorrecta.\n";
    }

    marcarExito(inputUsuario);
    marcarExito(inputContraseña);
    return "";
  } catch (e) {
    return "*Error al leer los datos del usuario.\n";
  }
}

function loginExitoso(usuarioObj) {
  sessionStorage.setItem('usuario', JSON.stringify({
    username: usuarioObj.usuario || usuarioObj.nombre,
    esAdmin: usuarioObj.esAdministrador,
  }));
  window.location.href = "/index";
}

function validarLogin(usuario, contraseña) {
  let errores = "";
  errores += validarCamposObligatorios(usuario, contraseña);
  errores += validarLongitudUsuario(usuario);
  errores += validarLongitudContraseña(contraseña);
  if (!errores) {
    errores += validarCredenciales(usuario, contraseña);
  }
  return errores.trim();
}

formulario.addEventListener("submit", function(evento) {
  evento.preventDefault();
  limpiarEstilos();
  mensajeError.style.whiteSpace = "pre-line";

  let usuario = formulario.usuario.value.trim();
  let contraseña = formulario.contraseña.value;

  let errores = validarLogin(usuario, contraseña);

  if (errores) {
    mensajeError.textContent = errores;
    return;
  }

  try {
    let usuarioObj = JSON.parse(localStorage.getItem(usuario));
    loginExitoso(usuarioObj);
  } catch (e) {
    mensajeError.textContent = "Error inesperado al iniciar sesión";
  }
});

if (inputUsuario) {
  inputUsuario.addEventListener("focus", () => {
    inputUsuario.style.outline = "2px solid #f59e0b";
    inputUsuario.style.outlineOffset = "2px";
  });
  inputUsuario.addEventListener("blur", () => {
    inputUsuario.style.outline = "none";
  });
  inputUsuario.addEventListener("change", () => {
    if (inputUsuario.value.trim()) marcarExito(inputUsuario);
  });
}

if (inputContraseña) {
  inputContraseña.addEventListener("focus", () => {
    inputContraseña.style.outline = "2px solid #f59e0b";
    inputContraseña.style.outlineOffset = "2px";
  });
  inputContraseña.addEventListener("blur", () => {
    inputContraseña.style.outline = "none";
  });
  inputContraseña.addEventListener("change", () => {
    if (inputContraseña.value.trim()) marcarExito(inputContraseña);
  });
}
