
// Función para actualizar el reloj
function actualizarReloj() {

    // Obtenemos la hora actual
    let fecha = new Date();

    // Obtenemos horas, minutos y segundos
    let horas = fecha.getHours();
    let minutos = fecha.getMinutes();
    let segundos = fecha.getSeconds();

    // Añadimos un cero delante si el número es menor que 10
    horas = horas < 10 ? "0" + horas : horas;
    minutos = minutos < 10 ? "0" + minutos : minutos;
    segundos = segundos < 10 ? "0" + segundos : segundos;

    // Mostramos la hora en pantalla
    document.getElementById("reloj").textContent =
        horas + ":" + minutos + ":" + segundos;
}

// Actualizamos el reloj cada segundo
setInterval(actualizarReloj, 1000);

// Ejecutamos la función al cargar la página
actualizarReloj();
