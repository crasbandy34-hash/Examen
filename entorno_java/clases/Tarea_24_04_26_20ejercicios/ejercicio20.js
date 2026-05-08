// Ejercicio 20: El Proyecto Final del Laboratorio (Integración)
// Paso a paso:
// 1. Crea class Vehiculo (marca, modelo). Define un método encender()
// 2. Crea class Auto extends Vehiculo, y sobrescribe encender() para que diga "Girando la llave del auto"
// 3. Crea class Moto extends Vehiculo, y sobrescribe encender() para que diga "Pateando la palanca de arranque de la moto"
// 4. Crea un arreglo general: const misVehiculos = [new Auto("Toyota", "Corolla"), new Moto("Yamaha", "R6")];
// 5. Usa un ciclo for para recorrer el arreglo y llamar a .encender() de cada uno. ¡Verás cómo cada vehículo responde diferente a la misma orden!

class Vehiculo {
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }
    encender() {
        console.log("Vehículo encendido");
    }
}

class Auto extends Vehiculo {
    encender() {
        console.log("Girando la llave del auto");
    }
}

class Moto extends Vehiculo {
    encender() {
        console.log("Pateando la palanca de arranque de la moto");
    }
}

const misVehiculos = [new Auto("Toyota", "Corolla"), new Moto("Yamaha", "R6")];

for (let i = 0; i < misVehiculos.length; i++) {
    misVehiculos[i].encender();
}
