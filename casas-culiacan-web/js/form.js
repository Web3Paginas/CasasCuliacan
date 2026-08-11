/* ============================================================================
   CASAS CULIACÁN — FORMULARIO "AGENDA TU CITA"
   ============================================================================
   Al enviar el formulario, se arma un mensaje de texto con el nombre,
   número de celular y horario elegido, y se abre WhatsApp (wa.me) con
   ese mensaje ya escrito, listo para enviar al número configurado en
   SITE_CONFIG.whatsapp.number (ver js/config.js).
   ============================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("appointment-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const celular = document.getElementById("celular").value.trim();
    const horario = document.getElementById("horario").value;

    if (!nombre || !celular || !horario) {
      alert("Por favor llena todos los campos antes de continuar.");
      return;
    }

    const mensaje =
      `Hola, quiero agendar una cita presencial.\n` +
      `Nombre: ${nombre}\n` +
      `Numero celular: ${celular}\n` +
      `Horario de visita: ${horario}`;

    const numero = SITE_CONFIG.whatsapp.number;
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");
  });
});
