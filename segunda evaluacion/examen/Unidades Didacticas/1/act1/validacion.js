/**
 * Actividad UD1 - Validación de Datos en Páginas Web
 * Usando JavaScript Vanilla (sin bibliotecas)
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // Obtener referencias a elementos del DOM
    const formulario = document.getElementById('formularioContacto');
    const btnEnviar = document.getElementById('btnEnviar');
    const btnBorrar = document.getElementById('btnBorrar');
    const btnNuevoFormulario = document.getElementById('btnNuevoFormulario');
    const mensajeExito = document.getElementById('mensajeExito');
    const contadorCaracteres = document.getElementById('contadorCaracteres');
    const mensaje = document.getElementById('mensaje');

    /**
     * Función principal de validación del formulario
     * Se ejecuta al enviar el formulario
     */
    function validarFormulario(evento) {
        evento.preventDefault(); // Prevenir envío automático del formulario
        
        console.log('Iniciando validación del formulario...');
        
        // Limpiar errores previos
        limpiarErrores();
        
        let esValido = true;
        const datosFormulario = {};
        
        // Validar campo nombre
        const resultadoNombre = validarNombre();
        if (!resultadoNombre.valido) {
            esValido = false;
        } else {
            datosFormulario.nombre = resultadoNombre.valor;
        }
        
        // Validar campo edad
        const resultadoEdad = validarEdad();
        if (!resultadoEdad.valido) {
            esValido = false;
        } else {
            datosFormulario.edad = resultadoEdad.valor;
        }
        
        // Validar campo email
        const resultadoEmail = validarEmail();
        if (!resultadoEmail.valido) {
            esValido = false;
        } else {
            datosFormulario.email = resultadoEmail.valor;
        }
        
        // Validar campo sexo
        const resultadoSexo = validarSexo();
        if (!resultadoSexo.valido) {
            esValido = false;
        } else {
            datosFormulario.sexo = resultadoSexo.valor;
        }
        
        // Validar campo mensaje
        const resultadoMensaje = validarMensaje();
        if (!resultadoMensaje.valido) {
            esValido = false;
        } else {
            datosFormulario.mensaje = resultadoMensaje.valor;
        }
        
        // Si todo es válido, mostrar mensaje de éxito
        if (esValido) {
            console.log('Formulario válido. Datos:', datosFormulario);
            mostrarMensajeExito(datosFormulario);
        } else {
            console.log('Formulario contiene errores');
        }
        
        return esValido;
    }

    /**
     * Validar campo nombre
     * - No debe estar vacío
     * - Solo debe contener letras y espacios
     */
    function validarNombre() {
        const campo = document.getElementById('nombre');
        const errorElemento = document.getElementById('errorNombre');
        const valor = campo.value.trim();
        
        // Verificar si está vacío
        if (valor === '') {
            mostrarError(errorElemento, "El campo 'nombre' es obligatorio");
            campo.focus();
            return { valido: false, valor: null };
        }
        
        // Verificar que solo contenga letras y espacios
        const patronLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
        if (!patronLetras.test(valor)) {
            mostrarError(errorElemento, "El campo nombre sólo acepta letras y espacios en blanco");
            campo.focus();
            return { valido: false, valor: null };
        }
        
        // Verificar longitud mínima
        if (valor.length < 2) {
            mostrarError(errorElemento, "El nombre debe tener al menos 2 caracteres");
            campo.focus();
            return { valido: false, valor: null };
        }
        
        // Si llegamos aquí, el campo es válido
        marcarCampoValido(campo);
        return { valido: true, valor: valor };
    }

    /**
     * Validar campo edad
     * - No debe estar vacío
     * - Debe ser un número entre 0 y 120
     */
    function validarEdad() {
        const campo = document.getElementById('edad');
        const errorElemento = document.getElementById('errorEdad');
        const valor = campo.value.trim();
        
        // Verificar si está vacío
        if (valor === '') {
            mostrarError(errorElemento, "El campo edad es obligatorio");
            campo.focus();
            return { valido: false, valor: null };
        }
        
        // Convertir a número y validar
        const edad = parseInt(valor);
        if (isNaN(edad)) {
            mostrarError(errorElemento, "Por favor, ingrese una edad válida");
            campo.focus();
            return { valido: false, valor: null };
        }
        
        // Validar rango
        if (edad < 0 || edad > 120) {
            mostrarError(errorElemento, "La edad debe ser un número entre 0 y 120");
            campo.focus();
            return { valido: false, valor: null };
        }
        
        // Si llegamos aquí, el campo es válido
        marcarCampoValido(campo);
        return { valido: true, valor: edad };
    }

    /**
     * Validar campo email
     * - No debe estar vacío
     * - Debe tener formato de email válido
     */
    function validarEmail() {
        const campo = document.getElementById('email');
        const errorElemento = document.getElementById('errorEmail');
        const valor = campo.value.trim();
        
        // Verificar si está vacío
        if (valor === '') {
            mostrarError(errorElemento, "El campo email es obligatorio");
            campo.focus();
            return { valido: false, valor: null };
        }
        
        // Verificar formato de email
        const patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!patronEmail.test(valor)) {
            mostrarError(errorElemento, "Por favor, ingrese un email válido (ejemplo@correo.com)");
            campo.focus();
            return { valido: false, valor: null };
        }
        
        // Si llegamos aquí, el campo es válido
        marcarCampoValido(campo);
        return { valido: true, valor: valor };
    }

    /**
     * Validar campo sexo
     * - Debe seleccionar una opción
     */
    function validarSexo() {
        const radioButtons = document.querySelectorAll('input[name="sexo"]');
        const errorElemento = document.getElementById('errorSexo');
        let valorSeleccionado = null;
        
        // Buscar cuál está seleccionado
        for (let radio of radioButtons) {
            if (radio.checked) {
                valorSeleccionado = radio.value;
                break;
            }
        }
        
        // Verificar que hay una selección
        if (!valorSeleccionado) {
            mostrarError(errorElemento, "Por favor, seleccione una opción de sexo");
            return { valido: false, valor: null };
        }
        
        // Si llegamos aquí, el campo es válido
        ocultarError(errorElemento);
        return { valido: true, valor: valorSeleccionado };
    }

    /**
     * Validar campo mensaje
     * - No debe superar 255 caracteres
     */
    function validarMensaje() {
        const campo = document.getElementById('mensaje');
        const errorElemento = document.getElementById('errorMensaje');
        const valor = campo.value;
        
        // Verificar longitud máxima
        if (valor.length > 255) {
            mostrarError(errorElemento, "El mensaje no puede superar los 255 caracteres");
            campo.focus();
            return { valido: false, valor: null };
        }
        
        // Si llegamos aquí, el campo es válido
        marcarCampoValido(campo);
        return { valido: true, valor: valor };
    }

    /**
     * Mostrar mensaje de error
     */
    function mostrarError(elemento, mensaje) {
        elemento.textContent = mensaje;
        elemento.style.display = 'block';
        elemento.classList.add('error-visible');
        
        // Marcar campo como inválido
        const campo = elemento.previousElementSibling;
        if (campo && (campo.tagName === 'INPUT' || campo.tagName === 'TEXTAREA')) {
            campo.classList.add('campo-error');
        }
    }

    /**
     * Ocultar mensaje de error
     */
    function ocultarError(elemento) {
        elemento.style.display = 'none';
        elemento.classList.remove('error-visible');
    }

    /**
     * Marcar campo como válido
     */
    function marcarCampoValido(campo) {
        campo.classList.remove('campo-error');
        campo.classList.add('campo-valido');
        
        // Ocultar error si existe
        const errorElemento = campo.nextElementSibling;
        if (errorElemento && errorElemento.classList.contains('error')) {
            ocultarError(errorElemento);
        }
    }

    /**
     * Limpiar todos los errores y estados
     */
    function limpiarErrores() {
        const errores = document.querySelectorAll('.error');
        errores.forEach(error => {
            error.style.display = 'none';
            error.classList.remove('error-visible');
        });
        
        const campos = document.querySelectorAll('input, textarea');
        campos.forEach(campo => {
            campo.classList.remove('campo-error', 'campo-valido');
        });
    }

    /**
     * Mostrar mensaje de éxito con los datos
     */
    function mostrarMensajeExito(datos) {
        // Crear lista de datos
        const listaDatos = document.getElementById('listaDatos');
        listaDatos.innerHTML = '';
        
        // Mapeo de nombres de campos
        const nombresCampos = {
            nombre: 'Nombre',
            edad: 'Edad',
            email: 'Email',
            sexo: 'Sexo',
            mensaje: 'Mensaje'
        };
        
        // Añadir datos a la lista
        Object.keys(datos).forEach(campo => {
            if (datos[campo] && datos[campo] !== '') {
                const li = document.createElement('li');
                li.innerHTML = `
                    <strong>${nombresCampos[campo]}:</strong>
                    <span>${datos[campo]}</span>
                `;
                listaDatos.appendChild(li);
            }
        });
        
        // Mostrar sección de éxito y ocultar formulario
        formulario.style.display = 'none';
        mensajeExito.style.display = 'block';
        
        // Scroll hacia el mensaje de éxito
        mensajeExito.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    /**
     * Borrar todos los datos del formulario
     */
    function borrarFormulario() {
        // Confirmar acción
        if (confirm('¿Está seguro de que desea borrar todos los datos?')) {
            formulario.reset();
            limpiarErrores();
            actualizarContador();
            console.log('Formulario borrado');
        }
    }

    /**
     * Mostrar nuevo formulario
     */
    function mostrarNuevoFormulario() {
        mensajeExito.style.display = 'none';
        formulario.style.display = 'block';
        borrarFormulario();
        
        // Scroll hacia el formulario
        formulario.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    /**
     * Actualizar contador de caracteres
     */
    function actualizarContador() {
        const longitud = mensaje.value.length;
        contadorCaracteres.textContent = longitud;
        
        // Cambiar estilos según proximidad al límite
        contadorCaracteres.classList.remove('warning', 'danger');
        if (longitud > 204) { // 80% de 255
            contadorCaracteres.classList.add('warning');
        }
        if (longitud > 242) { // 95% de 255
            contadorCaracteres.classList.add('danger');
        }
        
        // Validar en tiempo real si hay contenido
        if (longitud > 0) {
            validarMensaje();
        }
    }

    // ===============================
    // EVENT LISTENERS
    // ===============================

    // Envío del formulario
    formulario.addEventListener('submit', validarFormulario);
    
    // Botón borrar
    btnBorrar.addEventListener('click', borrarFormulario);
    
    // Botón nuevo formulario
    btnNuevoFormulario.addEventListener('click', mostrarNuevoFormulario);
    
    // Contador de caracteres en tiempo real
    mensaje.addEventListener('input', actualizarContador);
    
    // Validación en tiempo real al perder el foco
    document.getElementById('nombre').addEventListener('blur', function() {
        if (this.value.trim() !== '') {
            validarNombre();
        }
    });
    
    document.getElementById('edad').addEventListener('blur', function() {
        if (this.value.trim() !== '') {
            validarEdad();
        }
    });
    
    document.getElementById('email').addEventListener('blur', function() {
        if (this.value.trim() !== '') {
            validarEmail();
        }
    });
    
    // Validación en tiempo real para radio buttons
    const radioButtons = document.querySelectorAll('input[name="sexo"]');
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.checked) {
                validarSexo();
            }
        });
    });
    
    // Limpiar errores al empezar a escribir
    const campos = document.querySelectorAll('input, textarea');
    campos.forEach(campo => {
        campo.addEventListener('input', function() {
            if (this.classList.contains('campo-error')) {
                this.classList.remove('campo-error');
                const errorElemento = this.nextElementSibling;
                if (errorElemento && errorElemento.classList.contains('error')) {
                    ocultarError(errorElemento);
                }
            }
        });
    });

    // ===============================
    // INICIALIZACIÓN
    // ===============================
    
    // Inicializar contador de caracteres
    actualizarContador();
    
    // Mensaje de inicio en consola
    console.log('Sistema de validación JavaScript iniciado');
    console.log('Formulario listo para validar datos');

});