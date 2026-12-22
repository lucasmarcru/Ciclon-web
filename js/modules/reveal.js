/* ==========================================================================
   reveal.js — Apariciones al hacer scroll, parallax y botones magnéticos.
   Atributos que usa:
     data-reveal="text"   → el titular sube línea a línea (SplitText + máscara)
     data-reveal="image"  → la imagen se descubre con clip-path y zoom
     data-reveal="fade"   → el bloque sube 40 px y aparece
     data-reveal-group    → los hijos [data-reveal="fade"] se escalonan
     data-parallax="0.2"  → la imagen se mueve más despacio que el scroll
     data-magnetic        → el botón se acerca un poco al cursor (escritorio)
     data-tilt            → la tarjeta se inclina en 3D al pasar el ratón
   Sin JS (o con movimiento reducido) todo se ve directamente.
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  var u = C.utils;

  C.modules.reveal = function () {
    if (!C.env.hasGsap || C.env.reducedMotion) return;
    var gsap = window.gsap;
    var ST = window.ScrollTrigger;

    /* Titulares línea a línea ------------------------------------------- */
    C.fontsReady().then(function () {
      u.qsa('[data-reveal="text"]').forEach(function (el) {
        var split = new window.SplitText(el, { type: "lines", linesClass: "line-mask-inner", mask: "lines" });
        gsap.fromTo(split.lines, { yPercent: 110 }, {
          yPercent: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
      ST.refresh();
    });

    /* Imágenes que se descubren ----------------------------------------- */
    u.qsa('[data-reveal="image"]').forEach(function (el) {
      var img = el.querySelector("img");
      var tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
      tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", clearProps: "clipPath" });
      if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0);
    });

    /* Bloques y tarjetas -------------------------------------------------- */
    var grouped = [];
    u.qsa("[data-reveal-group]").forEach(function (group) {
      var items = u.qsa('[data-reveal="fade"]', group);
      grouped = grouped.concat(items);
      /* fromTo con valores finales explícitos: más fiable que from() */
      gsap.fromTo(items, { y: 40, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 1, stagger: 0.1, clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: group, start: "top 85%", once: true }
      });
    });
    u.qsa('[data-reveal="fade"]').forEach(function (el) {
      if (grouped.indexOf(el) !== -1) return;
      gsap.fromTo(el, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });

    /* Parallax ----------------------------------------------------------- */
    u.qsa("[data-parallax]").forEach(function (el) {
      var speed = parseFloat(el.getAttribute("data-parallax")) || 0.2;
      var trigger = el.closest("[data-parallax-wrap]") || el.parentElement;
      gsap.fromTo(el, { yPercent: -speed * 50 }, {
        yPercent: speed * 50, ease: "none",
        scrollTrigger: { trigger: trigger, start: "top bottom", end: "bottom top", scrub: true }
      });
    });

    ST.refresh();

    /* Efectos solo para ratón -------------------------------------------- */
    if (!C.env.finePointer) return;

    /* Botones magnéticos */
    u.qsa("[data-magnetic]").forEach(function (btn) {
      var xTo = gsap.quickTo(btn, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
      var yTo = gsap.quickTo(btn, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.4);
      });
      btn.addEventListener("pointerleave", function () { xTo(0); yTo(0); });
    });

    /* Inclinación 3D de tarjetas con brillo que sigue al cursor */
    u.qsa("[data-tilt]").forEach(function (card) {
      gsap.set(card, { transformPerspective: 900 });
      var rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" });
      var ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" });
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        ry((px - 0.5) * 16);   /* máx. 8° a cada lado */
        rx((0.5 - py) * 16);
        card.style.setProperty("--gx", px * 100 + "%");
        card.style.setProperty("--gy", py * 100 + "%");
      });
      card.addEventListener("pointerleave", function () { rx(0); ry(0); });
    });
  };
})(window, document, window.CICLON);
