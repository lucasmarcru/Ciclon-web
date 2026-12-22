# Skill: sustituir o añadir imágenes

1. **Formato:** JPG para fotos (calidad 80–85 %), PNG o SVG para gráficos. No uses AVIF ni HEIC.
2. **Tamaño:** a pantalla completa, 1600–2000 px de ancho; en tarjetas, 800–1200 px. Peso orientativo: menos de 300 KB.
3. **Nombre:** minúsculas y guiones, con la página delante: `ciclon-2-galeria.jpg`. Si sustituyes una imagen, usa el **mismo nombre** y no hará falta tocar el HTML.
4. **HTML:**
   - `alt` que describa la imagen en español (qué coche, dónde);
   - `loading="lazy"` en todas menos la primera de la página;
   - `fetchpriority="high"` en la del hero.
5. **Coherencia:** cada modelo es siempre el mismo coche (ver la ficha visual en [`agents/generador-imagenes.md`](../agents/generador-imagenes.md)). Nada de coches reales ni personas reales.
6. **Desde Figma:** selecciona el marco de la imagen → panel *Export* → JPG 2x.
