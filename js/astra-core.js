/* =========================================================
   astra-core.js — Partículas ambientales del fondo (Canvas 2D)
   NOTA v3: el núcleo 2D de este archivo YA NO SE USA. El núcleo
   real ahora es el motor original de A.S.T.R.A (js/astra/).
   Se conserva aquí solo como referencia; AstraAmbient sí se usa.
   Anillos concéntricos, órbitas, partículas y reacción al cursor.
   También dibuja las partículas ambientales del fondo.
   ========================================================= */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Equipos modestos: menos partículas
  var lite = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || window.innerWidth < 680;
  if (lite) document.documentElement.classList.add('lite');

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#FF003C';
  }
  function hexToRgb(hex) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgba(rgb, a) { return 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + a + ')'; }

  /* ---------- Clase del núcleo ---------- */
  function AstraCore(canvas, opts) {
    this.c = canvas;
    this.ctx = canvas.getContext('2d');
    this.o = opts || {};
    this.mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    this.t = 0;
    this.intro = 0;               // 0 → 1 animación de entrada
    this.running = false;
    this.visible = true;
    this.readColors();
    this.makeParticles();
    this.resize();

    var self = this;
    window.addEventListener('resize', function () { self.resize(); });
    document.addEventListener('themechange', function () { self.readColors(); if (!self.running) self.draw(); });

    if (this.o.interactive) {
      window.addEventListener('pointermove', function (e) {
        var r = self.c.getBoundingClientRect();
        self.mouse.tx = ((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 2;
        self.mouse.ty = ((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * 2;
      }, { passive: true });
    }
    // Pausa cuando no se ve (ahorra batería)
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        self.visible = en[0].isIntersecting;
        if (self.visible) self.start();
      }).observe(canvas);
    }
  }

  AstraCore.prototype.readColors = function () {
    this.A = hexToRgb(cssVar('--core-a'));
    this.B = hexToRgb(cssVar('--core-b'));
    this.C = hexToRgb(cssVar('--core-c'));
  };

  AstraCore.prototype.makeParticles = function () {
    var n = this.o.particles || (lite ? 40 : 90);
    this.p = [];
    for (var i = 0; i < n; i++) {
      this.p.push({
        a: Math.random() * Math.PI * 2,
        r: 0.32 + Math.random() * 0.62,       // radio relativo
        s: (0.0015 + Math.random() * 0.004) * (Math.random() < .5 ? -1 : 1),
        z: Math.random(),                      // tamaño / brillo
        w: Math.random() * Math.PI * 2
      });
    }
  };

  AstraCore.prototype.resize = function () {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var r = this.c.getBoundingClientRect();
    this.w = r.width; this.h = r.height;
    this.c.width = Math.max(1, Math.round(r.width * dpr));
    this.c.height = Math.max(1, Math.round(r.height * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!this.running) this.draw();
  };

  AstraCore.prototype.start = function () {
    if (this.running || reduced) { if (reduced) { this.intro = 1; this.draw(); } return; }
    this.running = true;
    var self = this, last = performance.now();
    function loop(now) {
      if (!self.visible) { self.running = false; return; }
      var dt = Math.max(0, Math.min(50, now - last)); last = now;
      self.t += dt * 0.001;
      self.intro = Math.min(1, self.intro + dt * 0.0007);
      self.draw();
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  };

  AstraCore.prototype.draw = function () {
    var ctx = this.ctx, w = this.w, h = this.h;
    if (!w || !h) return;
    var A = this.A, B = this.B, C = this.C, t = this.t;
    var k = reduced ? 1 : Math.max(0, Math.min(1, this.intro));
    var ease = 1 - Math.pow(1 - k, 3);
    var m = this.mouse;
    m.x += (m.tx - m.x) * 0.05; m.y += (m.ty - m.y) * 0.05;
    var cx = w / 2 + m.x * 14, cy = h / 2 + m.y * 14;
    var R = Math.min(w, h) * 0.42;

    ctx.clearRect(0, 0, w, h);

    // Halo de luz
    var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.2);
    g.addColorStop(0, rgba(A, .28 * ease)); g.addColorStop(.45, rgba(C, .12 * ease)); g.addColorStop(1, rgba(A, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.2, 0, Math.PI * 2); ctx.fill();

    ctx.lineCap = 'round';

    // Anillo exterior con marcas (tipo reloj HUD)
    var ticks = 72;
    for (var i = 0; i < ticks; i++) {
      var an = i / ticks * Math.PI * 2 + t * 0.05;
      var long = i % 6 === 0;
      var r1 = R * 0.98 * ease, r2 = R * (long ? 0.92 : 0.95) * ease;
      ctx.strokeStyle = rgba(long ? A : B, long ? .75 : .18);
      ctx.lineWidth = long ? 1.6 : 1;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * r1, cy + Math.sin(an) * r1); ctx.lineTo(cx + Math.cos(an) * r2, cy + Math.sin(an) * r2); ctx.stroke();
    }

    // Anillos con segmentos que giran en sentidos opuestos
    var rings = [
      { r: .84, w: 2, segs: [[0, 1.1], [1.5, 2.6], [3.4, 4.0], [4.6, 5.9]], sp: .22, col: A, a: .9 },
      { r: .74, w: 1, segs: [[0, 6.28]], sp: 0, col: B, a: .14, dash: [2, 6] },
      { r: .66, w: 3, segs: [[0.3, 1.9], [3.4, 5.1]], sp: -.35, col: A, a: .7 },
      { r: .56, w: 1.2, segs: [[0, 2.2], [2.6, 3.3], [4.1, 6.0]], sp: .5, col: B, a: .45 },
      { r: .45, w: 6, segs: [[0, .5], [1.6, 2.0], [3.2, 3.9], [4.8, 5.2]], sp: -.6, col: C, a: .85 }
    ];
    rings.forEach(function (rg) {
      ctx.lineWidth = rg.w;
      ctx.strokeStyle = rgba(rg.col, rg.a * ease);
      ctx.setLineDash(rg.dash || []);
      var rot = t * rg.sp;
      rg.segs.forEach(function (s) {
        ctx.beginPath(); ctx.arc(cx, cy, R * rg.r * ease, s[0] + rot, s[1] + rot); ctx.stroke();
      });
    });
    ctx.setLineDash([]);

    // Líneas geométricas (triángulo giratorio y cruz)
    ctx.strokeStyle = rgba(B, .16 * ease); ctx.lineWidth = 1;
    ctx.beginPath();
    for (var k = 0; k < 3; k++) {
      var ta = t * .12 + k * Math.PI * 2 / 3 - Math.PI / 2;
      var px = cx + Math.cos(ta) * R * .66 * ease, py = cy + Math.sin(ta) * R * .66 * ease;
      k === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.stroke();
    ctx.strokeStyle = rgba(A, .25 * ease);
    ctx.beginPath(); ctx.moveTo(cx - R * 1.05, cy); ctx.lineTo(cx - R * .5, cy); ctx.moveTo(cx + R * .5, cy); ctx.lineTo(cx + R * 1.05, cy); ctx.stroke();

    // Satélites en órbita
    for (var o = 0; o < 3; o++) {
      var oa = t * (.5 + o * .18) + o * 2.1;
      var orr = R * (.84 - o * .18) * ease;
      var ox = cx + Math.cos(oa) * orr, oy = cy + Math.sin(oa) * orr;
      ctx.fillStyle = rgba(o === 1 ? B : A, .95);
      ctx.shadowColor = rgba(A, .9); ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(ox, oy, 3.4 - o * .6, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Partículas energéticas
    var p = this.p;
    for (var j = 0; j < p.length; j++) {
      var q = p[j];
      q.a += reduced ? 0 : q.s;
      var rr = R * q.r * ease * (1 + Math.sin(t * 1.4 + q.w) * .03);
      var x = cx + Math.cos(q.a) * rr, y = cy + Math.sin(q.a) * rr * .92;
      ctx.fillStyle = rgba(q.z > .7 ? B : A, .25 + q.z * .6);
      ctx.fillRect(x, y, 1 + q.z * 1.6, 1 + q.z * 1.6);
    }

    // Núcleo central que "respira"
    var pulse = 1 + Math.sin(t * 2.2) * .06;
    var cr = R * .22 * ease * pulse;
    var cg = ctx.createRadialGradient(cx - cr * .3, cy - cr * .3, cr * .1, cx, cy, cr);
    cg.addColorStop(0, rgba(B, .95)); cg.addColorStop(.35, rgba(A, .95)); cg.addColorStop(1, rgba(C, .9));
    ctx.shadowColor = rgba(A, .8); ctx.shadowBlur = 40 * ease;
    ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = rgba(B, .5); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, cr * 1.35, 0, Math.PI * 2); ctx.stroke();
  };

  window.AstraCore = AstraCore;

  /* ---------- Partículas ambientales del fondo ---------- */
  function Ambient(canvas) {
    var ctx = canvas.getContext('2d'), pts = [], w, h, col;
    var n = lite ? 22 : 48;
    function read() { col = hexToRgb(cssVar('--core-a')); }
    function size() {
      var d = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * d; canvas.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    read(); size();
    for (var i = 0; i < n; i++) pts.push({ x: Math.random() * w, y: Math.random() * h, v: .1 + Math.random() * .35, s: Math.random() * 1.6 + .4, a: Math.random() * .4 + .1 });
    window.addEventListener('resize', size);
    document.addEventListener('themechange', read);
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.y -= p.v; if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
        ctx.fillStyle = rgba(col, p.a);
        ctx.fillRect(p.x, p.y, p.s, p.s);
      }
      if (!document.hidden) requestAnimationFrame(frame); else setTimeout(function () { requestAnimationFrame(frame); }, 500);
    }
    if (reduced) { frame = function () {}; } else requestAnimationFrame(frame);
  }
  window.AstraAmbient = Ambient;
})();
