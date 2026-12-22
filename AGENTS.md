# AGENTS.md — Instrucciones para agentes de IA

Este archivo explica a cualquier agente de IA (Claude, Copilot, Codex, Cursor…) cómo trabajar en este repositorio. También resume qué agentes han participado en el proyecto; la definición completa de cada uno está en la carpeta [`agents/`](agents/).

> **Nota de transparencia:** en este proyecto, todos los roles los desempeñó un mismo asistente, **Claude** (Anthropic), en una única conversación con el alumno. Las imágenes nuevas las generó **Figma AI**. Separar el trabajo en roles ayuda a explicar qué se hizo en cada fase, pero no hubo varios programas distintos trabajando a la vez.

## Agentes del proyecto

| Agente | Archivo | Qué hace | Fases |
|---|---|---|---|
| Revisor de diseño | [`agents/revisor-diseno.md`](agents/revisor-diseno.md) | Revisa el Figma: coherencia de textos y datos, imágenes repetidas o vacías | Sesión 1 |
| Generador de imágenes | [`agents/generador-imagenes.md`](agents/generador-imagenes.md) | Crea imágenes con Figma AI manteniendo el mismo coche en cada modelo | Sesión 1 |
| Desarrollador front-end | [`agents/desarrollador-frontend.md`](agents/desarrollador-frontend.md) | Escribe el HTML, el CSS y el JavaScript | Sesiones 1–3 |
| QA y responsive | [`agents/qa-responsive.md`](agents/qa-responsive.md) | Prueba la web en varios tamaños, busca errores y propone correcciones | Sesiones 1 y 4 |
| Documentación | [`agents/documentacion.md`](agents/documentacion.md) | Mantiene el README, el historial, los agentes y las skills | Todas |

El historial de cada intervención está en [`HISTORIAL.md`](HISTORIAL.md).

## Reglas para cualquier agente que trabaje aquí

### Proyecto
- Web estática de **CICLÓN**, una marca **ficticia** de gran turismo eléctrico (proyecto académico). No inventes datos que contradigan la tabla de modelos ni añadas marcas reales.
- Sin compilación: HTML, CSS y JavaScript que se abren directamente en el navegador, también con doble clic (`file://`).

### Datos oficiales (fuente única)

| | Ciclón 1 | Ciclón 2 | Ciclón 3 |
|---|---|---|---|
| Tipo | Sedán GT | Sportback GT | Cross Turismo |
| Autonomía | 720 km | 650 km | 610 km |
| 0-100 km/h | 2,8 s | 2,3 s | 3,1 s |
| Potencia | 480 CV | 620 CV | 540 CV |
| Batería | 100 kWh | 93 kWh | 105 kWh |
| Precio desde | 94.000 € | 118.000 € | 124.000 € |

Si cambias un dato, cámbialo en **todas** las páginas y en `js/modules/configurator.js` (objeto `MODELS`).

### Estructura y estilo de código
- **HTML:** semántico, un solo `<h1>` por página, `alt` descriptivo en español y el mismo header y footer en las 8 páginas (si cambias uno, cámbialos todos).
- **CSS:** un único `css/styles.css` organizado por secciones numeradas, con índice al principio. Usa las variables de `:root` (`--accent`, `--surface`…) en lugar de colores sueltos. Diseño *mobile-first*.
- **JavaScript:**
  - un módulo por funcionalidad en `js/modules/`, registrado en `CICLON.modules`;
  - se arranca desde `js/main.js`, según el `data-page` del `<body>`;
  - scripts clásicos con `defer`, no ES modules, para que funcione con `file://`;
  - cada módulo comprueba que sus elementos existen;
  - comentarios en español.
- **Efectos nuevos:** en **JavaScript vanilla** (petición del alumno). GSAP y Lenis solo se usan en los módulos que ya los usan.
- **Accesibilidad:**
  - respeta `prefers-reduced-motion`;
  - zonas táctiles de al menos 44 px y textos de al menos 11 px;
  - campos de formulario a 16 px;
  - el contenido debe verse sin JavaScript.

### Antes de terminar un cambio
1. Abre las páginas afectadas a 375 px y a 1280 px, y comprueba que no haya desborde horizontal ni errores en la consola.
2. Si añades un icono de Material Symbols, actualiza la fuente reducida (ver [`skills/iconos.md`](skills/iconos.md)).
3. Apunta el cambio en `HISTORIAL.md`. Si quedan tareas pendientes, añádelas a [`skills/PENDIENTES.md`](skills/PENDIENTES.md).
4. Haz un commit con un mensaje descriptivo en español, por ejemplo: `fix(configurador): evitar desborde a 320 px`.

### Lo que NO debe hacer un agente
- Escribir la comparación con el proyecto manual ni los "cambios manuales" del README: son del alumno.
- Inventar historial de commits o cambios que no se han hecho.
- Usar fotos de coches reales o de personas reales.
