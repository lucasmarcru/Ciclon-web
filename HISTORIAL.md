# Historial del proyecto — CICLÓN (PEC 6 · Proyecto con IA)

Este archivo guarda el historial completo del proyecto con IA, en orden cronológico: qué se pidió, qué decidió la IA, qué se cambió y por qué. Sirve como plan y como bitácora.

- Diseño de partida (PEC 3): https://www.figma.com/design/avva5ykfP4RSgHWoudrkx9/PEC-03?node-id=1-4
- Herramientas: Claude (Anthropic) conectado a Figma, y Figma AI para generar imágenes.
- Roles que intervinieron: ver [`AGENTS.md`](AGENTS.md) y la carpeta [`agents/`](agents/).

> ✏️ **Alumno:** añade al final tus propias sesiones (revisiones, cambios manuales, commits) con el mismo formato.

---

## Plan general

```mermaid
flowchart LR
  A[1. Revisar el diseño en Figma] --> B[2. Corregir textos, datos e imágenes]
  B --> C[3. Redactar el prompt técnico]
  C --> D[4. Generar HTML, CSS y JS]
  D --> E[5. Probar en escritorio y móvil]
  E --> F[6. Ajustes pedidos por el alumno]
  F --> G[7. Documentación y entrega]
```

| Fase | Estado |
|---|---|
| 1. Revisión del diseño en Figma | ✅ Hecho |
| 2. Correcciones en Figma (textos, datos, imágenes) | ✅ Hecho |
| 3. Prompt técnico (`docs/prompt-web-ciclon.md`) | ✅ Hecho |
| 4. Código: 8 páginas, CSS y módulos JS | ✅ Hecho |
| 5. Pruebas en escritorio y móvil | ✅ Hecho |
| 6. Ajustes pedidos por el alumno | ✅ Hecho (transición, efectos, responsive) |
| 7. Revisión manual del alumno y comparación con el proyecto manual | ⏳ Pendiente (alumno) |
| 8. Subida a GitHub con commits y GitHub Pages | ⏳ Pendiente (alumno) |

---

## Sesión 1 · 18 de diciembre de 2026 — Revisión del diseño en Figma

**Petición:** entrar en el Figma, revisar que la web esté en orden (imágenes que falten o se repitan, coherencia de los textos) y corregir lo que falle sin cambiar la estructura; después, redactar un prompt para que una IA haga la web.

**Revisión (agente: Revisor de diseño):** se analizaron las 11 pantallas: 3 de intro, Inicio, Modelos, 3 fichas, Configurador, Marca y Contacto. Problemas encontrados:
- Los modelos se llamaban "Ciclón A/B/C" en unas pantallas y "Ciclón 1/2/3" en otras, e incluso "CICLÓN b".
- Datos técnicos que no coincidían entre páginas:
  - Ciclón 2: 560 CV o 620 CV;
  - Ciclón 3: 430 CV o 540 CV, y 3,2 s o 3,1 s;
  - Ciclón 1 en el Configurador: 700 km / 350 CV.
- Cuatro correos distintos (`ciclon@gmail.com`, `ciclon@ejemplo.com`…).
- Ubicaciones contradictorias: "Suiza & Valencia" en Marca, Madrid y Barcelona en Contacto, coordenadas de Cantabria en el pabellón.
- Fecha de entrega ya pasada ("Octubre 2026").
- Etiquetas con texto blanco sobre fondo blanco en las tarjetas de Modelos.
- Iconos que se veían como palabras ("wb_sunny", "person"…) en la ficha del Ciclón 3, porque faltaba la fuente de iconos.
- Imágenes:
  - 3 galerías que repetían la foto principal;
  - 4 huecos vacíos en Marca;
  - el Ciclón 3 aparecía como berlina en el Inicio y en Modelos.

**Correcciones (en Figma):**
- Nombres unificados a Ciclón 1/2/3.
- Datos alineados con las fichas.
- Correo único: `contacto@ciclon-auto.com`.
- Ubicaciones en Madrid y Barcelona.
- Entrega estimada: marzo de 2027.
- Texto de las etiquetas en oscuro y fuente de iconos corregida.
- 9 imágenes generadas con Figma AI.

Se guardaron versiones en el historial de Figma antes y después de los cambios.

**Entregable:** primera versión del prompt técnico.

## Sesión 1 (cont.) · Coches reales en las fotos

**Petición del alumno:** varias fotos mostraban coches reales (Porsche Taycan en el Inicio, Audi e-tron GT en el Ciclón 2 y el Configurador), y el mismo modelo cambiaba de coche entre fotos.

**Cambios:**
- Se generaron 6 imágenes nuevas con un diseño de coche ficticio y coherente para cada modelo:
  - Ciclón 1: sedán plateado;
  - Ciclón 2: sportback gris grafito con barra LED;
  - Ciclón 3: crossover gris oscuro.
- Después se sustituyeron otras 3 fotos del Ciclón 2 (la del pabellón y las dos tarjetas azules).
- Por último, la galería del Ciclón 2 se rehízo porque sus faros no coincidían con la primera foto.

Total de imágenes generadas con IA: 19.

## Sesión 1 (cont.) · JavaScript en el prompt

