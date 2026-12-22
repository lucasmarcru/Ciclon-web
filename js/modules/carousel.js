/* ==========================================================================
   carousel.js — Galería "Explora cada ángulo" de las fichas de modelo.
   Escritorio (≥1024 px, ratón): galería horizontal fijada que avanza con el
     scroll vertical; las flechas desplazan la página al punto de cada foto.
   Móvil/tablet: carrusel normal con swipe, flechas y teclado.
   En ambos casos: contador "01 / 03" y barra de progreso.
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  var u = C.utils;

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function initCarousel(root) {
    var viewport = u.qs(".gallery__viewport", root);
    var track = u.qs(".gallery__track", root);
    var slides = u.qsa(".gallery__slide", root);
    var prev = u.qs("[data-carousel-prev]", root);
    var next = u.qs("[data-carousel-next]", root);
    var current = u.qs("[data-carousel-current]", root);
    var progress = u.qs(".gallery__progress span", root);
    var captions = u.qsa("[data-caption]", root);
    var live = u.qs("[data-carousel-live]", root);
    if (!track || slides.length < 2) return;

    var total = slides.length;
    var index = 0;
    var pinnedST = null;

    function paint(i) {
      index = u.clamp(i, 0, total - 1);
      if (current) current.textContent = pad(index + 1);
      if (progress) progress.style.transform = "scaleX(" + (index + 1) / total + ")";
      captions.forEach(function (c, j) { c.hidden = j !== index; });
      slides.forEach(function (s, j) { s.setAttribute("aria-hidden", String(j !== index)); });
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === total - 1;
      if (live) live.textContent = "Imagen " + (index + 1) + " de " + total;
    }

    /* Modo carrusel (móvil/tablet o sin GSAP) */
    function goTo(i) {
      paint(i);
      if (pinnedST) {
        /* En modo fijado, la flecha mueve la página al punto de esa foto */
        var y = pinnedST.start + (pinnedST.end - pinnedST.start) * (index / (total - 1));
        C.scrollTo(y, 0);
      } else {
        var gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
        track.style.transform = "translateX(" + (-index * (viewport.clientWidth + gap)) + "px)";
      }
    }

    if (prev) prev.addEventListener("click", function () { goTo(index - 1); });
    if (next) next.addEventListener("click", function () { goTo(index + 1); });
    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
    });

    /* Swipe con el dedo (y arrastre con ratón en tablet) */
    var startX = null, startY = null, dx = 0;
    viewport.addEventListener("pointerdown", function (e) {
      if (pinnedST) return;
      startX = e.clientX; startY = e.clientY; dx = 0;
    });
    viewport.addEventListener("pointermove", function (e) {
      if (startX === null) return;
      dx = e.clientX - startX;
      if (Math.abs(dx) > Math.abs(e.clientY - startY)) {
        var gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
        track.style.transition = "none";
        track.style.transform = "translateX(" + (-index * (viewport.clientWidth + gap) + dx) + "px)";
      }
    });
    function endSwipe() {
      if (startX === null) return;
      track.style.transition = "";
      if (dx < -50) goTo(index + 1);
      else if (dx > 50) goTo(index - 1);
      else goTo(index);
      startX = null;
    }
    viewport.addEventListener("pointerup", endSwipe);
    viewport.addEventListener("pointercancel", endSwipe);
    viewport.addEventListener("pointerleave", endSwipe);

    window.addEventListener("resize", u.debounce(function () { if (!pinnedST) goTo(index); }, 150));

    /* Modo fijado en escritorio con GSAP -------------------------------------- */
    if (C.env.hasGsap && !C.env.reducedMotion) {
      var gsap = window.gsap;
      gsap.matchMedia().add("(min-width: 1024px) and (hover: hover)", function () {
        root.classList.add("is-pinned");
        track.style.transform = "";
        var tween = gsap.to(track, {
          x: function () { return -(track.scrollWidth - viewport.clientWidth); },
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top+=" + 90,
            end: function () { return "+=" + (track.scrollWidth - viewport.clientWidth); },
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            snap: { snapTo: 1 / (total - 1), duration: { min: 0.2, max: 0.6 }, ease: "power2.inOut" },
            onUpdate: function (self) { paint(Math.round(self.progress * (total - 1))); }
          }
        });
        pinnedST = tween.scrollTrigger;
        return function () {
          root.classList.remove("is-pinned");
          pinnedST = null;
          gsap.set(track, { clearProps: "transform" });
          goTo(index);
        };
      });
    }

    paint(0);
  }

  C.modules.carousel = function () {
    u.qsa("[data-carousel]").forEach(initCarousel);
  };
})(window, document, window.CICLON);
