class Persona {
  constructor(nombre, edad, sexo, anioNacimiento) {
    this.nombre = nombre
    this.edad = parseInt(edad)
    this.sexo = sexo.toUpperCase()
    this.anioNacimiento = parseInt(anioNacimiento)
  }

  mostrarGeneracion() {
    var generacion = ""
    var rasgo = ""

    if (this.anioNacimiento >= 1994 && this.anioNacimiento <= 2010) {
      generacion = "Generación Z"
      rasgo = "Irreverencia"
    } else if (this.anioNacimiento >= 1981 && this.anioNacimiento <= 1993) {
      generacion = "Generación Y (Millennials)"
      rasgo = "Frustración"
    } else if (this.anioNacimiento >= 1969 && this.anioNacimiento <= 1980) {
      generacion = "Generación X"
      rasgo = "Obsesión por el éxito"
    } else if (this.anioNacimiento >= 1949 && this.anioNacimiento <= 1968) {
      generacion = "Baby Boom"
      rasgo = "Ambición"
    } else if (this.anioNacimiento >= 1930 && this.anioNacimiento <= 1948) {
      generacion = "Silent Generation"
      rasgo = "Austeridad"
    } else {
      generacion = "Sin generación definida"
      rasgo = "No disponible"
    }

    return this.nombre + " pertenece a la " + generacion + ". Rasgo característico: " + rasgo + "."
  }

  esMayorDeEdad() {
    if (this.edad >= 18) {
      return this.nombre + " es mayor de edad."
    } else {
      return this.nombre + " NO es mayor de edad."
    }
  }

  mostrarDatos() {
    return (
      "\nNombre: " + this.nombre +
      "\nEdad: " + this.edad +
      "\nSexo: " + this.sexo +
      "\nAño de Nacimiento: " + this.anioNacimiento
    )
  }
}

var personas = []
var personaActual = null

document.getElementById("formPersona").addEventListener("submit", function(e) {
  e.preventDefault()

  var nombre = document.getElementById("nombre").value
  var edad = document.getElementById("edad").value
  var sexo = document.getElementById("sexo").value
  var anioNacimiento = document.getElementById("anioNacimiento").value

  var nuevaPersona = new Persona(nombre, edad, sexo, anioNacimiento)

  personas.push(nuevaPersona)
  personaActual = nuevaPersona

  alert('✅ Persona "' + nuevaPersona.nombre + '" creada exitosamente.')

  document.getElementById("btnGeneracion").disabled = false
  document.getElementById("btnMayorEdad").disabled = false
  document.getElementById("btnDatos").disabled = false
  document.getElementById("btnTodas").disabled = false

  e.target.reset()
})

document.getElementById("btnGeneracion").addEventListener("click", function() {
  if (personaActual) {
    alert(personaActual.mostrarGeneracion())
  }
})

document.getElementById("btnMayorEdad").addEventListener("click", function() {
  if (personaActual) {
    alert(personaActual.esMayorDeEdad())
  }
})

document.getElementById("btnDatos").addEventListener("click", function() {
  if (personaActual) {
    alert(personaActual.mostrarDatos())
  }
})

document.getElementById("btnTodas").addEventListener("click", function() {
  if (personas.length === 0) {
    alert("No hay personas registradas.")
  } else {
    var resumen = personas.map(function(p, i) {
      return "#" + (i + 1) + "\n" + p.mostrarDatos();
    }).join("\n\n")
    alert("👥 Lista de personas:\n\n" + resumen)
  }
})
