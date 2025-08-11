// Obtener parámetros de la URL
function getParam(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

// Simulación de base de datos
const dataVideos = {
  accion: [
    { titulo: "Película Acción 1", url: "Videos/accion1.mp4" },
    { titulo: "Película Acción 2", url: "Videos/accion2.mp4" }
  ],
  drama: [
    { titulo: "Drama 1", url: "Videos/drama1.mp4" },
    { titulo: "Drama 2", url: "Videos/drama2.mp4" }
  ]
};

// Función para mostrar resultados
function mostrarResultadosVideos() {
  const q = getParam("q");
  const cat = getParam("cat");
  const lista = document.getElementById("lista-videos");
  lista.innerHTML = "";

  let resultados = [];

  if (q) {
    Object.values(dataVideos).forEach(arr => {
      resultados = resultados.concat(
        arr.filter(item =>
          item.titulo.toLowerCase().includes(q.toLowerCase())
        )
      );
    });
  } else if (cat && dataVideos[cat]) {
    resultados = dataVideos[cat];
  }

  if (resultados.length === 0) {
    lista.innerHTML = "<li>No se encontraron resultados.</li>";
    return;
  }

  resultados.forEach(video => {
    const li = document.createElement("li");
    li.textContent = video.titulo;
    li.addEventListener("click", () => reproducirVideo(video.url));
    lista.appendChild(li);
  });
}

// Función para reproducir video
function reproducirVideo(url) {
  const player = document.getElementById("reproductor-video");
  player.src = url;
  player.play();
}

// Ejecutar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", mostrarResultadosVideos);