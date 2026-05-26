import { Usuario } from "../Entidades/Usuario.js";

const formulario = document.getElementById("formRegistro");
const mensajeError = document.getElementById("mensajeErrorReg");
let perfilUsuario = null;

const campos = {
  usuario: document.getElementById("usuario-reg"),
  edad: document.getElementById("edad-reg"),
  email: document.getElementById("email-reg"),
  contraseña: document.getElementById("contraseña-reg"),
  fechaNacimiento: document.getElementById("fecha-reg"),
};

function limpiarEstilosCampo() {
  Object.values(campos).forEach((el) => {
    if (el) {
      el.classList.remove("campo-error", "campo-exito");
      el.style.borderColor = "";
    }
  });
  mensajeError.textContent = "";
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

function validacionCamposObligatorios(usuario, edad, email, contraseña, fechaNacimiento, nacionalidad, esAdministrador) {
  let errores = [];
  if (!usuario) { marcarError(campos.usuario); errores.push("Usuario"); }
  if (!edad) { marcarError(campos.edad); errores.push("Edad"); }
  if (!email) { marcarError(campos.email); errores.push("Email"); }
  if (!contraseña) { marcarError(campos.contraseña); errores.push("Contraseña"); }
  if (!fechaNacimiento) { marcarError(campos.fechaNacimiento); errores.push("Fecha de nacimiento"); }
  if (!nacionalidad) errores.push("Nacionalidad");
  if (esAdministrador === "") errores.push("Administrador");
  return errores.length > 0 ? `*Por favor, complete todos los campos obligatorios: ${errores.join(", ")}.\n` : "";
}

function validacionEdad(edad) {
  const numEdad = Number(edad);
  if (isNaN(numEdad) || numEdad < 0 || numEdad > 120) {
    marcarError(campos.edad);
    return "*Por favor, ingrese una edad válida.\n";
  }
  marcarExito(campos.edad);
  return "";
}

function validacionEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    marcarError(campos.email);
    return "*Por favor, ingrese un correo electrónico válido.\n";
  }
  marcarExito(campos.email);
  return "";
}

function validacionContraseña(contraseña) {
  let error = "";

  if (contraseña.length < 6) {
    error += "*La contraseña debe tener al menos 6 caracteres.\n";
  }
  if (contraseña.length > 20) {
    error += "*La contraseña no debe exceder los 20 caracteres.\n";
  }

  const passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,20}$/;
  if (!passRegex.test(contraseña)) {
    error += "*La contraseña debe contener al menos una letra y un número.\n";
  }

  if (error) {
    marcarError(campos.contraseña);
  } else {
    marcarExito(campos.contraseña);
  }

  return error;
}

function validacionFechaNacimiento(fechaNacimiento) {
  if (!fechaNacimiento) return "";
  const fechaNac = new Date(fechaNacimiento);
  const hoy = new Date();
  if (fechaNac >= hoy) {
    marcarError(campos.fechaNacimiento);
    return "*La fecha de nacimiento debe ser una fecha pasada.\n";
  }
  marcarExito(campos.fechaNacimiento);
  return "";
}

function validacionGustos(gustos) {
  return gustos.length === 0 ? "*Por favor, seleccione al menos un gusto.\n" : "";
}

function validacionNacionalidad(nacionalidad) {
  return nacionalidad.trim() === "" ? "*Por favor, ingrese una nacionalidad válida.\n" : "";
}

function validacionEsAdministrador(esAdministrador) {
  return (esAdministrador !== true && esAdministrador !== false)
    ? "*Por favor, seleccione si es administrador o no.\n"
    : "";
}

function validarFormulario(usuario, edad, email, contraseña, fechaNacimiento, gustos, nacionalidad, esAdministrador) {
  let mensaje = "";

  mensaje += validacionCamposObligatorios(usuario, edad, email, contraseña, fechaNacimiento, nacionalidad, esAdministrador);
  mensaje += validacionEdad(edad);
  mensaje += validacionEmail(email);
  mensaje += validacionContraseña(contraseña);
  mensaje += validacionFechaNacimiento(fechaNacimiento);
  mensaje += validacionGustos(gustos);
  mensaje += validacionNacionalidad(nacionalidad);
  mensaje += validacionEsAdministrador(esAdministrador);

  return mensaje.trim();
}

formulario.addEventListener("submit", function(evento) {
  evento.preventDefault();

  limpiarEstilosCampo();

  let usuario = formulario.usuario.value.trim();
  let edad = formulario.edad.value.trim();
  let email = formulario.email.value.trim();
  let contraseña = formulario.contraseña.value.trim();
  let fechaNacimiento = formulario.fechaNacimiento.value.trim();
  let formData = new FormData(formulario);
  let gustosArray = formData.getAll("gustos");
  let gustos = gustosArray.join(", ");
  let nacionalidad = formulario.nacionalidad.value.trim();
  let radioAdmin = formulario.querySelector('input[name="esAdmin"]:checked');
  let esAdministrador = radioAdmin ? (radioAdmin.value === "true") : null;

  let errores = validarFormulario(
    usuario, edad, email, contraseña, fechaNacimiento, gustos, nacionalidad, esAdministrador
  );

  if (errores) {
    mensajeError.textContent = errores;
    mensajeError.style.whiteSpace = "pre-line";
    return;
  }

  Object.values(campos).forEach((el) => {
    if (el) marcarExito(el);
  });

  perfilUsuario = new Usuario(
    usuario, edad, email, contraseña, fechaNacimiento, gustos, nacionalidad, esAdministrador
  );

  localStorage.setItem(usuario, JSON.stringify(perfilUsuario));

  const loginDiv = document.getElementById("login");
  const registerDiv = document.getElementById("register");
  if (loginDiv && registerDiv) {
    loginDiv.classList.remove("no-visible");
    loginDiv.classList.add("visible");
    registerDiv.classList.remove("visible");
    registerDiv.classList.add("no-visible");
  }

  formulario.reset();
  limpiarEstilosCampo();
});

Object.keys(campos).forEach((key) => {
  const el = campos[key];
  if (el) {
    el.addEventListener("focus", () => {
      el.style.outline = "2px solid #f59e0b";
      el.style.outlineOffset = "2px";
    });
    el.addEventListener("blur", () => {
      el.style.outline = "none";
    });
    el.addEventListener("change", () => {
      if (el.value.trim()) {
        marcarExito(el);
      }
    });
  }
});
