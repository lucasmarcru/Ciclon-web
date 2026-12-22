# Skill: añadir una página nueva

1. Duplica la página más parecida (por ejemplo, `marca.html`) y renómbrala (`nueva.html`).
2. Cambia `<title>`, `<meta name="description">` y el `<h1>` (solo uno por página).
3. En `<body data-page="...">` pon un nombre nuevo. Si necesita JS propio, añádelo en `byPage` dentro de `js/main.js`.
4. Si debe salir en el menú, añade el enlace en **las 8 páginas** (menú de escritorio, menú móvil y footer) y marca `aria-current="page"` solo en la página activa.
5. Reutiliza las clases existentes: `.section`, `.container`, `.section-head`, `.feature-grid`, `.cta-panel`, `.eyebrow`, `.h-section`.
6. Para las animaciones, usa los atributos `data-reveal="text"`, `data-reveal="image"`, `data-reveal="fade"` y `data-reveal-group`.
7. Revisa con [`responsive-check.md`](responsive-check.md).
