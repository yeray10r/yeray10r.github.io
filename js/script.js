// Carga el contenido de las páginas independientes dentro de la página principal.
document.addEventListener("DOMContentLoaded", async () => {
  const sections = [
    { file: "sobre-mi.html", id: "sobre-mi" },
    { file: "proyectos.html", id: "proyectos" },
    { file: "galeria.html", id: "galeria" },
    { file: "contacto.html", id: "contacto" }
  ];

  // Solo se ejecuta la carga conjunta cuando estamos en index.html.
  const isHome = window.location.pathname.endsWith("/") ||
                 window.location.pathname.endsWith("/index.html");

  if (isHome) {
    for (const item of sections) {
      try {
        const response = await fetch(item.file);
        if (!response.ok) throw new Error("No se pudo cargar " + item.file);

        const html = await response.text();
        const documentLoaded = new DOMParser().parseFromString(html, "text/html");
        const mainContent = documentLoaded.querySelector("main");
        const target = document.getElementById(item.id);

        if (mainContent && target) {
          target.innerHTML = mainContent.innerHTML;
        }
      } catch (error) {
        const target = document.getElementById(item.id);
        if (target) {
          target.innerHTML = '<div class="container"><p>No se ha podido cargar esta sección. Comprueba que estás usando Live Server.</p></div>';
        }
        console.error(error);
      }
    }
  }

  // Menú desplegable para pantallas pequeñas.
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });

    menu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // El formulario es demostrativo: el navegador valida los campos, pero no envía datos.
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const feedback = document.getElementById("form-feedback");
      if (form.checkValidity()) {
        feedback.textContent = "¡Gracias! El formulario funciona como demostración, pero no envía el mensaje.";
        form.reset();
      } else {
        form.reportValidity();
      }
    });
  }
});
