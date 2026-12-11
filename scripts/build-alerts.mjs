// Genera el custom code de Botrix de las 6 alertas base y las previews:
//   botrix/<alerta>/html.html, css.css, js.js, preview.html
//   botrix/<alerta>.html (referencia combinada)
//   previews/escenas/*.html + previews/todas-las-alertas.html
//
// Uso:  node scripts/build-alerts.mjs
// (los tiers fijos de KICKs para variantes de Botrix: scripts/generate-kicks-variants.mjs)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { renderHtml, SHARED_JS, toCrlf } from './lib/botrix.mjs';
import { renderCss } from './lib/estilos.mjs';
import { NIVELES } from './lib/niveles.mjs';
import { previewPage, galleryPage, GALLERY_CSS, GALLERY_JS } from './lib/previews.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repo = path.join(__dirname, '..');
const botrixDir = path.join(repo, 'botrix');
const escenasDir = path.join(repo, 'previews', 'escenas');

export const ALERTAS = [
  { tipo: 'follow', label: 'Follow', tab: 'Followers', image: 'RockLove.png',
    title: '¡NUEVO SEGUIDOR!', micro: '// NUEVO EN LA FAMILIA' },
  { tipo: 'sub', label: 'Sub', tab: 'Subscription', image: 'RockGG.png',
    title: '¡NUEVA SUB!', micro: '// APOYO AL CANAL', amountLabel: 'MESES', amountUno: 'MES', ocultarUno: true, message: true },
  { tipo: 'gift', label: 'Gift Sub', tab: 'Gifts', image: 'RockGallo.png',
    title: '¡REGALÓ SUBS!', micro: '// REGALO PARA EL CHAT', amountLabel: 'SUBS', amountUno: 'SUB', message: true },
  { tipo: 'host', label: 'Host', tab: 'Host', image: 'LogoPNG.png',
    title: '¡NUEVO HOST!', micro: '// LLEGA UN HOST', amountLabel: 'ESPECTADORES', amountUno: 'ESPECTADOR' },
  { tipo: 'tip', label: 'Tip/Donación', tab: 'Tips', image: 'LogoPNG.png',
    title: '¡DONACIÓN!', micro: '// DONACIÓN RECIBIDA', tipAmount: true, message: true },
  { tipo: 'kicks', label: 'KICKs', tab: 'KICKs', image: 'RockGG.png',
    title: '¡KICKS RECIBIDOS!', micro: '// KICKS ENTRANTES', amountLabel: 'KICKS', amountUno: 'KICK', message: true },
];

const CSS = renderCss();

function nivelesTexto(tipo) {
  const lista = NIVELES[tipo];
  if (!lista) return '<!-- Siempre nivel normal. -->';
  return '<!-- Efectos automáticos según {amount}: ' +
    lista.map((t) => `${t.min}+ = nivel ${t.nivel}`).join(', ') + ' -->';
}

function combined(a, html) {
  return [
    `<!-- ROCKG — Alerta de ${a.label} | Botrix → Alerts → ${a.tab} → Custom Code -->`,
    `<!-- Imagen a subir en Botrix: ${a.image} | Fuente OBS: 1920×1080 -->`,
    '<!-- El título va fijo en el HTML. El campo de texto del panel no se usa. -->',
    nivelesTexto(a.tipo),
    `<!-- Pestaña Html: este bloque (igual a ${a.tipo}/html.html) -->`,
    '',
    html.trimEnd(),
    '',
    `<!-- Pestaña CSS: contenido de ${a.tipo}/css.css -->`,
    `<!-- Pestaña JavaScript: contenido de ${a.tipo}/js.js -->`,
    '',
  ].join('\n');
}

