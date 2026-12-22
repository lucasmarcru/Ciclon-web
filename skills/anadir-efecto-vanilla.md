# Skill: añadir un efecto visual en JavaScript vanilla

**Regla del proyecto:** los efectos nuevos se hacen sin librerías.

## Plantilla de módulo
Crea `js/modules/mi-efecto.js`:
```js
(function (window, document, C) {
  "use strict";
  C.modules.miEfecto = function () {
    var el = C.utils.qs("[data-mi-efecto]");
    if (!el || C.env.reducedMotion) return;      // 1. comprobar elementos y "reducir movimiento"
    var visible = true, raf = 0;
    function frame() {                            // 2. bucle con requestAnimationFrame
      // ... animar solo transform / opacity / canvas ...
      raf = requestAnimationFrame(frame);
    }
    new IntersectionObserver(function (e) {      // 3. pausar fuera de pantalla
      visible = e[0].isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
      if (!visible) { cancelAnimationFrame(raf); raf = 0; }
    }).observe(el);
  };
})(window, document, window.CICLON);
```

## Pasos
1. Añade `<script src="js/modules/mi-efecto.js" defer></script>` **antes** de `main.js` en las páginas que lo usen.
2. Añade `"miEfecto"` a `common` o a `byPage` en `js/main.js`.
3. Estilos en la sección 17 de `css/styles.css`.
4. Comprueba:
   - [ ] Con "reducir movimiento" no se anima.
   - [ ] En móvil va fluido; si no, reduce la cantidad de elementos.
   - [ ] Efectos de ratón solo con `C.env.finePointer`.
   - [ ] El contenido se puede leer igual sin el efecto.
