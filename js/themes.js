/* =========================================================
   themes.js — Tema claro / oscuro con preferencia guardada
   ========================================================= */
(function () {
  var KEY = 'astra-theme';
  var root = document.documentElement;
  var btn = document.getElementById('themeToggle');
  var meta = document.querySelector('meta[name="theme-color"]');

  function current() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }

  function apply(theme, animate) {
    if (animate) {
      root.classList.add('theme-anim');
      setTimeout(function () { root.classList.remove('theme-anim'); }, 500);
    }
    root.setAttribute('data-theme', theme);
    if (meta) meta.setAttribute('content', theme === 'light' ? '#F5F5F7' : '#08080C');
    if (btn) btn.setAttribute('aria-label', theme === 'light' ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro');
    // Avisa a los canvas para que tomen los nuevos colores
    document.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
  }

  apply(current(), false);

  if (btn) btn.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    apply(next, true);
    try { localStorage.setItem(KEY, next); } catch (e) { /* modo privado: no pasa nada */ }
  });
})();
