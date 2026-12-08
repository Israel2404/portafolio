/* =========================================================
   astra-ui.js — Conecta el núcleo A.S.T.R.A (js/astra/astra-orb.js)
   con la página: lo monta donde haga falta y maneja el panel
   de estados de la demostración.
   ========================================================= */
(function () {
  var App = window.App = window.App || {};
  var pendientes = [];

  // El motor se carga con "defer": esperamos a que avise que está listo.
  function cuandoListo(fn) {
    if (window.AstraOrb) fn(); else pendientes.push(fn);
  }
  document.addEventListener('astra:listo', function () {
    pendientes.splice(0).forEach(function (f) { f(); });
  });

  /* Monta un núcleo dentro de un .orb-stage.
     Si el equipo no tiene WebGL se queda la imagen fija de respaldo. */
  App.montarOrbe = function (el, opciones, alListo) {
    if (!el) return;
    cuandoListo(function () {
      if (!document.body.contains(el)) return; // p. ej. el modal ya se cerró
      var orbe = window.AstraOrb.crear(el, opciones || {});
      el.classList.add(orbe ? 'on' : 'sin-webgl');
      if (alListo) alListo(orbe);
    });
  };

  /* Imagen fija (render real del núcleo) para mientras carga o sin WebGL */
  App.orbeRespaldo = '<img class="orb-fallback" src="assets/images/astra-orb.webp" width="600" height="600" alt="" decoding="async">';

  /* Panel de control de la demostración (proyecto destacado) */
  App.panelOrbe = function (root, orbe) {
    var A = window.AstraOrb;
    var lista = root.querySelector('.orb-states');
    var etiqueta = root.querySelector('[data-orb="estado"]');
    var paso = root.querySelector('[data-orb="paso"]');
    var bPlay = root.querySelector('[data-orb="play"]');
    var bPausa = root.querySelector('[data-orb="pausa"]');
    var bReset = root.querySelector('[data-orb="reset"]');
    var bNormal = root.querySelector('[data-orb="normal"]');

    if (!orbe) {
      root.classList.add('off');
      etiqueta.textContent = 'Tu navegador no soporta WebGL';
      root.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
      return;
    }

    lista.innerHTML = A.ESTADOS.map(function (e) {
      return '<button type="button" data-estado="' + e + '" aria-pressed="false">' + A.NOMBRE[e] + '</button>';
    }).join('');

    var demo = new A.Demo(orbe, { onChange: pintar });

    function pintar(info) {
      etiqueta.textContent = A.NOMBRE[info.estado];
      root.dataset.estado = info.estado;
      paso.textContent = info.activo ? 'DEMO ' + (info.paso + 1) + '/' + info.total : 'MANUAL';
      lista.querySelectorAll('button').forEach(function (b) {
        b.setAttribute('aria-pressed', b.dataset.estado === info.estado);
      });
      bPlay.disabled = info.activo;
      bPausa.disabled = !info.activo;
    }

    lista.addEventListener('click', function (e) {
      var b = e.target.closest('[data-estado]');
      if (b) demo.manual(b.dataset.estado);
    });
    bPlay.addEventListener('click', function () { demo.play(); });
    bPausa.addEventListener('click', function () { demo.pause(); });
    bReset.addEventListener('click', function () { demo.reset(); });
    bNormal.addEventListener('click', function () { demo.manual('standby'); });
    pintar(demo.info());
  };
})();
