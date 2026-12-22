/* ==========================================================================
   fx.js — Efectos visuales "de premio" (estilo Awwwards), en JavaScript
   vanilla, sin librerías:
   1. Inclinación por velocidad: imágenes marcadas con data-skew se inclinan
      un poco cuando haces scroll rápido y vuelven a su sitio al parar.
   2. Distorsión líquida: las fotos de las tarjetas (data-liquid) se ondulan
      como agua al pasar el ratón, con un filtro SVG (feTurbulence +
      feDisplacementMap) que se anima con requestAnimationFrame.
   3. Grano de película sobre toda la web (solo CSS: .has-fx body::after).
   Los otros efectos están en wind.js (túnel de viento), marquee.js (texto
   gigante) y scramble.js (texto que se descifra).
   Todo se desactiva con "reducir movimiento".
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  var u = C.utils;

  /* Interpolación con freno suave: easeOutCubic */
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  /* Anima un número de `from` a `to` en `ms` milisegundos (mini-tween vanilla) */
  function tween(from, to, ms, onUpdate, onDone) {
    var start = performance.now();
    var id = 0;
    function step(now) {
      var p = Math.min(1, (now - start) / ms);
      onUpdate(from + (to - from) * easeOut(p));
      if (p < 1) id = requestAnimationFrame(step);
      else if (onDone) onDone();
    }
    id = requestAnimationFrame(step);
    return function cancel() { cancelAnimationFrame(id); };
  }

  /* 1. Inclinación por velocidad ------------------------------------------ */
  function initVelocitySkew() {
    var items = u.qsa("[data-skew]");
    if (!items.length) return;
    var lastY = window.scrollY, current = 0;
    function frame() {
      var y = window.scrollY;
      var target = u.clamp((y - lastY) * -0.18, -5, 5);   /* grados, máx. 5° */
      lastY = y;
      current += (target - current) * 0.12;                /* suavizado */
      if (Math.abs(current) < 0.01) current = 0;
      var value = "skewY(" + current.toFixed(2) + "deg)";
      for (var i = 0; i < items.length; i++) items[i].style.transform = value;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* 2. Distorsión líquida al pasar el ratón -------------------------------- */
  function initLiquid() {
    var map = document.getElementById("ciclon-liquid-map");
    var turb = document.getElementById("ciclon-liquid-turb");
    if (!map || !turb) return;
    var cancel = null;

    function apply(scale, freq) {
      map.setAttribute("scale", scale.toFixed(1));
      turb.setAttribute("baseFrequency", freq.toFixed(4) + " " + (freq * 2.2).toFixed(4));
    }

    u.qsa("[data-liquid]").forEach(function (wrap) {
      var img = u.qs("img", wrap);
      if (!img) return;
      wrap.addEventListener("pointerenter", function () {
        if (cancel) cancel();
        img.style.filter = "url(#ciclon-liquid)";
        /* Entra la onda (0,5 s) y luego se calma (0,9 s) */
        cancel = tween(0, 1, 500, function (p) { apply(38 * p, 0.02 - 0.014 * p); }, function () {
          cancel = tween(38, 0, 900, function (s) { apply(s, 0.006); }, function () { img.style.filter = ""; });
        });
      });
    });
  }

  C.modules.fx = function () {
    if (C.env.reducedMotion) return;
    document.documentElement.classList.add("has-fx");   /* activa el grano de película */
    if (C.env.finePointer) {
      initVelocitySkew();
      initLiquid();
    }
  };
})(window, document, window.CICLON);
