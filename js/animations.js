/* =========================================================
   animations.js — Arranque, aparición al scroll y timeline
   ========================================================= */
(function () {
  var App = window.App = window.App || {};
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Arranque A.S.T.R.A ----------
     Dura ~1.6 s, solo la primera vez por sesión, y se puede omitir. */
  App.boot = function (onDone) {
    var boot = document.getElementById('boot');
    var log = document.getElementById('bootLog');
    var seen = false;
    try { seen = sessionStorage.getItem('astra-boot') === '1'; } catch (e) {}
    var finished = false;
    function finish() {
      if (finished) return; finished = true;
      boot.classList.add('done');
      try { sessionStorage.setItem('astra-boot', '1'); } catch (e) {}
      setTimeout(function () { boot.remove(); }, 600);
      onDone();
    }
    if (!boot || seen || reduced) { if (boot) boot.remove(); onDone(); return; }

    var lines = [
      '&gt; Iniciando <b>A.S.T.R.A</b> portfolio system…',
      '&gt; Cargando perfil profesional ........ OK',
      '&gt; Proyectos y habilidades ............ OK',
      '&gt; <b>PROFILE ONLINE</b>'
    ];
    var i = 0;
    (function next() {
      if (finished) return;
      if (i < lines.length) { log.innerHTML += lines[i++] + '<br>'; setTimeout(next, 330); }
      else setTimeout(finish, 280);
    })();
    document.getElementById('bootSkip').addEventListener('click', finish);
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape' || e.key === 'Enter') { finish(); document.removeEventListener('keydown', k); } });
    setTimeout(finish, 3000); // seguro: nunca bloquea más de 3 s
  };

  /* ---------- Aparición progresiva ---------- */
  App.initReveal = function () {
    var els = document.querySelectorAll('.reveal');
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el, n) {
      // Escalonado ligero en elementos hermanos
      var sib = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty('--d', Math.min(sib, 5) * 0.07 + 's');
      io.observe(el);
    });
  };

  /* ---------- Línea del tiempo: se "enciende" al bajar ---------- */
  App.initTimeline = function () {
    var tl = document.getElementById('timeline');
    if (!tl) return;
    var items = tl.querySelectorAll('.tl');
    function update() {
      var r = tl.getBoundingClientRect();
      var mid = window.innerHeight * 0.6;
      var pct = Math.max(0, Math.min(1, (mid - r.top) / r.height));
      tl.style.setProperty('--tl-fill', (pct * 100).toFixed(1) + '%');
      items.forEach(function (it) {
        var ir = it.getBoundingClientRect();
        it.classList.toggle('lit', ir.top + 24 < mid);
      });
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  };

  /* ---------- Inclinación sutil en tarjetas (solo con mouse) ---------- */
  App.initTilt = function () {
    if (reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.addEventListener('pointermove', function (e) {
      var card = e.target.closest && e.target.closest('.proj, .skill, .value');
      if (!card) return;
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = 'perspective(900px) rotateX(' + (-y * 3).toFixed(2) + 'deg) rotateY(' + (x * 4).toFixed(2) + 'deg) translateY(-4px)';
    }, { passive: true });
    document.addEventListener('pointerout', function (e) {
      var card = e.target.closest && e.target.closest('.proj, .skill, .value');
      if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
    });
  };
})();
