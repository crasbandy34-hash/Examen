// Ejercicio 12: Heredando Atributos con super()
// Paso a paso:
// 1. Crea class Empleado con constructor(nombre, salario)
// 2. Crea class Gerente extends Empleado
// 3. Su constructor debe ser: constructor(nombre, salario, departamento)
// 4. Importante: La primera línea del constructor de Gerente debe ser super(nombre, salario);
// 5. En la segunda línea guarda el dato nuevo: this.departamento = departamento;
// 6. Instancia un Gerente e imprímelo en consola para ver todos sus datos

class Empleado {
    constructor(nombre, salario) {
        this.nombre = nombre;
        this.salario = salario;
    }
}

class Gerente extends Empleado {
    constructor(nombre, salario, departamento) {
        super(nombre, salario);
        this.departamento = departamento;
    }
}

const gerente = new Gerente("Ana", 50000, "TI");
console.log(gerente);
