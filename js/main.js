/* ==========================================================================
   main.js — Arranque de la web.
   Lee data-page del <body> y ejecuta los módulos comunes y los de esa página.
   Cada módulo comprueba por sí mismo que sus elementos existen.
   ========================================================================== */
(function (window, document) {
  "use strict";

  var C = window.CICLON;
  if (!C) return;

  /* Marca que hay JavaScript: el CSS usa .js para estados que solo tienen sentido con JS */
  document.documentElement.classList.add("js");

  /* Módulos comunes a todas las páginas (el orden importa: el scroll suave va primero) */
  var common = ["smoothScroll", "header", "pageTransition", "reveal", "counters", "cursor", "fx", "marquee", "scramble"];

  /* Módulos específicos por página */
  var byPage = {
    home: ["intro", "home", "wind"],
    modelos: ["tabs"],
    modelo: ["carousel", "tabs"],
    configurador: ["configurator"],
    marca: ["timeline"],
    contacto: ["form"]
  };

  function run(name) {
    var mod = C.modules[name];
    if (typeof mod !== "function") return;
    try {
      mod();
    } catch (err) {
      /* Un módulo que falla nunca debe romper el resto de la web */
      if (window.console) console.warn("[CICLON] Error en el módulo " + name + ":", err);
    }
  }

  function boot() {
    if (C.env.hasGsap) {
      window.gsap.registerPlugin(window.ScrollTrigger, window.SplitText);
      window.gsap.defaults({ ease: "power3.out", duration: 1 });
    }

    var page = document.body.getAttribute("data-page") || "";
    common.concat(byPage[page] || []).forEach(run);

    /* Recalcula posiciones de ScrollTrigger cuando cargan imágenes y fuentes */
    if (C.env.hasGsap) {
      window.addEventListener("load", function () { window.ScrollTrigger.refresh(); });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { window.ScrollTrigger.refresh(); });
      }
      /* Al girar el móvil o cambiar el tamaño de la ventana */
      window.addEventListener("resize", C.utils.debounce(function () {
        window.ScrollTrigger.refresh();
      }, 250));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window, document);
