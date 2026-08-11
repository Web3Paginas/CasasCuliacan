/* ============================================================================
   CASAS CULIACÁN — CONFIGURACIÓN CENTRAL DEL SITIO
   ============================================================================
   Este es el ÚNICO archivo que necesitas tocar para:
     - Cambiar el ORDEN de los botones del menú
     - Cambiar a qué página (.html) redirige cada botón
     - Cambiar los links de los recorridos virtuales (botón "COMENZAR")
     - Cambiar el número de WhatsApp del formulario "Agenda tu cita"

   Todas las páginas del sitio leen este archivo, así que un cambio aquí
   se refleja automáticamente en todo el sitio (menú del Inicio, tarjetas
   de "Casas disponibles", botones "Comenzar", etc).
   ============================================================================ */

const SITE_CONFIG = {

  /* --------------------------------------------------------------------
     1) MENÚ PRINCIPAL (panel oscuro de la página de Inicio)
     --------------------------------------------------------------------
     - "label"  -> el texto que se muestra en el botón
     - "href"   -> el archivo .html al que redirige
     - El ORDEN en que aparecen aquí abajo es el ORDEN en que se
       muestran los botones en la página. Solo mueve las líneas
       hacia arriba o abajo para reordenar el menú.
  -------------------------------------------------------------------- */
  routes: [
    { label: "Inicio",            href: "index.html" },
    { label: "Casas disponibles", href: "casas-disponibles.html" },
    { label: "Agenda tu cita",    href: "agenda-tu-cita.html" },
  ],

  /* --------------------------------------------------------------------
     2) CASAS DISPONIBLES
     --------------------------------------------------------------------
     Cada casa tiene:
     - "name"       -> nombre que se muestra en la tarjeta / encabezado
     - "pageHref"   -> su página individual ("Vive la experiencia")
     - "cardImage"  -> imagen usada en la tarjeta de "Casas disponibles"
     - "tourUrl"    -> el link del recorrido virtual (botón "COMENZAR")
  -------------------------------------------------------------------- */
  houses: [
    {
      id: "ecuador",
      name: "ECUADOR",
      pageHref: "ecuador.html",
      cardImage: "images/casas/casa-ecuador.jpg",
      tourUrl:
        "https://kuula.co/share/collection/7v80l?logo=0&info=0&fs=1&vr=1&sd=1&initload=0&thumbs=1",
    },
    {
      id: "meridion",
      name: "MERIDION",
      pageHref: "meridion.html",
      cardImage: "images/casas/casa-meridion.jpg",
      tourUrl:
        "https://kuula.co/share/NVH1s/collection/79mVw?logo=0&info=0&fs=1&vr=1&sd=1&initload=0&thumbs=1",
    },
    {
      id: "solare-garden",
      name: "SOLARE GARDEN",
      pageHref: "solare-garden.html",
      cardImage: "images/casas/casa-solare-garden.jpg",
      tourUrl: "https://tour.vieweet.com/viewer/19FDXPK",
    },
  ],

  /* --------------------------------------------------------------------
     3) WHATSAPP — botón "Ponte en contacto" (página Agenda tu cita)
     --------------------------------------------------------------------
     El botón arma un mensaje con los datos del formulario (nombre,
     celular y horario) y abre una conversación de WhatsApp con este
     número. Escribe el número con código de país, SIN espacios,
     SIN "+" y SIN guiones. Para México es 52 + el número a 10 dígitos.
  -------------------------------------------------------------------- */
  whatsapp: {
    number: "526623282906",
  },
};
