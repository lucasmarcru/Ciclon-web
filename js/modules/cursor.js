/* ==========================================================================
   cursor.js — Cursor personalizado (solo escritorio con ratón).
   Un punto blanco y un anillo que lo sigue con retraso. El anillo crece
   sobre enlaces y botones, y sobre [data-cursor="view"] se vuelve un círculo
   azul con el texto "VER".
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  C.modules.cursor = function () {
    if (!C.env.finePointer || C.env.reducedMotion || !C.env.hasGsap) return;
    var gsap = window.gsap;

    var dot = document.createElement("div");
    var ring = document.createElement("div");
    dot.className = "cursor";
    ring.className = "cursor-ring";
    ring.innerHTML = "<span>VER</span>";
    dot.setAttribute("aria-hidden", "true");
    ring.setAttribute("aria-hidden", "true");
    document.body.appendChild(dot);
    document.body.appendChild(ring);
    document.documentElement.classList.add("has-custom-cursor");

    gsap.set([dot, ring], { x: -100, y: -100 });
    var dotX = gsap.quickTo(dot, "x", { duration: 0.08 });
    var dotY = gsap.quickTo(dot, "y", { duration: 0.08 });
    var ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
    var ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });

    window.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      dotX(e.clientX); dotY(e.clientY);
      ringX(e.clientX); ringY(e.clientY);
    });

    document.addEventListener("pointerover", function (e) {
      var view = e.target.closest('[data-cursor="view"]');
      var link = e.target.closest("a, button, [role='tab'], label, .swatch");
      ring.classList.toggle("is-view", !!view);
      ring.classList.toggle("is-link", !view && !!link);
      gsap.to(dot, { scale: view ? 0 : 1, duration: 0.25 });
    });

    document.addEventListener("mouseleave", function () { gsap.to([dot, ring], { autoAlpha: 0, duration: 0.2 }); });
    document.addEventListener("mouseenter", function () { gsap.to([dot, ring], { autoAlpha: 1, duration: 0.2 }); });
  };
})(window, document, window.CICLON);
