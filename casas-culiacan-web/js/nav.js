/* ============================================================================
   CASAS CULIACÁN — MENÚ DE NAVEGACIÓN
   ============================================================================
   Construye el menú (lista de botones) a partir de SITE_CONFIG.routes
   (ver js/config.js). No necesitas editar este archivo para cambiar el
   orden o los textos del menú: eso se hace en config.js.
   ============================================================================ */

function renderNav(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const list = document.createElement("ul");
  list.className = "nav-list";

  SITE_CONFIG.routes.forEach((route) => {
    const item = document.createElement("li");
    item.className = "nav-item";

    const link = document.createElement("a");
    link.href = route.href;
    link.textContent = route.label;
    link.className = "nav-link";

    if (route.href === currentPage) {
      link.classList.add("nav-link--active");
    }

    item.appendChild(link);
    list.appendChild(item);
  });

  container.appendChild(list);
}

document.addEventListener("DOMContentLoaded", () => {
  renderNav("main-nav");
});
