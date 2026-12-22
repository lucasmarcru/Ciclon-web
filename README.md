# CICLÓN — Proyecto con IA (PEC)

Segunda versión del proyecto web **CICLÓN**, una marca **ficticia** de gran turismo eléctrico, desarrollada con apoyo de herramientas de inteligencia artificial. Esta versión se compara con el proyecto manual al final de este documento.

> Proyecto académico. CICLÓN es una marca inventada; los datos técnicos, direcciones, teléfonos y correos son ficticios.

- **Diseño de referencia (Figma, PEC 3):** https://www.figma.com/design/avva5ykfP4RSgHWoudrkx9/PEC-03?node-id=1-4
- **Repositorio:** https://github.com/lucasmarcru/Ciclon-web.git
- **Web publicada (opcional, GitHub Pages):** _( enlace cunado lo publique)_

---

## 1. Cómo ver la web

- **Sin instalar nada:** descomprime la carpeta y abre `index.html` con doble clic en Chrome, Edge o Firefox. Todo funciona sin conexión porque las librerías y las fuentes están incluidas en el proyecto.
- **Vista móvil:** en Chrome pulsa `F12` y después `Ctrl + Shift + M`, y elige un móvil (por ejemplo, iPhone 12 Pro).
- **GitHub Pages:** en el repositorio, ve a *Settings → Pages → Branch: main / root*. En unos minutos tendrás una URL pública.

## 2. Páginas y navegación

| Página | Archivo | Contenido |
|---|---|---|
| Inicio | `index.html` | Intro animada, hero, cifras de la gama, tarjetas de modelos y tres secciones a pantalla completa |
| Modelos | `modelos.html` | Gama completa, comparador por prioridad de conducción y reserva de prueba |
| Ciclón 1 / 2 / 3 | `ciclon-1.html`, `ciclon-2.html`, `ciclon-3.html` | Ficha de cada modelo: cifras, diseño, interior, galería y ficha técnica |
| Configurador | `configurador.html` | Elección de modelo, color, llantas, interior y paquetes con el precio en directo |
| Marca | `marca.html` | Manifiesto, cronología, tres pilares y cita |
| Contacto | `contacto.html` | Formulario con validación, centros, contacto directo y pabellón |

Todas las páginas comparten el mismo **header** (con menú móvil) y el mismo **footer**.

## 3. Estructura del proyecto

```
ciclon-web/
├── index.html, modelos.html, ciclon-1.html, ciclon-2.html, ciclon-3.html,
│   configurador.html, marca.html, contacto.html
├── css/styles.css          ← hoja única, organizada en 16 secciones con índice
├── js/
│   ├── main.js             ← arranque: lee data-page del <body> y carga los módulos
│   ├── modules/            ← un archivo por funcionalidad
│   │   ├── core.js           utilidades compartidas (formato de números, almacenamiento…)
│   │   ├── smooth-scroll.js  scroll suave (Lenis)
│   │   ├── header.js         header inteligente, barra de progreso y menú móvil
│   │   ├── page-transition.js transición entre páginas
│   │   ├── reveal.js         apariciones al hacer scroll, parallax, botones magnéticos, tarjetas 3D
│   │   ├── counters.js       cifras que cuentan
│   │   ├── cursor.js         cursor personalizado
│   │   ├── fx.js             inclinación por velocidad, distorsión líquida y grano (vanilla)
│   │   ├── wind.js           túnel de viento interactivo del hero, en <canvas> (vanilla)
│   │   ├── marquee.js        texto gigante que reacciona al scroll (vanilla)
│   │   ├── scramble.js       texto que se descifra al pasar el ratón (vanilla)
│   │   ├── intro.js          intro del Inicio
│   │   ├── home.js           hero y secciones fijadas del Inicio
│   │   ├── tabs.js           pestañas del comparador y acordeones de la ficha técnica
│   │   ├── carousel.js       galería "Explora cada ángulo"
│   │   ├── configurator.js   configurador y precio
│   │   ├── form.js           validación del formulario
│   │   └── timeline.js       cronología y cita de Marca
│   └── vendor/             ← GSAP, ScrollTrigger, SplitText y Lenis (copias locales)
├── fonts/                  ← Inter, Sora e iconos (Material Symbols, solo los usados)
├── img/                    ← 32 imágenes exportadas del Figma
├── docs/prompt-web-ciclon.md ← prompt completo usado para generar la web
├── HISTORIAL.md            ← plan y bitácora de todo el proyecto
├── AGENTS.md               ← reglas para agentes de IA y resumen de los que han trabajado
├── agents/                 ← definición de cada agente (revisor, imágenes, front-end, QA, documentación)
├── skills/                 ← procedimientos para hacer ajustes + PENDIENTES.md
├── .gitignore              ← archivos que no se suben a GitHub
├── .gitattributes          ← saltos de línea y archivos binarios
└── .vscode/extensions.json ← extensiones recomendadas (Live Server, Prettier, Mermaid)
```

