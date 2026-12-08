/* =========================================================
   navigation.js — Menú móvil, sección activa y progreso
   ========================================================= */
(function () {
  var App = window.App = window.App || {};

  App.initNavigation = function () {
    var links = document.getElementById('navLinks');
    var menuBtn = document.getElementById('menuBtn');
    var ind = document.getElementById('navInd');
    var bar = document.getElementById('scrollBar');
    var anchors = Array.prototype.slice.call(links.querySelectorAll('a'));

    /* Menú móvil */
    function setMenu(open) {
      links.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open);
      menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      document.body.classList.toggle('menu-open', open);
    }
    menuBtn.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
    anchors.forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1024) setMenu(false); moveInd(); });

    /* Indicador deslizante bajo el enlace activo */
    function moveInd() {
      var a = links.querySelector('a.active');
      if (!a || !ind) return;
      ind.style.left = a.offsetLeft + 'px';
      ind.style.width = a.offsetWidth + 'px';
    }
    function setActive(id) {
      anchors.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
      moveInd();
    }

    /* Sección activa según el scroll */
    var sections = anchors.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY + window.innerHeight * 0.35;
        var current = sections[0];
        sections.forEach(function (s) { if (s.offsetTop <= y) current = s; });
        if ((window.innerHeight + window.scrollY) >= document.body.scrollHeight - 4) current = sections[sections.length - 1];
        setActive(current.id);
        var h = document.documentElement.scrollHeight - window.innerHeight;
        if (bar) bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInd);
  };
})();
