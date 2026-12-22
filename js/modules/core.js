/* ==========================================================================
   core.js — Espacio de nombres CICLON y utilidades compartidas.
   Todos los módulos se registran en CICLON.modules y main.js los arranca.
   Se usan scripts clásicos (no ES modules) para que la web funcione también
   abriendo index.html con doble clic (file://), sin servidor.
   ========================================================================== */
(function (window, document) {
  "use strict";

  var CICLON = window.CICLON || {};
  CICLON.modules = CICLON.modules || {};

  /* Entorno: se calcula una vez y lo leen todos los módulos */
  var mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var mqFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  var mqDesktop = window.matchMedia("(min-width: 1024px)");

  CICLON.env = {
    get reducedMotion() { return mqReduced.matches; },
    get finePointer() { return mqFinePointer.matches; },
    get desktop() { return mqDesktop.matches; },
    get hasGsap() { return typeof window.gsap !== "undefined"; }
  };

  /* Utilidades pequeñas */
  CICLON.utils = {
    qs: function (sel, scope) { return (scope || document).querySelector(sel); },
    qsa: function (sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); },

    /* Formatea un número en español: 125500 -> "125.500" ; 2.3 -> "2,3" */
    formatNumber: function (value, decimals) {
      /* Se hace a mano porque toLocaleString("es-ES") no separa los miles en
         números de 4 cifras (1140 en vez de 1.140) */
      var parts = Number(value).toFixed(decimals || 0).split(".");
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      return parts.join(",");
    },

    /* Ejecuta fn como mucho una vez cada `wait` ms después del último evento */
    debounce: function (fn, wait) {
      var t;
      return function () {
        var args = arguments, ctx = this;
        clearTimeout(t);
        t = setTimeout(function () { fn.apply(ctx, args); }, wait);
      };
    },

    clamp: function (v, min, max) { return Math.min(max, Math.max(min, v)); },

    /* Lectura/escritura segura de almacenamiento (puede fallar en modo privado) */
    storage: {
      get: function (key, area) {
        try { return (area || window.localStorage).getItem(key); } catch (e) { return null; }
      },
      set: function (key, value, area) {
        try { (area || window.localStorage).setItem(key, value); return true; } catch (e) { return false; }
      }
    }
  };

  /* Promesa que se cumple cuando las fuentes han cargado (máx. 1,5 s de espera).
     SplitText debe medir las líneas con la fuente definitiva. */
  CICLON.fontsReady = function () {
    var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    return Promise.race([ready, new Promise(function (r) { setTimeout(r, 1500); })]);
  };

  /* Desplazamiento suave a un elemento (usa Lenis si está activo) */
  CICLON.scrollTo = function (target, offset) {
    var off = typeof offset === "number" ? offset : -90;
    if (CICLON.lenis) {
      CICLON.lenis.scrollTo(target, { offset: off, duration: 1.2 });
    } else {
      var y;
      if (typeof target === "number") {
        y = target + off;
      } else {
        var el = typeof target === "string" ? document.querySelector(target) : target;
        y = el ? el.getBoundingClientRect().top + window.scrollY + off : 0;
      }
      window.scrollTo({ top: y, behavior: CICLON.env.reducedMotion ? "auto" : "smooth" });
    }
  };

  window.CICLON = CICLON;
})(window, document);
