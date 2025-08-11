document.addEventListener("DOMContentLoaded", () => {
  // --- MENÚ DESPLEGABLE ---
  document.querySelectorAll("nav ul li").forEach(li => {
    const submenu = li.querySelector(".submenu");
    
    if (submenu) {
      li.addEventListener("click", (e) => {
        e.stopPropagation();
        // Cierra otros submenús antes de abrir este
        document.querySelectorAll(".submenu.visible").forEach(menu => {
          if (menu !== submenu) menu.classList.remove("visible");
        });
        submenu.classList.toggle("visible");
      });
    }
  });

  // Cierra submenús al hacer clic fuera
  document.addEventListener("click", () => {
    document.querySelectorAll(".submenu.visible").forEach(menu => {
      menu.classList.remove("visible");
    });
  });

  // --- BOTÓN DE BÚSQUEDA ---
  const busquedaBtn = document.getElementById("busqueda-btn");
  const busquedaBox = document.getElementById("busqueda-box");
  const busquedaInput = document.getElementById("busqueda-input");
  const buscarBtn = document.getElementById("buscar-btn");

  if (busquedaBtn && busquedaBox && busquedaInput && buscarBtn) {
    // Mostrar/ocultar caja de búsqueda
    busquedaBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      busquedaBox.classList.toggle("busqueda-oculta");
      busquedaInput.focus();
    });

    // Redirigir búsqueda
    buscarBtn.addEventListener("click", () => {
      const valor = busquedaInput.value.trim();
      if (valor) {
        window.location.href = `loro.html?q=${encodeURIComponent(valor)}`;
      }
    });

    // Permitir "Enter" para buscar
    busquedaInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        buscarBtn.click();
      }
    });
  }

  // --- CLIC EN ELEMENTOS DEL TOP 10 ---
  document.querySelectorAll(".submenu li").forEach(item => {
    item.addEventListener("click", (e) => {
      e.stopPropagation();
      const texto = item.textContent.trim();
      if (texto) {
        window.location.href = `loro.html?q=${encodeURIComponent(texto)}`;
      }
    });
  });
});