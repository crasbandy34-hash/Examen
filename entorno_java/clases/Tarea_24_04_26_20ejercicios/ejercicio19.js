// Ejercicio 19: Herencia Multinivel (Abuelo -> Padre -> Hijo)
// Paso a paso:
// 1. Crea class Persona (nombre)
// 2. Crea class Empleado extends Persona (añade salario usando super)
// 3. Crea class Secretaria extends Empleado (añade idiomas usando super)
// 4. Instancia una Secretaria. Si hiciste bien los super(), el objeto resultante debe tener: nombre, salario e idiomas

class Persona {
    constructor(nombre) {
        this.nombre = nombre;
    }
}

class Empleado extends Persona {
    constructor(nombre, salario) {
        super(nombre);
        this.salario = salario;
    }
}

class Secretaria extends Empleado {
    constructor(nombre, salario, idiomas) {
        super(nombre, salario);
        this.idiomas = idiomas;
    }
}

const secretaria = new Secretaria("María", 30000, "Inglés, Francés");
console.log(secretaria);
