// Apartado c) - Detección del modo de funcionamiento con JavaScript

// Función que detecta en qué modo de compatibilidad está ejecutándose la página
// Los navegadores pueden renderizar en diferentes modos según el DOCTYPE

function detectarModo() {
    // Variable para almacenar el modo detectado, valor por defecto
    let modo = "Standards Mode";
    
    // document.compatMode es una propiedad que indica el modo de renderizado actual
    // Verificar si está en modo de compatibilidad hacia atrás (sin DOCTYPE o DOCTYPE incorrecto)
    if (document.compatMode === "BackCompat") {
        modo = "Quirks Mode";  // Modo para páginas antiguas sin estándares
    } 
    // Verificar si está en modo estándares completo (con DOCTYPE html correcto)
    else if (document.compatMode === "CSS1Compat") {
        modo = "Standards Mode (No-Quirks)";  // Modo estándares moderno
    }
    
    // Mostrar una alerta al usuario con el modo detectado
    // alert() crea una ventana emergente en el navegador
    alert("La pagina esta ejecutandose en: " + modo);
    
    // También registrar la información en la consola para depuración
    console.log("Modo detectado:", modo);
    console.log("document.compatMode value:", document.compatMode);
}

// Agregar un event listener que ejecuta detectarModo() cuando la página termine de cargar
// 'load' se dispara cuando todo el contenido (HTML, CSS, imágenes) ha cargado completamente
// Es diferente a 'DOMContentLoaded' que solo espera el HTML/CSS
window.addEventListener('load', detectarModo);

// apartado d) funcion para mostrar la hora actual en la consola
function mostrarHoraConsola() {
    // Crear una nueva instancia del objeto Date para obtener la fecha/hora actual
    const ahora = new Date();
    
    // Obtener las horas (0-23) y convertir a string con formato de dos dígitos
    // padStart(2, '0') añade un cero al inicio si el número tiene solo un dígito
    const horas = ahora.getHours().toString().padStart(2, '0');
    
    // Obtener los minutos (0-59) con formato de dos dígitos
    const minutos = ahora.getMinutes().toString().padStart(2, '0');
    
    // Obtener los segundos (0-59) con formato de dos dígitos
    const segundos = ahora.getSeconds().toString().padStart(2, '0');
    
    // Mostrar la hora formateada en la consola del navegador
    console.log(`Hora actual: ${horas}:${minutos}:${segundos}`);
}

// Ejecutar la función inmediatamente al cargar el script
mostrarHoraConsola();

// apartado e)

  //Función que muestra la hora actual en un elemento HTML de la página
  //Se actualiza en tiempo real cada segundo
 
function mostrarHoraPagina() {
    // Crear instancia de Date para obtener la hora actual
    const ahora = new Date();
    
    // Formatear horas, minutos y segundos con dos dígitos
    const horas = ahora.getHours().toString().padStart(2, '0');
    const minutos = ahora.getMinutes().toString().padStart(2, '0');
    const segundos = ahora.getSeconds().toString().padStart(2, '0');
    
    // Buscar el elemento con id "hora" en el DOM (el div del header)
    const elemento = document.getElementById('hora');
    
    // Verificar si el elemento existe antes de modificarlo
    if (elemento) {
        // Actualizar el contenido HTML del elemento con la hora actual
        // innerHTML permite insertar texto y HTML dentro del elemento
        elemento.innerHTML = `${horas}:${minutos}:${segundos}`;
    }
}

/**
 * Función de inicialización que configura el temporizador del reloj
 * Se ejecuta cuando la página ha terminado de cargar
 */
function inicializarReloj() {
    // Mostrar la hora inmediatamente (sin esperar 1 segundo)
    mostrarHoraPagina();
    
    // setInterval() ejecuta una función repetidamente cada X milisegundos
    // Actualizar la hora cada 1000ms (1 segundo) para mantener la precisión
    setInterval(mostrarHoraPagina, 1000);
    
    setInterval(() => {
        location.reload();
    }, 10000);
}

// Event listener que ejecuta la inicialización cuando la página esté completamente cargada
window.addEventListener('load', inicializarReloj);


