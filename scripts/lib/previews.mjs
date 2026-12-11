// Páginas de preview locales (sin Botrix). Simulan lo que ve OBS a 1920×1080.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Reemplaza las variables como lo hace Botrix. */
export function sustituir(html, e, image) {
  return html
    .replace(/{disposition}/g, 'side-view')
    .replace(/{transition}/g, '')
    .replace(/{animation}/g, '')
    .replace(/{img}/g, `<img src="${image}" alt="">`)
    .replace(/{amount}/g, esc(e.amount || '0'))
    .replace(/{name}/g, esc(e.name || ''))
    .replace(/{message}/g, esc(e.message || ''));
}

export function previewPage({ html, escena, image, base, titulo }) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=1920, initial-scale=1">
  <title>${esc(titulo)}</title>
  <link rel="stylesheet" href="${base}css.css">
  <style>
    /* Solo para la preview: fondo que imita un juego en pantalla */
    .preview-fondo {
      position: fixed; inset: 0; z-index: -1;
      background:
        linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px) 0 0 / 80px 80px,
        linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px) 0 0 / 80px 80px,
        radial-gradient(ellipse at 70% 85%, #2b3a55 0%, transparent 55%),
        radial-gradient(ellipse at 15% 90%, #3b2a1e 0%, transparent 50%),
        linear-gradient(180deg, #1a2333 0%, #10141c 60%, #0a0c10 100%);
    }
    .preview-fondo::after {
      content: 'TU JUEGO AQUÍ · clic para repetir';
      position: absolute; left: 50%; bottom: 70px; transform: translateX(-50%);
      font: italic 34px 'Bebas Neue', Anton, Impact, sans-serif; letter-spacing: 8px;
      color: rgba(255,255,255,.08);
    }
  </style>
</head>
<body>
  <div class="preview-fondo"></div>
  <div id="alerts">
${sustituir(html, escena, image).trimEnd().split('\n').map((l) => '    ' + l).join('\n')}
  </div>
  <script>window.ROCKG_EMBLEMAS = '${image.replace(/[^/]*$/, '')}emblemas/';</script>
  <script src="${base}js.js"></script>
  <script>document.addEventListener('click', function () { location.reload(); });</script>
</body>
</html>
`;
}

export function galleryPage({ titulo, escenas }) {
  const cards = escenas.map((e) => `    <section class="pv-card">
      <header><span>${esc(e.label)}</span><button type="button" data-replay>↻ Repetir</button><a href="escenas/${e.id}.html" target="_blank">Abrir 1920×1080</a></header>
      <div class="pv-screen"><iframe src="escenas/${e.id}.html" title="${esc(e.label)}" loading="lazy"></iframe></div>
    </section>`).join('\n');
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(titulo)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Inter:wght@700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="preview-theme.css">
</head>
<body>
  <main class="pv-page">
    <h1>${esc(titulo)}</h1>
    <p>Cada recuadro es la fuente de OBS completa (1920×1080) reducida. Las alertas con nivel 1–3 suben los efectos automáticamente según la cantidad.</p>
    <div class="pv-grid">
${cards}
    </div>
  </main>
  <script src="preview-helper.js"></script>
</body>
</html>
`;
}

export const GALLERY_CSS = `/* Galería de previews RocKG (generado por scripts/build-alerts.mjs) */
* { box-sizing: border-box; }
body { margin: 0; background: #07080b; color: #eee; font-family: Inter, 'Segoe UI', Arial, sans-serif; }
.pv-page { max-width: 1500px; margin: 0 auto; padding: 32px 24px 64px; }
.pv-page h1 { margin: 0 0 6px; font: italic 900 46px 'Bebas Neue', Anton, Impact, sans-serif; color: #fff; letter-spacing: 2px; text-shadow: 4px 4px 0 #c80000; }
.pv-page p { margin: 0 0 26px; color: #9aa0aa; font-family: Arial, sans-serif; }
.pv-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(560px, 1fr)); gap: 22px; }
.pv-card { background: #111318; border: 1px solid #23262e; border-radius: 10px; overflow: hidden; }
.pv-card header { display: flex; align-items: center; gap: 10px; padding: 10px 14px; font-weight: 800; font-size: 14px; }
.pv-card header span { flex: 1; }
.pv-card button, .pv-card a { font: inherit; font-size: 12px; color: #ddd; background: #1d2028; border: 1px solid #333846; border-radius: 6px; padding: 5px 10px; cursor: pointer; text-decoration: none; }
.pv-card button:hover, .pv-card a:hover { border-color: #ff1e1e; color: #fff; }
.pv-screen { position: relative; width: 100%; aspect-ratio: 16 / 9; overflow: hidden; background: #000; }
.pv-screen iframe { position: absolute; top: 0; left: 0; width: 1920px; height: 1080px; border: 0; transform-origin: 0 0; pointer-events: none; }
`;

export const GALLERY_JS = `// Galería de previews RocKG: escala cada iframe 1920x1080 a su recuadro y permite repetir.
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
`;
