let contadorDeClicks = 0;
let habilidades = ["HTML", "CSS", "JavaScript"];

actualizarListaHabilidades();
function actualizarListaHabilidades() {
  let lista = document.getElementById("habilidadesLista");
  lista.innerHTML = ""; 

  for (let i = 0; i < habilidades.length; i++) {
    let li = document.createElement("li");
    li.textContent = habilidades[i];
    lista.appendChild(li);
  }
}

document
  .getElementById("mostrarMensajeBtn")
  .addEventListener("click", mostrarMensaje);

function mostrarMensaje() {
  contadorDeClicks++;

  if (contadorDeClicks === 1) {
    document.getElementById("mensaje").style.display = "block";
  } else {
    alert(`¡Ya hiciste clic en el botón! Intentos: ${contadorDeClicks}`);
  }
}

document
  .getElementById("agregarHabilidadBtn")
  .addEventListener("click", agregarHabilidad);

function agregarHabilidad() {
  let nuevaHabilidad = prompt("¿Cuál es tu nueva habilidad?");
  if (nuevaHabilidad && !habilidades.includes(nuevaHabilidad)) {
    habilidades.push(nuevaHabilidad);
    actualizarListaHabilidades();
  } else {
    alert("Por favor, ingresa una habilidad válida o diferente.");
  }
}

// Evento para el selector de color
document
  .getElementById("colorPicker")
  .addEventListener("input", cambiarColorFondo);

// Función para cambiar el color de fondo de la página
function cambiarColorFondo() {
  let colorSeleccionado = document.getElementById("colorPicker").value;
  document.body.style.backgroundColor = colorSeleccionado;
}