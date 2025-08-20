//si permitio que le envien novedades al correo   se enviaran noticias
const recibirNovedades = true

const novedades = ["nuevo album de rock", "concierto de pop", "festival de jazz"]
if (recibirNovedades) {
    console.log("recibir novedades")
    for (let i = 0; i < novedades.length; i++) {
        console.log(novedades[i])
    }
} else {
    console.log("no hacer nada")
}