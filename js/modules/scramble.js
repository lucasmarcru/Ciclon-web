/* ==========================================================================
   scramble.js — Efecto "decodificación" en los textos al pasar el ratón.
   JavaScript vanilla, sin librerías.

   Las letras de los enlaces del menú y del footer (y de cualquier
   elemento con data-scramble) se convierten en caracteres aleatorios durante un instante y
   se van "descifrando" de izquierda a derecha hasta formar la palabra.
   Los lectores de pantalla leen siempre el texto real (aria-label).
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>*+=";

  function scramble(el) {
    var original = el.getAttribute("data-text");
    var frame = 0;
    var total = original.length * 2 + 6;       /* cuántos fotogramas dura */
    cancelAnimationFrame(el._scrambleRaf);

    function step() {
      var out = "";
      for (var i = 0; i < original.length; i++) {
        var ch = original[i];
        var revealAt = i * 2 + 4;               /* cada letra se resuelve un poco después que la anterior */
        if (ch === " " || frame >= revealAt) out += ch;
        else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      frame++;
      if (frame <= total) el._scrambleRaf = requestAnimationFrame(step);
      else el.textContent = original;
    }
    step();
  }

  C.modules.scramble = function () {
    if (C.env.reducedMotion || !C.env.finePointer) return;
    /* Se espera a las fuentes para medir bien el ancho de cada palabra */
    C.fontsReady().then(function () { C.utils.qsa(".nav__link, .footer-col a, [data-scramble]").forEach(function (el) {
      /* Solo elementos de texto simple (sin iconos dentro) */
      if (el.children.length) return;
      var text = el.textContent.trim();
      el.setAttribute("data-text", text);
      if (!el.getAttribute("aria-label")) el.setAttribute("aria-label", text);
      /* Fija el ancho para que el texto no "baile" mientras cambia */
      el.style.display = "inline-block";
      el.style.minWidth = el.getBoundingClientRect().width + "px";
      el.addEventListener("pointerenter", function () { scramble(el); });
      el.addEventListener("focus", function () { scramble(el); });
    }); });
  };
})(window, document, window.CICLON);
