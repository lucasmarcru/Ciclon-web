# Prompt para generar la web de CICLÓN

Copia todo lo que hay debajo de la línea y pégalo en la IA.

---

Actúa como desarrollador front-end senior y diseñador UI. Crea la web completa de **CICLÓN**, una marca **ficticia** de coches eléctricos de alta gama (proyecto académico). La web debe ser fiel a este diseño y a sus textos: no inventes secciones, no cambies datos técnicos y no añadas contenido que no esté aquí.

## 1. Entrega técnica

- HTML5 semántico + CSS3 (sin frameworks CSS). Un archivo HTML por página y una hoja de estilos común `css/styles.css`.
- JavaScript moderno (ES6+, módulos) con animaciones de alto nivel: todo lo que hay que programar está en el punto 7. Los elementos interactivos llevan atributos `data-` (los indico en cada sección) y clases de estado en CSS (`.is-active`, `.is-open`, `.is-selected`).
- Todo lo que dependa de JS debe verse bien sin él (estado por defecto visible y coherente). El contenido nunca puede quedar oculto si una animación falla.
- Imágenes en `img/` con nombres descriptivos (te indico el nombre en cada sección). Usa `<img>` con `alt` descriptivo en español, `loading="lazy"` excepto en el hero, y `object-fit: cover`.
- Responsive *mobile-first* con tres puntos de ruptura: móvil (<768 px), tablet (768–1199 px) y escritorio (≥1200 px; diseño de referencia a 1280 px con contenedor máximo de 1120 px).
- Accesibilidad: un solo `<h1>` por página, jerarquía de encabezados correcta, contraste AA, foco visible, `aria-current="page"` en el enlace activo del menú, etiquetas `<label>` en todos los campos del formulario.
- Estructura de archivos:
  ```
  index.html (Inicio)        modelos.html          ciclon-1.html
  ciclon-2.html              ciclon-3.html         configurador.html
  marca.html                 contacto.html
  css/styles.css
  js/main.js            (arranque: carga los módulos según la página, data-page en <body>)
  js/modules/           (smooth-scroll.js, header.js, cursor.js, reveal.js, counters.js,
                         intro.js, carousel.js, tabs.js, configurator.js, form.js,
                         page-transition.js, timeline.js)
  img/
  ```

## 2. Estilo visual

- **Tema oscuro premium, minimalista, mucho aire.** Inspiración: webs de coches eléctricos de lujo.
- Colores (crea variables CSS):
  - `--bg`: #111111 (fondo general)
  - `--surface`: #18191B (tarjetas) · `--surface-2`: #16171A
  - `--text`: #F9F9F7 · `--text-soft`: #E2E2E6 · `--muted`: #A0A5B0 · `--muted-2`: #727785
  - `--accent`: #1F6FE0 (azul eléctrico: botones principales, etiquetas pequeñas y detalles activos)
  - `--border`: rgba(255,255,255,.08)
- Tipografías (Google Fonts):
  - **Sora** (Light 300, Regular 400, SemiBold 600) para logotipo, titulares y cifras grandes.
  - **Inter** (Regular 400, Medium 500, SemiBold 600) para texto, menús, etiquetas y botones.
  - Iconos: **Material Symbols Rounded**.
- Rasgos recurrentes:
  - Titulares de sección precedidos de un *eyebrow* (texto pequeño en mayúsculas, espaciado amplio, color `--accent`).
  - Etiquetas y botones en mayúsculas con letter-spacing amplio.
  - Tarjetas con fondo `--surface`, borde finísimo `--border` y radio de 8–12 px.
  - Cifras técnicas grandes en Sora Light con la unidad pequeña al lado (ej. **720** km).
  - Imágenes grandes a sangre o con radio de 12 px, con degradado oscuro cuando llevan texto encima.
  - Botón principal: fondo `--accent`, texto blanco. Botón secundario: contorno blanco o fondo blanco con texto oscuro.
- Las mayúsculas de los titulares deben ser **coherentes en toda la web**: titulares de sección en mayúsculas (como en las fichas de Ciclón 2 y 3), y nombres de modelo siempre escritos "Ciclón 1", "Ciclón 2" y "Ciclón 3".

## 2.1 Imágenes

