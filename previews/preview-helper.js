// Galería de previews RocKG: escala cada iframe 1920x1080 a su recuadro y permite repetir.
(function () {
  function escalar() {
    var pantallas = document.querySelectorAll('.pv-screen');
    for (var i = 0; i !== pantallas.length; i += 1) {
      var f = pantallas[i].querySelector('iframe');
      if (f) f.style.transform = 'scale(' + (pantallas[i].clientWidth / 1920) + ')';
    }
  }
  window.addEventListener('resize', escalar);
  escalar();
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-replay]');
    if (!b) return;
    var f = b.closest('.pv-card').querySelector('iframe');
    if (f) f.src = f.src;
  });
})();
