/* ============================================================================
   CASAS CULIACÁN — CASAS DISPONIBLES + BOTONES "COMENZAR"
   ============================================================================
   Dos funciones:

   1) renderHouseCards()
      Dibuja las 3 tarjetas de la página "Casas disponibles" usando la
      lista SITE_CONFIG.houses (ver js/config.js). Cada tarjeta enlaza a
      la página individual de esa casa (ecuador.html, meridion.html...).

   2) wireTourButton()
      En cada página "Vive la experiencia" (ecuador.html, meridion.html,
      solare-garden.html) hay un botón "COMENZAR" con el atributo
      data-house-id="ecuador" (por ejemplo). Esta función busca ese id
      dentro de SITE_CONFIG.houses y le asigna el link del recorrido
      virtual correspondiente (tourUrl), abriéndolo en una pestaña nueva.
   ============================================================================ */

function renderHouseCards() {
  const grid = document.getElementById("house-grid");
  if (!grid) return;

  SITE_CONFIG.houses.forEach((house) => {
    const card = document.createElement("a");
    card.className = "house-card";
    card.href = house.pageHref;

    card.innerHTML = `
      <img class="house-card__img" src="${house.cardImage}" alt="Casa ${house.name}">
      <span class="house-card__tag">${house.name}</span>
    `;

    grid.appendChild(card);
  });
}

function wireTourButton() {
  const button = document.querySelector("[data-house-id]");
  if (!button) return;

  const houseId = button.getAttribute("data-house-id");
  const house = SITE_CONFIG.houses.find((h) => h.id === houseId);

  if (house) {
    button.href = house.tourUrl;
    button.target = "_blank";
    button.rel = "noopener noreferrer";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderHouseCards();
  wireTourButton();
});
