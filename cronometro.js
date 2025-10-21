const tiempo = document.getElementById('tiempo')
const iniciarBtn = document.getElementById('iniciarBtn')
const pausarBtn = document.getElementById('pausarBtn')
const resetBtn = document.getElementById('resetBtn')

let segundos = 0
let minutos = 0
let horas = 0
let intervalo = null
let corriendo = false

function actualizarPantalla() {
    const h = horas.toString().padStart(2, '0')
    const m = minutos.toString().padStart(2, '0')
    const s = segundos.toString().padStart(2, '0')
    tiempo.textContent = h + ':' + m + ':' + s
}

function iniciarCronometro() {
if (corriendo) return
    corriendo = true
    intervalo = setInterval(function () {
    segundos++
if (segundos === 60) {
    segundos = 0
    minutos++
}
if (minutos === 60) {
    minutos = 0
    horas++
}
    actualizarPantalla()
}, 1000)
}

function pausarCronometro() {
    clearInterval(intervalo)
    corriendo = false
}

function resetearCronometro() {
    clearInterval(intervalo)
    segundos = 0
    minutos = 0
    horas = 0
    corriendo = false
    actualizarPantalla()
}

iniciarBtn.addEventListener('click', iniciarCronometro)
pausarBtn.addEventListener('click', pausarCronometro)
resetBtn.addEventListener('click', resetearCronometro)

actualizarPantalla()
