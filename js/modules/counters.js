/* ==========================================================================
   counters.js — Las cifras técnicas cuentan desde 0 al entrar en pantalla.
   Uso: <span data-counter>720</span> o <span data-counter>2,3</span>
   Lee el valor del propio texto, respeta la coma decimal española y los
   puntos de millar (125.500).
   CICLON.animateNumber() también lo usa el configurador para el precio.
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  var u = C.utils;

  /* "2,3" -> {value: 2.3, decimals: 1} ; "125.500" -> {value: 125500, decimals: 0} */
  function parse(text) {
    var clean = String(text).trim().replace(/\./g, "").replace(",", ".");
    var decimals = clean.indexOf(".") > -1 ? clean.split(".")[1].length : 0;
    return { value: parseFloat(clean) || 0, decimals: decimals };
  }

  /* Anima el número de un elemento desde `from` hasta `to` */
  C.animateNumber = function (el, to, opts) {
    var o = opts || {};
    var decimals = o.decimals || 0;
    var from = typeof o.from === "number" ? o.from : 0;
    if (!C.env.hasGsap || C.env.reducedMotion) {
      el.textContent = u.formatNumber(to, decimals);
      return;
    }
    var obj = { v: from };
    window.gsap.to(obj, {
      v: to,
      duration: o.duration || 1.6,
      ease: o.ease || "power2.out",
      overwrite: true,
      onUpdate: function () { el.textContent = u.formatNumber(obj.v, decimals); }
    });
  };

  C.modules.counters = function () {
    if (!C.env.hasGsap || C.env.reducedMotion) return;
    u.qsa("[data-counter]").forEach(function (el) {
      var p = parse(el.textContent);
      el.textContent = u.formatNumber(0, p.decimals);
      window.ScrollTrigger.create({
        trigger: el,
        start: "top 92%",
        once: true,
        onEnter: function () { C.animateNumber(el, p.value, { decimals: p.decimals }); }
      });
    });
  };

  C.parseNumber = parse;
})(window, document, window.CICLON);
