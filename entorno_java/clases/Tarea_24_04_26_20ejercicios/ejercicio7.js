// Ejercicio 7: Calculando datos con Getters
// Paso a paso:
// 1. Crea class Estudiante con campo privado #notas
// 2. En el constructor inicializa this.#notas = []; (un arreglo vacío)
// 3. Crea un método agregarNota(nota) que haga this.#notas.push(nota);
// 4. Crea un getter: get promedio() { ... }. Adentro, suma todas las notas del arreglo usando un ciclo for y divide entre la cantidad de notas (this.#notas.length). Retorna el resultado.
// 5. Instancia un estudiante, agrégale 3 notas y haz console.log(estudiante.promedio);

class Estudiante {
    #notas;
    constructor() {
        this.#notas = [];
    }
    agregarNota(nota) {
        this.#notas.push(nota);
    }
    get promedio() {
        let suma = 0;
        for (let i = 0; i < this.#notas.length; i++) {
            suma = suma + this.#notas[i];
        }
        return suma / this.#notas.length;
    }
}

const estudiante = new Estudiante();
estudiante.agregarNota(85);
estudiante.agregarNota(90);
estudiante.agregarNota(78);
console.log(estudiante.promedio);
