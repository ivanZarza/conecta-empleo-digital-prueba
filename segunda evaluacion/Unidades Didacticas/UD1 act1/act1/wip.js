validarFormulario = (event) => {
  event.preventDefault();
  const formulario = document.getElementById("formulario");

  const nombreInput = document.getElementById("nombre");
  const emailInput = document.getElementById("email");
  const edadInput = document.getElementById("edad");
  const femeninoInput = document.getElementById("femenino");
  const masculinoInput = document.getElementById("masculino");
  const comentariosInput = document.getElementById("comentarios");


  const errorNombre = document.getElementById("error-nombre");
  const errorEdad = document.getElementById("error-edad");
  const errorEmail = document.getElementById("error-email");
  const errorMensaje = document.getElementById("error-mensaje");

  errorNombre.textContent = "";
  errorEdad.textContent = "";
  errorEmail.textContent = "";
  errorMensaje.textContent = "";

  let formularioValido = true;

  if (nombreInput.value.trim() === "") {
    errorNombre.textContent = "El campo 'nombre' es obligatorio.";
    formularioValido = false;
    nombreInput.focus();
  } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombreInput.value.trim())) {
    errorNombre.textContent = "El campo nombre sólo acepta letras y espacios en blanco";
    errorNombre.classList.replace("no-error", "error");
    formularioValido = false;
    nombreInput.focus();
  } else {
    errorNombre.textContent = "El formulario enviado";
    errorNombre.classList.replace("error", "no-error");
  }

  if(edadInput.value.trim() === "") {
      errorEdad.textContent = "El campo 'edad' es obligatorio.";
      errorEdad.classList.replace("no-error", "error");
      formularioValido = false;
      edadInput.focus();
  } else if (isNaN(Number(edadInput.value.trim())) || Number(edadInput.value.trim()) < 0 || Number(edadInput.value.trim()) > 120) {
      errorEdad.textContent = "El campo 'edad' debe ser un número entre 0 y 120.";
      errorEdad.classList.replace("no-error", "error");
      formularioValido = false;
      edadInput.focus();
  } else {
      errorEdad.textContent = "Edad válida ✓";
      errorEdad.classList.replace("error", "no-error");
  }

  if (emailInput.value.trim() === "") {
    errorEmail.textContent = "El campo 'email' es obligatorio.";
    formularioValido = false;
    emailInput.focus();
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
    errorEmail.textContent = "El campo 'email' debe tener un formato válido.";
    formularioValido = false;
    emailInput.focus();
  } else {
    errorEmail.textContent = "El formulario enviado";
    errorEmail.classList.replace("error", "no-error");
  }

  if(comentariosInput.value.length > 4) {
    errorMensaje.textContent = "El campo 'mensaje' no puede exceder los 255 caracteres.";
    formularioValido = false;
    comentariosInput.focus();
  } else {
    errorMensaje.textContent = "El formulario enviado";
    errorMensaje.classList.replace("error", "no-error");
  }

  if (formularioValido) {
    formulario.submit();
    alert("Formulario enviado con éxito");
  }
}