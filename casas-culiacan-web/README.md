# Casas Culiacán Inmobiliaria — Sitio web

Sitio de 6 páginas hecho en **HTML + CSS + JavaScript puro** (sin frameworks,
sin paso de "build", sin necesidad de instalar nada para verlo funcionar).

## Estructura de archivos

```
casas-culiacan-web/
├── index.html                 → Inicio
├── casas-disponibles.html     → Casas disponibles
├── ecuador.html                → Ecuador (Vive la experiencia)
├── meridion.html                → Meridion (Vive la experiencia)
├── solare-garden.html         → Solare Garden (Vive la experiencia)
├── agenda-tu-cita.html         → Agenda tu cita (formulario → WhatsApp)
│
├── css/
│   └── style.css               → Todos los estilos del sitio
│
├── js/
│   ├── config.js  ⭐            → AQUÍ EDITAS RUTAS, ORDEN DEL MENÚ,
│   │                              LINKS DE RECORRIDOS Y NÚMERO DE WHATSAPP
│   ├── nav.js                  → Dibuja el menú principal (lee config.js)
│   ├── houses.js               → Dibuja las tarjetas de casas y conecta
│   │                              el botón "COMENZAR" con el recorrido virtual
│   └── form.js                 → Arma el mensaje y abre WhatsApp al enviar
│                                  el formulario de "Agenda tu cita"
│
└── images/
    ├── logo/logo-mark.svg      → Logo (reemplázalo por el tuyo)
    ├── general/                → Imagen principal del Inicio, fondo de
    │                              "Vive la experiencia" y fondo de "Agenda tu cita"
    └── casas/                  → Fotos de cada casa (Ecuador, Meridion, Solare Garden)
```

## ⭐ Dónde editar las rutas y el orden de los botones

Todo está centralizado en **`js/config.js`**. Ábrelo y vas a ver 3 bloques,
cada uno con comentarios explicando qué hace:

1. **`routes`** → el menú principal del Inicio. El orden del arreglo es el
   orden en que aparecen los botones. Cambia `label` (texto del botón) o
   `href` (a qué página .html manda) según necesites. Ahora mismo solo
   están "Inicio", "Casas disponibles" y "Agenda tu cita" — las páginas
   individuales de Ecuador, Meridion y Solare Garden siguen existiendo y
   se puede llegar a ellas desde las tarjetas de "Casas disponibles",
   solo ya no aparecen como botón aparte en el menú del Inicio.
2. **`houses`** → los datos de cada casa: su página, la imagen de tarjeta,
   y el link del recorrido virtual (`tourUrl`) que usa el botón "COMENZAR".
3. **`whatsapp.number`** → el número al que se manda el mensaje del
   formulario "Agenda tu cita" (formato: código de país + número, sin
   espacios ni signos. Ej: `526623282906`).

No necesitas tocar ningún otro archivo para reordenar el menú, cambiar
links de recorridos virtuales o el número de WhatsApp.

## Imágenes

Ya están puestas tus imágenes reales (sacadas de tus PDFs de Meridion,
Ecuador y Solare Garden, y tu logo con el fondo quitado). Si más adelante
quieres cambiar alguna, solo sustituye el archivo **conservando el mismo
nombre y carpeta** (o cambia el nombre y actualiza la ruta correspondiente
en `config.js` / el HTML de esa página):

- `images/logo/logo-full.png` → tu logo con el fondo ya transparente.
- `images/general/hero-home.jpg` → foto del Inicio.
- `images/general/tour-bg.jpg` → foto de fondo de las páginas "Vive la experiencia".
- `images/general/agenda-bg.jpg` → foto de fondo de "Agenda tu cita".
- `images/casas/casa-ecuador.jpg`, `casa-meridion.jpg`, `casa-solare-garden.jpg`
  → fachada de cada modelo (tarjetas de "Casas disponibles" y su página individual).

## Cómo verla en tu computadora (Visual Studio Code)

No necesitas instalar Node, npm, ni nada por el estilo — es HTML/CSS/JS
plano. Dos opciones:

1. **Más simple:** haz doble clic en `index.html` y se abre en tu navegador.
   (Los links entre páginas funcionarán bien así).
2. **Recomendado:** instala la extensión **"Live Server"** de Ritwick Dey
   en VS Code (ícono de extensiones → buscar "Live Server" → Install).
   Luego clic derecho sobre `index.html` → **"Open with Live Server"**.
   Esto recarga la página automáticamente cada vez que guardas un cambio,
   lo cual es muy cómodo mientras editas.

## Dónde hospedarla (mi recomendación)

Para un sitio estático como este (sin base de datos, sin backend), lo más
sencillo, rápido y **gratis** es:

- **GitHub Pages** (mi recomendación #1): subes esta carpeta a un
  repositorio de GitHub y activas "Pages" en la configuración del repo.
  En un par de minutos tienes una URL pública gratis
  (`https://tuusuario.github.io/nombre-repo`). Después, si quieres, le
  puedes conectar un dominio propio (ej. `casasculiacan.com`) sin costo
  extra de hosting, solo pagando el dominio.
- **Netlify** o **Vercel** (alternativas igual de buenas y gratis):
  conectas el repo de GitHub y despliega automáticamente cada vez que
  haces un cambio. Un poco más simple que GitHub Pages si en el futuro
  quieres agregar un formulario con backend o funciones extra.

**Hostinger** también funciona bien (y es una opción sólida si ya vas a
comprar tu dominio ahí y prefieres tener todo en un solo lugar), pero para
un sitio 100% estático como este no es necesario pagar hosting: GitHub
Pages, Netlify o Vercel te dan hosting gratis de por vida para este tipo
de sitio. Yo empezaría con **GitHub Pages** (ya que planeas subirlo a
GitHub de todas formas) y solo pagarías el dominio si quieres uno
personalizado (ej. en Hostinger, Namecheap o Google Domains).

## Notas técnicas

- El botón "PONTE EN CONTACTO" del formulario abre WhatsApp Web/App con
  el mensaje ya escrito (`https://wa.me/...`). Si el número no abre
  correctamente en tu WhatsApp, prueba escribiéndolo con o sin el `1`
  extra después del `52` en `config.js` — varía un poco según el tipo de
  número y el dispositivo.
- Los botones "COMENZAR" abren el recorrido virtual en una **pestaña
  nueva**, para no perder la página del sitio.
- En cada página "Vive la experiencia" (Ecuador, Meridion, Solare
  Garden) hay dos botones lado a lado: "COMENZAR" (recorrido virtual) y
  "CONTÁCTANOS", que manda directo al formulario de "Agenda tu cita" —
  ahí el usuario llena sus datos y esos datos se mandan por WhatsApp.
- El horario de citas del formulario está limitado de 9am a 5pm, en
  bloques de una hora. Para cambiar el rango o los bloques, edita las
  opciones `<option>` dentro del `<select id="horario">` en
  `agenda-tu-cita.html`.
- El sitio es responsivo (se adapta a celular) sin cambios adicionales.
