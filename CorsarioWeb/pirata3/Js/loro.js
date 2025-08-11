// Obtener parámetros de la URL
function getParam(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

// Simulación de base de datos (puedes conectar con tu backend)
const data = {
  tendencias: [
    { titulo: "Canción 1", url: "Media/cancion1.mp3" },
    { titulo: "Canción 2", url: "Media/cancion2.mp3" }
  ],
  rock: [
    { titulo: "Rock Song 1", url: "Media/rock1.mp3" },
    { titulo: "Rock Song 2", url: "Media/rock2.mp3" }
  ],
  pop: [
    { titulo: "Pop Song 1", url: "Media/pop1.mp3" },
    { titulo: "Pop Song 2", url: "Media/pop2.mp3" }
  ]
};

// Función para mostrar resultados
function mostrarResultados() {
  const q = getParam("q");
  const cat = getParam("cat");
  const lista = document.getElementById("lista-canciones");
  lista.innerHTML = "";

  let resultados = [];

  if (q) {
    // Buscar en todas las categorías
    Object.values(data).forEach(arr => {
      resultados = resultados.concat(
        arr.filter(item =>
          item.titulo.toLowerCase().includes(q.toLowerCase())
        )
      );
    });
  } else if (cat && data[cat]) {
    resultados = data[cat];
  }

  if (resultados.length === 0) {
    lista.innerHTML = "<li>No se encontraron resultados.</li>";
    return;
  }

  resultados.forEach(cancion => {
    const li = document.createElement("li");
    li.textContent = cancion.titulo;
    li.addEventListener("click", () => reproducir(cancion.url));
    lista.appendChild(li);
  });
}

// Función para reproducir audio
function reproducir(url) {
  const player = document.getElementById("reproductor");
  player.src = url;
  player.play();
}

// Ejecutar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", mostrarResultados);