$(document).ready(function() {
  $('#formulario').validate({
    rules: {
      email: {
        required: true,
        email: true
      },
      password: {
        required: true,
        minlength: 6,
        maxlength: 10
      },
      confirmar_password: {
        required: true,
        equalTo: "#password"
      }
    },
    messages: {
      email: {
        required: "El campo 'email' es obligatorio.",
        email: "El campo 'email' debe tener un formato válido."
      },
      password: {
        required: "El campo 'password' es obligatorio.",
        minlength: "El password debe tener entre 6 y 10 caracteres.",
        maxlength: "El password debe tener entre 6 y 10 caracteres."
      },
      confirmar_password: {
        required: "El campo 'confirmar password' es obligatorio.",
        equalTo: "Los passwords no coinciden."
      }
    },

    onkeyup: function(element) {
      $(element).valid();
    },
    
    onfocusout: function(element) {
      $(element).valid();
    },
    submitHandler: function(form) {
      alert("Formulario enviado con éxito");
    }
  });
});