// Ejercicio 6: Protegiendo datos con Setters
// Paso a paso:
// 1. Crea la class Producto con un campo privado #precio
// 2. En el constructor recibe nombre y precio. El nombre asígnalo normal, pero el precio asígnalo llamando al setter: this.precio = precio;
// 3. Crea el método setter: set precio(valor) { ... }
// 4. Dentro del setter, valida: si valor <= 0, imprime "Precio inválido", de lo contrario this.#precio = valor;
// 5. Instancia el producto e intenta cambiarle el precio a -50

class Producto {
    #precio;
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }
    set precio(valor) {
        if (valor <= 0) {
            console.log("Precio inválido");
        } else {
            this.#precio = valor;
        }
    }
    get precio() {
        return this.#precio;
    }
}

const producto = new Producto("Laptop", 800);
console.log(producto.precio);
producto.precio = -50;
