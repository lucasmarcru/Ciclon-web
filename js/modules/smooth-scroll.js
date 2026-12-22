/* ==========================================================================
   smooth-scroll.js — Scroll suave con Lenis sincronizado con ScrollTrigger.
   Solo en dispositivos con ratón y si el usuario no pide reducir movimiento.
   En móvil se usa el scroll nativo del sistema (más natural al tacto).
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  C.modules.smoothScroll = function () {
    if (C.env.reducedMotion || !C.env.finePointer) return;
    if (typeof window.Lenis === "undefined" || !C.env.hasGsap) return;

    var lenis = new window.Lenis({
      duration: 1.15,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true
    });

    /* Lenis avisa a ScrollTrigger en cada movimiento y usa el reloj de GSAP */
    lenis.on("scroll", window.ScrollTrigger.update);
    window.gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    window.gsap.ticker.lagSmoothing(0);

    /* Enlaces internos con # (p. ej. "Comparar fichas") se desplazan con suavidad */
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -90 });
    });

    C.lenis = lenis;
  };
})(window, document, window.CICLON);
