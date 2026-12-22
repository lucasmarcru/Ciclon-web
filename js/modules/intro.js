/* ==========================================================================
   intro.js — Pantalla de bienvenida del Inicio.
   "El futuro no se espera." → "Se diseña." → "Se conduce."
   Cada frase pasa de desenfocada a nítida; después la intro se abre como una
   cortina hacia arriba. Botón "Saltar" y solo se ve una vez por sesión.
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  var u = C.utils;
  var KEY = "ciclon-intro-vista";

  C.modules.intro = function () {
    var intro = u.qs("[data-intro]");
    if (!intro) return;

    var seen = u.storage.get(KEY, window.sessionStorage) === "1";
    if (seen || !C.env.hasGsap || C.env.reducedMotion) {
      intro.remove();
      document.dispatchEvent(new CustomEvent("ciclon:intro-done"));
      return;
    }

    var gsap = window.gsap;
    var phrases = u.qsa(".intro__phrase", intro);
    var dots = u.qsa(".intro__dot", intro);
    var glow = u.qs(".intro__glow", intro);
    var skip = u.qs("[data-intro-skip]", intro);

    document.body.style.overflow = "hidden";
    if (C.lenis) C.lenis.stop();

    gsap.set(phrases, { autoAlpha: 0, filter: "blur(12px)", y: 12 });
    gsap.to(glow, { scale: 1.15, opacity: 0.7, duration: 1.6, repeat: -1, yoyo: true, ease: "sine.inOut" });

    var tl = gsap.timeline({ onComplete: finish });
    phrases.forEach(function (p, i) {
      tl.call(function () { dots.forEach(function (d, j) { d.classList.toggle("is-active", j === i); }); });
      tl.to(p, { autoAlpha: 1, filter: "blur(0px)", y: 0, duration: 0.9, ease: "power2.out" });
      if (i < phrases.length - 1) {
        tl.to(p, { autoAlpha: 0, filter: "blur(8px)", y: -10, duration: 0.6, ease: "power2.in" }, "+=0.55");
      } else {
        tl.to({}, { duration: 0.6 });
      }
    });

    function finish() {
      u.storage.set(KEY, "1", window.sessionStorage);
      gsap.to(intro, {
        yPercent: -100, duration: 1.1, ease: "expo.inOut",
        onComplete: function () {
          intro.remove();
          document.body.style.overflow = "";
          if (C.lenis) C.lenis.start();
          window.ScrollTrigger.refresh();
        }
      });
      /* El hero empieza a animarse mientras la cortina sube */
      document.dispatchEvent(new CustomEvent("ciclon:intro-done"));
    }

    if (skip) {
      skip.addEventListener("click", function () { tl.kill(); finish(); });
    }
  };
})(window, document, window.CICLON);
