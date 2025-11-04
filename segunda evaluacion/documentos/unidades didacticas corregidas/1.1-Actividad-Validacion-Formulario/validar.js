// validar.js – Validación de formulario en el lado del cliente
(function(){
  // Utilidades de validación (regex simples y efectivas)
  var reNombre = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/;  // letras y espacios (incluye acentos)
  var reEmail  = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/; // patrón práctico para front-end

  function setFocus(id){
    var el = document.getElementById(id);
    if (el) el.focus();
  }

  function alerta(msg){ alert(msg); }

  // (b) Registrar la función para ejecutar con el botón "Enviar"
  function validarFormulario(e){
    // Prevenir envío para validar
    if (e && e.preventDefault) e.preventDefault();

    var nombre  = document.getElementById('nombre').value.trim();
    var edadStr = document.getElementById('edad').value.trim();
    var email   = document.getElementById('email').value.trim();
    var mensaje = document.getElementById('mensaje').value;

    // (c) nombre no vacío
    if (nombre.length === 0){
      alerta("El campo ‘nombre’ es obligatorio");
      setFocus('nombre');
      return false;
    }

    // (d) nombre solo letras y espacios
    if (!reNombre.test(nombre)){
      alerta("El campo nombre sólo acepta letras y espacios en blanco");
      setFocus('nombre');
      return false;
    }

    // (e) edad no vacía y entre 0 y 120
    if (edadStr.length === 0){
      alerta("El campo edad es obligatorio");
      setFocus('edad');
      return false;
    }
    var edad = Number(edadStr);
    if (!Number.isFinite(edad) || edad < 0 || edad > 120){
      alerta("La edad debe ser un número entre 0 y 120");
      setFocus('edad');
      return false;
    }

    // (f) email no vacío y válido
    if (email.length === 0){
      alerta("El campo email es obligatorio");
      setFocus('email');
      return false;
    }
    if (!reEmail.test(email)){
      alerta("El email no tiene un formato válido");
      setFocus('email');
      return false;
    }

    // (g) mensaje máximo 255 caracteres
    if (mensaje.length > 255){
      alerta("El mensaje no puede contener más de 255 caracteres");
      setFocus('mensaje');
      return false;
    }

    // Si todo es válido
    alerta("Formulario enviado");
    return true;
  }

  // Contador de caracteres en el textarea (informativo)
  function actualizarContador(){
    var t = document.getElementById('mensaje');
    var c = document.getElementById('cont');
    if (!t || !c) return;
    c.textContent = String(t.value.length);
  }

  // Hook de eventos al cargar el DOM
  document.addEventListener('DOMContentLoaded', function(){
    var form = document.getElementById('form-contacto');
    var btnEnviar = document.getElementById('btn-enviar');
    var textarea = document.getElementById('mensaje');

    if (form){
      form.addEventListener('submit', validarFormulario);
    }
    if (btnEnviar){
      btnEnviar.addEventListener('click', function(e){
        // Dejar que submit gestione la validación; este listener es opcional
      });
    }
    if (textarea){
      textarea.addEventListener('input', actualizarContador);
      actualizarContador();
    }
  });
})();