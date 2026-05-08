// Ejercicio 8: Objetos interactuando con Objetos
// Paso a paso:
// 1. Crea primero la class Televisor con un método encender() { console.log("TV Encendido"); }
// 2. Abajo, crea la class ControlRemoto
// 3. Dale un método botonPower(televisorAControlar). Fíjate que recibe un objeto como parámetro
// 4. Dentro de ese método, haz: televisorAControlar.encender();
// 5. Fuera de las clases: crea const tvSala = new Televisor(); y const miControl = new ControlRemoto();
// 6. Haz que el control encienda la TV: miControl.botonPower(tvSala);

class Televisor {
    encender() {
        console.log("TV Encendido");
    }
}

class ControlRemoto {
    botonPower(televisorAControlar) {
        televisorAControlar.encender();
    }
}

const tvSala = new Televisor();
const miControl = new ControlRemoto();
miControl.botonPower(tvSala);
