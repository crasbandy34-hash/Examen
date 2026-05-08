// Ejercicio 13: Geometría y Lógica
// Paso a paso:
// 1. Crea class Figura con constructor(color)
// 2. Crea class Circulo extends Figura
// 3. En su constructor recibe (color, radio), usa super(color) y guarda this.radio
// 4. Crea un método calcularArea(). Adentro retorna Math.PI * (this.radio * this.radio)
// 5. Prueba creando un círculo rojo de radio 5 y mostrando su área

class Figura {
    constructor(color) {
        this.color = color;
    }
}

class Circulo extends Figura {
    constructor(color, radio) {
        super(color);
        this.radio = radio;
    }
    calcularArea() {
        return Math.PI * (this.radio * this.radio);
    }
}

const circuloRojo = new Circulo("rojo", 5);
console.log(circuloRojo.calcularArea());