**Petición:** añadir JavaScript con "efectos muy modernos, con scrolling" y responsive.

**Decisión:** GSAP + ScrollTrigger + SplitText y Lenis para el scroll suave, con estas condiciones:
- en móvil, sin secciones fijadas;
- todo se desactiva con "reducir movimiento";
- el contenido debe verse aunque el JS falle.

Se añadió la sección 7 al prompt.

## Sesión 1 (cont.) · Desarrollo de la web

**Petición:** "Utiliza tú ese prompt para hacérmela", con el enunciado de la PEC adjunto.

**Pasos (agentes: Desarrollador front-end, QA):**
1. **Imágenes:** exportadas del Figma (32). El entorno de la IA no podía descargar de figma.com, así que se bajaron con el navegador de la app de Claude en el ordenador del alumno, en un solo zip.
2. **CSS:** una hoja única con 16 secciones y variables tomadas del Figma.
3. **JavaScript:** 14 módulos con scripts clásicos, para que la web funcione abriendo `index.html` con doble clic.
4. **HTML:** 8 páginas generadas con un header y un footer idénticos.
5. **Pruebas** en 1440 px y 390 px. Errores encontrados y corregidos:
   - bloques que no aparecían al hacer scroll (la animación guardaba un estado final invisible);
   - números de 4 cifras sin punto de millar;
   - el configurador desbordaba en móvil;
   - las fuentes dependían de Google: se incluyeron en local y la de iconos bajó de 4,6 MB a 6 KB.
6. **README** con el proceso y apartados vacíos para el alumno.

**Error detectado por el alumno:** al pasar de una página a otra, la web se quedaba en negro con el logo. La cortina de transición no se retiraba porque GSAP sumaba la posición CSS inicial. Se corrigió.

## Sesión 2 · 19 de diciembre de 2026 — Nueva transición

**Petición:** la transición parecía una pantalla de carga; se pidió algo más moderno.

**Cambio:** se eliminó la cortina. Ahora el contenido sale desenfocándose, el de la página nueva entra enfocándose y una línea azul recorre la parte superior. El header se queda fijo.

## Sesión 3 · 21 de diciembre de 2026 — Efectos "awards" en vanilla

**Petición:** algo "más loco", al estilo Awwwards, pero **solo con HTML, CSS y JavaScript vanilla**.

**Cambios (sin librerías):**
- túnel de viento interactivo en el hero (`wind.js`, `<canvas>`);
- texto gigante que reacciona a la velocidad del scroll (`marquee.js`);
- imágenes que se inclinan con la velocidad del scroll y fotos con distorsión líquida (filtro SVG) (`fx.js`);
- texto que se descifra al pasar el ratón (`scramble.js`);
- grano de película (CSS).

**Ajuste:** la primera versión del túnel de viento usaba partículas con estela que "parecían espermatozoides". Se sustituyó por líneas continuas que se apartan alrededor del cursor con física de muelle.

**Incidencia:** al reanudarse la sesión se encontró una versión anterior de los efectos (`fx.js`) que había hecho la IA y que usaba GSAP. Se fusionó todo en la versión vanilla y se eliminaron los duplicados.

## Sesión 4 · 22 de diciembre de 2026 — Rúbrica y responsive a detalle

**Petición:** comprobar que la web cumple el enunciado y la rúbrica: responsive a detalle, Git, plan, agentes, skills y README.

**Auditoría responsive (agente: QA):** 8 páginas × 8 tamaños (320, 375, 414, 768, 1024, 1280 y 1920 px, y móvil en horizontal a 844×390). Se buscaron desbordes, zonas táctiles pequeñas, textos pequeños y campos de formulario por debajo de 16 px.

**Corregido:**
- desborde del configurador a 320 px;
- desborde del comparador de Modelos a 768 px;
- campos del formulario a 16 px (el iPhone ya no hace zoom);
- 26 textos de 9–10 px subidos a 11 px;
- zonas táctiles de al menos 44 px en enlaces del footer, iconos sociales, logo y botones del visor;
- hero ajustado para móvil en horizontal.

**Error detectado por el alumno:** la página de Contacto se salía por la derecha al estrechar la ventana. La causa estaba en el footer de todas las páginas: los correos largos ensanchaban la columna por debajo de 360 px, y las 4 columnas no cabían hacia 780 px. Se corrigió con columnas `minmax(0, 1fr)`, cortes de línea en los correos y 3 columnas entre 768 y 1023 px. Las pruebas no lo habían detectado porque simulaban móviles; desde entonces también se prueba estrechando una ventana de escritorio de 1400 a 300 px.

**Añadido:** `.gitignore`, `.gitattributes`, `.vscode/extensions.json`, este `HISTORIAL.md`, `AGENTS.md` con la carpeta `agents/`, la carpeta `skills/` con `PENDIENTES.md`, y el README actualizado.

---

## Registro del alumno

> ✏️ Añade aquí tus sesiones: fecha, qué revisaste, qué cambiaste a mano y por qué. Este registro es la prueba de que el código está "revisado y organizado por el alumno".

| Fecha | Qué hice | Archivos | Commit |
|---|---|---|---|
| | | | |