Usa las imágenes exportadas del diseño de Figma (te las paso en la carpeta `img/`). Si falta alguna, deja un `<img>` con el nombre indicado y un `alt` descriptivo; no uses fotos de stock de coches reales. Cada modelo es siempre el mismo coche en toda la web:
- **Ciclón 1:** sedán GT plateado, frontal liso con una barra LED fina continua.
- **Ciclón 2:** sportback gris grafito, frontal cerrado con una barra LED fina de lado a lado y tomas de aire verticales en las esquinas.
- **Ciclón 3:** crossover coupé gris oscuro con tira LED delgada.

Nombres de archivo:
- Inicio: `home-hero.jpg`, `home-innovacion.jpg`, `home-interior.jpg`, `home-experiencia.jpg`, `card-ciclon-1.jpg`, `card-ciclon-2.jpg`, `card-ciclon-3.jpg`
- Fichas: `ciclon-X-hero.jpg`, `ciclon-X-diseno.jpg`, `ciclon-X-interior.jpg`, `ciclon-X-galeria-1.jpg` … `-3.jpg` (X = 1, 2, 3)
- Configurador: `configurador-ciclon-1.jpg`, `configurador-ciclon-2.jpg`, `configurador-ciclon-3.jpg`
- Marca: `marca-hero.jpg`, `marca-2021.jpg`, `marca-2023.jpg`, `marca-2025.jpg`, `marca-2026.jpg`, `pilar-aerodinamica.jpg`, `pilar-habitaculo.jpg`, `pilar-rendimiento.jpg`
- Contacto: `contacto-pabellon.jpg`

## 3. Componentes comunes (idénticos en todas las páginas)

**Header fijo** (`data-header`, fondo semitransparente con desenfoque al hacer scroll):
- Logotipo "CICLÓN" en Sora con mucho letter-spacing; la tilde de la Ó se sustituye por un punto azul `--accent`. Enlaza a Inicio.
- Menú: INICIO · MODELOS · CONFIGURADOR · MARCA · CONTACTO. El enlace activo se marca con una línea azul inferior.
- A la derecha, botón redondo azul con icono `person` (área de cliente).
- En móvil: botón hamburguesa (`data-menu-toggle`) que abre el menú a pantalla completa (`data-menu`).

**Footer** (un único diseño para todas las páginas):
- Columna 1: logotipo CICLÓN y lema "Ingeniería de vanguardia y arquitectura minimalista para la nueva era de movilidad eléctrica pura."
- Columna 2 "PLATAFORMA": Inicio · Modelos · Configurador.
- Columna 3 "COMPAÑÍA": Marca & Filosofía · Contacto & Centros.
- Columna 4 "CONTACTO": contacto@ciclon-auto.com · prensa@ciclon-auto.com, e iconos sociales.
- Línea inferior: "© 2026 CICLÓN. Todos los derechos reservados." a la izquierda y "PROYECTO ACADÉMICO, MARCA FICTICIA" a la derecha.

**Bloque CTA final** (en las fichas de modelo y en Marca): título grande, texto breve y dos botones (CONFIGURADOR / RESERVAR PRUEBA).

## 4. Datos oficiales de los modelos (fuente única: no los cambies en ninguna página)

| | **Ciclón 1** | **Ciclón 2** | **Ciclón 3** |
|---|---|---|---|
| Tipo | Sedán GT (gran turismo eléctrico) | Sportback GT (alto rendimiento) | Cross Turismo (crossover polivalente) |
| Autonomía WLTP | 720 km | 650 km | 610 km |
| 0-100 km/h | 2,8 s | 2,3 s | 3,1 s |
| Potencia | 480 CV (353 kW) · 710 Nm | 620 CV (456 kW) · 850 Nm | 540 CV (397 kW) · 750 Nm |
| Batería | 100 kWh | 93 kWh | 105 kWh |
| Carga 10-80 % | 15 min (320 kW DC) | 15 min (320 kW DC) | 15 min (320 kW DC) |
| Velocidad máx. | 260 km/h | 280 km/h | 250 km/h |
| Cx | 0.20 | 0.21 | 0.23 |
| Maletero | 530 L (80 L frunk + 450 L) | 490 L (65 L frunk + 425 L) | 580 L + 84 L frunk (1.580 L abatido) |
| Plazas | 4 (2+2 ejecutivas) | 5 | 5 con abatimiento integral |
| Tracción | Trasera / total disponible | Total vectorial dual-motor | Total AWD vectorizada + suspensión neumática |
| Precio desde | 94.000 € | 118.000 € | 124.000 € |
| Color de las fotos | Plata | Gris grafito | Gris oscuro |