// Escenas de prueba para la galería
export const ESCENAS = [
  { id: 'follow', tipo: 'follow', name: 'SuperFan', label: 'Seguidor' },
  { id: 'sub', tipo: 'sub', name: 'ElGalloRockero', amount: '1', message: '¡Vamos con toda, Rock!', label: 'Sub nueva' },
  { id: 'sub-3', tipo: 'sub', name: 'ElGalloRockero', amount: '3', label: 'Resub 3 meses (Oro)' },
  { id: 'sub-12', tipo: 'sub', name: 'NocheDeRock', amount: '12', message: 'Un año aquí, ¡RocKG siempre!', label: 'Resub 12 meses (Amatista, nivel 1)' },
  { id: 'sub-24', tipo: 'sub', name: 'LaLeyendaRoja', amount: '24', message: 'Dos años, ¡vamos por más!', label: 'Resub 24 meses (Leyenda, nivel 2)' },
  { id: 'gift-1', tipo: 'gift', name: 'JuanseFan99', amount: '1', label: 'Sub regalada ×1' },
  { id: 'gift-5', tipo: 'gift', name: 'JuanseFan99', amount: '5', label: 'Subs regaladas ×5 (nivel 1)' },
  { id: 'gift-10', tipo: 'gift', name: 'LaLeyendaRoja', amount: '10', label: 'Subs regaladas ×10 (nivel 2)' },
  { id: 'gift-20', tipo: 'gift', name: 'LaLeyendaRoja', amount: '20', message: 'Para la familia RocKG', label: 'Subs regaladas ×20 (nivel 3)' },
  { id: 'gift-100', tipo: 'gift', name: 'LaLeyendaRoja', amount: '100', label: 'Subs regaladas ×100 (leyenda)' },
  { id: 'host', tipo: 'host', name: 'NocheDeRock', amount: '37', label: 'Host' },
  { id: 'tip-5', tipo: 'tip', name: 'KickMaster', amount: '5', message: 'Un tinto para el streamer', label: 'Donación pequeña' },
  { id: 'tip-25', tipo: 'tip', name: 'KickMaster', amount: '25', message: '¡Qué jugada!', label: 'Donación 25 (nivel 2)' },
  { id: 'tip-50', tipo: 'tip', name: 'LaLeyendaRoja', amount: '50', message: '¡RocKG al mundial!', label: 'Donación 50 (nivel 3)' },
  { id: 'kicks-100', tipo: 'kicks', name: 'SuperFan', amount: '100', message: '¡Saludos desde Medellín!', label: 'KICKs 100' },
  { id: 'kicks-500', tipo: 'kicks', name: 'SuperFan', amount: '500', label: 'KICKs 500 (nivel 1)' },
  { id: 'kicks-2000', tipo: 'kicks', name: 'ElGalloRockero', amount: '2000', message: 'Esa jugada merecía esto', label: 'KICKs 2.000 (nivel 2)' },
  { id: 'kicks-5000', tipo: 'kicks', name: 'ElGalloRockero', amount: '5000', label: 'KICKs 5K (nivel 2)' },
  { id: 'kicks-10000', tipo: 'kicks', name: 'LaLeyendaRoja', amount: '10000', label: 'KICKs 10K (nivel 3)' },
  { id: 'kicks-50000', tipo: 'kicks', name: 'LaLeyendaRoja', amount: '50000', label: 'KICKs 50K (leyenda)' },
];

function main() {
  for (const a of ALERTAS) {
    const dir = path.join(botrixDir, a.tipo);
    fs.mkdirSync(dir, { recursive: true });
    const html = renderHtml(a);

    fs.writeFileSync(path.join(dir, 'html.html'), toCrlf(html));
    fs.writeFileSync(path.join(dir, 'css.css'), toCrlf(CSS));
    fs.writeFileSync(path.join(dir, 'js.js'), toCrlf(SHARED_JS));
    fs.writeFileSync(path.join(botrixDir, `${a.tipo}.html`), toCrlf(combined(a, html)));

    const muestra = ESCENAS.find((e) => e.tipo === a.tipo && !NIVELES[a.tipo]) ||
      ESCENAS.find((e) => e.tipo === a.tipo);
    fs.writeFileSync(path.join(dir, 'preview.html'), toCrlf(previewPage({
      html, escena: muestra, image: `../../assets/${a.image}`, base: '',
      titulo: `RocKG ${a.label} — Preview`,
    })));
    console.log(`✓ ${a.tipo}`);
  }

  fs.mkdirSync(escenasDir, { recursive: true });
  for (const e of ESCENAS) {
    const a = ALERTAS.find((x) => x.tipo === e.tipo);
    fs.writeFileSync(path.join(escenasDir, `${e.id}.html`), toCrlf(previewPage({
      html: renderHtml(a), escena: e, image: `../../assets/${a.image}`, base: `../../botrix/${a.tipo}/`,
      titulo: `RocKG — ${e.label}`,
    })));
  }

  fs.writeFileSync(path.join(repo, 'previews', 'todas-las-alertas.html'), toCrlf(galleryPage({
    titulo: 'RocKG — Todas las alertas',
    escenas: ESCENAS.filter((e) => !e.tipo.startsWith('kicks') || e.id === 'kicks-100' || e.id === 'kicks-10000'),
  })));
  fs.writeFileSync(path.join(repo, 'previews', 'kicks-tiers.html'), toCrlf(galleryPage({
    titulo: 'RocKG — Niveles de KICKs',
    escenas: ESCENAS.filter((e) => e.tipo === 'kicks'),
  })));
  fs.writeFileSync(path.join(repo, 'previews', 'preview-theme.css'), toCrlf(GALLERY_CSS));
  fs.writeFileSync(path.join(repo, 'previews', 'preview-helper.js'), toCrlf(GALLERY_JS));
  console.log(`✓ ${ESCENAS.length} escenas de preview`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
