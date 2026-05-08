// Ejercicio 9: Colecciones de Objetos (Arreglos)
// Paso a paso:
// 1. Copia la clase Producto del Ejercicio 6 (o haz una sencilla con nombre y precio)
// 2. Crea la class Carrito con una propiedad this.articulos = [];
// 3. Crea un método agregar(producto) que meta el producto al arreglo usando .push()
// 4. Crea un método verTotal() que use un ciclo for para recorrer this.articulos sumando el .precio de cada uno
// 5. Instancia 2 productos, instancia 1 carrito, agrega los productos al carrito y muestra el total

class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }
}

class Carrito {
    constructor() {
        this.articulos = [];
    }
    agregar(producto) {
        this.articulos.push(producto);
    }
    verTotal() {
        let total = 0;
        for (let i = 0; i < this.articulos.length; i++) {
            total = total + this.articulos[i].precio;
        }
        return total;
    }
}

const producto1 = new Producto("Camisa", 25);
const producto2 = new Producto("Pantalón", 40);
const miCarrito = new Carrito();

miCarrito.agregar(producto1);
miCarrito.agregar(producto2);
console.log(miCarrito.verTotal());
