/* ==========================================================================
   marquee.js — Bandas de texto gigante que reaccionan a la velocidad del
   scroll. JavaScript vanilla, sin librerías.

   Marcado: <div class="marquee" data-marquee="1.4"><div class="marquee__inner">…
   El número es la velocidad relativa; negativo = se mueve al revés.
   - El texto avanza solo, en bucle infinito.
   - Al hacer scroll se acelera, cambia de sentido si subes y se inclina
     (skew) según lo rápido que vayas; al parar, recupera su ritmo.
   - Solo se mueve mientras está en pantalla.
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  var u = C.utils;

  C.modules.marquee = function () {
    var rows = u.qsa("[data-marquee]");
    if (!rows.length || C.env.reducedMotion) return;

    var items = rows.map(function (row) {
      var inner = u.qs(".marquee__inner", row);
      /* Duplica el contenido para que el bucle no tenga cortes; la copia se oculta a lectores de pantalla */
      var n = inner.children.length;
      inner.innerHTML += inner.innerHTML;
      Array.prototype.slice.call(inner.children, n).forEach(function (el) { el.setAttribute("aria-hidden", "true"); });
      return { row: row, inner: inner, x: 0, speed: parseFloat(row.getAttribute("data-marquee")) || 1, visible: true };
    });

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          items.forEach(function (it) { if (it.row === en.target) it.visible = en.isIntersecting; });
        });
      });
      items.forEach(function (it) { io.observe(it.row); });
    }

    var lastY = window.scrollY, lastT = performance.now();
    var boost = 0, skew = 0, dir = 1;

    function frame(now) {
      var dt = Math.min(3, (now - lastT) / 16.67);   /* 1 = un fotograma a 60 fps */
      lastT = now;
      var y = window.scrollY, delta = y - lastY;
      lastY = y;
      if (delta > 0.5) dir = 1; else if (delta < -0.5) dir = -1;

      /* La velocidad del scroll empuja; luego se va frenando */
      boost = Math.max(boost * 0.93, u.clamp(Math.abs(delta) * 0.45, 0, 18));
      skew = skew * 0.88 + u.clamp(-delta * 0.3, -12, 12) * 0.12;

      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        if (!it.visible) continue;
        var half = it.inner.scrollWidth / 2;
        if (!half) continue;
        it.x -= (0.6 + boost) * it.speed * dir * dt;
        if (it.x <= -half) it.x += half;
        if (it.x > 0) it.x -= half;
        it.inner.style.transform = "translate3d(" + it.x.toFixed(1) + "px,0,0) skewX(" + (skew * it.speed).toFixed(2) + "deg)";
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };
})(window, document, window.CICLON);
