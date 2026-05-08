// Ejercicio 2: Valores por defecto en el Constructor
// Paso a paso:
// 1. Crea la class Libro
// 2. En su constructor(titulo, autor, anio), asigna los valores con this
// 3. Agrega una condición (un if) dentro del constructor: Si anio es indefinido (!anio), entonces this.anio = "Año desconocido"
// 4. Instancia un libro enviando los 3 datos, y otro libro enviando solo título y autor
// 5. Imprime ambos para comprobar que el segundo dice "Año desconocido"

class Libro {
    constructor(titulo, autor, anio) {
        this.titulo = titulo;
        this.autor = autor;
        if (!anio) {
            this.anio = "Año desconocido";
        } else {
            this.anio = anio;
        }
    }
}

const libro1 = new Libro("Cien años de soledad", "García Márquez", 1967);
const libro2 = new Libro("El principito", "Saint-Exupéry");

console.log(libro1);
console.log(libro2);