## 4. JavaScript e interacciones

La web va bastante más allá del mínimo de "una interacción sencilla":

- **Globales:** scroll suave, header que se esconde al bajar y reaparece al subir, barra de progreso de lectura, transición entre páginas (el contenido se desenfoca y se funde, y el de la página nueva aparece enfocándose, con una línea azul de progreso), titulares que aparecen línea a línea, imágenes que se descubren, cifras que cuentan, parallax, cursor personalizado y botones magnéticos (solo con ratón), y menú móvil a pantalla completa.
- **Inicio:** intro con tres frases (solo una vez por sesión, con botón "Saltar") y secciones que se quedan fijas mientras la imagen crece hasta ocupar la pantalla.
- **Modelos:** pestañas con indicador deslizante que destacan el modelo recomendado.
- **Fichas:** galería horizontal ligada al scroll en escritorio y carrusel con swipe en móvil; acordeones en la ficha técnica en móvil.
- **Configurador:** precio y cifras recalculados con animación, cambio de vista exterior/cockpit, ambientes de luz, inclinación 3D al arrastrar, pasos que se iluminan, guardado en `localStorage` y preselección con `?modelo=1|2|3`.
- **Marca:** línea de tiempo horizontal fijada en escritorio (vertical en móvil) y cita que se ilumina palabra a palabra.
- **Contacto:** validación en tiempo real con mensajes en español, contador de caracteres y envío simulado con mensaje de éxito.

**Efectos visuales tipo "awards" (JavaScript vanilla, sin librerías):**
- **Túnel de viento** (`wind.js`): en el hero, decenas de líneas finas y continuas cruzan la foto como las líneas de humo de un túnel de viento, dibujadas en un `<canvas>`. Ondulan suavemente y una luz las recorre de izquierda a derecha. El ratón o el dedo actúa como un objeto dentro del túnel: las líneas se apartan a su alrededor y vuelven a su sitio con un rebote elástico. Se pausa cuando no se ve.
- **Texto gigante cinético** (`marquee.js`): bandas de texto enorme en Inicio, fichas y Marca que se mueven solas, se aceleran y cambian de sentido con el scroll, y se inclinan según la velocidad.
- **Inclinación por velocidad** (`fx.js`): las imágenes grandes y las tarjetas se inclinan un poco al hacer scroll rápido.
- **Distorsión líquida** (`fx.js`): las fotos de las tarjetas se ondulan como agua al pasar el ratón, con un filtro SVG (`feTurbulence` + `feDisplacementMap`).
- **Texto que se descifra** (`scramble.js`): los enlaces del menú y del footer se convierten en caracteres aleatorios y se "decodifican" al pasar el ratón.
- **Grano de película** sobre toda la web, solo con CSS.

**Responsive y accesibilidad:**
- En móvil y tablet no se fija ninguna sección ni hay scroll horizontal, y el cursor personalizado se desactiva.
- Con "reducir movimiento" activado en el sistema, las animaciones se desactivan.
- Si el JavaScript falla, el contenido sigue visible.
- Los elementos interactivos se pueden usar con teclado (pestañas, carrusel, menú, configurador) y llevan atributos ARIA.

---

## 5. Documentación del proyecto y Git

| Archivo | Para qué sirve |
|---|---|
| [`README.md`](README.md) | Este documento: cómo ver la web, estructura, interacciones y proceso con IA |
| [`HISTORIAL.md`](HISTORIAL.md) | **Plan e historial** completo, sesión a sesión: qué se pidió, qué se decidió y qué se cambió |
| [`AGENTS.md`](AGENTS.md) | Reglas para cualquier agente de IA que trabaje en el repositorio y tabla de los agentes que han participado |
| [`agents/`](agents/) | Definición de cada **agente**: misión, entradas, cómo trabaja, salidas y límites |
| [`skills/`](skills/) | **Skills**: procedimientos paso a paso para los ajustes habituales, y [`PENDIENTES.md`](skills/PENDIENTES.md) con los que faltan |
| [`docs/prompt-web-ciclon.md`](docs/prompt-web-ciclon.md) | El prompt técnico con el que se generó la web |

