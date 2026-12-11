// Variantes de KICKs con nivel FIJO, para usarlas como variantes en Botrix
// (condición amount >= …) cuando quieres otra imagen o sonido por nivel.
//
// No hacen falta si usas una sola alerta de KICKs: botrix/kicks/ ya sube de nivel
// sola según la cantidad.
//
// Uso:  node scripts/build-alerts.mjs && node scripts/generate-kicks-variants.mjs

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { renderHtml, SHARED_JS, toCrlf } from './lib/botrix.mjs';
import { renderCss } from './lib/estilos.mjs';
import { NIVELES } from './lib/niveles.mjs';
import { previewPage } from './lib/previews.mjs';
import { ALERTAS } from './build-alerts.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', 'botrix', 'kicks', 'variants');
const base = ALERTAS.find((a) => a.tipo === 'kicks');
const CSS = renderCss();
const NOMBRES = ['SuperFan', 'SuperFan', 'ElGalloRockero', 'ElGalloRockero', 'LaLeyendaRoja', 'LaLeyendaRoja'];

function botrixTxt(t) {
  return `RocKG — Variante KICKs ≥ ${t.min} (nivel ${t.nivel})
================================

Botrix → Settings → Alerts → KICKs → Variante

Condición: amount >= ${t.min}

  1. Html → pegar html.html COMPLETO (incluye <link> de fuente)
  2. CSS  → pegar css.css en el campo CSS (no en Html)
  3. JS   → pegar js.js en el campo JavaScript
  4. El campo de texto del panel no se usa (el título va fijo en el HTML)
  5. Duración recomendada: ${t.nivel === 3 ? '9' : t.nivel === 2 ? '8' : '7'} segundos
  6. Acepta el aviso de seguridad del custom code antes de guardar

OBS Browser Source: 1920×1080 a pantalla completa + obs-custom-css.txt

Si no necesitas otra imagen o sonido por nivel, no uses variantes:
la alerta base de botrix/kicks/ ya cambia de nivel sola.

Preview local: preview.html
`;
}

NIVELES.kicks.forEach((t, i) => {
  const dir = path.join(root, String(t.min));
  fs.mkdirSync(dir, { recursive: true });
  const html = renderHtml({ ...base, fijo: t });
  fs.writeFileSync(path.join(dir, 'html.html'), toCrlf(html));
  fs.writeFileSync(path.join(dir, 'css.css'), toCrlf(CSS));
  fs.writeFileSync(path.join(dir, 'js.js'), toCrlf(SHARED_JS));
  fs.writeFileSync(path.join(dir, 'BOTRIX.txt'), toCrlf(botrixTxt(t)));
  fs.writeFileSync(path.join(dir, 'preview.html'), toCrlf(previewPage({
    html, escena: { name: NOMBRES[i], amount: String(t.min) },
    image: '../../../../assets/RockGG.png', base: '', titulo: `RocKG KICKs ${t.min} — Preview`,
  })));
});

const filas = NIVELES.kicks.map((t) => `| [${t.min}/](${t.min}/) | amount >= ${t.min} | ${t.nivel} | ${t.titulo} · ${t.insignia} |`).join('\n');
fs.writeFileSync(path.join(root, 'README.md'), toCrlf(`# Variantes KICKs por nivel — RocKG

**Normalmente no las necesitas:** la alerta de [\`botrix/kicks/\`](../) cambia de nivel sola según la cantidad.
Usa estas carpetas solo si quieres otra imagen o sonido por nivel en Botrix.

Cada carpeta = una variante en Botrix con condición \`amount >= …\`. Ordénalas de mayor a menor (50000 arriba).

| Carpeta | Condición | Nivel | Título |
|---------|-----------|-------|--------|
${filas}

1. **Html** → pegar \`html.html\` entero
2. **CSS** → \`css.css\` (es el mismo en todas las alertas)
3. **JavaScript** → \`js.js\`
4. El campo de texto del panel no se usa
5. OBS: fuente **1920×1080** + \`obs-custom-css.txt\`

Preview: [previews/kicks-tiers.html](../../../previews/kicks-tiers.html)
`));

console.log('Regenerated', NIVELES.kicks.length, 'kick tier variants');
