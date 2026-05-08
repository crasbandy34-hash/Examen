// Ejercicio 17: Instrumentos y Polimorfismo básico
// Paso a paso:
// 1. Crea la class Instrumento con propiedad tipo (cuerda, viento, etc.)
// 2. Crea class Guitarra extends Instrumento. Su constructor solo debe recibir la marca, y debe llamar a super("cuerda") automáticamente
// 3. Agrega el método tocar() que diga "Sonando acordes de la guitarra"

class Instrumento {
    constructor(tipo) {
        this.tipo = tipo;
    }
}

class Guitarra extends Instrumento {
    constructor(marca) {
        super("cuerda");
        this.marca = marca;
    }
    tocar() {
        console.log("Sonando acordes de la guitarra");
    }
}

const miGuitarra = new Guitarra("Yamaha");
console.log(miGuitarra.tipo);
miGuitarra.tocar();
