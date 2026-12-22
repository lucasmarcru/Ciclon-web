# Skill: revisión responsive a detalle

**Cuándo usarla:** antes de cada commit que toque HTML o CSS, y antes de entregar.

## Herramienta
Chrome → `F12` → icono de móvil (`Ctrl + Shift + M`). En "Dimensions" elige *Responsive* y escribe el ancho a mano.

## Pasos
1. Abre la página con **Live Server** (botón *Go Live* en VS Code).
2. Revísala en estos anchos: **320, 375, 414, 768, 1024, 1280 y 1920 px**, y en un móvil girado (**844 × 390**).
3. En cada ancho comprueba:
   - [ ] **Sin scroll horizontal:** arrastra la página hacia los lados. Si se mueve, algo se sale. Para encontrarlo, pega esto en la consola:
     ```js
     [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1)
     ```
   - [ ] **Textos:** nada por debajo de 11 px y titulares que no se corten.
   - [ ] **Zonas táctiles:** botones y enlaces de al menos 44 px de alto en móvil.
   - [ ] **Formularios:** campos a 16 px (si no, el iPhone hace zoom al tocarlos).
   - [ ] **Imágenes:** no se deforman (`object-fit: cover`) y no se ven pixeladas.
   - [ ] **Menú:** en menos de 1024 px aparece el botón hamburguesa, abre y cierra.
   - [ ] **Rejillas:** las columnas bajan a 1 o 2 sin que el contenido se apriete.
4. Consola sin errores (pestaña *Console*).
5. En *Rendering*, activa **"prefers-reduced-motion: reduce"** y comprueba que todo se ve sin animaciones.

## Arreglos típicos en este proyecto
| Problema | Arreglo |
|---|---|
| Un elemento de rejilla ensancha la página | `min-width: 0` en los hijos de la rejilla |
| Texto que no cabe en botones en móvil | `white-space: normal` y `font-size` menor en `@media (max-width: 767px)` |
| Columnas fijas que no caben | `grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr))` |
| Hero demasiado alto en móvil horizontal | `@media (max-height: 500px) and (orientation: landscape)` |
