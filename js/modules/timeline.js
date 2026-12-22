/* ==========================================================================
   timeline.js — Página Marca.
   - Cronología: en escritorio es una línea de tiempo horizontal fijada; una
     línea azul se dibuja con el scroll y cada año se enciende al pasar.
     En móvil/tablet es vertical, con la línea a la izquierda.
   - Cita: se ilumina palabra a palabra con el scroll (de gris a blanco).
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  var u = C.utils;

  function initTimeline() {
    var root = u.qs("[data-timeline]");
    if (!root || !C.env.hasGsap || C.env.reducedMotion) return;
    var gsap = window.gsap;
    var pin = u.qs(".timeline__pin", root);
    var track = u.qs(".timeline__track", root);
    var line = u.qs(".timeline__line span", root);
    var items = u.qsa(".milestone", root);
    var mm = gsap.matchMedia();

    /* Escritorio: horizontal y fijada */
    mm.add("(min-width: 1024px)", function () {
      root.classList.add("is-horizontal");
      var distance = function () { return Math.max(0, track.scrollWidth - pin.clientWidth); };
      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top+=110",
          end: function () { return "+=" + (distance() + window.innerHeight * 0.4); },
          pin: true, scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: function (self) {
            items.forEach(function (it, i) { it.classList.toggle("is-lit", self.progress >= i / items.length); });
          }
        }
      });
      tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0)
        .to(track, { x: function () { return -distance(); }, ease: "none", duration: 1 }, 0);
      return function () {
        root.classList.remove("is-horizontal");
        gsap.set([track, line], { clearProps: "all" });
      };
    });

    /* Móvil/tablet: vertical */
    mm.add("(max-width: 1023px)", function () {
      gsap.fromTo(line, { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: track, start: "top 70%", end: "bottom 60%", scrub: true }
      });
      items.forEach(function (it) {
        window.ScrollTrigger.create({
          trigger: it, start: "top 65%",
          onEnter: function () { it.classList.add("is-lit"); },
          onLeaveBack: function () { it.classList.remove("is-lit"); }
        });
      });
    });
  }

  function initQuote() {
    var quote = u.qs("[data-quote]");
    if (!quote) return;
    /* Envuelve cada palabra en un <span class="word"> (también sin GSAP para que el CSS funcione) */
    var words = quote.textContent.trim().split(/\s+/);
    quote.innerHTML = words.map(function (w) { return '<span class="word">' + w + "</span>"; }).join(" ");
    var spans = u.qsa(".word", quote);
    if (!C.env.hasGsap || C.env.reducedMotion) {
      spans.forEach(function (s) { s.classList.add("is-lit"); });
      return;
    }
    window.ScrollTrigger.create({
      trigger: quote, start: "top 80%", end: "bottom 45%", scrub: true,
      onUpdate: function (self) {
        var n = Math.round(self.progress * spans.length);
        spans.forEach(function (s, i) { s.classList.toggle("is-lit", i < n); });
      }
    });
  }

  C.modules.timeline = function () {
    initTimeline();
    initQuote();
  };
})(window, document, window.CICLON);