## 5. Páginas

### 5.0 Intro (en `index.html`, antes del Home)
Pantalla de bienvenida a pantalla completa, fondo negro con un resplandor azul muy sutil en el centro, que muestra tres frases en secuencia: "El futuro no se espera." → "Se diseña." → "Se conduce." Tres puntos indicadores abajo. Contenedor `data-intro`; sin JS se muestra solo la primera frase y la web se ve debajo.

### 5.1 Inicio (`index.html`)
1. **Hero** a pantalla completa con foto (`img/home-hero.jpg`, coche en carretera de montaña). Eyebrow "CICLÓN AUTOMOCIÓN", H1 "El futuro, en movimiento", botones VER MODELOS (principal) y CONFIGURAR (secundario), indicador "DESLIZA".
2. **Franja de cifras**: 720 km AUTONOMÍA MÁX. · 2,3 s 0-100 KM/H · 620 CV POTENCIA MÁX. · 15 min CARGA RÁPIDA.
3. **Nuestros modelos** — subtítulo "Elegancia estructural y rendimiento eléctrico sin concesiones." Tres tarjetas (etiqueta, nombre, descripción, imagen y botón VER DETALLES):
   - SEDÁN GT · Ciclón 1 · "Gran turismo eléctrico de líneas fluidas y dinamismo sereno."
   - SPORTBACK GT · Ciclón 2 · "Rendimiento deportivo y agilidad para el día a día."
   - CROSS TURISMO · Ciclón 3 · "Eficiencia y máxima habitabilidad con diseño aerodinámico."
4. Tres bloques a pantalla completa con imagen de fondo y texto centrado:
   - ARQUITECTURA MECATRÓNICA · **Innovación** · "Ingeniería eléctrica de alta precisión concebida para una eficiencia silenciosa." · botón DESCUBRIR (→ Marca).
   - ATMÓSFERA INTERIOR · **Diseño y confort** · "Materiales nobles y habitabilidad pura orientada al bienestar de cada trayecto."
   - DINÁMICA DE MOVIMIENTO · **Experiencia de conducción** · "El equilibrio definitivo entre aceleración instantánea y control sereno." · botón RESERVAR PRUEBA (→ Contacto).

### 5.2 Modelos (`modelos.html`)
1. Cabecera: eyebrow "GAMA ELÉCTRICA PURA", H1 "Nuestros modelos", "Elige el que va contigo."
2. Tres tarjetas con etiqueta sobre la imagen (fondo blanco, texto oscuro): SEDÁN GT / SPORTBACK GT / CROSS TURISMO; nombre; descripción; mini-ficha (autonomía, 0-100, potencia con los datos de la tabla) y botón VER DETALLES (→ ficha de cada modelo). Textos:
   - Ciclón 1: "Gran turismo eléctrico de líneas fluidas y dinamismo sereno para largas distancias."
   - Ciclón 2: "Rendimiento deportivo y agilidad para el día a día con una respuesta inmediata."
   - Ciclón 3: "Silueta contemporánea enfocada a la máxima habitabilidad y versatilidad exterior."
3. **Encuentra tu modelo** — "Selecciona tu prioridad de conducción para comparar las características esenciales." Pestañas USO DIARIO / GRAN VIAJE / ALTO RENDIMIENTO (`data-tabs`, `data-tab`). Debajo, tres tarjetas comparativas con insignia (Ciclón 1 EQUILIBRADO, Ciclón 2 RECOMENDADO, Ciclón 3 EXPANSIVO) y cuatro filas: ENFOQUE PRIMARIO, TRACCIÓN, CONFIGURACIÓN INTERIOR, BATERÍA Y CAPACIDAD (según la tabla del punto 4).
4. Banda CTA: eyebrow "EXPERIENCIA DE CONDUCCIÓN", "Reserva tu prueba de conducción", "Experimenta la aceleración directa y la serenidad acústica de CICLÓN en carretera abierta.", botón RESERVAR.

