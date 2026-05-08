// Ejercicio 4: Cambiando el Estado Interno
// Paso a paso:
// 1. Crea la class Ventilador
// 2. En el constructor, define this.encendido = false; (no lo recibas por parámetro, inícialo apagado)
// 3. Crea un método encender() que cambie this.encendido = true;
// 4. Crea un método apagar() que cambie this.encendido = false;
// 5. Instancia el ventilador, imprímelo (verás false), llama a .encender() e imprímelo de nuevo (verás true)

class Ventilador {
    constructor() {
        this.encendido = false;
    }
    encender() {
        this.encendido = true;
    }
    apagar() {
        this.encendido = false;
    }
}

const miVentilador = new Ventilador();
console.log(miVentilador);
miVentilador.encender();
console.log(miVentilador);
miVentilador.apagar();
console.log(miVentilador);
