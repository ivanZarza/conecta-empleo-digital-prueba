/**
 * Actividad UD1 Completa - Validación con jQuery Validate
 * Pregunta 1: Formulario de Contacto
 * Pregunta 2: Registro de Usuario con verificación de password
 */

$(document).ready(function() {
    
    // ===============================
    // NAVEGACIÓN ENTRE PREGUNTAS
    // ===============================
    
    $('#btnPregunta1').click(function() {
        mostrarPregunta(1);
    });
    
    $('#btnPregunta2').click(function() {
        mostrarPregunta(2);
    });
    
    function mostrarPregunta(numero) {
        // Ocultar todas las secciones
        $('.pregunta-section').removeClass('active');
        $('.nav-btn').removeClass('active');
        
        // Mostrar la sección seleccionada
        $('#seccionPregunta' + numero).addClass('active');
        $('#btnPregunta' + numero).addClass('active');
        
        // Resetear formularios al cambiar
        resetearFormularios();
    }
    
    function resetearFormularios() {
        $('#formularioContacto')[0].reset();
        $('#formularioRegistro')[0].reset();
        
        // Resetear validaciones
        if ($('#formularioContacto').data('validator')) {
            $('#formularioContacto').validate().resetForm();
        }
        if ($('#formularioRegistro').data('validator')) {
            $('#formularioRegistro').validate().resetForm();
        }
        
        // Ocultar mensajes de éxito
        $('.mensaje-exito').hide();
        $('.formulario-container').show();
        
        // Resetear estados visuales
        $('.campo-error, .campo-valido').removeClass('campo-error campo-valido');
        $('#contadorCaracteres').text('0').removeClass('warning');
        $('#strengthBar').css('width', '0%').removeClass('muy-debil debil moderada fuerte');
        $('#strengthText').text('Fuerza de la contraseña');
        $('#passwordMatch').hide();
    }

    // ===============================
    // PREGUNTA 1: FORMULARIO CONTACTO
    // ===============================
    
    // Contador de caracteres para el mensaje
    $('#mensaje').on('input', function() {
        const longitud = $(this).val().length;
        $('#contadorCaracteres').text(longitud);
        
        $('#contadorCaracteres').removeClass('warning danger');
        if (longitud > 200) {
            $('#contadorCaracteres').addClass('warning');
        }
        if (longitud > 240) {
            $('#contadorCaracteres').addClass('danger');
        }
    });

    // Método personalizado para validar solo letras y espacios
    $.validator.addMethod("soloLetrasEspacios", function(value, element) {
        return this.optional(element) || /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(value);
    }, "Solo se permiten letras y espacios en blanco");

    // Configuración jQuery Validate - PREGUNTA 1
    $('#formularioContacto').validate({
        
        rules: {
            nombre: {
                required: true,
                minlength: 2,
                soloLetrasEspacios: true
            },
            edad: {
                required: true,
                number: true,
                min: 18,
                max: 120
            },
            email: {
                required: true,
                email: true
            },
            sexo: {
                required: true
            },
            mensaje: {
                maxlength: 255
            }
        },
        
        messages: {
            nombre: {
                required: "El campo nombre es obligatorio",
                minlength: "El nombre debe tener al menos 2 caracteres",
                soloLetrasEspacios: "El campo nombre solo acepta letras y espacios en blanco"
            },
            edad: {
                required: "La edad es obligatoria",
                number: "Por favor, ingrese un número válido",
                min: "La edad mínima es 18 años",
                max: "La edad máxima es 120 años"
            },
            email: {
                required: "El email es obligatorio",
                email: "Por favor, ingrese un email válido (ejemplo@correo.com)"
            },
            sexo: {
                required: "Por favor, seleccione una opción de sexo (M o F)"
            },
            mensaje: {
                maxlength: "El mensaje no puede superar los 255 caracteres"
            }
        },
        
        errorClass: "error-message",
        validClass: "valid-field",
        
        errorPlacement: function(error, element) {
            if (element.attr("name") === "sexo") {
                error.insertAfter(element.closest('.radio-group').next('.ayuda'));
            } else {
                error.insertAfter(element.next('.ayuda'));
            }
        },
        
        highlight: function(element, errorClass, validClass) {
            $(element).addClass('campo-error').removeClass('campo-valido');
        },
        
        unhighlight: function(element, errorClass, validClass) {
            $(element).removeClass('campo-error').addClass('campo-valido');
        },
        
        submitHandler: function(form) {
            const datos = {
                nombre: $('#nombre').val(),
                edad: $('#edad').val(),
                email: $('#email').val(),
                sexo: $('input[name="sexo"]:checked').val(),
                mensaje: $('#mensaje').val() || 'Sin mensaje'
            };
            
            mostrarExitoContacto(datos);
            return false;
        }
    });

    // ===============================
    // PREGUNTA 2: REGISTRO USUARIO
    // ===============================
    
    // Función para evaluar fuerza de contraseña
    function evaluarFuerzaPassword(password) {
        let fuerza = 0;
        let texto = '';
        let clase = '';
        
        if (password.length >= 6) fuerza += 1;
        if (password.length >= 8) fuerza += 1;
        if (/[A-Z]/.test(password)) fuerza += 1;
        if (/[a-z]/.test(password)) fuerza += 1;
        if (/[0-9]/.test(password)) fuerza += 1;
        if (/[^A-Za-z0-9]/.test(password)) fuerza += 1;
        
        switch (fuerza) {
            case 0:
            case 1:
                texto = 'Muy débil';
                clase = 'muy-debil';
                break;
            case 2:
            case 3:
                texto = 'Débil';
                clase = 'debil';
                break;
            case 4:
                texto = 'Moderada';
                clase = 'moderada';
                break;
            case 5:
            case 6:
                texto = 'Fuerte';
                clase = 'fuerte';
                break;
        }
        
        return { fuerza, texto, clase };
    }

    // Evaluación en tiempo real de la contraseña
    $('#password').on('input', function() {
        const password = $(this).val();
        
        if (password.length > 0) {
            const evaluacion = evaluarFuerzaPassword(password);
            const porcentaje = (evaluacion.fuerza / 6) * 100;
            
            $('#strengthBar')
                .css('width', porcentaje + '%')
                .removeClass('muy-debil debil moderada fuerte')
                .addClass(evaluacion.clase);
            
            $('#strengthText').text(`Fuerza: ${evaluacion.texto}`);
        } else {
            $('#strengthBar').css('width', '0%').removeClass('muy-debil debil moderada fuerte');
            $('#strengthText').text('Fuerza de la contraseña');
        }
    });

    // Verificación en tiempo real de coincidencia de passwords
    function verificarCoincidenciaPasswords() {
        const password = $('#password').val();
        const confirmPassword = $('#confirmPassword').val();
        
        if (confirmPassword.length > 0) {
            if (password === confirmPassword) {
                $('#passwordMatch').show().removeClass('no-match').addClass('match');
                $('#passwordMatch').html('<span class="match-icon">✓</span> Las contraseñas coinciden');
            } else {
                $('#passwordMatch').show().removeClass('match').addClass('no-match');
                $('#passwordMatch').html('<span class="match-icon">✗</span> Las contraseñas no coinciden');
            }
        } else {
            $('#passwordMatch').hide();
        }
    }

    $('#password, #confirmPassword').on('input', verificarCoincidenciaPasswords);

    // Configuración jQuery Validate - PREGUNTA 2
    $('#formularioRegistro').validate({
        
        rules: {
            emailRegistro: {
                required: true,
                email: true
            },
            password: {
                required: true,
                minlength: 6,
                maxlength: 10
            },
            confirmPassword: {
                required: true,
                equalTo: "#password"
            }
        },
        
        messages: {
            emailRegistro: {
                required: "El email es obligatorio",
                email: "Por favor, ingrese un email válido (ejemplo@correo.com)"
            },
            password: {
                required: "La contraseña es obligatoria",
                minlength: "La contraseña debe tener al menos 6 caracteres",
                maxlength: "La contraseña no puede superar los 10 caracteres"
            },
            confirmPassword: {
                required: "Debe confirmar su contraseña",
                equalTo: "Las contraseñas no coinciden. Verifique que sean idénticas"
            }
        },
        
        errorClass: "error-message",
        validClass: "valid-field",
        
        errorPlacement: function(error, element) {
            error.insertAfter(element.next('.ayuda'));
        },
        
        highlight: function(element, errorClass, validClass) {
            $(element).addClass('campo-error').removeClass('campo-valido');
        },
        
        unhighlight: function(element, errorClass, validClass) {
            $(element).removeClass('campo-error').addClass('campo-valido');
        },
        
        submitHandler: function(form) {
            const datos = {
                email: $('#emailRegistro').val(),
                passwordLength: $('#password').val().length,
                fechaRegistro: new Date().toLocaleString('es-ES')
            };
            
            mostrarExitoRegistro(datos);
            return false;
        }
    });

    // ===============================
    // FUNCIONES DE ÉXITO Y UTILIDADES
    // ===============================
    
    function mostrarExitoContacto(datos) {
        let html = '<h4>📋 Datos del formulario de contacto:</h4><ul>';
        html += `<li><strong>Nombre:</strong> ${datos.nombre}</li>`;
        html += `<li><strong>Edad:</strong> ${datos.edad} años</li>`;
        html += `<li><strong>Email:</strong> ${datos.email}</li>`;
        html += `<li><strong>Sexo:</strong> ${datos.sexo === 'M' ? 'Masculino (M)' : 'Femenino (F)'}</li>`;
        html += `<li><strong>Mensaje:</strong> ${datos.mensaje}</li>`;
        html += '</ul>';
        
        $('#datosContacto').html(html);
        $('.formulario-container').first().hide();
        $('#exitoContacto').fadeIn();
    }
    
    function mostrarExitoRegistro(datos) {
        let html = '<h4>👤 Datos del registro de usuario:</h4><ul>';
        html += `<li><strong>Email:</strong> ${datos.email}</li>`;
        html += `<li><strong>Contraseña:</strong> ${datos.passwordLength} caracteres (oculta por seguridad)</li>`;
        html += `<li><strong>Verificación:</strong> <span class="success">✓ Passwords coinciden</span></li>`;
        html += `<li><strong>Fecha de registro:</strong> ${datos.fechaRegistro}</li>`;
        html += `<li><strong>Estado:</strong> <span class="success">✅ Cuenta creada exitosamente</span></li>`;
        html += '</ul>';
        
        $('#datosRegistro').html(html);
        $('#seccionPregunta2 .formulario-container').hide();
        $('#exitoRegistro').fadeIn();
    }

    // ===============================
    // EVENT LISTENERS PARA BOTONES
    // ===============================
    
    // Botones borrar/limpiar
    $('#btnBorrarContacto').click(function() {
        if (confirm('¿Está seguro de que desea borrar todos los datos del formulario de contacto?')) {
            $('#formularioContacto')[0].reset();
            $('#formularioContacto').validate().resetForm();
            $('.campo-error, .campo-valido').removeClass('campo-error campo-valido');
            $('#contadorCaracteres').text('0').removeClass('warning danger');
        }
    });
    
    $('#btnLimpiarRegistro').click(function() {
        if (confirm('¿Está seguro de que desea limpiar el formulario de registro?')) {
            $('#formularioRegistro')[0].reset();
            $('#formularioRegistro').validate().resetForm();
            $('.campo-error, .campo-valido').removeClass('campo-error campo-valido');
            $('#strengthBar').css('width', '0%').removeClass('muy-debil debil moderada fuerte');
            $('#strengthText').text('Fuerza de la contraseña');
            $('#passwordMatch').hide();
        }
    });
    
    // Botones nuevo formulario
    $('#btnNuevoContacto').click(function() {
        $('#exitoContacto').hide();
        $('.formulario-container').first().show();
        $('#formularioContacto')[0].reset();
        $('#formularioContacto').validate().resetForm();
        $('.campo-error, .campo-valido').removeClass('campo-error campo-valido');
        $('#contadorCaracteres').text('0').removeClass('warning danger');
    });
    
    $('#btnNuevoRegistro').click(function() {
        $('#exitoRegistro').hide();
        $('#seccionPregunta2 .formulario-container').show();
        $('#formularioRegistro')[0].reset();
        $('#formularioRegistro').validate().resetForm();
        $('.campo-error, .campo-valido').removeClass('campo-error campo-valido');
        $('#strengthBar').css('width', '0%').removeClass('muy-debil debil moderada fuerte');
        $('#strengthText').text('Fuerza de la contraseña');
        $('#passwordMatch').hide();
    });

    // ===============================
    // INICIALIZACIÓN
    // ===============================
    
    console.log('✅ Sistema de validación jQuery Validate inicializado');
    console.log('📝 Pregunta 1: Formulario de contacto configurado');
    console.log('🔐 Pregunta 2: Registro de usuario configurado');
    console.log('🎯 Todas las validaciones activas');
});