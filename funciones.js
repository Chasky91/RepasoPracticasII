const nombreFormulario = "Jose Luis"
const apellidoFormulario = "Rodriguez"

function saludar(nombre) {
    return "Hola " + nombre;
}

const despedir = function(nombre) {
    return "Adios " + nombre;
}

const sumar = (a, b) => {
    return a + b
}

const multiplicar = (a, b) => a * b;

(function() {
    console.log("Me ejecuto inmediatamente");
})()

function configurarUsuario(nombre = "Anónimo", edad = 0) {
    return `Usuario: ${nombre}, Edad: ${edad}`;
}

// Ejemplos de uso:
console.log(saludar(nombreFormulario))
console.log(despedir(nombreFormulario))
console.log(sumar(5, 3))
console.log(multiplicar(4, 2))
console.log(configurarUsuario())
console.log(configurarUsuario("Ana", 25))