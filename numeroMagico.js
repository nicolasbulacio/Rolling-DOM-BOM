let numeroMagico = null

const startBtn = document.getElementById('startBtn')
const gameArea = document.getElementById('gameArea')
const checkBtn = document.getElementById('checkBtn')
const endBtn = document.getElementById('endBtn')
const userInput = document.getElementById('userInput')

startBtn.addEventListener('click', iniciarJuego)
checkBtn.addEventListener('click', verificarNumero)
endBtn.addEventListener('click', finalizarJuego)

function iniciarJuego() {
    numeroMagico = Math.floor(Math.random() * 100) + 1
    startBtn.classList.add('d-none')
    gameArea.classList.remove('d-none')
    alert('¡El juego ha comenzado! Adivina el número entre 1 y 100.')
    userInput.value = ''
    userInput.focus()
}

function verificarNumero() {
const userNumber = parseInt(userInput.value)

if (isNaN(userNumber)) {
    alert('Por favor, ingresa un número válido.')
    return
}

if (userNumber === numeroMagico) {
    alert('🎉 ¡Felicidades! Adivinaste el número mágico.')
    gameArea.classList.add('d-none')
    startBtn.classList.remove('d-none')
} else if (userNumber < numeroMagico) {
    alert('❌ El número ingresado es MENOR que el número mágico.')
} else {
    alert('❌ El número ingresado es MAYOR que el número mágico.')
}

userInput.value = ''
userInput.focus()
}

function finalizarJuego() {
    gameArea.classList.add('d-none')
    startBtn.classList.remove('d-none')
    numeroMagico = null
    userInput.value = ''
    alert('¡Gracias por jugar!')
}
