$(document).ready(function() {
  $('#formulario').validate({
    rules: {
      nombre: {
        required: true,
      },
      edad: {
        required: true,
        number: true,
        min: 18,
        max: 120,  
      },
      email: {
        required: true,
        email: true
      },
      sexo: {
        required: true,
      },
      comentarios: {
        required: false,
        maxlength: 255
      },
    },
    messages: {
      nombre: {
        required: "El campo 'nombre' es obligatorio.",
        pattern: "El campo nombre sólo acepta letras y espacios en blanco.",
      },
      edad: {
        required: "El campo 'edad' es obligatorio.",
        number: "El campo 'edad' debe ser un número.",
        min: "La edad mínima es 18 años.",
        max: "La edad máxima es 120 años.",
      },
      email: {
        required: "El campo 'email' es obligatorio.",
        email: "El campo 'email' debe tener un formato válido.",
      },
      sexo: {
        required: "El campo 'sexo' es obligatorio.",
      },
      comentarios: {
        maxlength: "El campo 'mensaje' no puede exceder los 255 caracteres.",
      },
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