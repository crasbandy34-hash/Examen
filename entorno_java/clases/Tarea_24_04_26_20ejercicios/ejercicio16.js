// Ejercicio 16: Comportamientos Específicos
// Paso a paso:
// 1. Clase base Vehiculo con método moverse() { console.log("El vehículo se mueve"); }
// 2. Clase hija Avion extends Vehiculo
// 3. Sobrescribe moverse() para que diga "El avión vuela por los aires"
// 4. Añade un método propio a Avión: despegar() { console.log("Ajustando cinturones, despegue..."); }

class Vehiculo {
    moverse() {
        console.log("El vehículo se mueve");
    }
}

class Avion extends Vehiculo {
    moverse() {
        console.log("El avión vuela por los aires");
    }
    despegar() {
        console.log("Ajustando cinturones, despegue...");
    }
}

const miAvion = new Avion();
miAvion.moverse();
miAvion.despegar();
