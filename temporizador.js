let timer
let time = 0
let running = false

const input = document.getElementById('inputTime')
const display = document.getElementById('display')
const startBtn = document.getElementById('startBtn')
const pauseBtn = document.getElementById('pauseBtn')
const resetBtn = document.getElementById('resetBtn')

function updateDisplay() {
    const minutes = Math.floor(time / 60).toString().padStart(2, '0')
    const seconds = (time % 60).toString().padStart(2, '0')
    display.textContent = `${minutes}:${seconds}`
}

function startTimer() {
if (running) return
if (time <= 0) {
    const inputValue = parseInt(input.value)
    if (isNaN(inputValue) || inputValue <= 0) return
    time = inputValue
}
running = true
timer = setInterval(() => {
    if (time > 0) {
        time--
        updateDisplay()
    } else {
        clearInterval(timer)
        running = false
    }
}, 1000)
}

function pauseTimer() {
    clearInterval(timer)
    running = false
}

function resetTimer() {
    clearInterval(timer)
    running = false
    time = 0
    updateDisplay()
    input.value = ''
}

startBtn.addEventListener('click', startTimer)
pauseBtn.addEventListener('click', pauseTimer)
resetBtn.addEventListener('click', resetTimer)
