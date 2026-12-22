/* ==========================================================================
   configurator.js — Configurador con precio en directo.
   - Un único objeto `state` guarda la configuración.
   - Cada cambio recalcula el total y lo anima desde el valor anterior.
   - ?modelo=1|2|3 en la URL preselecciona el modelo.
   - GUARDAR la almacena en localStorage y se recupera al volver.
   - Los pasos 01–05 se iluminan según la sección del panel que se ve.
   - Arrastrar sobre el visor inclina la imagen en 3D.
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  var u = C.utils;
  var STORAGE_KEY = "ciclon-configuracion";

  /* Datos oficiales de los modelos (misma tabla que el resto de la web) */
  var MODELS = {
    "1": {
      name: "CICLÓN 1", badge: "GRAN TURISMO", price: 94000,
      km: 720, accel: 2.8, cv: 480, charge: 15, vmax: 260,
      consumo: "Consumo: 16,4 kWh/100 km", motor: "Tracción trasera · Dual-Motor opcional (353 kW)",
      ext: "img/ciclon-1-hero.jpg", int: "img/ciclon-1-interior.jpg",
      alt: "Ciclón 1 plateado, gran turismo eléctrico"
    },
    "2": {
      name: "CICLÓN 2", badge: "SPORTBACK GT", price: 118000,
      km: 650, accel: 2.3, cv: 620, charge: 15, vmax: 280,
      consumo: "Consumo: 17,2 kWh/100 km", motor: "Dual-Motor vectorizado (456 kW)",
      ext: "img/configurador-ciclon-2.jpg", int: "img/ciclon-2-interior.jpg",
      alt: "Ciclón 2 gris grafito frente a un pabellón de hormigón"
    },
    "3": {
      name: "CICLÓN 3", badge: "CROSS TURISMO", price: 124000,
      km: 610, accel: 3.1, cv: 540, charge: 15, vmax: 250,
      consumo: "Consumo: 18,9 kWh/100 km", motor: "Integral AWD vectorizada (397 kW)",
      ext: "img/ciclon-3-hero.jpg", int: "img/ciclon-3-interior.jpg",
      alt: "Ciclón 3 crossover gris oscuro en un mirador de la costa"
    }
  };

  var DEFAULT_STATE = { model: "2", color: "grafito", wheels: "21", interior: "jet", packs: ["dinamico", "acustica"] };

  C.modules.configurator = function () {
    var root = u.qs("[data-configurator]");
    if (!root) return;

    var state = loadInitialState();
    var lastTotal = null;

    /* Referencias del DOM */
    var el = {
      title: u.qs("[data-cfg-title]"),
      badge: u.qs("[data-cfg-badge]"),
      base: u.qs("[data-cfg-base]"),
      viewer: u.qs("[data-viewer]"),
      stage: u.qs(".viewer__stage"),
      img: u.qs("[data-viewer-img]"),
      km: u.qs("[data-stat='km']"),
      accel: u.qs("[data-stat='accel']"),
      cv: u.qs("[data-stat='cv']"),
      charge: u.qs("[data-stat='charge']"),
      consumo: u.qs("[data-stat-note='consumo']"),
      vmax: u.qs("[data-stat-note='vmax']"),
      motor: u.qs("[data-stat-note='motor']"),
      colorLabel: u.qs("[data-color-label]"),
      interiorLabel: u.qs("[data-interior-label]"),
      sumModel: u.qs("[data-sum-model]"),
      sumColor: u.qs("[data-sum-color]"),
      sumWheels: u.qs("[data-sum-wheels]"),
      total: u.qs("[data-sum-total]"),
      renting: u.qs("[data-sum-renting]"),
      live: u.qs("[data-cfg-live]"),
      toast: u.qs("[data-toast]")
    };
    var view = "exterior";

    /* Estado inicial: URL > guardado > por defecto ------------------------ */
    function loadInitialState() {
      var s = JSON.parse(JSON.stringify(DEFAULT_STATE));
      var saved = u.storage.get(STORAGE_KEY);
      if (saved) {
        try { var parsed = JSON.parse(saved); if (MODELS[parsed.model]) s = parsed; } catch (e) { /* se ignora */ }
      }
      var param = new URLSearchParams(window.location.search).get("modelo");
      if (MODELS[param]) s.model = param;
      return s;
    }

    function optionPrice(btn) { return parseInt(btn.getAttribute("data-price") || "0", 10); }

    /* Cálculo del total ----------------------------------------------------- */
    function computeTotal() {
      var total = MODELS[state.model].price;
      var wheel = u.qs('[data-option="wheels"][data-value="' + state.wheels + '"]');
      var interior = u.qs('[data-option="interior"][data-value="' + state.interior + '"]');
      if (wheel) total += optionPrice(wheel);
      if (interior) total += optionPrice(interior);
      state.packs.forEach(function (p) {
        var input = u.qs('[data-pack="' + p + '"]');
        if (input) total += optionPrice(input);
      });
      return total;
    }

    /* Pinta todo según el estado ------------------------------------------- */
    function render(opts) {
      var m = MODELS[state.model];
      var animate = !(opts && opts.instant);

      /* Selección visual de opciones */
      u.qsa("[data-option]", root).forEach(function (btn) {
        var group = btn.getAttribute("data-option");
        var sel = state[group] === btn.getAttribute("data-value");
        btn.classList.toggle("is-selected", sel);
        btn.setAttribute("aria-pressed", String(sel));
      });
      u.qsa("[data-pack]", root).forEach(function (input) {
        input.checked = state.packs.indexOf(input.getAttribute("data-pack")) !== -1;
      });

      /* Cabecera */
      el.title.textContent = m.name;
      el.badge.textContent = m.badge;
      el.base.textContent = "Base sugerida: " + u.formatNumber(m.price) + " € · IVA incluido";

      /* Imagen del visor con fundido cruzado */
      var src = view === "exterior" ? m.ext : m.int;
      if (el.img.getAttribute("src") !== src) swapImage(src, m.alt);

      /* Cifras del visor: la llanta eco suma 30 km de autonomía */
      var km = m.km + (state.wheels === "20" ? 30 : 0);
      setStat(el.km, km, 0, animate);
      setStat(el.accel, m.accel, 1, animate);
      setStat(el.cv, m.cv, 0, animate);
      setStat(el.charge, m.charge, 0, animate);
      el.consumo.textContent = m.consumo;
      el.vmax.textContent = "Vel. máx: " + m.vmax + " km/h";
      el.motor.textContent = m.motor;

      /* Etiquetas y resumen */
      var color = u.qs('[data-option="color"][data-value="' + state.color + '"]');
      var wheel = u.qs('[data-option="wheels"][data-value="' + state.wheels + '"]');
      var interior = u.qs('[data-option="interior"][data-value="' + state.interior + '"]');
      var colorName = color ? color.getAttribute("data-label") : "";
      el.colorLabel.innerHTML = "<strong>" + colorName + "</strong>";
      el.interiorLabel.textContent = interior ? interior.getAttribute("data-label") : "";
      el.sumModel.textContent = m.name + " · " + m.badge;
      el.sumColor.textContent = colorName.replace(/\s*\(.*\)/, "");
      el.sumWheels.textContent = wheel ? wheel.getAttribute("data-label") : "";

      /* Precio y renting (total × 0,0091, redondeado a decenas) */
      var total = computeTotal();
      if (lastTotal === null || !animate) {
        el.total.textContent = u.formatNumber(total);
      } else if (total !== lastTotal) {
        C.animateNumber(el.total, total, { from: lastTotal, duration: 0.9 });
      }
      el.renting.textContent = "Desde " + u.formatNumber(Math.round(total * 0.0091 / 10) * 10) + " €/mes en opción renting flexible";
      if (el.live && lastTotal !== null && total !== lastTotal) {
        el.live.textContent = "Precio total actualizado: " + u.formatNumber(total) + " euros";
      }
      lastTotal = total;
    }

    function setStat(node, value, decimals, animate) {
      if (!node) return;
      var currentVal = C.parseNumber(node.textContent).value;
      if (animate && currentVal !== value) C.animateNumber(node, value, { from: currentVal, decimals: decimals, duration: 0.9 });
      else node.textContent = u.formatNumber(value, decimals);
    }

    function swapImage(src, alt) {
      var old = el.img;
      if (!C.env.hasGsap || C.env.reducedMotion || !old.getAttribute("src")) {
        old.src = src; old.alt = alt; return;
      }
      var fresh = old.cloneNode();
      fresh.src = src; fresh.alt = alt;
      fresh.style.opacity = "0";
      old.parentNode.insertBefore(fresh, old.nextSibling);
      var show = function () {
        window.gsap.to(fresh, { opacity: 1, duration: 0.7, ease: "power2.out", onComplete: function () { old.remove(); } });
        window.gsap.fromTo(fresh, { scale: 1.06 }, { scale: 1, duration: 1.2, ease: "expo.out" });
      };
      if (fresh.complete) show(); else fresh.addEventListener("load", show, { once: true });
      el.img = fresh;
    }

    /* Eventos de las opciones ------------------------------------------------ */
    root.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-option]");
      if (!btn) return;
      state[btn.getAttribute("data-option")] = btn.getAttribute("data-value");
      if (btn.getAttribute("data-option") === "model") {
        var url = new URL(window.location.href);
        url.searchParams.set("modelo", state.model);
        try { window.history.replaceState(null, "", url); } catch (err) { /* file:// puede no permitirlo */ }
      }
      render();
    });
    u.qsa("[data-pack]", root).forEach(function (input) {
      input.addEventListener("change", function () {
        var id = input.getAttribute("data-pack");
        state.packs = state.packs.filter(function (p) { return p !== id; });
        if (input.checked) state.packs.push(id);
        render();
      });
    });

    /* Exterior / Cockpit y escena ------------------------------------------- */
    u.qsa("[data-view]").forEach(function (b) {
      b.addEventListener("click", function () {
        view = b.getAttribute("data-view");
        u.qsa("[data-view]").forEach(function (o) { o.classList.toggle("is-active", o === b); o.setAttribute("aria-pressed", String(o === b)); });
        render({ instant: true });
      });
    });
    u.qsa("[data-scene]").forEach(function (b) {
      if (b === el.viewer) return;
      b.addEventListener("click", function () {
        el.viewer.setAttribute("data-scene", b.getAttribute("data-scene"));
        u.qsa("button[data-scene]").forEach(function (o) { o.classList.toggle("is-active", o === b); o.setAttribute("aria-pressed", String(o === b)); });
      });
    });

    /* Arrastrar para inclinar la imagen en 3D ------------------------------- */
    if (C.env.hasGsap && !C.env.reducedMotion && el.stage) {
      var gsap = window.gsap;
      var rotY = gsap.quickTo(el.stage, "rotationY", { duration: 0.6, ease: "power3.out" });
      var rotX = gsap.quickTo(el.stage, "rotationX", { duration: 0.6, ease: "power3.out" });
      var moveX = gsap.quickTo(el.stage, "x", { duration: 0.6, ease: "power3.out" });
      var dragging = false, sx = 0, sy = 0;
      el.viewer.addEventListener("pointerdown", function (e) {
        if (e.target.closest("button")) return;
        dragging = true; sx = e.clientX; sy = e.clientY;
      });
      window.addEventListener("pointermove", function (e) {
        if (!dragging) return;
        var dx = u.clamp((e.clientX - sx) / el.viewer.clientWidth, -0.5, 0.5);
        var dy = u.clamp((e.clientY - sy) / el.viewer.clientHeight, -0.5, 0.5);
        rotY(dx * 24); rotX(-dy * 10); moveX(dx * 40);
      });
      window.addEventListener("pointerup", function () {
        if (!dragging) return;
        dragging = false; rotY(0); rotX(0); moveX(0);
      });
    }

    /* Pasos: se iluminan según la sección visible ---------------------------- */
    var steps = u.qsa("[data-step]");
    var sections = u.qsa("[data-step-section]");
    steps.forEach(function (s) {
      s.addEventListener("click", function () {
        var target = u.qs('[data-step-section="' + s.getAttribute("data-step") + '"]');
        if (target) C.scrollTo(target, -(document.querySelector("[data-header]").offsetHeight + 90));
      });
    });
    if ("IntersectionObserver" in window && sections.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var n = parseInt(entry.target.getAttribute("data-step-section"), 10);
          steps.forEach(function (s) {
            var k = parseInt(s.getAttribute("data-step"), 10);
            s.classList.toggle("is-active", k === n);
            s.classList.toggle("is-done", k < n);
            if (k === n) s.setAttribute("aria-current", "step"); else s.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-40% 0px -55% 0px" });
      sections.forEach(function (s) { io.observe(s); });
    }

    /* Guardar ----------------------------------------------------------------- */
    var saveBtn = u.qs("[data-cfg-save]");
    if (saveBtn) {
      saveBtn.addEventListener("click", function () {
        var ok = u.storage.set(STORAGE_KEY, JSON.stringify(state));
        showToast(ok ? "Configuración guardada en este navegador" : "No se ha podido guardar la configuración");
      });
    }
    var orderBtn = u.qs("[data-cfg-order]");
    if (orderBtn) {
      orderBtn.addEventListener("click", function () {
        u.storage.set(STORAGE_KEY, JSON.stringify(state));
      });
    }

    function showToast(text) {
      if (!el.toast) return;
      u.qs("[data-toast-text]", el.toast).textContent = text;
      el.toast.classList.add("is-visible");
      clearTimeout(showToast.t);
      showToast.t = setTimeout(function () { el.toast.classList.remove("is-visible"); }, 2600);
    }

    /* Barra resumen: entra desde abajo ------------------------------------- */
    var summary = u.qs("[data-summary]");
    if (summary && C.env.hasGsap && !C.env.reducedMotion) {
      window.gsap.from(summary, { yPercent: 100, duration: 1, ease: "expo.out", delay: 0.8 });
    }

    render({ instant: true });
  };
})(window, document, window.CICLON);
