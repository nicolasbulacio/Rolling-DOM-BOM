document.addEventListener("DOMContentLoaded", () => {
    const botonIr = document.getElementById("botonIr")
    const select = document.getElementById("ejercicios")

    botonIr.addEventListener("click", () => {
        const valor = select.value

        switch (valor) {
            case "ej1":
                window.location.href = "numeroMagico.html"
                break;
            case "ej2":
                window.location.href = "creacionDePersona.html"
                break;
            case "ej3":
                window.location.href = "tareas.html"
                break;
            case "ej4":
                window.location.href = "reloj.html"
                break;
            case "ej5":
                window.location.href = "cronometro.html"
                break;
            case "ej6":
                window.location.href = "temporizador.html"
                break;
            default:
                alert("Por favor selecciona un ejercicio válido.")
        }
    });
});

//otra forma
/*document.addEventListener("DOMContentLoaded", () => {
    const botonIr = document.getElementById("irBtn")
    const select = document.getElementById("ejercicios")

    botonIr.addEventListener("click", () => {
        const valor = select.value
        window.location.href = `${valor}.html`
    })
})
*/