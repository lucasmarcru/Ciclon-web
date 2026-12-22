/* ==========================================================================
   tabs.js — Pestañas "Encuentra tu modelo" y acordeones de la ficha técnica.
   Pestañas: un indicador blanco se desliza a la pestaña activa y la tarjeta
   recomendada para esa prioridad se destaca. Teclado: flechas, Inicio y Fin.
   Acordeones: solo en móvil; en tablet/escritorio las columnas van abiertas.
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  var u = C.utils;

  function initTabs(root) {
    var tabs = u.qsa('[role="tab"]', root);
    var indicator = u.qs(".tabs__indicator", root);
    var targetSel = root.getAttribute("data-tabs");
    var cards = targetSel ? u.qsa(targetSel + " [data-model]") : [];
    var live = u.qs("[data-tabs-live]");

    function moveIndicator(tab) {
      if (!indicator) return;
      indicator.style.width = tab.offsetWidth + "px";
      indicator.style.transform = "translateX(" + (tab.offsetLeft - 5) + "px)";
    }

    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
      });
      moveIndicator(tab);
      if (focus) tab.focus();

      /* Destaca la tarjeta recomendada para esta prioridad */
      var rec = tab.getAttribute("data-recommend");
      cards.forEach(function (card) {
        var isRec = card.getAttribute("data-model") === rec;
        card.classList.toggle("is-recommended", isRec);
        card.classList.toggle("is-dimmed", !isRec);
        var badge = u.qs(".compare-card__badge", card);
        if (badge) badge.textContent = isRec ? "RECOMENDADO" : badge.getAttribute("data-default");
      });
      if (live) live.textContent = "Recomendado para " + tab.textContent.trim().toLowerCase() + ": Ciclón " + rec;

      if (C.env.hasGsap && !C.env.reducedMotion) {
        var recCard = cards.filter(function (c) { return c.classList.contains("is-recommended"); })[0];
        if (recCard) window.gsap.fromTo(recCard, { y: 0 }, { y: -8, duration: 0.35, yoyo: true, repeat: 1, ease: "power2.out" });
      }
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") next = tabs[0];
        if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });

    var current = tabs.filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0] || tabs[0];
    /* Espera a las fuentes para medir bien el ancho de la pestaña */
    var start = function () { select(current); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(start); else start();
    window.addEventListener("resize", u.debounce(function () {
      var active = u.qs('[role="tab"][aria-selected="true"]', root);
      if (active) moveIndicator(active);
    }, 150));
  }

  function initAccordions() {
    var cols = u.qsa("[data-accordion]");
    if (!cols.length) return;
    cols.forEach(function (col, i) {
      var btn = u.qs(".spec-col__title", col);
      var body = u.qs(".spec-col__body", col);
      if (!btn || !body) return;
      var id = body.id || ("spec-body-" + i);
      body.id = id;
      btn.setAttribute("aria-controls", id);
      var open = i === 0;
      col.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.addEventListener("click", function () {
        if (C.env.desktop || window.innerWidth >= 768) return;
        var isOpen = col.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(isOpen));
        if (isOpen && C.env.hasGsap && !C.env.reducedMotion) {
          window.gsap.from(body, { height: 0, autoAlpha: 0, duration: 0.5, clearProps: "height,opacity,visibility" });
        }
        if (C.env.hasGsap) window.ScrollTrigger.refresh();
      });
    });
  }

  C.modules.tabs = function () {
    u.qsa("[data-tabs]").forEach(initTabs);
    initAccordions();
  };
})(window, document, window.CICLON);
