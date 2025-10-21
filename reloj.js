const diasSemana = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado']
const meses = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']

function actualizarReloj() {
  const ahora = new Date()
  const diaSemana = diasSemana[ahora.getDay()]
  const dia = ahora.getDate()
  const mes = meses[ahora.getMonth()]
  const año = ahora.getFullYear()

  const hora24 = ahora.getHours()
  const ampm = hora24 >= 12 ? 'PM' : 'AM'
  const hora12 = hora24 % 12 === 0 ? 12 : hora24 % 12

  const minutos = ahora.getMinutes()
  const segundos = ahora.getSeconds()

  document.getElementById('fecha').textContent = `${diaSemana} ${dia} de ${mes} del ${año}`
  document.getElementById('hora').textContent = hora12.toString().padStart(2, '0')
  document.getElementById('minutos').textContent = minutos.toString().padStart(2, '0')
  document.getElementById('segundos').textContent = segundos.toString().padStart(2, '0')
  document.getElementById('ampm').textContent = ampm
}

actualizarReloj()
setInterval(actualizarReloj, 1000)
