// Ejercicio 5: Tu primer dato Privado (Encapsulamiento básico)
// Paso a paso:
// 1. Crea la class Usuario
// 2. Justo debajo de class Usuario {, declara un campo privado escribiendo #contrasena;
// 3. En el constructor(username, pass), asigna this.username = username; y this.#contrasena = pass;
// 4. Crea un método cambiarContrasena(nuevaPass). Dentro, usa un if para verificar que nuevaPass.length >= 8. Si es mayor, actualiza this.#contrasena. Si no, imprime "Error: Contraseña muy corta"
// 5. Instancia el usuario, intenta cambiar la contraseña por una de 3 letras, y luego por una de 10 letras

class Usuario {
    #contrasena;
    constructor(username, pass) {
        this.username = username;
        this.#contrasena = pass;
    }
    cambiarContrasena(nuevaPass) {
        if (nuevaPass.length >= 8) {
            this.#contrasena = nuevaPass;
            console.log("Contraseña cambiada exitosamente");
        } else {
            console.log("Error: Contraseña muy corta");
        }
    }
}

const usuario = new Usuario("juan123", "secreto");
usuario.cambiarContrasena("123");
usuario.cambiarContrasena("micontraseña123");
