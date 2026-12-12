// Plantillas compartidas para el custom code de Botrix.
// Todas las alertas (base y variantes de KICKs) salen de aquí, así no se desincronizan.
//
// Reglas que impone Botrix (vistas en su widget de alertas):
//  - Reemplaza {name}, {amount}, {message}, {img}, {text}, {animation},
//    {disposition} y {transition} en el código antes de usarlo. Por si también lo hace
//    en las pestañas CSS/JS, ni el CSS ni el JS llevan esas palabras entre llaves.
//  - Si una cantidad llega vacía, Botrix pone "0".
//  - La pestaña JavaScript no puede contener etiquetas HTML: el JS generado no usa < ni >.
//  - Su estructura oficial usa #alert-message, #line1, #line2 y #custom-message.

import { NIVELES, EMBLEMAS_URL } from './niveles.mjs';
import { logoSvg, boltSvg, burstSvg } from './marca.mjs';
import { ESCALA } from './estilos.mjs';

export const FONT_LINK =
  '<link href="https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Inter:ital,wght@0,700;0,800;1,700;1,800;1,900&display=swap" rel="stylesheet">';

/**
 * HTML de una alerta (lienzo 1920×1080, tarjeta arriba al centro, estilo RocKG 2026).
 * @param {object} o
 * @param {string} o.tipo        follow | sub | gift | host | tip | kicks
 * @param {string} o.title       título fijo (no depende del campo de texto del panel)
 * @param {string} o.micro       línea corta estilo HUD sobre el título
 * @param {string} [o.amountLabel] bloque de cantidad con esta etiqueta
 * @param {string} [o.amountUno]  etiqueta en singular (cantidad 1)
 * @param {boolean} [o.ocultarUno] oculta la cantidad cuando es 0 o 1 (meses de sub)
 * @param {boolean} [o.tipAmount] cantidad estilo propina (un solo bloque)
 * @param {boolean} [o.message]  muestra el mensaje del viewer
 * @param {object} [o.fijo]      nivel fijo (variantes de Botrix): { min, nivel, insignia, leyenda }
 */
export function renderHtml(o) {
  const f = o.fijo;
  const clases = ['container', 'rockg-alert', `rockg-alert--${o.tipo}`];
  if (f) clases.push(`rockg-alert--${o.tipo}-${f.min}`, `rockg-lvl-${f.nivel}`);
  if (f && f.leyenda) clases.push('rockg-leyenda');
  const attrs = [`class="${clases.join(' ')} {disposition} {transition}"`, `data-rockg-tipo="${o.tipo}"`];
  if (f) attrs.push(`data-rockg-min="${f.min}"`);

  const L = [];
  L.push(FONT_LINK, '');
  L.push(`<div ${attrs.join(' ')}>`);
  L.push('  <div class="rockg-fx rockg-fx--back" aria-hidden="true">');
  L.push('    <div class="rockg-vignette"></div>');
  L.push('    <div class="rockg-glowfield"></div>');
  L.push('    <div class="rockg-rays"></div>');
  L.push('  </div>');
  L.push('  <div class="rockg-stage">');
  L.push(`    ${burstSvg('rockg-burst rockg-burst--izq', 'blanco', 11)}`);
  L.push(`    ${burstSvg('rockg-burst rockg-burst--der', 'rojo', 29)}`);
  L.push(`    ${boltSvg('rockg-zap rockg-zap--izq')}`);
  L.push(`    ${boltSvg('rockg-zap rockg-zap--der')}`);
  L.push('    <div class="rockg-shake">');
  L.push('      <svg class="rockg-brk rockg-brk--tl" viewBox="0 0 120 120" aria-hidden="true"><path d="M3,112 V40 L40,3 H112"/></svg>');
  L.push('      <svg class="rockg-brk rockg-brk--br" viewBox="0 0 120 120" aria-hidden="true"><path d="M117,8 V80 L80,117 H8"/></svg>');
  L.push('      <span class="rockg-hz"></span>');
  L.push(`      ${boltSvg('rockg-boltico')}`);
  L.push('      <div class="rockg-frame">');
  L.push('        <span class="rockg-bar"></span>');
  L.push('        <div class="alert-media-container rockg-media">');
  L.push('          <div class="alert-media">{img}</div>');
  L.push('        </div>');
  L.push('        <div class="alert-text-container rockg-text-wrap">');
  L.push('          <div class="alert-text">');
  L.push('            <div id="alert-message">');
  L.push(`              <div class="rockg-head">${logoSvg('rockg-logo')}<span class="rockg-micro"><i></i>${o.micro}</span><span class="rockg-tier-badge">${f ? f.insignia : ''}</span><img class="rockg-emblema" alt=""></div>`);
  L.push(`              <h3 id="line1" class="rockg-line1"><b>${f ? f.titulo : o.title}</b></h3>`);
  L.push('              <span id="line2" class="rockg-line2 {animation}">{name}</span>');
  if (o.amountLabel) {
    L.push(`              <div class="rockg-amount"${o.ocultarUno ? ' data-ocultar-uno="1"' : ''}>`);
    L.push('                <span class="rockg-amount-num">{amount}</span>');
    L.push(`                <span class="rockg-amount-label"${o.amountUno ? ` data-uno="${o.amountUno}"` : ''}>${o.amountLabel}</span>`);
    L.push('              </div>');
  }
  if (o.tipAmount) L.push('              <div class="rockg-tip-amount">{amount}</div>');
  L.push('            </div>');
  if (o.message) L.push('            <div id="custom-message" class="rockg-msg">{message}</div>');
  L.push('          </div>');
  L.push('        </div>');
  L.push('      </div>');
  L.push('      <span class="rockg-barcode"></span>');
  L.push('    </div>');
  L.push('  </div>');
  L.push('  <div class="rockg-fx rockg-fx--front" aria-hidden="true">');
  L.push('    <svg class="rockg-bolts" xmlns="http://www.w3.org/2000/svg"></svg>');
  L.push('    <div class="rockg-particles"></div>');
  L.push('  </div>');
  L.push('</div>');
  return L.join('\n') + '\n';
}

