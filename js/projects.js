/* =========================================================
   projects.js — Habilidades, proyectos, filtros y modal
   ========================================================= */
(function () {
  var D = window.PORTFOLIO;
  var App = window.App = window.App || {};

  /* ---------- Utilidades ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  App.esc = esc;

  var TYPE_LABEL = { personal: 'Proyecto personal', academico: 'Proyecto académico', equipo: 'Proyecto en equipo' };
  var AREA_LABEL = { web: 'Web', ia: 'Inteligencia artificial', infra: 'Infraestructura', sec: 'Seguridad', db: 'Datos', juegos: 'Videojuegos', '3d': '3D' };

  /* ---------- Ilustraciones conceptuales (SVG) ----------
     No son capturas: son dibujos que representan cada proyecto. */
  function art(kind) {
    var R = 'var(--red)', W = 'var(--text)', M = 'var(--muted)', L = 'var(--line)';
    var grid = '<defs><pattern id="g-' + kind + '" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="' + L + '" stroke-width="1"/></pattern>' +
      '<radialGradient id="r-' + kind + '"><stop offset="0" stop-color="#FF003C" stop-opacity=".35"/><stop offset="1" stop-color="#FF003C" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="400" height="212" fill="url(#g-' + kind + ')"/><circle cx="200" cy="106" r="120" fill="url(#r-' + kind + ')"/>';
    var s = '';
    switch (kind) {
      case 'orb':
        s = '<g fill="none" stroke-linecap="round"><circle cx="200" cy="106" r="74" stroke="' + M + '" stroke-dasharray="2 6"/>' +
          '<circle cx="200" cy="106" r="60" stroke="' + R + '" stroke-width="2.5" stroke-dasharray="70 30" class="draw"/>' +
          '<circle cx="200" cy="106" r="42" stroke="' + W + '" stroke-opacity=".5"/><circle cx="200" cy="106" r="20" fill="' + R + '"/></g>';
        break;
      case 'tank':
        s = '<g fill="none" stroke="' + W + '" stroke-width="2" stroke-linejoin="round"><rect x="120" y="112" width="150" height="34" rx="12"/>' +
          '<path d="M150 112l12-26h66l12 26" /><rect x="178" y="80" width="44" height="22" rx="4" fill="' + R + '" stroke="none"/>' +
          '<path d="M222 90h88" stroke="' + R + '" stroke-width="4"/><circle cx="140" cy="129" r="7"/><circle cx="170" cy="129" r="7"/><circle cx="200" cy="129" r="7"/><circle cx="230" cy="129" r="7"/><circle cx="252" cy="129" r="7"/></g>' +
          '<g fill="' + R + '"><circle cx="330" cy="90" r="3"/><circle cx="346" cy="90" r="2"/><circle cx="358" cy="90" r="1.5"/></g>' +
          '<text x="40" y="70" fill="' + M + '" font-family="IBM Plex Mono,monospace" font-size="11" letter-spacing="2">P1 · P2 · SALA 01</text>';
        break;
      case 'books':
        s = '<g stroke="' + W + '" stroke-width="2" fill="none"><rect x="120" y="60" width="26" height="100"/><rect x="150" y="50" width="30" height="110" fill="' + R + '" stroke="none"/>' +
          '<rect x="184" y="70" width="22" height="90"/><path d="M214 160l18-96 26 5-18 96z"/><path d="M110 164h170"/></g>' +
          '<g stroke="' + R + '" stroke-width="2" fill="none"><path d="M296 150v-30m14 30v-50m14 50v-20m14 20v-64"/></g>';
        break;
      case 'console':
        s = '<g fill="none" stroke="' + W + '" stroke-width="2">' +
          '<rect x="70" y="70" width="58" height="76" rx="3" opacity=".45"/><rect x="138" y="58" width="72" height="96" rx="3" stroke="' + R + '" stroke-width="3"/><rect x="220" y="70" width="58" height="76" rx="3" opacity=".45"/><rect x="288" y="80" width="46" height="60" rx="3" opacity=".25"/></g>' +
          '<text x="174" y="113" text-anchor="middle" fill="' + R + '" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="28">A</text>' +
          '<text x="200" y="184" text-anchor="middle" fill="' + M + '" font-family="IBM Plex Mono,monospace" font-size="11" letter-spacing="3">A B C D E F G</text>';
        break;
      case 'moto':
        s = '<g fill="none" stroke="' + W + '" stroke-width="2.2" stroke-linecap="round"><circle cx="140" cy="132" r="30"/><circle cx="270" cy="132" r="30"/>' +
          '<path d="M140 132l40-46h46l44 46M180 86l-10-18h-16M226 86l24-10" /></g>' +
          '<path d="M176 96h52l-10 26h-40z" fill="' + R + '"/><g stroke="' + R + '" stroke-width="1.5" opacity=".7"><path d="M40 70h70M30 96h60M50 122h40"/></g>';
        break;
      case 'wave':
        s = '<g fill="none" stroke-width="2.5" stroke-linecap="round"><path class="draw" d="M40 106c20 0 20-40 40-40s20 80 40 80 20-60 40-60 20 40 40 40 20-70 40-70 20 90 40 90 20-50 40-50 20 20 40 20" stroke="' + R + '"/>' +
          '<path d="M40 106h320" stroke="' + M + '" stroke-dasharray="3 6"/></g>';
        break;
      case 'server':
        s = '<g fill="none" stroke="' + W + '" stroke-width="2">' + [50, 88, 126].map(function (y, i) {
          return '<rect x="130" y="' + y + '" width="140" height="30" rx="2"/><circle cx="150" cy="' + (y + 15) + '" r="4" fill="' + (i === 0 ? '#FF003C' : 'none') + '" stroke="' + R + '"/><path d="M200 ' + (y + 15) + 'h54" stroke="' + M + '"/>';
        }).join('') + '<path d="M270 103h50v-40h30M270 141h50v30h30" stroke="' + R + '"/><rect x="350" y="52" width="22" height="22" stroke="' + R + '"/><rect x="350" y="160" width="22" height="22" stroke="' + R + '"/></g>';
        break;
      case 'radar':
        s = '<g fill="none" stroke="' + M + '"><circle cx="200" cy="106" r="80"/><circle cx="200" cy="106" r="54"/><circle cx="200" cy="106" r="28"/><path d="M120 106h160M200 26v160"/></g>' +
          '<path d="M200 106L268 64A80 80 0 0 1 280 106z" fill="' + R + '" opacity=".35"/><path d="M200 106L268 64" stroke="' + R + '" stroke-width="2"/>' +
          '<g fill="' + R + '"><circle cx="242" cy="86" r="4"/><circle cx="168" cy="140" r="3"/><circle cx="228" cy="150" r="3"/></g>';
        break;
      case 'flow':
        s = '<g fill="none" stroke="' + W + '" stroke-width="2"><rect x="40" y="88" width="70" height="36" rx="2"/><path d="M110 106h40"/>' +
          '<path d="M150 106l24-24 24 24-24 24z" stroke="' + R + '" stroke-width="2.5"/><path d="M198 106h30M228 106V58h40M228 106h40M228 106v48h40" stroke="' + R + '"/>' +
          '<rect x="268" y="42" width="90" height="30" rx="2"/><rect x="268" y="91" width="90" height="30" rx="2"/><rect x="268" y="140" width="90" height="30" rx="2"/></g>' +
          '<g fill="' + M + '" font-family="IBM Plex Mono,monospace" font-size="10"><text x="75" y="110" text-anchor="middle">SRC</text><text x="313" y="61" text-anchor="middle">SQL SERVER</text><text x="313" y="110" text-anchor="middle">MYSQL</text><text x="313" y="159" text-anchor="middle">EXCEL</text></g>';
        break;
    }
    return '<svg viewBox="0 0 400 212" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración conceptual">' + grid + s + '</svg>';
  }
  App.art = art;

  /* ---------- Habilidades ---------- */
  function renderSkills() {
    var grid = document.getElementById('skillGrid');
    var bar = document.getElementById('skillFilters');
    if (!grid || !bar) return;
    var cats = [{ id: 'all', label: 'Todas' }].concat(D.skillCategories.filter(function (c) {
      return D.skills.some(function (s) { return s.cat === c.id; });
    }));
    var catName = {}; D.skillCategories.forEach(function (c) { catName[c.id] = c.label; });

    bar.innerHTML = cats.map(function (c, i) {
      var n = c.id === 'all' ? D.skills.length : D.skills.filter(function (s) { return s.cat === c.id; }).length;
      return '<button type="button" class="filter" data-f="' + c.id + '" aria-pressed="' + (i === 0) + '">' + esc(c.label) + '<span class="count">' + n + '</span></button>';
    }).join('');

    function draw(f) {
      var list = D.skills.filter(function (s) { return f === 'all' || s.cat === f; });
      grid.innerHTML = list.map(function (s) {
        return '<article class="skill">' +
          '<div class="skill-top"><span class="hex" aria-hidden="true">' + esc(s.tag) + '</span>' +
          '<div><h3>' + esc(s.name) + '</h3><span class="cat">' + esc(catName[s.cat]) + '</span></div></div>' +
          '<p>' + esc(s.desc) + '</p>' +
          (s.level ? '<span class="lvl">Nivel: ' + esc(s.level) + '</span>' : '') +
          (s.used && s.used.length ? '<div class="used" aria-label="Usado en">' + s.used.map(function (u) { return '<span>' + esc(u) + '</span>'; }).join('') + '</div>' : '') +
          '</article>';
      }).join('');
    }
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('.filter'); if (!b) return;
      bar.querySelectorAll('.filter').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      draw(b.dataset.f);
    });
    draw('all');
  }

  /* ---------- Proyectos ---------- */
  function statusClass(st) { return /publicado|concluid/i.test(st) ? 'status done' : 'status'; }

  function cardHTML(p) {
    var visual = p.image
      ? '<img src="' + esc(p.image) + '" alt="Captura de ' + esc(p.name) + '" loading="lazy">'
      : art(p.art);
    return '<article class="proj">' +
      '<div class="proj-art">' + visual + '<span class="proj-type">' + esc(TYPE_LABEL[p.type] || p.type) + '</span>' + (p.video ? '<span class="proj-video mono"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>VIDEO</span>' : '') + '</div>' +
      '<div class="proj-body">' +
      '<div class="proj-head"><h3>' + esc(p.name) + '</h3><span class="year">' + esc(p.year) + '</span></div>' +
      '<div class="sub">' + esc(p.subtitle) + '</div>' +
      '<p>' + esc(p.summary) + '</p>' +
      '<div class="tags">' + p.stack.slice(0, 4).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + (p.stack.length > 4 ? '<span>+' + (p.stack.length - 4) + '</span>' : '') + '</div>' +
      '<div class="proj-links">' +
        (p.link ? '<a href="' + esc(p.link) + '" target="_blank" rel="noopener">Demo ↗</a>' : '') +
        (p.repo ? '<a href="' + esc(p.repo) + '" target="_blank" rel="noopener">GitHub ↗</a>' : '<span>Código privado</span>') +
      '</div>' +
      '<div class="proj-foot"><span class="' + statusClass(p.status) + '">' + esc(p.status) + '</span>' +
      '<span class="more">Ver detalles <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m0 0-6-6m6 6-6 6"/></svg></span></div>' +
      '</div>' +
      '<button type="button" class="proj-open" data-id="' + esc(p.id) + '" aria-label="Ver detalles de ' + esc(p.name) + '"></button>' +
      '</article>';
  }

  function renderFeatured() {
    var box = document.getElementById('featured');
    var p = D.projects.filter(function (x) { return x.featured; })[0];
    if (!box || !p) return;
    box.innerHTML = '<article class="panel featured reveal">' +
      '<div class="featured-art">' +
        '<div class="orb-stage" id="featuredOrb" role="img" aria-label="Núcleo de A.S.T.R.A en tiempo real">' + App.orbeRespaldo + '</div>' +
        '<div class="orb-ctrl" id="orbCtrl" role="group" aria-label="Demostración de los estados de A.S.T.R.A">' +
          '<div class="orb-ctrl-top"><span class="mono">ESTADO</span><b data-orb="estado">En espera</b><span class="mono orb-paso" data-orb="paso">MANUAL</span></div>' +
          '<div class="orb-states"></div>' +
          '<div class="orb-actions">' +
            '<button type="button" class="btn btn-sm btn-primary" data-orb="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg><span>Demostración</span></button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-orb="pausa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg><span>Pausar</span></button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-orb="reset"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v5h5"/></svg><span>Reiniciar</span></button>' +
            '<button type="button" class="btn btn-sm btn-link" data-orb="normal"><span>Volver a En espera</span></button>' +
          '</div>' +
          '<p class="orb-note mono">Demostración visual del proyecto A.S.T.R.A. No se conecta a mi servidor, a Telegram ni a ningún modelo de IA.</p>' +
        '</div>' +
      '</div>' +
      '<div class="featured-body">' +
      '<span class="featured-kicker">PROYECTO DESTACADO · ' + esc((TYPE_LABEL[p.type] || '').toUpperCase()) + '</span>' +
      '<h3>' + esc(p.name) + '</h3>' +
      '<span class="' + statusClass(p.status) + '">' + esc(p.status) + ' · ' + esc(p.year) + '</span>' +
      '<p class="lead">' + esc(p.summary) + '</p>' +
      '<ul class="bullets">' + p.features.slice(0, 3).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
      '<div class="tags">' + p.stack.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<div><button type="button" class="btn btn-primary" data-id="' + esc(p.id) + '"><span>Ver proyecto completo</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m0 0-6-6m6 6-6 6"/></svg></button></div>' +
      (p.note ? '<p class="m-note">// ' + esc(p.note) + ' El núcleo usa el mismo motor gráfico que la app original.</p>' : '') +
      '</div></article>';
    App.montarOrbe(document.getElementById('featuredOrb'), { estado: 'standby' }, function (orbe) {
      App.panelOrbe(document.getElementById('orbCtrl'), orbe);
    });
  }

  function renderProjects() {
    var grid = document.getElementById('projGrid');
    var bar = document.getElementById('projFilters');
    if (!grid || !bar) return;
    var list = D.projects.filter(function (p) { return !p.featured; });

    // Filtros: por tipo y por área (solo los que existen)
    var filters = [{ id: 'all', label: 'Todos' }];
    ['personal', 'academico', 'equipo'].forEach(function (t) {
      if (list.some(function (p) { return p.type === t; })) filters.push({ id: 't:' + t, label: TYPE_LABEL[t].replace('Proyecto ', '').replace(/^\w/, function (c) { return c.toUpperCase(); }) });
    });
    Object.keys(AREA_LABEL).forEach(function (a) {
      if (list.some(function (p) { return p.area.indexOf(a) > -1; })) filters.push({ id: 'a:' + a, label: AREA_LABEL[a] });
    });
    function match(p, f) {
      if (f === 'all') return true;
      var k = f.split(':');
      return k[0] === 't' ? p.type === k[1] : p.area.indexOf(k[1]) > -1;
    }
    bar.innerHTML = filters.map(function (f, i) {
      var n = list.filter(function (p) { return match(p, f.id); }).length;
      return '<button type="button" class="filter" data-f="' + f.id + '" aria-pressed="' + (i === 0) + '">' + esc(f.label) + '<span class="count">' + n + '</span></button>';
    }).join('');

    function draw(f) {
      grid.innerHTML = list.filter(function (p) { return match(p, f); }).map(cardHTML).join('');
    }
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('.filter'); if (!b) return;
      bar.querySelectorAll('.filter').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      draw(b.dataset.f);
    });
    draw('all');
  }

  /* ---------- Modal ---------- */
  var modal, body, lastFocus;
  function openProject(id) {
    var p = D.projects.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    lastFocus = document.activeElement;
    liberarOrbeModal();
    var enVivo = p.art === 'orb';
    var visual = p.video
      ? '<video class="m-video"' + (p.image ? ' poster="' + esc(p.image) + '"' : '') + ' controls muted loop playsinline autoplay preload="metadata" aria-label="Video del recorrido de ' + esc(p.name) + '">' +
          '<source src="' + esc(p.video.replace(/\.mp4$/, '.webm')) + '" type="video/webm">' +
          '<source src="' + esc(p.video) + '" type="video/mp4"></video>'
      : p.image ? '<img src="' + esc(p.image) + '" alt="Captura de ' + esc(p.name) + '">'
      : enVivo ? '<div class="orb-stage" id="modalOrb" role="img" aria-label="Núcleo de A.S.T.R.A en tiempo real">' + App.orbeRespaldo + '<span class="orb-tag mono" id="modalOrbTag">DEMO VISUAL</span></div>'
      : art(p.art);
    var links = '';
    if (p.link) links += '<a class="btn btn-primary" href="' + esc(p.link) + '" target="_blank" rel="noopener"><span>Ver proyecto en línea</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg></a>';
    if (p.repo) links += '<a class="btn btn-ghost" href="' + esc(p.repo) + '" target="_blank" rel="noopener"><span>Código en GitHub</span></a>';
    else links += '<span class="m-privado mono">Código: repositorio privado o académico</span>';

    body.innerHTML =
      '<div class="m-art' + (enVivo ? ' m-art-orb' : '') + (p.video ? ' m-art-video' : '') + '">' + visual + '</div>' +
      '<div class="m-body">' +
      '<div class="m-meta"><span class="featured-kicker">' + esc((TYPE_LABEL[p.type] || '').toUpperCase()) + '</span>' +
      '<span class="' + statusClass(p.status) + '">' + esc(p.status) + '</span><span class="mono muted" style="font-size:12px">' + esc(p.year) + '</span></div>' +
      '<h3 id="mTitle">' + esc(p.name) + '</h3><p class="m-sub">' + esc(p.subtitle) + '</p>' +
      '<p>' + esc(p.summary) + '</p>' +
      '<div class="m-grid">' +
      '<div class="m-block m-box"><h4>Problema</h4><p>' + esc(p.problem) + '</p></div>' +
      '<div class="m-block m-box"><h4>Mi participación</h4><p>' + esc(p.role) + '</p></div>' +
      '</div>' +
      '<div class="m-block"><h4>Funcionalidades</h4><ul class="bullets">' + p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="m-block" style="margin-top:18px"><h4>Resultados</h4><ul class="bullets">' + p.results.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div>' +
      (p.arquitectura ? '<div class="m-block" style="margin-top:18px"><h4>Arquitectura del sistema</h4><ol class="m-arq">' + p.arquitectura.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ol></div>' : '') +
      (p.retos ? '<div class="m-block" style="margin-top:18px"><h4>Retos técnicos superados</h4><div class="m-retos">' + p.retos.map(function (r) { return '<div class="m-box"><b>Reto:</b> ' + esc(r.reto) + '<br><b>Solución:</b> ' + esc(r.solucion) + '</div>'; }).join('') + '</div></div>' : '') +
      (p.metricas ? '<div class="m-block" style="margin-top:18px"><h4>Métricas y resultados</h4><div class="m-metricas">' + p.metricas.map(function (m) { return '<span>' + esc(m) + '</span>'; }).join('') + '</div></div>' : '') +
      '<div class="m-block" style="margin-top:18px"><h4>Tecnologías</h4><div class="tags">' + p.stack.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div></div>' +
      (links ? '<div class="m-links">' + links + '</div>' : '') +
      (p.video ? '<p class="m-note">* Video: recorrido grabado del sitio publicado (' + esc(p.link || '') + ').</p>' : p.image ? '' : enVivo ? '<p class="m-note">* El núcleo se dibuja en tiempo real con el mismo motor gráfico de la app; recorre sus estados como demostración visual.</p>' : '<p class="m-note">* La imagen es una ilustración conceptual, no una captura del sistema.</p>') +
      '</div>';

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var box = modal.querySelector('.modal-box');
    box.scrollTop = 0;
    box.focus();
    if (enVivo) {
      // Núcleo en vivo dentro de la ventana: recorre la demostración y se libera al cerrar
      App.montarOrbe(document.getElementById('modalOrb'), { estado: 'standby' }, function (orbe) {
        if (!orbe) return;
        var tag = document.getElementById('modalOrbTag');
        modalDemo = new window.AstraOrb.Demo(orbe, { onChange: function (i) { if (tag) tag.textContent = 'DEMO VISUAL · ' + window.AstraOrb.NOMBRE[i.estado].toUpperCase(); } });
        modalOrbe = orbe;
        modalDemo.play();
      });
    }
    if (history.replaceState) history.replaceState(null, '', '#proyecto-' + p.id);
  }
  var modalOrbe = null, modalDemo = null;
  function liberarOrbeModal() {
    if (modalDemo) modalDemo.destroy();
    if (modalOrbe) modalOrbe.destroy(); // libera la memoria gráfica
    modalDemo = modalOrbe = null;
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    liberarOrbeModal();
    var vid = modal.querySelector('video'); if (vid) vid.pause();
    modal.hidden = true;
    document.body.style.overflow = '';
    if (history.replaceState) history.replaceState(null, '', '#proyectos');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function initModal() {
    modal = document.getElementById('projModal');
    body = document.getElementById('modalBody');
    if (!modal) return;
    document.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-id]');
      if (opener && !modal.contains(opener)) { openProject(opener.dataset.id); return; }
      if (e.target.closest('[data-close]')) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'Escape') closeModal();
      // Mantiene el foco dentro del modal
      if (e.key === 'Tab') {
        var f = modal.querySelectorAll('a[href], button:not([disabled])');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    // Enlace directo: tusitio.com/#proyecto-tanks abre ese proyecto
    var m = location.hash.match(/^#proyecto-(.+)$/);
    if (m) setTimeout(function () { document.getElementById('proyectos').scrollIntoView(); openProject(m[1]); }, 300);
  }

  App.initProjects = function () {
    renderSkills();
    renderFeatured();
    renderProjects();
    initModal();
  };
})();
