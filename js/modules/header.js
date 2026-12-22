/* ==========================================================================
   header.js — Header inteligente, barra de progreso y menú móvil.
   - Al bajar 60 px el header gana fondo con desenfoque.
   - Se esconde al hacer scroll hacia abajo y reaparece al subir.
   - Menú móvil a pantalla completa con enlaces escalonados (Escape lo cierra).
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  var u = C.utils;

  C.modules.header = function () {
    var header = u.qs("[data-header]");
    if (!header) return;

    /* Barra de progreso de lectura */
    var bar = document.createElement("div");
    bar.className = "progress-bar";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    var lastY = window.scrollY;
    var ticking = false;
    var menuOpen = false;

    function update() {
      var y = window.scrollY;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle("is-scrolled", y > 60);
      /* Solo se esconde pasado el primer pantallazo y si el menú está cerrado */
      var goingDown = y > lastY + 4;
      var goingUp = y < lastY - 4;
      if (!menuOpen && y > window.innerHeight * 0.6 && goingDown) header.classList.add("is-hidden");
      if (goingUp || y < 120) header.classList.remove("is-hidden");
      bar.style.transform = "scaleX(" + (max > 0 ? u.clamp(y / max, 0, 1) : 0) + ")";
      lastY = y;
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();

    /* Menú móvil ----------------------------------------------------------- */
    var toggle = u.qs("[data-menu-toggle]");
    var menu = u.qs("[data-menu]");
    if (!toggle || !menu) return;
    var links = u.qsa(".mobile-menu__link span", menu);

    function setMenu(open) {
      menuOpen = open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
      if (C.lenis) { open ? C.lenis.stop() : C.lenis.start(); }
      if (open && C.env.hasGsap && !C.env.reducedMotion) {
        window.gsap.fromTo(links, { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.07, ease: "expo.out", delay: 0.1 });
      }
      if (open) { var first = u.qs("a", menu); if (first) first.focus({ preventScroll: true }); }
    }

    toggle.addEventListener("click", function () { setMenu(!menuOpen); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuOpen) { setMenu(false); toggle.focus(); }
    });
    u.qsa("a", menu).forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    /* Si se agranda la ventana con el menú abierto, se cierra */
    window.addEventListener("resize", u.debounce(function () {
      if (menuOpen && C.env.desktop) setMenu(false);
    }, 200));
  };
})(window, document, window.CICLON);
