// Ejercicio 3: Comportamiento (Métodos) y Objetos del Sistema
// Paso a paso:
// 1. Crea la class Reloj (no necesitas constructor para este)
// 2. Crea un método llamado mostrarHora() { }
// 3. Dentro del método, crea una variable let fecha = new Date(); y haz un console.log(fecha.toLocaleTimeString());
// 4. Instancia el reloj: const miReloj = new Reloj();
// 5. Envía el mensaje al objeto (ejecuta el método): miReloj.mostrarHora();

class Reloj {
    mostrarHora() {
        let fecha = new Date();
        console.log(fecha.toLocaleTimeString());
    }
}

const miReloj = new Reloj();
miReloj.mostrarHora();