### 5.3 Fichas de modelo (`ciclon-1.html`, `ciclon-2.html`, `ciclon-3.html`)
Las tres usan **la misma plantilla**:
1. Hero: eyebrow (GRAN TURISMO ELÉCTRICO / SPORTBACK DE ALTO RENDIMIENTO / CROSS TURISMO & GRAN CAPACIDAD), H1 con el nombre del modelo, frase descriptiva, botones CONFIGURAR CICLÓN X (→ configurador con ese modelo seleccionado: `configurador.html?modelo=1|2|3`) y RESERVAR PRUEBA. Foto grande del coche.
2. Franja de 5 cifras: autonomía, 0-100, potencia, batería y carga 10-80 %.
3. Sección 01 (diseño / aerodinámica): titular, párrafo, imagen grande y tres tarjetas técnicas con cifra o icono.
4. Sección 02 (interior / cabina): titular, párrafo, imagen del habitáculo y cuatro tarjetas con icono, título y texto.
5. Sección 03 **Explora cada ángulo**: carrusel de imágenes (`data-carousel`, flechas `data-carousel-prev` / `data-carousel-next`) con pie de foto numerado. Prepara 3 imágenes por modelo; sin JS se ve la primera.
6. Sección 04 **Ficha técnica detallada**: cuatro columnas (RENDIMIENTO, BATERÍA & CARGA, DIMENSIONES, CHASIS & CONFORT/TECNOLOGÍA) con pares etiqueta-valor sacados de la tabla.
7. CTA final "SIENTE EL CICLÓN X" con CONFIGURADOR y RESERVAR PRUEBA.

Usa los textos del diseño de Figma para cada ficha (titulares como "DISEÑO ESCULTURAL Y AERODINÁMICA PURA", "RENDIMIENTO CINÉTICO Y PRECISIÓN EXTREMA", "POLIVALENCIA DINÁMICA Y SILUETA CROSS TURISMO", etc.).

### 5.4 Configurador (`configurador.html`)
Distribución en dos columnas: visor grande a la izquierda y panel de opciones a la derecha.
- Barra superior: nombre "CICLÓN 2 · SPORTBACK GT", "Base sugerida: 118.000 € · IVA incluido" y pasos 01 MODELO · 02 EXTERIOR · 03 LLANTAS · 04 INTERIOR · 05 PAQUETES (`data-steps`).
- **Visor** (`data-viewer`): imagen del coche; conmutadores EXTERIOR / COCKPIT y DÍA NATURAL / PABELLÓN / OCASO; texto "ARRASTRE PARA ROTAR PERSPECTIVA 360°"; debajo, 4 cifras del modelo seleccionado (autonomía, 0-100, potencia, carga).
- **Panel** (cada opción con `data-option` y `data-price`):
  1. Selección de plataforma: Ciclón 1 Gran Turismo (94.000 €, 720 km · 480 CV · Sedán aerodinámico), Ciclón 2 Sportback GT (118.000 €, 650 km · 620 CV · Alto rendimiento, seleccionado por defecto), Ciclón 3 Cross Turismo (124.000 €, 610 km · 540 CV · Crossover todocamino). Enlace "Comparar fichas".
  2. Tonalidad exterior: 5 muestras de color; seleccionado "Gris Grafito Titán (Metalizado)".
  3. Llantas: 21" Aero Blade GT (incluido, seleccionado) · 22" Turbina Monoblock (+3.800 €) · 20" Resistance Aero Eco (incluido, +30 km de autonomía).
  4. Entorno de cabina: Alcantara Jet (de serie, seleccionado) · Cuero Nube (+2.400 €) · Lana Titanio (+1.800 €).
  5. Paquetes: Dinámico Performance (+5.400 €, marcado) · Acústica & Confort Aislante (+2.100 €, marcado) · Ciclón Pilot Autónomo LiDAR (+3.900 €).
- **Barra resumen fija en la parte inferior** (`data-summary`, `position: sticky; bottom: 0`), que **no debe tapar contenido**: modelo, color y llantas elegidas; precio total **125.500 € IVA incl.** (118.000 + 5.400 + 2.100); "Desde 1.140 €/mes en opción renting flexible"; "Entrega estimada en Centro Oficial Ciclón: Marzo 2027"; botones GUARDAR y "Continuar con el pedido".

