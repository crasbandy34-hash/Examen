
// =======================================================
// 1. Abstracción y Encapsulamiento (LA CLASE BASE)
// =======================================================

// Paso 1: Crea una clase llamada Empleado.
class Empleado {
    // Paso 3: El  atributo salarioBase debe ser estrictamente privado.

    // El nombre y la cedula serán públicos.
    #salarioBase;

    // Paso 2: Su constructor debe recibir tres parámetros: nombre, cedula y salarioBase.
    constructor(nombre, cedula, salarioBase) {
        this.nombre = nombre;      //  Público
        this.cedula = cedula;      // Público
        this.#salarioBase = salarioBase; // Privado
    }

    // Paso 4: Crea un método setter llamado salario que reciba un monto.
    // Si el monto es menor o igual a cero, debe imprimir "Error: El salario no puede ser negativo o cero".
    // Si es válido, debe actualizar el valor del salario base.
    set salario(monto) {
        if (monto <= 0) {
            console.log("(Error: El salario no puede ser negativo o cero)");
        } else {
            this.#salarioBase = monto;
        }
    }

    // Paso 5: Crea un método getter llamado salario que retorne el valor actual del salario base privado.
    get salario() {
        return this.#salarioBase;
    }

    // Paso 6: Crea un método público llamado calcularSalarioNeto() que,
    // en esta clase base, simplemente retorne el valor del salario base.
    calcularSalarioNeto() {
        return this.#salarioBase;
    }

    // Paso 7: Crea un método llamado mostrarDetalles() que imprima en consola:
    // "Empleado: [nombre], Cédula: [cedula], Salario Neto: C$[salario neto]"
    // (Pista: Llama a calcularSalarioNeto() dentro de este método).
    mostrarDetalles() {
        console.log(`Empleado: ${this.nombre}, Cédula: ${this.cedula}, Salario Neto: C$${this.calcularSalarioNeto()}`);
    }
}

// ============================================
// 2. Herencia y Polimorfismo (LAS CLASES HIJAS)
// ============================================

// REQUISITO 1: Crea una clase Desarrollador que herede de Empleado.
class Desarrollador extends Empleado {
    // o Su constructor debe recibir nombre, cedula, salarioBase y lenguajeProgramacion (público).
    constructor(nombre, cedula, salarioBase, lenguajeProgramacion) {
        // o Recuerda utilizar super() correctamente.
        super(nombre, cedula, salarioBase);
        this.lenguajeProgramacion = lenguajeProgramacion; // Atributo público
    }

    // o Polimorfismo: Sobrescribe el método calcularSalarioNeto().
    // Los desarrolladores reciben un bono fijo de C$1500 adicionales a su salario base.
    calcularSalarioNeto() {
        return this.salario + 1500;
    }

    // o Sobrescribe el método mostrarDetalles() para que imprima:
    // "Desarrollador de [lenguajeProgramacion]: [nombre], Cédula: [cedula], Salario Neto: C$[salario neto]"
    mostrarDetalles() {
        console.log(`Desarrollador de ${this.lenguajeProgramacion}: ${this.nombre}, Cédula: ${this.cedula}, Salario Neto: C$${this.calcularSalarioNeto()}`);
    }
}

// REQUISITO 2: Crea una clase Gerente que herede de Empleado.
class Gerente extends Empleado {
    // o Su constructor debe recibir nombre, cedula, salarioBase y departamento (público).
    constructor(nombre, cedula, salarioBase, departamento) {
        // o Recuerda utilizar super() correctamente.
        super(nombre, cedula, salarioBase);
        this.departamento = departamento; // Atributo público
    }

    // o Polimorfismo: Sobrescribe el método calcularSalarioNeto().
    // Los gerentes reciben un bono del 20% sobre su salario base.
    calcularSalarioNeto() {
        return this.salario * 1.20;
    }

    // o Sobrescribe el método mostrarDetalles() para que imprima:
    // "Gerente del departamento de [departamento]: [nombre], Cédula: [cedula], Salario Neto: C$[salario neto]"
    mostrarDetalles() {
        console.log(`Gerente del departamento de ${this.departamento}: ${this.nombre}, Cédula: ${this.cedula}, Salario Neto: C$${this.calcularSalarioNeto()}`);
    }
}

// ============================================
// 3. Ejecución y Pruebas (Instanciación de Objetos)
// ============================================

console.log("===== SISTEMA DE NÓMINA ======\n");

// 1. Instancia un objeto de la clase Desarrollador (ej. Carlos, cédula 001, salario 10000, lenguaje JavaScript).
const desarrollador = new Desarrollador("Carlos", "001", 10000, "JavaScript");

// 2. Instancia un objeto de la clase Gerente (ej. Ana, cédula 002, salario 15000, departamento IT).
const gerente = new Gerente("Ana", "002", 15000, "IT");

// 3. Prueba la seguridad de tus datos (Encapsulamiento):
// Intenta cambiar el salario del desarrollador a -5000 usando el setter.
// El sistema debe imprimir el mensaje de error que configuraste.
console.log("---------- Probando setter con valor negativo ---");
desarrollador.salario = -5000;

// 4. Prueba el setter correctamente: Cámbiale el salario a la gerente a 18000 usando el setter.
console.log("\n------------- Actualizando salario de la gerente ---");
console.log(`Salario anterior de gerente: C$${gerente.salario}`);
gerente.salario = 18000;
console.log(`Salario nuevo de gerente: C$${gerente.salario}`);

// 5. Ejecuta el método mostrarDetalles() para ambos objetos.
// Verifica en la consola que el cálculo del polimorfismo se haya aplicado correctamente.
console.log("\n------------ Detalles de los empleados ---");
desarrollador.mostrarDetalles();
gerente.mostrarDetalles();