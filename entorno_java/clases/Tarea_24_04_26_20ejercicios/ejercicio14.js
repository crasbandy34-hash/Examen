// Ejercicio 14: Extendiendo Dispositivos
// Paso a paso:
// 1. Superclase Electronico con marca y modelo
// 2. Subclase Smartphone extends Electronico que añade sistemaOperativo (Android/iOS)
// 3. Crea un método en Smartphone llamado llamar(numero) que imprima "Llamando al número... desde un [marca]"
// 4. Instancia un smartphone y haz una llamada

class Electronico {
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }
}

class Smartphone extends Electronico {
    constructor(marca, modelo, sistemaOperativo) {
        super(marca, modelo);
        this.sistemaOperativo = sistemaOperativo;
    }
    llamar(numero) {
        console.log("Llamando al número " + numero + " desde un " + this.marca);
    }
}

const miPhone = new Smartphone("Samsung", "S21", "Android");
miPhone.llamar("8888-1234");