### 5.5 Marca (`marca.html`)
1. Hero: eyebrow "MANIFIESTO & VISIÓN", H1 "EL IMPULSO HACIA LO ESENCIAL", párrafo "Nacida para redefinir el gran turismo eléctrico: aerodinámica sin concesiones, arquitectura energética de 800V y una conexión visceral entre máquina y conductor." Imagen panorámica con pie "FIG. 01 — ENTORNO REAL".
2. **La evolución de la marca** (cronología, 4 tarjetas con imagen y etiqueta de fase):
   - 2021 · EL ORIGEN Y EL CHASIS · FASE PROTOTIPO
   - 2023 · CICLÓN 1 (GT SEDÁN) · "…ultra-largo alcance (720 km WLTP)…" · PRODUCCIÓN SERIE
   - 2025 · CICLÓN 2 (SPORTBACK GT) · SERIE DE COMPETICIÓN
   - 2026 · CICLÓN 3 (CROSS TURISMO) · LANZAMIENTO ACTUAL (destacada en azul)
3. **Tres pilares fundamentales** (3 tarjetas con número, icono, texto, imagen y dato):
   - 01 Aerodinámica esculpida — Cx de 0.20 a 0.23 — dato "0.20 Cx · COEFICIENTE RÉCORD".
   - 02 Habitáculo consciente — dato "Puro silencio · EXPERIENCIA HÁPTICA".
   - 03 Rendimiento sostenible — dato "15 min (320 kW) · RECARGA 800V".
4. Cita centrada: «No fabricamos automóviles para el futuro; diseñamos la experiencia definitiva de la carretera hoy.» — DIRECCIÓN DE DISEÑO & INGENIERÍA CICLÓN · CENTRO TÉCNICO AVANZADO · MADRID & BARCELONA.
5. CTA "EXPLORA NUESTRA GAMA" con botones IR AL CONFIGURADOR y VER MODELOS.

### 5.6 Contacto (`contacto.html`)
1. Cabecera: eyebrow "ATENCIÓN Y ASISTENCIA GLOBAL", H1 "CONTACTO Y CENTROS CICLÓN", texto introductorio.
2. Dos columnas:
   - **Formulario de consulta** (`data-form`, REF · CC-2026): Nombre y apellidos*, Correo electrónico*, Teléfono, Motivo de la consulta* (select: Información de modelos, Prueba de conducción, Configuración y pedido, Prensa, Flotas corporativas), Mensaje detallado*, casilla de privacidad obligatoria y botón "Enviar mensaje". Validación HTML nativa (`required`, `type="email"`, `type="tel"`). Pie: CIFRADO TLS 256-BIT · ATENCIÓN PERSONALIZADA 1-TO-1.
   - **Columna lateral**: Centros de experiencia (Madrid Design & Engineering Hub, Paseo de la Castellana 89, 28046 Madrid; Barcelona Coastal Experience Studio, Avinguda Diagonal 640, 08017 Barcelona; ambos Lun - Sáb 09:00 - 20:00 h) · Contacto inmediato (contacto@ciclon-auto.com con enlace `mailto:`, +34 900 800 240 con enlace `tel:`) · Pruebas dinámicas VIP ("Ciclón 1, Ciclón 2 y Ciclón 3", etiquetas Carretera y Circuito, botón AGENDAR TURNO).
3. Imagen grande del **CICLÓN Engineering & Design Pavilion** con texto superpuesto y datos "Coordenadas 41°23'N · 2°11'E" y "Energía 100% Fotovoltaica".

## 6. Navegación entre páginas
- Todos los VER DETALLES llevan a la ficha de su modelo; todos los RESERVAR / RESERVAR PRUEBA / AGENDAR TURNO llevan a `contacto.html#formulario`; todos los CONFIGURAR llevan al configurador.
- Ningún enlace debe quedar con `href="#"`.

## 7. JavaScript y animaciones

La sensación general tiene que ser la de una web de coches de lujo actual: movimientos suaves, lentos y precisos, nunca rebotes ni efectos "de plantilla". Curva de animación por defecto `power3.out` / `expo.out`, duraciones de 0,8–1,4 s, retardos escalonados de 0,06–0,12 s.

