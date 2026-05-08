// Ejercicio 1: Tu primera Clase y Objeto
// Paso a paso:
// 1. Escribe la palabra reservada class seguida de Carrera { }
// 2. Dentro de las llaves, crea el método constructor(nombre, facultad)
// 3. Dentro del constructor, asigna los valores usando this: this.nombre = nombre; y this.facultad = facultad;
// 4. Fuera de la clase, crea una constante: const miCarrera = new Carrera("Sistemas", "Ciencias y Tecnología");
// 5. Imprime el objeto: console.log(miCarrera);

class Carrera {
    constructor(nombre, uraccan) {
        this.nombre = nombre;
        this.uraccan = uraccan;
    }
}

const miCarrera = new Carrera("Sistemas", "Ciencias y Tecnología");
console.log(miCarrera);
