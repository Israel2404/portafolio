/* =========================================================
   main.js — Pinta tus datos (data/portfolio.js) en la página
   e inicia todos los módulos.
   ========================================================= */
(function () {
  document.documentElement.classList.add('js');
  var D = window.PORTFOLIO;
  var App = window.App || {};
  var esc = App.esc;

  if (!D) { console.warn('No se encontró data/portfolio.js'); return; }

  function $(id) { return document.getElementById(id); }
  function list(arr, fn) { return (arr || []).map(fn).join(''); }

  // Iconos de línea reutilizables
  var ICON = {
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m4 7 8 6 8-6"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>',
    web: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    cert: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="5"/><path d="m8.5 13-1.5 8 5-3 5 3-1.5-8"/></svg>',
    brief: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="1.5"/><path d="M9 7V4h6v3M3 12h18"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM4 19V5"/></svg>'
  };
  function host(u) { return u.replace(/^https?:\/\//, '').replace(/\/$/, ''); }

  /* ---------- Hero ---------- */
  function hero() {
    $('heroRole').textContent = D.profile.role;
    $('heroIntro').textContent = D.profile.intro;
    $('heroFocus').innerHTML = list(D.profile.focus, function (f) { return '<li>' + esc(f) + '</li>'; });
    var c = D.contact, s = '';
    if (c.github) s += '<a class="soc" href="' + esc(c.github) + '" target="_blank" rel="noopener">' + ICON.github + 'GitHub</a>';
    if (c.linkedin) s += '<a class="soc" href="' + esc(c.linkedin) + '" target="_blank" rel="noopener">' + ICON.linkedin + 'LinkedIn</a>';
    if (c.email) s += '<a class="soc" href="mailto:' + esc(c.email) + '">' + ICON.mail + 'Correo</a>';
    if (c.website) s += '<a class="soc" href="' + esc(c.website) + '" target="_blank" rel="noopener">' + ICON.web + esc(host(c.website)) + '</a>';
    $('heroSocial').innerHTML = s;
  }

  /* ---------- Sobre mí ---------- */
  function about() {
    var p = D.profile;
    $('aboutText').innerHTML = list(p.about, function (t) { return '<p>' + esc(t) + '</p>'; }) +
      '<div class="goal"><b>// OBJETIVO PROFESIONAL</b>' + esc(p.goal) + '</div>';
    var edu = D.education[0];
    $('quickFacts').innerHTML = '<h3 class="panel-title mono">// Datos rápidos</h3><dl>' +
      '<dt>CARRERA</dt><dd>' + esc(edu.title) + '</dd>' +
      '<dt>ESCUELA</dt><dd>ITESI</dd>' +
      '<dt>SEMESTRE</dt><dd>' + esc(edu.status) + ' · ' + esc(edu.grad) + '</dd>' +
      '<dt>UBICACIÓN</dt><dd>' + esc(p.location) + '</dd>' +
      '<dt>BUSCO</dt><dd>Residencia, prácticas o puesto junior</dd></dl>' +
      '<div class="interests">' + list(p.interests, function (i) { return '<span>' + esc(i) + '</span>'; }) + '</div>';
    $('valueGrid').innerHTML = list(p.value, function (v) {
      return '<div class="value reveal"><h4>' + esc(v.k) + '</h4><p>' + esc(v.v) + '</p></div>';
    });
  }

  /* ---------- Formación ---------- */
  function education() {
    $('eduGrid').innerHTML = list(D.education, function (e) {
      return '<article class="panel edu reveal">' +
        '<div class="edu-top"><span class="panel-title mono" style="margin:0">// ' + esc(e.school) + '</span><span class="edu-period">' + esc(e.period) + '</span></div>' +
        '<h3>' + esc(e.title) + '</h3>' +
        '<div class="edu-badges"><span class="badge">' + esc(e.status) + '</span><span class="badge neutral">' + esc(e.grad) + '</span></div>' +
        '<ul class="bullets">' + list(e.details, function (d) { return '<li>' + esc(d) + '</li>'; }) + '</ul>' +
        (e.subjects && e.subjects.length ? '<div class="subjects"><h4>MATERIAS RELEVANTES</h4><div>' + list(e.subjects, function (s) { return '<span>' + esc(s) + '</span>'; }) + '</div></div>' : '') +
        '</article>';
    });
    $('courseList').innerHTML = list(D.courses, function (c) {
      var meta = [c.org, c.year].filter(Boolean).join(' · ') || 'Curso complementario';
      return '<li>' + ICON.cert + '<div><b>' + esc(c.name) + '</b><small>' + esc(meta) + '</small></div></li>';
    });
  }

  /* ---------- Experiencia ---------- */
  function experience() {
    var icons = [ICON.brief, ICON.star, ICON.book];
    $('expGrid').innerHTML = list(D.experience, function (g, i) {
      return '<div class="panel exp-col reveal"><h3>' + (icons[i] || ICON.brief) + esc(g.group) + '</h3>' +
        list(g.items, function (it) {
          return '<div class="exp-item"><b>' + esc(it.title) + '</b><div class="meta"><span>' + esc(it.sub) + '</span><span>' + esc(it.period) + '</span></div><p>' + esc(it.text) + '</p></div>';
        }) + '</div>';
    });
  }

  /* ---------- Trayectoria ---------- */
  function timeline() {
    var kinds = { formacion: 'Formación', logro: 'Logro', trabajo: 'Trabajo', proyecto: 'Proyecto', meta: 'Meta' };
    var colors = { formacion: 'var(--text)', logro: '#F59E0B', trabajo: 'var(--muted)', proyecto: '#FF003C', meta: '#DC143C' };
    $('tlLegend').innerHTML = Object.keys(kinds).map(function (k) {
      return '<span><i style="background:' + colors[k] + '"></i>' + kinds[k] + '</span>';
    }).join('');
    $('timeline').innerHTML = list(D.timeline, function (t) {
      return '<li class="tl reveal" data-kind="' + esc(t.kind) + '"><span class="tl-node" aria-hidden="true"></span>' +
        '<div class="panel tl-card"><span class="tl-year">' + esc(t.year) + ' · ' + esc((kinds[t.kind] || '').toUpperCase()) + '</span>' +
        '<h3>' + esc(t.title) + '</h3><p>' + esc(t.text) + '</p></div></li>';
    });
  }

  /* ---------- Currículum ---------- */
  function cv() {
    // Rutas de los PDF desde el archivo de datos
    document.querySelectorAll('[data-doc]').forEach(function (a) {
      var path = D.documents[a.dataset.doc];
      if (path) a.setAttribute('href', path);
    });
    // Imprimir: abre el PDF y lanza el diálogo de impresión
    $('printCv').addEventListener('click', function () {
      // En celulares no se puede imprimir desde un iframe: se abre el PDF
      if (window.matchMedia('(pointer: coarse)').matches) { window.open(D.documents.cv, '_blank'); return; }
      var fr = document.createElement('iframe');
      fr.style.cssText = 'position:fixed;width:0;height:0;border:0;right:0;bottom:0';
      fr.src = D.documents.cv;
      fr.onload = function () {
        try { fr.contentWindow.focus(); fr.contentWindow.print(); }
        catch (err) { window.open(D.documents.cv, '_blank'); } // móviles: abre el PDF para imprimir desde el visor
        setTimeout(function () { fr.remove(); }, 60000);
      };
      document.body.appendChild(fr);
    });
  }

  /* ---------- Contacto ---------- */
  function contact() {
    var c = D.contact, h = '';
    if (c.email) h += '<a href="mailto:' + esc(c.email) + '">' + ICON.mail + '<div><small>CORREO</small><span>' + esc(c.email) + '</span></div></a>';
    if (c.github) h += '<a href="' + esc(c.github) + '" target="_blank" rel="noopener">' + ICON.github + '<div><small>GITHUB</small><span>' + esc(host(c.github)) + '</span></div></a>';
    if (c.linkedin) h += '<a href="' + esc(c.linkedin) + '" target="_blank" rel="noopener">' + ICON.linkedin + '<div><small>LINKEDIN</small><span>' + esc(host(c.linkedin)) + '</span></div></a>';
    if (c.website) h += '<a href="' + esc(c.website) + '" target="_blank" rel="noopener">' + ICON.web + '<div><small>SITIO WEB</small><span>' + esc(host(c.website)) + '</span></div></a>';
    if (c.city) h += '<div>' + ICON.pin + '<div><small>UBICACIÓN</small><span>' + esc(c.city) + '</span></div></div>';
    $('contactList').innerHTML = h;

    // Formulario: arma un correo (mailto). No simula envíos.
    var form = $('contactForm'), msg = $('formMsg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var F = form.elements, fields = [F.name, F.subject, F.message], ok = true;
      fields.forEach(function (f) {
        var bad = !f.value.trim();
        f.classList.toggle('invalid', bad);
        f.setAttribute('aria-invalid', bad);
        if (bad) ok = false;
      });
      if (!ok) { msg.className = 'form-msg'; msg.textContent = 'Completa todos los campos.'; return; }
      var subject = '[Portafolio] ' + F.subject.value.trim();
      var body = F.message.value.trim() + '\n\n— ' + F.name.value.trim();
      location.href = 'mailto:' + c.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      msg.className = 'form-msg ok';
      msg.textContent = 'Se abrió tu aplicación de correo con el mensaje listo para enviar. Si no se abrió, escribe directo a ' + c.email + '.';
    });
  }

  /* ---------- Inicio ---------- */
  try {
    hero(); about(); education(); experience(); timeline(); cv(); contact();
    if (App.initProjects) App.initProjects();
    if (App.initNavigation) App.initNavigation();
  } catch (err) {
    console.error('Error al construir la página:', err);
  }
  var y = $('year'); if (y) y.textContent = new Date().getFullYear();

  // Canvas: núcleo del hero y partículas ambientales
  var amb = $('ambient'); if (amb && window.AstraAmbient) window.AstraAmbient(amb);
  // Núcleo A.S.T.R.A del inicio: siempre en espera (standby)
  var heroOrbe = null;
  if (App.montarOrbe) App.montarOrbe($('heroOrb'), { estado: 'standby' }, function (o) { heroOrbe = o; });

  App.boot(function () {
    App.initReveal();
    App.initTimeline();
    App.initTilt();
  });
})();
