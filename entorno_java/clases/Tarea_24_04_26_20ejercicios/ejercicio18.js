// Ejercicio 18: Fechas y Productos Perecederos
// Paso a paso:
// 1. Clase Producto (nombre, precio)
// 2. Clase hija Perecedero extends Producto. Añade diasParaVencer al constructor
// 3. Crea un método revisarEstado(). Si diasParaVencer <= 0 imprime "Producto caducado", si no "Aún es comestible"
// 4. Prueba instanciando un producto con 0 días y otro con 5 días

class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }
}

class Perecedero extends Producto {
    constructor(nombre, precio, diasParaVencer) {
        super(nombre, precio);
        this.diasParaVencer = diasParaVencer;
    }
    revisarEstado() {
        if (this.diasParaVencer <= 0) {
            console.log("Producto caducado");
        } else {
            console.log("Aún es comestible");
        }
    }
}

const lecheVencida = new Perecedero("Leche", 2, 0);
const panFresco = new Perecedero("Pan", 1, 5);

lecheVencida.revisarEstado();
panFresco.revisarEstado();
