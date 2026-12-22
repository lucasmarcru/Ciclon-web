/* ==========================================================================
   form.js — Formulario de contacto.
   - Validación en tiempo real con mensajes en español (borde rojo / verde).
   - Contador de caracteres del mensaje.
   - Envío simulado (no hay servidor): estado de carga 1,2 s y mensaje de éxito.
   La validación HTML nativa (required, type="email") sigue funcionando sin JS.
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  var u = C.utils;

  var MESSAGES = {
    valueMissing: "Este campo es obligatorio.",
    typeMismatch: "Revisa el formato: debe ser un correo válido (nombre@dominio.com).",
    patternMismatch: "Introduce un teléfono válido (solo números, espacios y +).",
    tooShort: "Escribe al menos {min} caracteres.",
    checkbox: "Debes aceptar la política de privacidad para enviar la consulta."
  };

  function messageFor(input) {
    var v = input.validity;
    if (input.type === "checkbox" && v.valueMissing) return MESSAGES.checkbox;
    if (v.valueMissing) return MESSAGES.valueMissing;
    if (v.typeMismatch) return MESSAGES.typeMismatch;
    if (v.patternMismatch) return MESSAGES.patternMismatch;
    if (v.tooShort) return MESSAGES.tooShort.replace("{min}", input.getAttribute("minlength"));
    return "";
  }

  C.modules.form = function () {
    var form = u.qs("[data-form]");
    if (!form) return;
    form.setAttribute("novalidate", "");

    var success = u.qs("[data-form-success]");
    var submit = u.qs("[type='submit']", form);
    var inputs = u.qsa("input, select, textarea", form);

    function validate(input, show) {
      var field = input.closest(".field, .check");
      var msg = field ? u.qs(".field__msg", field) : null;
      var text = input.checkValidity() ? "" : messageFor(input);
      if (show && field) {
        field.classList.toggle("is-invalid", !!text);
        field.classList.toggle("is-valid", !text && input.value !== "" && input.type !== "checkbox");
      }
      if (show && msg) msg.textContent = text;
      input.setAttribute("aria-invalid", String(!!text && show));
      return !text;
    }

    inputs.forEach(function (input) {
      var touched = false;
      input.addEventListener("blur", function () { touched = true; validate(input, true); });
      input.addEventListener("input", function () { if (touched) validate(input, true); });
      input.addEventListener("change", function () { touched = true; validate(input, true); });
    });

    /* Contador de caracteres */
    var textarea = u.qs("textarea[maxlength]", form);
    var counter = u.qs("[data-count]", form);
    if (textarea && counter) {
      var max = textarea.getAttribute("maxlength");
      var updateCount = function () { counter.textContent = textarea.value.length + " / " + max; };
      textarea.addEventListener("input", updateCount);
      updateCount();
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstInvalid = null;
      inputs.forEach(function (input) {
        if (!validate(input, true) && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        if (C.env.hasGsap && !C.env.reducedMotion) {
          window.gsap.fromTo(form, { x: 0 }, { x: 8, duration: 0.07, repeat: 5, yoyo: true, clearProps: "x" });
        }
        return;
      }

      /* Envío simulado */
      submit.classList.add("is-loading");
      submit.setAttribute("aria-busy", "true");
      setTimeout(function () {
        submit.classList.remove("is-loading");
        submit.removeAttribute("aria-busy");
        var name = (u.qs("#nombre", form).value || "").split(" ")[0];
        var title = u.qs("[data-success-name]", success);
        if (title) title.textContent = name ? "Gracias, " + name + "." : "Gracias.";
        form.hidden = true;
        success.classList.add("is-visible");
        success.setAttribute("tabindex", "-1");
        success.focus();
        if (C.env.hasGsap && !C.env.reducedMotion) {
          window.gsap.from(success.children, { y: 24, autoAlpha: 0, stagger: 0.1, duration: 0.9, ease: "expo.out" });
          window.gsap.from(u.qs(".form-success__icon", success), { scale: 0, rotation: -90, duration: 0.9, ease: "back.out(2)" });
        }
        if (C.env.hasGsap) window.ScrollTrigger.refresh();
      }, 1200);
    });

    /* Botón "Enviar otra consulta" */
    var again = u.qs("[data-form-reset]");
    if (again) {
      again.addEventListener("click", function () {
        form.reset();
        u.qsa(".is-valid, .is-invalid", form).forEach(function (f) { f.classList.remove("is-valid", "is-invalid"); });
        u.qsa(".field__msg", form).forEach(function (m) { m.textContent = ""; });
        if (counter && textarea) counter.textContent = "0 / " + textarea.getAttribute("maxlength");
        success.classList.remove("is-visible");
        form.hidden = false;
        u.qs("input", form).focus();
      });
    }
  };
})(window, document, window.CICLON);
