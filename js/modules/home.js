/* ==========================================================================
   home.js — Efectos propios del Inicio.
   - Hero: el titular entra letra a letra y la foto hace un zoom lento.
     Al hacer scroll, el texto sube y se desvanece mientras la foto se queda.
   - Secciones a pantalla completa (Innovación, Diseño y confort, Experiencia):
     en escritorio se fijan y la imagen crece desde una tarjeta redondeada
     hasta ocupar toda la pantalla. En móvil/tablet solo hacen un fundido.
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  var u = C.utils;

  C.modules.home = function () {
    if (!C.env.hasGsap || C.env.reducedMotion) return;
    var gsap = window.gsap;

    /* Hero ------------------------------------------------------------------ */
    var hero = u.qs("[data-hero]");
    if (hero) {
      var title = u.qs("[data-hero-title]", hero);
      var img = u.qs(".hero__media img", hero);
      var bits = u.qsa("[data-hero-fade]", hero);
      var split = null;

      gsap.set(img, { scale: 1.15 });
      gsap.set(title, { autoAlpha: 0 });
      gsap.set(bits, { y: 20, autoAlpha: 0 });

      var playHero = function () {
        /* Se divide en letras cuando la fuente ya ha cargado */
        if (title && !split) {
          split = new window.SplitText(title, { type: "chars,words" });
          gsap.set(split.chars, { yPercent: 100, autoAlpha: 0 });
          gsap.set(title, { autoAlpha: 1 });
        }
        var tl = gsap.timeline();
        tl.to(img, { scale: 1, duration: 2.6, ease: "expo.out" }, 0);
        if (split) tl.to(split.chars, { yPercent: 0, autoAlpha: 1, duration: 1.1, stagger: 0.03, ease: "expo.out" }, 0.25);
        tl.to(bits, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.12 }, 0.7);
      };

      /* Si hay intro, el hero espera a que termine */
      if (u.qs("[data-intro]")) {
        document.addEventListener("ciclon:intro-done", function () { C.fontsReady().then(playHero); }, { once: true });
      } else {
        C.fontsReady().then(playHero);
      }

      /* Scroll: el contenido sube y se desvanece, la foto se queda casi fija */
      gsap.to(u.qs(".hero__content", hero), {
        yPercent: -40, autoAlpha: 0, ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "60% top", scrub: true }
      });
      gsap.to(u.qs(".hero__media", hero), {
        yPercent: 25, ease: "none",
        scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true }
      });
    }

    /* Secciones a pantalla completa --------------------------------------- */
    var mm = gsap.matchMedia();
    u.qsa("[data-showcase]").forEach(function (section) {
      var stage = u.qs(".showcase__stage", section);
      var media = u.qs(".showcase__media", section);
      var mediaImg = u.qs("img", media);
      var content = u.qs(".showcase__content", section);

      /* Escritorio: sección fijada, la imagen crece hasta pantalla completa */
      mm.add("(min-width: 1024px)", function () {
        var tl = gsap.timeline({
          scrollTrigger: { trigger: section, start: "top top", end: "+=120%", scrub: 0.6, pin: stage, anticipatePin: 1 }
        });
        tl.fromTo(media, { clipPath: "inset(12% 10% 12% 10% round 18px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", duration: 1 }, 0)
          .fromTo(mediaImg, { scale: 1.2 }, { scale: 1, ease: "none", duration: 1 }, 0)
          .fromTo(content.children, { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.45 }, 0.35)
          .to({}, { duration: 0.25 });
        return function () { gsap.set([media, mediaImg, content.children], { clearProps: "all" }); };
      });

      /* Móvil y tablet: fundido sencillo, sin fijar nada */
      mm.add("(max-width: 1023px)", function () {
        gsap.fromTo(content.children, { y: 30, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, stagger: 0.1, duration: 1,
          scrollTrigger: { trigger: section, start: "top 70%", once: true }
        });
      });
    });
  };
})(window, document, window.CICLON);
