// Ejercicio 15: Validaciones en Clases Hijas
// Paso a paso:
// 1. Superclase Cuenta con titular, saldo y edad
// 2. Subclase CuentaJoven extends Cuenta
// 3. En la subclase, crea un método esTitularValido(). Si la edad es mayor o igual a 18 y menor a 25, retorna true. Si no, false
// 4. Instancia la CuentaJoven con alguien de 20 años y verifica si es válido

class Cuenta {
    constructor(titular, saldo, edad) {
        this.titular = titular;
        this.saldo = saldo;
        this.edad = edad;
    }
}

class CuentaJoven extends Cuenta {
    esTitularValido() {
        if (this.edad >= 18 && this.edad < 25) {
            return true;
        } else {
            return false;
        }
    }
}

const cuentaJuan = new CuentaJoven("Juan", 1000, 20);
console.log(cuentaJuan.esTitularValido());
