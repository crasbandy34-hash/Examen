// Ejercicio 11: Tu primera Herencia (extends)
// Paso a paso:
// 1. Crea class Animal con un método hacerSonido() { console.log("Sonido genérico"); }
// 2. Debajo, crea class Perro extends Animal { }
// 3. Dentro de Perro, vuelve a escribir el método hacerSonido() { console.log("Guau Guau"); }. (Esto es sobrescritura)
// 4. Instancia un Perro y llama a su método hacerSonido()

class Animal {
    hacerSonido() {
        console.log("Sonido genérico");
    }
}

class Perro extends Animal {
    hacerSonido() {
        console.log("Guau Guau");
    }
}

const miPerro = new Perro();
miPerro.hacerSonido();