**Git:** el proyecto incluye `.gitignore` (excluye archivos del sistema, `node_modules`, `.env` y temporales) y `.gitattributes` (saltos de línea LF y archivos binarios). Cómo subirlo con commits frecuentes y publicarlo en GitHub Pages: [`skills/publicar-github.md`](skills/publicar-github.md).

---

## 6. Proceso de trabajo con IA

### 6.1 Herramientas utilizadas

| Herramienta | Para qué se usó |
|---|---|
| **Claude** (Anthropic), conectado a Figma | Revisar el diseño de la PEC 3, corregir incoherencias en Figma, redactar el prompt y generar el código HTML, CSS y JavaScript |
| **Figma AI** (generación de imágenes) | Crear imágenes nuevas para sustituir fotos repetidas, huecos vacíos y coches que se parecían a modelos reales |
| **GSAP + ScrollTrigger + SplitText, Lenis** | Librerías de animación y scroll suave (no son IA, pero las eligió la IA) |

### 6.2 Prompts principales

1. **Corrección de imágenes** — _"Algunas imágenes se parecen mucho a coches de la actualidad y no encajan: en Ciclón 3 la segunda imagen es otro coche distinto; en Ciclón 2 la primera y la cuarta no son el mismo coche; sustituye la del configurador; en la Home el coche es literalmente un Porsche Taycan…"_
2. **JavaScript** — _"Añade JavaScript con efectos modernos, scrolling, etc., y recuerda que también tiene que ser responsive."_
3. **Transición** — _"No me gusta que cada vez que cambie de página salga como la pantalla de carga. ¿Puedes hacer alguna transición mucho más moderna?"_

El prompt técnico completo que se generó y se usó para construir la web está en [`docs/prompt-web-ciclon.md`](docs/prompt-web-ciclon.md).

### 6.3 Qué se ha generado o corregido con IA

**En el diseño de Figma (antes de programar):**
- Nombres de modelo unificados. Convivían "Ciclón A/B/C" y "Ciclón 1/2/3"; ahora todo es Ciclón 1, 2 y 3.
- Datos técnicos alineados entre páginas. Por ejemplo, el Ciclón 2 tenía 560 CV en Modelos y 620 CV en su ficha.
- Correos unificados. Había cuatro direcciones distintas.
- Ubicaciones coherentes. Marca decía "Suiza & Valencia", pero los centros están en Madrid y Barcelona.
- Una fecha de entrega que ya había pasado.
- Etiquetas con texto invisible (blanco sobre blanco) en las tarjetas de Modelos.
- Iconos que se mostraban como palabras ("wb_sunny", "person"…) en la ficha del Ciclón 3.
- 19 imágenes nuevas generadas con Figma AI:
  - galerías que repetían la foto principal;
  - huecos vacíos en la cronología y los pilares de Marca;
  - un Ciclón 3 que en el Home aparecía como berlina;
  - coches que eran modelos reales (Porsche Taycan, Audi e-tron GT);
  - el mismo modelo con frontales distintos según la foto.

**En el código:**
- Estructura HTML semántica de las 8 páginas, con header y footer comunes.
- Toda la hoja de estilos (`css/styles.css`), con variables de color y tipografía sacadas del Figma.
- Todos los módulos de JavaScript.

**Cambio de diseño pedido por el alumno tras ver la web:**
- La transición entre páginas era una cortina negra con el logo que parecía una pantalla de carga. Se sustituyó por una transición sin pantalla intermedia: el contenido sale desenfocándose, el de la página nueva entra enfocándose y una línea azul recorre la parte superior. El header se queda fijo. (El prompt de `docs/` describe la versión original con cortina.)

- Se pidieron efectos visuales más llamativos, al estilo de las webs premiadas en Awwwards, **usando solo HTML, CSS y JavaScript vanilla**. Se añadieron el túnel de viento, el texto gigante cinético, la inclinación por velocidad, la distorsión líquida, el texto que se descifra y el grano (ver apartado 4). Estos efectos no usan ninguna librería. La primera versión del túnel de viento usaba partículas con estela; se cambió por líneas continuas porque las partículas recordaban a espermatozoides.

