// Clase Estudiante (versión simplificada)
class Estudiante {
    // Constructor básico
    constructor(nombre, apellidos, edad) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.edad = edad;
        this.calificaciones = []; // Inicializado vacío
    }

    // Método para obtener el nombre completo
    obtenerNombreCompleto() {
        return `${this.nombre} ${this.apellidos}`;
    }

    // Método para agregar una calificación
    agregarCalificacion(nota) {
        this.calificaciones.push(nota);
    }

    // Método para calcular el promedio
    calcularPromedio() {
        if (this.calificaciones.length === 0) return 0;
        const suma = this.calificaciones.reduce((total, nota) => total + nota, 0);
        return suma / this.calificaciones.length;
    }
}

// Ejemplo de uso simple:
const estudiante = new Estudiante("Ana", "García", 20);

console.log("Nombre completo:", estudiante.obtenerNombreCompleto());
console.log("Promedio inicial:", estudiante.calcularPromedio());

estudiante.agregarCalificacion(8);
estudiante.agregarCalificacion(7);
estudiante.agregarCalificacion(9);

console.log("Calificaciones:", estudiante.calificaciones);
console.log("Promedio final:", estudiante.calcularPromedio());