### 7.1 Librerías (por CDN, sin build)
- **GSAP 3** con los plugins **ScrollTrigger** y **SplitText** (todos gratuitos).
- **Lenis** para el scroll suave, sincronizado con ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)` y el `ticker` de GSAP).
- Nada de jQuery ni de librerías de carrusel: el carrusel se programa a mano.

### 7.2 Efectos globales (todas las páginas)
1. **Scroll suave** con Lenis (desactivado en móvil táctil, donde se usa el scroll nativo).
2. **Header inteligente** (`data-header`): transparente arriba; al bajar 60 px pasa a fondo `rgba(17,17,17,.75)` con `backdrop-filter: blur(16px)`; se esconde al hacer scroll hacia abajo y reaparece al subir.
3. **Barra de progreso de lectura**: línea azul de 2 px fija arriba que crece con el scroll.
4. **Transición entre páginas** (`page-transition.js`): al pulsar un enlace interno, una cortina negra con el logotipo CICLÓN sube y cubre la pantalla; al cargar la nueva página, la cortina sale hacia arriba. Duración total máxima 0,9 s.
5. **Titulares que aparecen** (`data-reveal="text"`): SplitText divide en líneas con máscara y cada línea sube desde abajo (`yPercent: 110 → 0`) al entrar en pantalla.
6. **Imágenes que se descubren** (`data-reveal="image"`): `clip-path: inset(100% 0 0 0) → inset(0)` combinado con un zoom de la foto `scale: 1.25 → 1`.
7. **Bloques de texto y tarjetas** (`data-reveal="fade"`): suben 40 px y aparecen con opacidad, escalonados por grupo.
8. **Contadores** (`data-counter`): las cifras técnicas (720 km, 2,3 s, 620 CV…) cuentan desde 0 hasta su valor cuando entran en pantalla, respetando la coma decimal española.
9. **Parallax** (`data-parallax="0.2"`): las imágenes de fondo se mueven más despacio que el scroll.
10. **Cursor personalizado** (solo escritorio con ratón): un punto blanco y un anillo que lo sigue con retraso. El anillo crece sobre enlaces y botones; sobre las tarjetas de modelo se convierte en un círculo azul con el texto "VER".
11. **Botones magnéticos** (`data-magnetic`): en escritorio, los botones principales se desplazan ligeramente hacia el cursor y vuelven con suavidad al salir.
12. **Menú móvil**: el botón hamburguesa se transforma en una X; el menú entra a pantalla completa con los enlaces escalonados, bloquea el scroll del fondo y se cierra con Escape o al pulsar un enlace.

### 7.3 Efectos por página
- **Intro** (`intro.js`): las tres frases aparecen una tras otra pasando de desenfocadas a nítidas (`filter: blur(12px) → 0`) mientras el resplandor azul late suavemente. Los puntos indican el progreso. Después, la intro se abre como una cortina hacia arriba y descubre el hero. Botón "Saltar" y se muestra solo una vez por sesión (`sessionStorage`).
- **Inicio**:
  - Hero: el titular entra letra a letra, la foto hace un zoom lento de 1.15 a 1 y, al hacer scroll, la foto se queda fija mientras el texto sube y se desvanece.
  - Indicador "DESLIZA" con una línea que baja en bucle.
  - Tarjetas de modelo con inclinación 3D al pasar el ratón (máx. 8°) y brillo que sigue al cursor.
  - Las tres secciones a pantalla completa (Innovación, Diseño y confort, Experiencia) se **fijan** con ScrollTrigger: la imagen empieza como una tarjeta con bordes redondeados al 80 % del ancho y crece hasta ocupar toda la pantalla mientras aparece el texto.
- **Modelos**:
  - Tarjetas que entran escalonadas.
  - Pestañas con un indicador blanco que se desliza hasta la pestaña activa. Al cambiar de pestaña, la tarjeta recomendada para esa prioridad se destaca (borde azul, insignia RECOMENDADO) y las otras bajan un poco de opacidad. USO DIARIO → Ciclón 2, GRAN VIAJE → Ciclón 1, ALTO RENDIMIENTO → Ciclón 2.
- **Fichas de modelo**:
  - El coche del hero entra deslizándose desde la derecha.
  - La franja de cifras cuenta hacia arriba.
  - "Explora cada ángulo": en escritorio es una **galería horizontal fijada** que avanza con el scroll vertical, con barra de progreso y contador "01 / 03". En móvil y tablet es un carrusel deslizable con el dedo (swipe), flechas y teclado.
  - La ficha técnica aparece columna a columna; en móvil cada columna es un acordeón.
- **Configurador** (`configurator.js`):
  - Estado único en un objeto JS (modelo, color, llantas, interior, paquetes). Cada cambio recalcula el precio y lo anima con un contador del valor anterior al nuevo. La cuota de renting es el total × 0,0091, redondeada.
  - Leer `?modelo=1|2|3` de la URL para preseleccionar el modelo.
  - Cambiar de modelo hace un fundido cruzado de la imagen y anima las 4 cifras del visor.
  - Las muestras de color, llantas e interior marcan la selección con un anillo animado y actualizan los textos del resumen.
  - EXTERIOR / COCKPIT cambian la imagen del visor. DÍA NATURAL / PABELLÓN / OCASO cambian el tono de la escena con un filtro y una capa de color suave.
  - Arrastrar sobre el visor inclina la imagen en 3D (parallax con el ratón o el dedo) y vuelve a su sitio al soltar.
  - Los pasos 01–05 se iluminan según la sección del panel que esté a la vista, y al pulsarlos se hace scroll hasta esa sección.
  - GUARDAR almacena la configuración en `localStorage` y muestra una notificación animada. Al volver a la página se recupera.
  - La barra resumen entra desde abajo cuando el usuario empieza a configurar.
- **Marca**:
  - La cronología es una **línea de tiempo horizontal fijada** en escritorio: una línea azul se dibuja de izquierda a derecha y cada año se enciende al pasar. En móvil es una lista vertical con la línea a la izquierda.
  - La cita se ilumina **palabra a palabra** con el scroll (de gris a blanco).
  - Los tres pilares entran escalonados y su imagen hace zoom suave al pasar el ratón.
- **Contacto** (`form.js`):
  - Etiquetas flotantes en los campos.
  - Validación en tiempo real con mensajes en español debajo de cada campo y un borde rojo o verde.
  - Contador de caracteres en el mensaje.
  - Al enviar, el botón pasa a estado de carga y aparece un mensaje de éxito animado. No hay servidor: se simula el envío con un retardo de 1,2 s.
  - Leve parallax en la imagen del pabellón.

### 7.4 Responsive del JavaScript
- Usa `gsap.matchMedia()` para separar escritorio (≥1024 px) de tablet/móvil.
- En móvil y tablet **no** se fijan secciones ni hay scroll horizontal: las galerías pasan a carrusel con swipe, la cronología pasa a vertical y las secciones de pantalla completa solo hacen un fundido.
- Cursor personalizado, botones magnéticos e inclinación 3D solo en dispositivos con `(hover: hover) and (pointer: fine)`.
- Al cambiar el tamaño de la ventana o girar el móvil, `ScrollTrigger.refresh()` con *debounce*. Nada debe quedar mal colocado.
- Botones y zonas táctiles de al menos 44 × 44 px.

### 7.5 Rendimiento y accesibilidad
- Anima solo `transform`, `opacity`, `clip-path` y `filter`. Nunca `top`, `left`, `width` ni `height`.
- Con `prefers-reduced-motion: reduce` se desactivan Lenis, el parallax, las secciones fijadas, el cursor y los movimientos: el contenido aparece directamente.
- El carrusel, las pestañas, el menú y el configurador se pueden usar con teclado, con atributos ARIA correctos (`aria-selected`, `aria-expanded`, `aria-live` para el precio).
- Sin errores en la consola. Cada módulo comprueba que sus elementos existen antes de ejecutarse.
- Código comentado en español, con funciones pequeñas y sin variables globales.

## 8. Comprobación final antes de entregar
- Los datos de los modelos coinciden en todas las páginas con la tabla del punto 4.
- Ninguna imagen se repite dentro de una misma página y ningún hueco de imagen queda vacío.
- El header y el footer son idénticos en las 8 páginas.
- Se ve bien a 375 px, 768 px y 1280 px, sin desbordes horizontales.
- Ningún texto de relleno ("Lorem ipsum", "Title"…) y ningún icono mostrado como palabra.
- Las animaciones van fluidas (60 fps) en escritorio y en móvil, y la página se puede usar entera con JavaScript desactivado y con "reducir movimiento" activado.
- El precio del configurador cuadra: Ciclón 2 + Dinámico Performance + Acústica & Confort = 125.500 €.

Entrega el código completo de todos los archivos, empezando por `css/styles.css` y `js/main.js`, y después las páginas HTML. Si no cabe en una sola respuesta, divídelo por archivos y espera a que te diga "continúa".
