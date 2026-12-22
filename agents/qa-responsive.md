# Agente: QA y responsive

**Herramienta:** Claude (Anthropic), con Chromium sin interfaz (Playwright) para abrir la web en distintos tamaños.
**Fases:** Sesión 1 (pruebas tras el desarrollo) y Sesión 4 (auditoría a detalle).

## Misión
Encontrar lo que falla antes de la entrega: errores de JavaScript, elementos que se salen de la pantalla, textos ilegibles, zonas táctiles pequeñas y funciones que no hacen lo que deben.

## Tamaños que prueba
320 · 375 · 414 · 768 · 1024 · 1280 · 1920 px, y móvil en horizontal (844 × 390).

## Lista de comprobación
- [ ] Sin desborde horizontal (`scrollWidth` no supera el ancho de la ventana), también **estrechando poco a poco una ventana de escritorio** de 1400 a 300 px, no solo con tamaños de móvil
- [ ] Sin errores en la consola
- [ ] Textos de al menos 11 px
- [ ] Botones y enlaces de al menos 44 px de alto en pantallas táctiles
- [ ] Campos de formulario a 16 px (si no, el iPhone hace zoom)
- [ ] Menú móvil: abre, cierra con Escape y bloquea el scroll del fondo
- [ ] Animaciones: el contenido aparece al hacer scroll; nada se queda invisible
- [ ] Navegación real entre páginas haciendo clic en los enlaces (no solo abriendo cada página)
- [ ] Configurador: el precio cuadra (Ciclón 2 + Dinámico + Acústica = 125.500 €)
- [ ] Formulario: mensajes de error en español y mensaje de éxito
- [ ] Con "reducir movimiento": todo visible y sin animaciones

## Errores que encontró (y se corrigieron)
- Bloques invisibles al hacer scroll (Modelos, CTA).
- "1140 €" sin punto de millar.
- Desborde del configurador a 390 px y a 320 px; del comparador a 768 px.
- La cortina de transición tapaba la página nueva. Este lo detectó el alumno: las primeras pruebas abrían las páginas directamente y no navegaban con clics. Se añadió a la lista de comprobación.
- Textos de 9–10 px, campos de 15 px y zonas táctiles de 17–38 px.
- El footer se salía por la derecha al estrechar la ventana (por debajo de 360 px y hacia 780 px). Lo detectó el alumno en Contacto.
