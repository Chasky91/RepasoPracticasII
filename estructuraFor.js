//mostraremos todos los generos de musica seleccionados
const  preferencias = ["rock", "pop", "jazz"]

for (let i = 0; i < preferencias.length; i++) {
    console.log(preferencias[i])
}
console.log("-------------------------------------")
//usamos map para mostrar todas las preferencias en mayusculas
preferencias.map(preferencia => console.log(preferencia.toUpperCase()))