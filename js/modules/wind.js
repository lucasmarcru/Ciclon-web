/* ==========================================================================
   wind.js — "Túnel de viento" interactivo sobre el hero del Inicio.
   JavaScript vanilla + <canvas> 2D, sin librerías.

   Decenas de líneas horizontales, finas y continuas, cruzan la foto de lado a
   lado como las líneas de humo de un túnel de viento. Ondulan suavemente y
   una luz recorre cada línea de izquierda a derecha, como el aire al pasar.
   El ratón (o el dedo) actúa como un objeto dentro del túnel: las líneas se
   apartan a su alrededor y, al irse, vuelven a su sitio con un rebote
   elástico (física de muelle). Cuanto más rápido se mueve, más se abren.

   Rendimiento:
   - Se pausa cuando el hero sale de la pantalla o la pestaña está oculta.
   - Menos líneas y puntos en móvil; resolución limitada a 1,5x.
   - Desactivado con "reducir movimiento".
   ========================================================================== */
(function (window, document, C) {
  "use strict";

  C.modules.wind = function () {
    var hero = C.utils.qs("[data-hero]");
    if (!hero || C.env.reducedMotion) return;

    var canvas = document.createElement("canvas");
    canvas.className = "hero__wind";
    canvas.setAttribute("aria-hidden", "true");
    C.utils.qs(".hero__media", hero).insertAdjacentElement("afterend", canvas);
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var W = 0, H = 0, dpr = 1, t = 0;
    var lines = [];
    var running = false, visible = true, raf = 0;
    var STEP = C.env.finePointer ? 14 : 20;        /* distancia entre puntos de cada línea */

    /* Puntero: posición, velocidad y fuerza (crece al moverlo rápido, luego se calma) */
    var pointer = { x: -9999, y: -9999, power: 0, active: false };

    function build() {
      var r = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = Math.round(r.width); H = Math.round(r.height);
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var gap = C.env.finePointer ? 16 : 22;       /* separación entre líneas */
      var count = Math.min(70, Math.max(24, Math.round(H / gap)));
      var pts = Math.ceil(W / STEP) + 2;
      lines = [];
      for (var i = 0; i < count; i++) {
        var line = {
          baseY: (i + 0.5) * (H / count),
          blue: i % 6 === 2,                       /* una de cada seis, en azul CICLÓN */
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 0.6,        /* velocidad de la luz que la recorre */
          y: new Float32Array(pts),                /* desplazamiento vertical de cada punto */
          v: new Float32Array(pts)                 /* velocidad de cada punto (muelle) */
        };
        lines.push(line);
      }
    }

    function update(line) {
      var R = 170 + pointer.power * 140;           /* radio de influencia del "objeto" */
      for (var j = 0; j < line.y.length; j++) {
        var x = j * STEP - STEP;
        /* Ondulación suave del flujo laminar */
        var target = Math.sin(x * 0.006 + t * 0.9 + line.phase) * 5 + Math.sin(x * 0.0025 - t * 0.5) * 7;
        if (pointer.active) {
          var dx = x - pointer.x;
          var dy = line.baseY + line.y[j] - pointer.y;
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d < R) {
            var k = 1 - d / R;
            /* Empuja la línea hacia arriba o hacia abajo, lejos del puntero */
            target += (dy >= 0 ? 1 : -1) * k * k * (60 + pointer.power * 90);
          }
        }
        /* Física de muelle: tira hacia el objetivo y se amortigua */
        line.v[j] += (target - line.y[j]) * 0.07;
        line.v[j] *= 0.8;
        line.y[j] += line.v[j];
      }
    }

    function draw(line, i) {
      /* Una luz recorre la línea de izquierda a derecha */
      var head = ((t * 0.12 * line.speed + i * 0.037) % 1.4) - 0.2;
      var near = pointer.active ? Math.max(0, 1 - Math.abs(line.baseY - pointer.y) / 220) : 0;
      var base = 0.07 + near * 0.18;
      var rgb = line.blue ? "90,155,255" : "235,242,255";
      var g = ctx.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, "rgba(" + rgb + "," + base + ")");
      if (head > 0.02 && head < 0.98) {
        g.addColorStop(Math.max(0.01, head - 0.18), "rgba(" + rgb + "," + base + ")");
        g.addColorStop(head, "rgba(" + rgb + "," + (line.blue ? 0.85 : 0.6) + ")");
        g.addColorStop(Math.min(0.99, head + 0.02), "rgba(" + rgb + "," + base + ")");
      }
      g.addColorStop(1, "rgba(" + rgb + "," + base + ")");
      ctx.strokeStyle = g;
      ctx.lineWidth = line.blue ? 1.3 : 1;

      /* Curva suave que pasa por los puntos (puntos medios + curvas cuadráticas) */
      var ys = line.y, by = line.baseY;
      ctx.beginPath();
      ctx.moveTo(-STEP, by + ys[0]);
      for (var j = 1; j < ys.length - 1; j++) {
        var x = j * STEP - STEP, nx = x + STEP;
        ctx.quadraticCurveTo(x, by + ys[j], (x + nx) / 2, by + (ys[j] + ys[j + 1]) / 2);
      }
      ctx.stroke();
    }

    function frame() {
      raf = 0;
      if (!running) return;
      t += 0.016;
      pointer.power *= 0.96;
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = "round";
      for (var i = 0; i < lines.length; i++) {
        update(lines[i]);
        draw(lines[i], i);
      }
      raf = window.requestAnimationFrame(frame);
    }

    function start() {
      if (running || !visible || document.hidden) return;
      running = true;
      raf = window.requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    }

    /* Puntero ------------------------------------------------------------- */
    function move(e) {
      var r = canvas.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      if (pointer.active) {
        var dist = Math.sqrt((x - pointer.x) * (x - pointer.x) + (y - pointer.y) * (y - pointer.y));
        pointer.power = Math.min(1, pointer.power + dist / 260);
      }
      pointer.x = x; pointer.y = y; pointer.active = true;
    }
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerdown", function (e) { move(e); pointer.power = 1; });
    hero.addEventListener("pointerleave", function () { pointer.active = false; });

    /* Pausas para no gastar batería ---------------------------------------- */
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }).observe(hero);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });
    window.addEventListener("resize", C.utils.debounce(build, 200));

    build();
    start();
  };
})(window, document, window.CICLON);
