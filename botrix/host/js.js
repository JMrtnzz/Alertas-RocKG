(function () {
  // RocKG para Botrix: niveles de efectos según la cantidad.
  // Los niveles se editan en scripts/lib/niveles.mjs y se regeneran con el script.
  var NIVELES = {"kicks":[{"min":500,"nivel":1,"titulo":"¡500 KICKS!","insignia":"HOT"},{"min":1000,"nivel":1,"titulo":"¡1.000 KICKS!","insignia":"FIRE"},{"min":2000,"nivel":2,"titulo":"¡2.000 KICKS!","insignia":"MEGA"},{"min":5000,"nivel":2,"titulo":"¡5K KICKS!","insignia":"ÉPICO"},{"min":10000,"nivel":3,"titulo":"¡10K KICKS!","insignia":"ULTRA"},{"min":50000,"nivel":3,"titulo":"¡50K KICKS!","insignia":"LEYENDA","leyenda":true}],"gift":[{"min":5,"nivel":1,"titulo":"¡LLUVIA DE SUBS!","insignia":"COMBO"},{"min":10,"nivel":2,"titulo":"¡TORMENTA DE SUBS!","insignia":"MEGA"},{"min":20,"nivel":3,"titulo":"¡DILUVIO DE SUBS!","insignia":"ÉPICO"},{"min":50,"nivel":3,"titulo":"¡50 SUBS DE GOLPE!","insignia":"LEYENDA","leyenda":true},{"min":100,"nivel":3,"titulo":"¡100+ SUBS REGALADAS!","insignia":"LEYENDA","leyenda":true}],"sub":[{"min":1,"nivel":0,"titulo":"¡NUEVA SUB!","insignia":"BRONCE","emblema":"01_1mes_Bronce_72.png","color":"214 128 58"},{"min":2,"nivel":0,"titulo":"¡RESUB!","insignia":"PLATA","emblema":"02_2meses_Plata_72.png","color":"196 202 214","tinta":"#0a0a0a"},{"min":3,"nivel":0,"titulo":"¡RESUB!","insignia":"ORO","emblema":"03_3meses_Oro_72.png","color":"255 190 20","tinta":"#0a0a0a"},{"min":6,"nivel":0,"titulo":"¡MEDIO AÑO DE SUB!","insignia":"ESMERALDA","emblema":"04_6meses_Esmeralda_72.png","color":"46 214 74","tinta":"#0a0a0a"},{"min":9,"nivel":0,"titulo":"¡9 MESES DE SUB!","insignia":"ZAFIRO","emblema":"05_9meses_Zafiro_72.png","color":"40 178 255","tinta":"#0a0a0a"},{"min":12,"nivel":1,"titulo":"¡UN AÑO DE SUB!","insignia":"AMATISTA","emblema":"06_12meses_Amatista_72.png","color":"178 76 255"},{"min":18,"nivel":1,"titulo":"¡AÑO Y MEDIO DE SUB!","insignia":"RUBÍ","emblema":"07_18meses_Rubi_72.png"},{"min":24,"nivel":2,"titulo":"¡LEYENDA DEL CANAL!","insignia":"LEYENDA","emblema":"08_24meses_Leyenda_72.png","leyenda":true}],"tip":[{"min":10,"nivel":1,"titulo":"¡GRAN DONACIÓN!","insignia":"TOP"},{"min":25,"nivel":2,"titulo":"¡MEGA DONACIÓN!","insignia":"MEGA"},{"min":50,"nivel":3,"titulo":"¡DONACIÓN ÉPICA!","insignia":"LEYENDA","leyenda":true}]};
  var EMBLEMAS = window.ROCKG_EMBLEMAS || "https://cdn.jsdelivr.net/gh/JMrtnzz/Alertas-RocKG@main/assets/emblemas/";

  var SVG = 'http://www.w3.org/2000/svg';
  // tamaño de la tarjeta (igual que ESCALA en scripts/lib/estilos.mjs)
  var E = 0.72;
  var root = null;
  var intentos = 0;

  // ---------- utilidades ----------
  function alMenos(a, b) { return Math.max(a, b) === a; }
  function azar(a, b) { return a + Math.random() * (b - a); }
  function en(seg, fn) { setTimeout(fn, seg * 1000); }

  function limpio(texto) {
    var v = String(texto || '').replace(/\s+/g, ' ').trim();
    // variable sin reemplazar, por ejemplo una palabra entre llaves
    if (/^\{\w+\}$/.test(v)) return '';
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
    if (cuenta && monto && Math.round(monto) === monto && /^[0-9.,\s]+$/.test(limpio(cuenta.textContent))) {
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