**Errores que aparecieron al probar la web (también corregidos con IA):**
- La cortina de transición se quedaba tapando la página nueva al navegar con los enlaces.
- Las tarjetas del comparador y algunos bloques no aparecían al hacer scroll. La animación guardaba un estado final invisible; se solucionó indicando valores finales explícitos.
- Los números de 4 cifras salían sin punto de millar ("1140 €" en lugar de "1.140 €").
- En el configurador, a 390 px, la barra de pasos ensanchaba la página y los botones de la barra inferior se salían de la pantalla.
- Las fuentes se cargaban desde Google y no funcionaban sin conexión. Ahora están incluidas en el proyecto, y la fuente de iconos se redujo de 4,6 MB a 6 KB dejando solo los iconos usados.

**Auditoría responsive a detalle (sesión 4):** las 8 páginas se revisaron en 320, 375, 414, 768, 1024, 1280 y 1920 px y en móvil horizontal (844 × 390). Se corrigió:
- el desborde del configurador a 320 px y el del comparador a 768 px;
- los campos del formulario, que pasan a 16 px (el iPhone ya no hace zoom);
- 26 textos de 9–10 px, que suben a 11 px;
- las zonas táctiles, que ahora miden al menos 44 px;
- el hero en móvil horizontal.

El procedimiento está en [`skills/responsive-check.md`](skills/responsive-check.md).

### 6.4 Cambios realizados manualmente por el alumno

> ✏️ **Completa esta sección con tus propias revisiones.** El enunciado exige que el código esté revisado y adaptado por ti. Anota aquí lo que cambies tú (archivo y motivo). Ejemplos de lo que puedes revisar: textos, colores o tamaños que no encajen con tu Figma, el orden de las secciones, animaciones que te parezcan excesivas, comentarios del código, etc.

| Archivo | Cambio realizado | Motivo |
|---|---|---|
| | | |
| | | |
| | | |

---

## 7. Comparación con el proyecto manual

**¿Qué ha sido más rápido con IA?**
Sinceramente la rápidez del proyecto con IA es incomparable. Con la IA ha sido todo muchísimo más rápido, desde la creación de las cards, footer y más. 

**¿Qué ha sido más difícil de controlar?**
Lo más difícil de controlar diría que ha sido el responsive ya que me ha dado algún que otro fallo, así como la transición a otras páginas desde el menú o incluso la carga de la misma.

**¿Qué partes del código has tenido que corregir?**
Del código he tenido que corregir el responsive como un flex-wrap: wrap en el .footer-bottom y el problema que había con la carga de las páginas.

**¿Qué resultado visual es más fiel al diseño de la PEC 3?**
En general, diría que casi todo respeta el diseño que tenía.

**¿Qué has aprendido al comparar ambos procesos?**

He aprendido que la IA puede resultar ser un gran aliado aunque siempre necesita a alguien que la revise por detrás ya que tiende a tener algún que otro pequeño error. Al comparar ambos procesos, lo que más destacaría es la velocidad que tienes con la IA respecto al proyecto a mano. 

---

## 8. Limitaciones conocidas

- **Colores del configurador:** el color elegido cambia la etiqueta y el resumen, pero no la foto, porque no hay una imagen del coche en cada color.
- **Fotos con poca resolución:** algunas fotos originales del Figma son pequeñas (512 px de ancho) y pueden verse algo suaves a pantalla completa:
  - hero del Ciclón 1 y del Ciclón 3;
  - las cabinas de los tres modelos;
  - interior del Inicio;
  - hero de Marca;
  - pabellón de Contacto.
- **Formulario:** el envío es una simulación y no se manda ningún dato.
- **Iconos nuevos:** la fuente de iconos solo incluye los que usa la web. Si añades uno nuevo, tendrás que volver a enlazar Material Symbols desde Google Fonts.

## 9. Créditos

- Diseño y dirección: Lucas — PEC 3.
- Tipografías: Inter y Sora (SIL Open Font License); iconos: Material Symbols (Apache 2.0).
- Animación: GSAP, ScrollTrigger y SplitText (licencia estándar de GreenSock, gratuita); Lenis (MIT).
- Imágenes: generadas con IA en Figma para este proyecto académico.
# Ciclon-web
