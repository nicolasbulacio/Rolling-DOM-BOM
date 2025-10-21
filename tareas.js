const tareaInput = document.getElementById('tareaInput')
const agregarBtn = document.getElementById('agregarBtn')
const verTareasBtn = document.getElementById('verTareasBtn')
const listaTareas = document.getElementById('listaTareas')

let tareas = []

agregarBtn.addEventListener('click', agregarTarea)
verTareasBtn.addEventListener('click', mostrarTareas)

function agregarTarea() {
  const texto = tareaInput.value.trim()
  if (texto === '') return

  tareas.push(texto)

  const li = document.createElement('li')
  li.className = 'list-group-item d-flex justify-content-between align-items-center'

  li.innerHTML = `
    <span>${texto}</span>
    <button class="btn btn-sm btn-danger">Eliminar</button>
  `

  li.querySelector('button').addEventListener('click', () => {
    const index = tareas.indexOf(texto)
    if (index !== -1) {
      tareas.splice(index, 1)
    }
    li.remove()
  });

  listaTareas.appendChild(li)
  tareaInput.value = ''
  tareaInput.focus()
}

function mostrarTareas() {
  if (tareas.length === 0) {
    alert('No hay tareas agregadas.')
  } else {
    alert('Tareas actuales:\n\n' + tareas.join('\n'))
  }
}
