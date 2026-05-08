// Ejercicio 10: Integración (Cajero Automático)
// Paso a paso:
// 1. Crea class Cajero con un saldo privado #saldo
// 2. Constructor inicia #saldo en un valor dado
// 3. Crea depositar(monto) que sume al saldo
// 4. Crea retirar(monto) que use un if para verificar que el monto no sea mayor al #saldo
// 5. Crea get verSaldo() que retorne el saldo oculto
// 6. Instancia el cajero, deposita 500, intenta retirar 10000 (debe dar error) y muestra el saldo final

class Cajero {
    #saldo;
    constructor(saldoInicial) {
        this.#saldo = saldoInicial;
    }
    depositar(monto) {
        this.#saldo = this.#saldo + monto;
        console.log("Depositado: $" + monto);
    }
    retirar(monto) {
        if (monto > this.#saldo) {
            console.log("Error: Saldo insuficiente");
        } else {
            this.#saldo = this.#saldo - monto;
            console.log("Retirado: $" + monto);
        }
    }
    get verSaldo() {
        return this.#saldo;
    }
}

const miCajero = new Cajero(1000);
miCajero.depositar(500);
miCajero.retirar(10000);
console.log(miCajero.verSaldo);
