/* ==========================================================================
   page-transition.js — Transición entre páginas sin pantalla de carga.
   Al salir: el contenido se aleja (baja un poco de escala, se desenfoca y se
   funde) mientras una línea azul recorre la parte superior.
   Al llegar: el contenido de la página nueva sube y pasa de desenfocado a
   nítido, y la línea termina su recorrido. El header no se mueve, así que la
   navegación se siente continua. Duración total ≈ 0,4 s + 0,8 s.
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  var KEY = "ciclon-transition";

  C.modules.pageTransition = function () {
    var html = document.documentElement;
    var arriving = html.classList.contains("is-arriving");

    /* Sin GSAP o con movimiento reducido: navegación normal, sin efectos */
    if (!C.env.hasGsap || C.env.reducedMotion) {
      html.classList.remove("is-arriving");
      return;
    }
    var gsap = window.gsap;

    /* Lo que se anima: todo menos el header fijo */
    var parts = C.utils.qsa("main, .site-footer");

    /* Línea de progreso que acompaña la transición */
    var line = document.createElement("div");
    line.className = "page-line";
    line.setAttribute("aria-hidden", "true");
    document.body.appendChild(line);

    /* Llegada ---------------------------------------------------------------- */
    if (arriving) {
      C.utils.storage.set(KEY, "0", window.sessionStorage);
      gsap.set(line, { scaleX: 1, transformOrigin: "right center" });
      html.classList.remove("is-arriving");
      gsap.timeline({ onComplete: function () { window.ScrollTrigger.refresh(); } })
        .fromTo(parts,
          { autoAlpha: 0, y: 36, filter: "blur(10px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.9, ease: "expo.out", clearProps: "opacity,visibility,transform,filter" })
        .to(line, { scaleX: 0, duration: 0.6, ease: "expo.inOut" }, 0.05);
    }

    /* Al volver con "atrás", la página sale de la caché del navegador: dejarla visible */
    window.addEventListener("pageshow", function (e) {
      if (!e.persisted) return;
      gsap.set(parts, { clearProps: "all" });
      gsap.set(line, { scaleX: 0 });
    });

    function isInternal(a) {
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return false;
      var href = a.getAttribute("href") || "";
      if (!href || href.charAt(0) === "#" || /^(mailto:|tel:|javascript:)/i.test(href)) return false;
      if (a.host !== window.location.host) return false;
      /* Ancla en la misma página: no hace falta transición */
      if (a.pathname === window.location.pathname && a.hash) return false;
      return /\.html$/i.test(a.pathname) || /\/$/.test(a.pathname);
    }

    /* Salida ----------------------------------------------------------------- */
    var leaving = false;
    document.addEventListener("click", function (e) {
      if (leaving || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      var a = e.target.closest("a");
      if (!isInternal(a)) return;
      e.preventDefault();
      leaving = true;
      var href = a.href;
      C.utils.storage.set(KEY, "1", window.sessionStorage);
      if (C.lenis) C.lenis.stop();

      gsap.timeline({ onComplete: function () { window.location.href = href; } })
        .set(line, { scaleX: 0, transformOrigin: "left center" })
        .to(line, { scaleX: 1, duration: 0.45, ease: "expo.inOut" }, 0)
        .to(parts, { autoAlpha: 0, y: -24, scale: 0.985, filter: "blur(8px)", duration: 0.4, ease: "power2.in" }, 0);
    });
  };
})(window, document, window.CICLON);