// JS común. Sin < ni >, sin funciones flecha y sin variables de Botrix entre llaves.
const JS_TEMPLATE = `(function () {
  // RocKG para Botrix: niveles de efectos según la cantidad.
  // Los niveles se editan en scripts/lib/niveles.mjs y se regeneran con el script.
  var NIVELES = __NIVELES__;
  var EMBLEMAS = window.ROCKG_EMBLEMAS || __EMBLEMAS__;

  var SVG = 'http://www.w3.org/2000/svg';
  // tamaño de la tarjeta (igual que ESCALA en scripts/lib/estilos.mjs)
  var E = __ESCALA__;
  var root = null;
  var intentos = 0;

  // ---------- utilidades ----------
  function alMenos(a, b) { return Math.max(a, b) === a; }
  function azar(a, b) { return a + Math.random() * (b - a); }
  function en(seg, fn) { setTimeout(fn, seg * 1000); }

  function limpio(texto) {
    var v = String(texto || '').replace(/\\s+/g, ' ').trim();
    // variable sin reemplazar, por ejemplo una palabra entre llaves
    if (/^\\{\\w+\\}$/.test(v)) return '';
    return v;
  }

  // "1.000" / "1,000" / "10.50" / "$25" a número
  function numero(texto) {
    var s = limpio(texto).replace(/[^0-9.,]/g, '');
    var i = Math.max(s.lastIndexOf('.'), s.lastIndexOf(','));
    if (i !== -1 && s.length - i - 1 !== 3) {
      s = s.slice(0, i).replace(/[.,]/g, '') + '.' + s.slice(i + 1);
    } else {
      s = s.replace(/[.,]/g, '');
    }
    return parseFloat(s) || 0;
  }

  function ocultar(el, si) {
    if (!el) return;
    // con important: el CSS de la alerta usa display con important
    if (si) el.style.setProperty('display', 'none', 'important');
    else el.style.removeProperty('display');
  }

  // ---------- datos vacíos ----------
  function ordenar() {
    var cantidad = root.querySelector('.rockg-amount, .rockg-tip-amount');
    if (cantidad) {
      var num = root.querySelector('.rockg-amount-num') || cantidad;
      var v = limpio(num.textContent);
      var unoOculto = cantidad.getAttribute('data-ocultar-uno') && numero(v) === 1;
      ocultar(cantidad, v === '' || v === '0' || unoOculto);
      // propina: Botrix manda solo el número, se le pone el signo de dólar
      if (cantidad.className.indexOf('rockg-tip-amount') !== -1 && /^[0-9.,]+$/.test(v)) {
        cantidad.textContent = '$' + v;
      }
      // singular: 1 SUB, 1 KICK, 1 MES
      var etiqueta = root.querySelector('.rockg-amount-label');
      if (etiqueta && etiqueta.getAttribute('data-uno') && numero(v) === 1) {
        etiqueta.textContent = etiqueta.getAttribute('data-uno');
      }
    }
    var msg = root.querySelector('#custom-message');
    if (msg) ocultar(msg, limpio(msg.textContent) === '');
  }

  // insignia vacía fuera (en CSS sería :empty, que Botrix rompe al guardar)
  function ocultarInsignia() {
    var insignia = root.querySelector('.rockg-tier-badge');
    if (insignia) ocultar(insignia, limpio(insignia.textContent) === '');
  }

  // ---------- nombres largos: achica la letra hasta que quepa ----------
  function ajustarNombre() {
    var el = root.querySelector('.rockg-line2');
    if (!el) return;
    el.setAttribute('data-t', limpio(el.textContent));
    // parte del tamaño que trae el CSS y baja hasta la mitad si hace falta
    el.style.removeProperty('font-size');
    var t0 = parseFloat(window.getComputedStyle(el).fontSize) || 75;
    for (var t = t0; alMenos(t, t0 * 0.5); t -= 2) {
      el.style.setProperty('font-size', t.toFixed(1) + 'px', 'important');
      if (alMenos(el.clientWidth + 1, el.scrollWidth)) return;
    }
  }

  // ---------- nivel ----------
  function elegir(tipo, monto, fijo) {
    var lista = NIVELES[tipo] || [];
    var elegido = null;
    for (var i = 0; i !== lista.length; i += 1) {
      if (fijo) {
        if (lista[i].min === fijo) elegido = lista[i];
      } else if (alMenos(monto, lista[i].min)) {
        elegido = lista[i];
      }
    }
    return elegido;
  }

  function aplicarNivel() {
    var tipo = root.getAttribute('data-rockg-tipo') || '';
    var fijo = parseFloat(root.getAttribute('data-rockg-min') || '') || 0;
    var numEl = root.querySelector('.rockg-amount-num, .rockg-tip-amount');
    var monto = numEl ? numero(numEl.textContent) : 0;
    var t = elegir(tipo, monto, fijo);
    var nivel = t ? t.nivel : 0;

    root.classList.add('rockg-lvl-' + nivel);
    if (t) {
      var titulo = root.querySelector('.rockg-line1 b') || root.querySelector('.rockg-line1');
      var insignia = root.querySelector('.rockg-tier-badge');
      if (titulo) titulo.textContent = t.titulo;
      if (insignia) insignia.textContent = t.insignia || '';
      if (t.leyenda) root.classList.add('rockg-leyenda');
      if (t.color) root.style.setProperty('--acc-rgb', t.color);
      if (t.tinta) root.style.setProperty('--tinta', t.tinta);
      var emb = root.querySelector('.rockg-emblema');
      if (emb && t.emblema) {
        emb.addEventListener('error', function () { root.classList.remove('rockg-con-emblema'); });
        emb.src = EMBLEMAS + t.emblema;
        root.classList.add('rockg-con-emblema');
      }
    }

    // cuenta desde 0 cuando la cantidad es un número entero
    var cuenta = root.querySelector('.rockg-amount-num');
    if (cuenta && monto && Math.round(monto) === monto && /^[0-9.,\\s]+$/.test(limpio(cuenta.textContent))) {
      contar(cuenta, monto);
    }
    return nivel;
  }

  function contar(el, hasta) {
    var inicio = null;
    var dur = 1300;
    function paso(ts) {
      if (inicio === null) inicio = ts;
      var p = Math.min(1, (ts - inicio) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(hasta * e).toLocaleString('es-CO');
      if (p !== 1) requestAnimationFrame(paso);
    }
    el.textContent = '0';
    en(0.55, function () { requestAnimationFrame(paso); });
    // respaldo: si el navegador pausa las animaciones, deja el número final igual
    en(0.55 + dur / 1000 + 0.2, function () { el.textContent = Math.round(hasta).toLocaleString('es-CO'); });
  }

  // ---------- geometría de la tarjeta ----------
  function carta() {
    var st = root.querySelector('.rockg-stage');
    return { x: st.offsetLeft, y: st.offsetTop, w: st.offsetWidth, h: st.offsetHeight };
  }

  // ---------- partículas ----------
  var capa = null;
  var COLORES = ['#ffffff', 'var(--acc)', '#ff7a7a'];
  function color() { return COLORES[Math.floor(Math.random() * COLORES.length)]; }

  function particula(clase, x, y, vars, dur, retraso) {
    var p = document.createElement('i');
    p.className = 'rockg-p ' + clase;
    p.style.left = x.toFixed(1) + 'px';
    p.style.top = y.toFixed(1) + 'px';
    for (var k in vars) {
      if (vars.hasOwnProperty(k)) p.style.setProperty('--' + k, vars[k]);
    }
    p.style.animationDuration = dur.toFixed(2) + 's';
    p.style.animationDelay = retraso.toFixed(2) + 's';
    p.addEventListener('animationend', function () {
      if (p.parentNode) p.parentNode.removeChild(p);
    });
    capa.appendChild(p);
  }

  function estallido(x, y, n, fuerza) {
    while (n--) {
      var ang = azar(0, Math.PI * 2);
      var dist = azar(fuerza * 0.35, fuerza) * E;
      particula('rockg-p--chispa', x, y, {
        dx: (Math.cos(ang) * dist).toFixed(1) + 'px',
        dy: (Math.sin(ang) * dist * 0.7).toFixed(1) + 'px',
        s: azar(3, 8).toFixed(1) + 'px',
        c: color()
      }, azar(0.6, 1.25), azar(0, 0.12));
    }
  }

  // lluvia y confeti: solo los niveles 2 y 3, a pantalla completa
  function lluvia(n, segundos) {
    var W = root.clientWidth;
    var H = root.clientHeight;
    while (n--) {
      particula('rockg-p--lluvia', azar(0, W), -40, {
        dx: azar(-90, 90).toFixed(1) + 'px',
        dy: (H + 80) + 'px',
        s: azar(2, 4).toFixed(1) + 'px',
        c: color()
      }, azar(1.1, 2.3), azar(0, segundos));
    }
  }

  function confeti(n, segundos) {
    var W = root.clientWidth;
    var H = root.clientHeight;
    while (n--) {
      particula('rockg-p--confeti', azar(0, W), -30, {
        dx: azar(-160, 160).toFixed(1) + 'px',
        dy: (H + 60) + 'px',
        rot: azar(360, 1260).toFixed(0) + 'deg',
        s: '10px',
        c: color()
      }, azar(2.4, 4.2), azar(0, segundos));
    }
  }

  // ---------- destello y sacudida ----------
  function destello(opacidad) {
    var f = document.createElement('div');
    f.className = 'rockg-flash';
    f.style.setProperty('--o', String(opacidad));
    f.addEventListener('animationend', function () {
      if (f.parentNode) f.parentNode.removeChild(f);
    });
    capa.appendChild(f);
  }

  function golpe(fuerte) {
    var s = root.querySelector('.rockg-shake');
    if (!s) return;
    s.classList.remove('rockg-golpe', 'rockg-golpe--fuerte');
    void s.offsetWidth;
    s.classList.add(fuerte ? 'rockg-golpe--fuerte' : 'rockg-golpe');
  }

  // ---------- relámpagos ----------
  function partir(a, b, desv, prof, pts) {
    if (prof === 0) { pts.push(b); return; }
    var m = [(a[0] + b[0]) / 2 + azar(-desv, desv), (a[1] + b[1]) / 2 + azar(-desv, desv) * 0.4];
    partir(a, m, desv / 2, prof - 1, pts);
    partir(m, b, desv / 2, prof - 1, pts);
  }

  function trazo(pts) {
    var d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    for (var i = 1; i !== pts.length; i += 1) {
      d += ' L' + pts[i][0].toFixed(1) + ' ' + pts[i][1].toFixed(1);
    }
    return d;
  }

  function rayo(a, b, grosor) {
    var svg = root.querySelector('.rockg-bolts');
    if (!svg) return;
    svg.setAttribute('viewBox', '0 0 ' + root.clientWidth + ' ' + root.clientHeight);
    var dx = b[0] - a[0];
    var dy = b[1] - a[1];
    var largo = Math.sqrt(dx * dx + dy * dy);
    var pts = [a];
    partir(a, b, largo * 0.22, 6, pts);
    var trazos = [trazo(pts)];
    var ramas = 2;
    while (ramas--) {
      var o = pts[Math.floor(azar(pts.length * 0.2, pts.length * 0.75))];
      var fin = [o[0] + dx * azar(0.12, 0.3) + azar(-170, 170), o[1] + dy * azar(0.12, 0.3) + azar(-40, 60)];
      var rp = [o];
      partir(o, fin, 60, 4, rp);
      trazos.push(trazo(rp));
    }
    var g = document.createElementNS(SVG, 'g');
    g.setAttribute('class', 'rockg-bolt');
    trazos.forEach(function (d, i) {
      var ancho = i ? grosor * 0.55 : grosor;
      // tres capas, como los rayos de las escenas del canal
      [['rockg-bolt-glow', 4.5], ['rockg-bolt-mid', 1.7], ['rockg-bolt-core', 0.7]].forEach(function (c) {
        var trazoSvg = document.createElementNS(SVG, 'path');
        trazoSvg.setAttribute('d', d);
        trazoSvg.setAttribute('class', c[0]);
        trazoSvg.setAttribute('stroke-width', (ancho * c[1]).toFixed(1));
        g.appendChild(trazoSvg);
      });
    });
    svg.appendChild(g);
    en(0.75, function () { if (g.parentNode) g.parentNode.removeChild(g); });
  }

  // relámpago desde arriba que golpea la tarjeta
  function impacto(fuerte) {
    var c = carta();
    var lado = Math.floor(azar(0, 3));
    var blanco;
    var origen;
    if (lado === 0) {
      blanco = [azar(c.x + 60, c.x + c.w - 60), c.y + 4];
      origen = [blanco[0] + azar(-420, 420), -40];
    } else if (lado === 1) {
      blanco = [c.x + 4, azar(c.y + 20, c.y + c.h - 20)];
      origen = [c.x - azar(220, 620), -40];
    } else {
      blanco = [c.x + c.w - 4, azar(c.y + 20, c.y + c.h - 20)];
      origen = [c.x + c.w + azar(220, 620), -40];
    }
    rayo(origen, blanco, fuerte ? 4 : 3);
    destello(fuerte ? 0.42 : 0.2);
    golpe(fuerte);
    estallido(blanco[0], blanco[1], fuerte ? 22 : 12, fuerte ? 230 : 150);
  }

  // relámpago que cruza la pantalla de arriba abajo, por los lados de la tarjeta
  function cruzar() {
    var W = root.clientWidth;
    var H = root.clientHeight;
    var lado = Math.random() - 0.5;
    var inicio = lado === Math.abs(lado) ? azar(W * 0.62, W - 40) : azar(40, W * 0.38);
    rayo([inicio, -40], [inicio + azar(-380, 380), H + 40], 3);
  }

  // ---------- coreografía por nivel ----------
  function coreografia(nivel) {
    var c = carta();
    var cy = c.y + c.h / 2;
    root.style.setProperty('--cy', cy.toFixed(0) + 'px');

    var mx = c.x + 130 * E;
    en(0.38, function () { estallido(mx, cy, nivel ? 22 : 10, nivel ? 260 : 170); });

    if (alMenos(nivel, 1)) {
      en(1.25, function () { estallido(c.x + c.w / 2, cy, 16, 320); });
    }

    // nivel 2 y 3: eventos importantes, efectos épicos a pantalla completa
    if (nivel === 2) {
      [0.3, 1.1, 2.0, 3.3, 5.0].forEach(function (s) { en(s, function () { impacto(false); }); });
      [1.5, 3.9].forEach(function (s) { en(s, cruzar); });
      lluvia(35, 4.5);
    }

    if (nivel === 3) {
      en(0.08, function () { destello(0.55); golpe(true); });
      [0.35, 1.2, 2.1, 3.2, 4.4, 5.8, 7.2].forEach(function (s) { en(s, function () { impacto(true); }); });
      [0.75, 1.7, 2.7, 3.8, 5.1, 6.5].forEach(function (s) { en(s, cruzar); });
      lluvia(130, 5.5);
      confeti(60, 3.5);
    }
  }

  // ---------- arranque ----------
  function iniciar() {
    root = document.querySelector('.rockg-alert');
    if (!root) {
      // Botrix a veces ejecuta el JS antes de pintar el HTML: reintenta un momento
      intentos += 1;
      if (intentos !== 60) setTimeout(iniciar, 50);
      return;
    }
    if (root.getAttribute('data-rockg-ok')) return;
    root.setAttribute('data-rockg-ok', '1');

    document.documentElement.style.background = 'transparent';
    if (document.body) document.body.style.background = 'transparent';
    capa = root.querySelector('.rockg-particles') || root;

    ordenar();
    ajustarNombre();
    // las fuentes de Google pueden llegar después: vuelve a medir
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustarNombre);
    var nivel = aplicarNivel();
    ocultarInsignia();
    coreografia(nivel);
  }

  iniciar();
})();
`;

export const SHARED_JS = JS_TEMPLATE
  .replace('__NIVELES__', JSON.stringify(NIVELES))
  .replace('__ESCALA__', String(ESCALA))
  .replace('__EMBLEMAS__', JSON.stringify(EMBLEMAS_URL));

/** Escribe con saltos de línea CRLF (igual que el resto del repo en Windows). */
export function toCrlf(text) {
  return text.replace(/\r\n/g, '\n').replace(/\n/g, '\r\n');
}
