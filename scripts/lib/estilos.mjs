// CSS único de todas las alertas RocKG (lienzo 1920×1080, tarjeta arriba al centro).
//
// Se escribe sin !important y el generador lo añade a cada declaración para ganarle
// al CSS base de Botrix, EXCEPTO a las propiedades que se animan (transform, opacity,
// filter...): un !important en ellas bloquearía las animaciones.

const SIN_IMPORTANT = new Set([
  'transform', 'opacity', 'filter', 'clip-path', 'background-position',
  'letter-spacing', 'will-change', 'transform-origin',
]);

const CSS = String.raw`
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Inter:ital,wght@0,700;0,800;1,700;1,800;1,900&display=swap');

/* =========================================================
   RocKG 2026 · Alertas para Botrix · Fuente OBS 1920×1080
   Generado por scripts/build-alerts.mjs (scripts/lib/estilos.mjs)
   ========================================================= */

/* Botrix pierde reglas cortas cuyo selector termina en ::before, ::after o :empty;
   por eso aquí no hay ninguna (lo que hacía :empty lo hace el JS). */
.container.rockg-alert,
.container.rockg-alert * {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: transparent;
}

/* ---------- lienzo ---------- */
.container.rockg-alert {
  --acc-rgb: 255 26 26;
  --acc: rgb(var(--acc-rgb));
  --tinta: #ffffff;
  --disp: 'Bebas Neue', 'Anton', Impact, Haettenschweiler, 'Arial Black', sans-serif;
  --ui: 'Inter', 'Segoe UI', Arial, sans-serif;
  --cy: 175px;
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  max-height: none;
  max-width: none;
  display: block;
  margin: 0;
  padding: 0;
  float: none;
  overflow: hidden;
  background: transparent;
  border: 0;
  box-shadow: none;
  text-align: left;
  color: #ffffff;
  font-family: var(--ui);
}

/* ---------- capas de efectos ---------- */
.container.rockg-alert .rockg-fx {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
  margin: 0;
  padding: 0;
}

.container.rockg-alert .rockg-fx--back { z-index: 1; }
.container.rockg-alert .rockg-fx--front { z-index: 2; }

.container.rockg-alert .rockg-vignette,
.container.rockg-alert .rockg-glowfield,
.container.rockg-alert .rockg-rays {
  display: none;
  position: absolute;
  pointer-events: none;
}

.container.rockg-alert .rockg-glowfield {
  left: 50%;
  top: var(--cy);
  width: 1300px;
  height: 520px;
  margin: -260px 0 0 -650px;
  background-image: radial-gradient(ellipse at center, rgb(var(--acc-rgb) / 0.3) 0%, rgb(var(--acc-rgb) / 0.08) 38%, rgb(var(--acc-rgb) / 0) 66%);
  animation: rockgAparecer 0.6s ease-out 0.1s both, rockgRespirar 2.6s ease-in-out 0.8s infinite;
}

.container.rockg-alert .rockg-rays {
  --rays-a: 0.42;
  left: 50%;
  top: var(--cy);
  width: 1300px;
  height: 1300px;
  margin: -650px 0 0 -650px;
  animation: rockgRayosEntrar 1.1s cubic-bezier(0.2, 0.9, 0.3, 1) 0.15s both;
}

.container.rockg-alert .rockg-rays::before,
.container.rockg-alert .rockg-rays::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  -webkit-mask-image: radial-gradient(circle, #000 0%, rgb(0 0 0 / 0.9) 12%, rgb(0 0 0 / 0.4) 30%, rgb(0 0 0 / 0) 50%);
  mask-image: radial-gradient(circle, #000 0%, rgb(0 0 0 / 0.9) 12%, rgb(0 0 0 / 0.4) 30%, rgb(0 0 0 / 0) 50%);
}

.container.rockg-alert .rockg-rays::before {
  background-image: repeating-conic-gradient(from 0deg, rgb(var(--acc-rgb) / 0) 0deg 5deg, rgb(var(--acc-rgb) / var(--rays-a)) 8deg 10deg, rgb(var(--acc-rgb) / 0) 13deg 18deg);
  animation: rockgGirar 30s linear infinite;
}

.container.rockg-alert .rockg-rays::after {
  display: var(--rays2, none);
  background-image: repeating-conic-gradient(from 4deg, rgb(255 255 255 / 0) 0deg 13deg, rgb(255 255 255 / 0.3) 14.5deg 15.5deg, rgb(255 255 255 / 0) 17deg 30deg);
  animation: rockgGirarAtras 44s linear infinite;
}

.container.rockg-alert .rockg-vignette {
  --vig-a: 0.2;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: radial-gradient(ellipse 75% 85% at 50% 30%, rgb(var(--acc-rgb) / 0) 55%, rgb(var(--acc-rgb) / var(--vig-a)) 100%);
  animation: rockgAparecer 0.5s ease-out both, rockgRespirar 1.8s ease-in-out 0.6s infinite;
}

/* Alertas normales y nivel 1: nada tapa la pantalla, solo un brillo pegado a la tarjeta.
   Nivel 2 y 3 (KICKs 2.000+, 10+ subs regaladas, donaciones grandes): efectos épicos
   a pantalla completa. Esos tamaños van en vw/vh para que no los cambie la escala. */
.container.rockg-alert.rockg-lvl-1 .rockg-glowfield,
.container.rockg-alert.rockg-lvl-2 .rockg-glowfield,
.container.rockg-alert.rockg-lvl-3 .rockg-glowfield,
.container.rockg-alert.rockg-lvl-2 .rockg-rays,
.container.rockg-alert.rockg-lvl-3 .rockg-rays,
.container.rockg-alert.rockg-lvl-2 .rockg-vignette,
.container.rockg-alert.rockg-lvl-3 .rockg-vignette {
  display: block;
}

.container.rockg-alert.rockg-lvl-2 .rockg-glowfield,
.container.rockg-alert.rockg-lvl-3 .rockg-glowfield {
  width: 83vw;
  height: 70vh;
  margin: -35vh 0 0 -41.5vw;
  background-image: radial-gradient(ellipse at center, rgb(var(--acc-rgb) / 0.4) 0%, rgb(var(--acc-rgb) / 0.13) 34%, rgb(var(--acc-rgb) / 0) 68%);
}

.container.rockg-alert.rockg-lvl-2 .rockg-rays,
.container.rockg-alert.rockg-lvl-3 .rockg-rays {
  width: 110vw;
  height: 110vw;
  margin: -55vw 0 0 -55vw;
}

.container.rockg-alert.rockg-lvl-2 .rockg-rays { --rays-a: 0.55; }
.container.rockg-alert.rockg-lvl-3 .rockg-rays { --rays-a: 0.66; --rays2: block; }
.container.rockg-alert.rockg-lvl-2 .rockg-vignette { --vig-a: 0.14; }
.container.rockg-alert.rockg-lvl-3 .rockg-vignette { --vig-a: 0.32; }

/* relámpagos: tres capas como en las escenas del canal */
.container.rockg-alert .rockg-bolts {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  filter: drop-shadow(0 0 10px rgb(var(--acc-rgb) / 0.9));
}

.container.rockg-alert .rockg-bolt {
  animation: rockgRelampago 0.7s steps(1, end) both;
}

.container.rockg-alert .rockg-bolt-glow,
.container.rockg-alert .rockg-bolt-mid,
.container.rockg-alert .rockg-bolt-core {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: bevel;
}

.container.rockg-alert .rockg-bolt-glow { stroke: rgb(var(--acc-rgb) / 0.5); }
.container.rockg-alert .rockg-bolt-mid { stroke: #ff5a5a; }
.container.rockg-alert .rockg-bolt-core { stroke: #ffffff; }

.container.rockg-alert .rockg-flash {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  background-image: radial-gradient(ellipse at 50% var(--cy), #ffffff 0%, rgb(var(--acc-rgb) / 0.85) 30%, rgb(var(--acc-rgb) / 0.3) 100%);
  opacity: 0;
  animation: rockgDestello 0.55s ease-out both;
}

/* partículas */
.container.rockg-alert .rockg-particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.container.rockg-alert .rockg-p {
  position: absolute;
  display: block;
  width: var(--s);
  height: var(--s);
  margin: 0;
  border-radius: 50%;
  background: var(--c);
  box-shadow: 0 0 8px var(--c), 0 0 18px var(--c);
  pointer-events: none;
  will-change: transform, opacity;
  animation-fill-mode: both;
  animation-iteration-count: 1;
}

.container.rockg-alert .rockg-p--chispa {
  animation-name: rockgChispa;
  animation-timing-function: cubic-bezier(0.12, 0.75, 0.3, 1);
}

.container.rockg-alert .rockg-p--lluvia {
  width: 3px;
  height: calc(var(--s) * 7);
  border-radius: 3px;
  animation-name: rockgLluvia;
  animation-timing-function: linear;
}

/* confeti: fragmentos angulares, como los cristales del banner */
.container.rockg-alert .rockg-p--confeti {
  width: 14px;
  height: 9px;
  border-radius: 0;
  box-shadow: none;
  clip-path: polygon(0 0, 100% 30%, 70% 100%);
  animation-name: rockgConfeti;
  animation-timing-function: cubic-bezier(0.3, 0.15, 0.6, 1);
}

/* ---------- escenario de la tarjeta ---------- */
.container.rockg-alert .rockg-stage {
  position: absolute;
  z-index: 3;
  top: 64px;
  left: 0;
  right: 0;
  width: 1040px;
  margin: 0 auto;
  animation: rockgCaer 0.75s cubic-bezier(0.2, 0.85, 0.3, 1) both;
}

.container.rockg-alert .rockg-shake {
  position: relative;
  z-index: 2;
  filter: drop-shadow(0 0 18px rgb(var(--acc-rgb) / 0.55)) drop-shadow(0 14px 26px rgb(0 0 0 / 0.7));
}

.container.rockg-alert .rockg-shake.rockg-golpe {
  animation: rockgGolpe 0.38s linear both;
}

.container.rockg-alert .rockg-shake.rockg-golpe--fuerte {
  animation: rockgGolpeFuerte 0.5s linear both;
}

/* esquinas HUD blancas */
.container.rockg-alert .rockg-brk {
  position: absolute;
  z-index: 3;
  display: block;
  width: 92px;
  height: 92px;
  overflow: visible;
  pointer-events: none;
}

.container.rockg-alert .rockg-brk path {
  fill: none;
  stroke: #ffffff;
  stroke-width: 5;
}

.container.rockg-alert .rockg-brk--tl {
  top: -22px;
  left: -22px;
  animation: rockgEsquinaA 0.6s cubic-bezier(0.2, 0.9, 0.3, 1) 0.35s both;
}

.container.rockg-alert .rockg-brk--br {
  bottom: -22px;
  right: -22px;
  animation: rockgEsquinaB 0.6s cubic-bezier(0.2, 0.9, 0.3, 1) 0.35s both;
}

/* franjas de peligro */
.container.rockg-alert .rockg-hz {
  position: absolute;
  z-index: 3;
  top: -20px;
  right: 150px;
  width: 238px;
  height: 14px;
  background-image: repeating-linear-gradient(115deg, rgb(var(--acc-rgb) / 1) 0 14px, #0a0a0a 14px 28px);
  clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
  animation: rockgAparecer 0.3s ease-out 0.5s both, rockgParpadeo 1.2s steps(2, end) 1s infinite;
}

/* código de barras */
.container.rockg-alert .rockg-barcode {
  position: absolute;
  z-index: 3;
  left: 46px;
  bottom: -30px;
  width: 300px;
  height: 14px;
  opacity: 0.8;
  background-image: repeating-linear-gradient(90deg, #ffffff 0 3px, rgb(255 255 255 / 0) 3px 8px, #ffffff 8px 10px, rgb(255 255 255 / 0) 10px 14px, #ffffff 14px 21px, rgb(255 255 255 / 0) 21px 25px);
  animation: rockgAparecer 0.4s ease-out 0.6s both;
}

/* rayo 3D de la marca */
.container.rockg-alert .rockg-boltico {
  position: absolute;
  z-index: 4;
  top: -78px;
  right: -40px;
  width: 104px;
  height: 186px;
  overflow: visible;
  filter: drop-shadow(0 0 14px rgb(255 30 30 / 0.9));
  animation: rockgRayoEntra 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) 0.45s both, rockgRayoFlota 4s ease-in-out 1s infinite, rockgRayoFalla 7s linear 1s infinite;
}

/* ---------- tarjeta ---------- */
.container.rockg-alert .rockg-frame {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: center;
  gap: 38px;
  min-height: 250px;
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 30px 64px 30px 40px;
  float: none;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  overflow: hidden;
  background-image: linear-gradient(100deg, rgb(var(--acc-rgb) / 1) 0%, rgb(var(--acc-rgb) / 1) 44%, #ffffff 50%, rgb(var(--acc-rgb) / 1) 56%, rgb(var(--acc-rgb) / 1) 100%);
  background-size: 400% 100%;
  background-position: 120% 0;
  clip-path: polygon(26px 0, 100% 0, 100% calc(100% - 26px), calc(100% - 26px) 100%, 0 100%, 0 26px);
  animation: rockgBorde 5.5s linear 0.8s infinite;
}

.container.rockg-alert .rockg-frame::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: var(--borde, 3px);
  left: var(--borde, 3px);
  right: var(--borde, 3px);
  bottom: var(--borde, 3px);
  clip-path: polygon(25px 0, 100% 0, 100% calc(100% - 25px), calc(100% - 25px) 100%, 0 100%, 0 25px);
  background-image:
    radial-gradient(ellipse 60% 120% at 100% 50%, rgb(var(--acc-rgb) / 0.32) 0%, rgb(var(--acc-rgb) / 0) 70%),
    repeating-linear-gradient(115deg, rgb(255 255 255 / 0.03) 0 1px, rgb(255 255 255 / 0) 1px 10px),
    linear-gradient(180deg, #17171a 0%, #0b0b0d 55%, #060607 100%);
}

/* barrido de luz, como la placa del marco OBS */
.container.rockg-alert .rockg-frame::after {
  content: '';
  position: absolute;
  z-index: 1;
  top: 0;
  bottom: 0;
  left: 0;
  width: 90px;
  pointer-events: none;
  background-image: linear-gradient(90deg, rgb(255 255 255 / 0) 0%, rgb(255 255 255 / 0.22) 50%, rgb(255 255 255 / 0) 100%);
  transform: translateX(-200px) skewX(-14deg);
  animation: rockgBrillo 6.5s ease-in-out 0.9s infinite;
}

.container.rockg-alert .rockg-bar {
  position: absolute;
  z-index: 2;
  top: 26px;
  bottom: 3px;
  left: 3px;
  width: 7px;
  background: rgb(var(--acc-rgb) / 1);
  box-shadow: 0 0 16px rgb(var(--acc-rgb) / 1);
  transform-origin: top;
  animation: rockgBarra 0.5s ease-out 0.3s both;
}

/* ---------- imagen / emote ---------- */
.container.rockg-alert .alert-media-container.rockg-media {
  position: relative;
  top: auto;
  left: auto;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 176px;
  width: 176px;
  height: 176px;
  min-width: 176px;
  max-width: 176px;
  margin: 0;
  padding: 0;
  float: none;
  background: transparent;
  border: 0;
  box-shadow: none;
  animation: rockgSaltar 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.18s both;
}

.container.rockg-alert .rockg-media::before {
  content: '';
  position: absolute;
  top: -14px;
  left: -14px;
  right: -14px;
  bottom: -14px;
  border: 3px solid rgb(var(--acc-rgb) / 1);
  clip-path: polygon(22px 0, 100% 0, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0 100%, 0 22px);
  opacity: 0;
  animation: rockgOnda 0.9s ease-out 0.35s both;
}

.container.rockg-alert .alert-media {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 176px;
  height: 176px;
  margin: 0;
  padding: 0;
  text-align: center;
  overflow: hidden;
  background-image: radial-gradient(circle at 50% 45%, rgb(var(--acc-rgb) / 0.45) 0%, rgb(var(--acc-rgb) / 0.08) 52%, #0b0b0d 78%);
  border: 3px solid rgb(var(--acc-rgb) / 1);
  border-radius: 0;
  box-shadow: inset 0 0 30px rgb(var(--acc-rgb) / 0.35);
  clip-path: polygon(18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 18px);
}

.container.rockg-alert .alert-media img,
.container.rockg-alert .alert-media video {
  display: block;
  position: static;
  float: none;
  width: 140px;
  height: 140px;
  min-width: 0;
  min-height: 0;
  max-width: 140px;
  max-height: 140px;
  margin: auto;
  padding: 0;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  object-fit: contain;
  object-position: center;
  filter: drop-shadow(0 8px 14px rgb(0 0 0 / 0.6));
  animation: rockgFlotar 2.8s ease-in-out 1s infinite;
}

/* emblema de meses (sub): va en la fila del título, junto a la insignia */
.container.rockg-alert .rockg-emblema {
  display: none;
  position: relative;
  z-index: 3;
  flex: none;
  width: 46px;
  height: 46px;
  /* Botrix obliga a toda imagen a medir mínimo 200 a 350 píxeles (.side-view img): se anula */
  min-width: 0;
  min-height: 0;
  max-width: 46px;
  max-height: 46px;
  margin: -8px 0 -8px 2px;
  padding: 0;
  border: 0;
  object-fit: contain;
  filter: drop-shadow(0 0 10px rgb(var(--acc-rgb) / 0.9)) drop-shadow(0 4px 6px rgb(0 0 0 / 0.8));
  animation: rockgEmblema 0.6s cubic-bezier(0.34, 1.7, 0.64, 1) 0.75s both;
}

.container.rockg-alert.rockg-con-emblema .rockg-emblema {
  display: block;
}

/* ---------- textos ---------- */
.container.rockg-alert .alert-text-container.rockg-text-wrap {
  position: relative;
  top: auto;
  left: auto;
  z-index: 2;
  display: flex;
  align-items: center;
  flex: 1 1 auto;
  min-width: 0;
  width: auto;
  height: auto;
  margin: 0;
  padding: 0;
  float: none;
  background: transparent;
  border: 0;
  box-shadow: none;
}

.container.rockg-alert .alert-text {
  position: relative;
  top: auto;
  left: auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  height: auto;
  max-height: none;
  margin: 0;
  padding: 0;
  background: transparent;
  text-shadow: none;
  transform: none;
}

.container.rockg-alert #alert-message {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  width: 100%;
  margin: 0;
  padding: 0;
  text-align: left;
  color: #ffffff;
  font-size: 16px;
  font-weight: 800;
  text-shadow: none;
}

.container.rockg-alert .rockg-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0 0 4px 0;
  padding: 0;
}

.container.rockg-alert .rockg-logo {
  display: block;
  width: 34px;
  height: 29px;
  flex: none;
  filter: drop-shadow(0 0 5px rgb(255 60 60 / 0.9));
  animation: rockgEtiqueta 0.5s ease-out 0.28s both;
}

.container.rockg-alert .rockg-micro {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  padding: 0;
  font-family: var(--ui);
  font-size: 17px;
  font-weight: 800;
  font-style: normal;
  line-height: 1;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: #ff3b3b;
  text-shadow: none;
  white-space: nowrap;
  animation: rockgEtiqueta 0.55s ease-out 0.3s both;
}

.container.rockg-alert .rockg-micro i {
  display: block;
  width: 11px;
  height: 11px;
  background: rgb(var(--acc-rgb) / 1);
  box-shadow: 0 0 12px rgb(var(--acc-rgb) / 1);
  animation: rockgParpadeo 1s steps(2, end) infinite;
}

.container.rockg-alert .rockg-tier-badge {
  display: inline-block;
  margin: 0 0 0 4px;
  padding: 6px 16px 5px;
  font-family: var(--ui);
  font-size: 15px;
  font-weight: 900;
  font-style: italic;
  line-height: 1;
  letter-spacing: 0.2em;
  color: #ffffff;
  text-shadow: none;
  background: rgb(6 6 8 / 0.9);
  border: 2px solid rgb(var(--acc-rgb) / 1);
  box-shadow: 0 0 14px rgb(var(--acc-rgb) / 0.6);
  transform: skewX(-14deg);
  animation: rockgInsignia 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) 0.55s both, rockgLatido 1.2s ease-in-out 1.2s infinite;
}

/* título: placa roja inclinada (como "EN BREVES") */
.container.rockg-alert #line1.rockg-line1 {
  display: inline-block;
  margin: 2px 0 2px 6px;
  padding: 7px 24px 3px 20px;
  font-family: var(--disp);
  font-size: 44px;
  font-weight: 900;
  font-style: italic;
  line-height: 1;
  letter-spacing: 2px;
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--tinta);
  text-shadow: none;
  background-image: linear-gradient(180deg, rgb(var(--acc-rgb) / 1) 0%, rgb(var(--acc-rgb) / 0.85) 100%);
  background-color: #0a0a0a;
  box-shadow: 0 0 0 3px #060607, 0 0 22px rgb(var(--acc-rgb) / 0.6);
  transform: skewX(-14deg);
  animation: rockgGlitch 0.6s steps(1, end) 0.32s both;
}

.container.rockg-alert #line1.rockg-line1 b {
  display: block;
  font-weight: inherit;
  transform: skewX(14deg);
}

/* nombre: letra condensada blanca con sombra dura (como "EMPEZANDO") */
.container.rockg-alert #line2.rockg-line2 {
  position: relative;
  display: block;
  max-width: 100%;
  margin: 4px 0 0 0;
  padding: 4px 22px 10px 2px;
  font-family: var(--disp);
  font-size: 104px;
  font-weight: 900;
  font-style: italic;
  line-height: 0.92;
  letter-spacing: 2px;
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #ffffff;
  background: transparent;
  -webkit-text-fill-color: currentColor;
  text-shadow: 6px 6px 0 rgb(var(--acc-rgb) / 0.85), 0 0 34px rgb(var(--acc-rgb) / 0.5);
  animation: rockgNombre 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.48s both;
}

.container.rockg-alert #line2.rockg-line2::before {
  content: attr(data-t);
  position: absolute;
  top: 4px;
  left: 2px;
  opacity: 0;
  text-shadow: none;
  pointer-events: none;
  color: rgb(var(--acc-rgb) / 1);
  -webkit-text-fill-color: rgb(var(--acc-rgb) / 1);
  animation: rockgGlitchA 3.4s steps(1, end) 1.2s infinite;
}

.container.rockg-alert #line2.rockg-line2::after {
  content: attr(data-t);
  position: absolute;
  top: 4px;
  left: 2px;
  opacity: 0;
  text-shadow: none;
  pointer-events: none;
  color: #ffffff;
  -webkit-text-fill-color: #ffffff;
  animation: rockgGlitchB 3.4s steps(1, end) 1.2s infinite;
}

.container.rockg-alert .rockg-amount {
  display: flex;
  align-items: baseline;
  gap: 14px;
  width: auto;
  margin: 2px 0 0 4px;
  padding: 0;
  float: none;
  clear: none;
  animation: rockgMonto 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.62s both;
}

.container.rockg-alert .rockg-amount-num,
.container.rockg-alert .rockg-tip-amount {
  font-family: var(--disp);
  font-size: 66px;
  font-weight: 900;
  font-style: italic;
  line-height: 1;
  letter-spacing: 2px;
  color: #ffffff;
  text-shadow: 4px 4px 0 rgb(var(--acc-rgb) / 0.85), 0 0 22px rgb(var(--acc-rgb) / 0.45);
  font-variant-numeric: tabular-nums;
}

.container.rockg-alert .rockg-tip-amount {
  display: block;
  margin: 2px 0 0 4px;
  padding: 0;
  animation: rockgMonto 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.62s both;
}

.container.rockg-alert .rockg-amount-label {
  font-family: var(--ui);
  font-size: 19px;
  font-weight: 900;
  font-style: italic;
  line-height: 1;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgb(var(--acc-rgb) / 1);
  text-shadow: none;
}

.container.rockg-alert #custom-message.rockg-msg {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  max-width: 100%;
  margin: 12px 0 0 0;
  padding: 9px 18px 9px 16px;
  font-family: var(--ui);
  font-size: 22px;
  font-weight: 700;
  font-style: italic;
  line-height: 1.28;
  text-align: left;
  color: #e9e9ee;
  text-shadow: none;
  background: rgb(6 6 8 / 0.82);
  border-left: 5px solid rgb(var(--acc-rgb) / 1);
  box-shadow: inset 0 0 0 1px rgb(var(--acc-rgb) / 0.35);
  animation: rockgMensaje 0.5s ease-out 0.85s both;
}

/* ---------- nivel 2+: rayos 3D a los lados ---------- */
.container.rockg-alert .rockg-zap,
.container.rockg-alert .rockg-burst {
  display: none;
  position: absolute;
  z-index: 0;
  overflow: visible;
  pointer-events: none;
}

.container.rockg-alert .rockg-zap {
  top: -30px;
  width: 168px;
  height: 300px;
  filter: drop-shadow(0 0 18px rgb(255 30 30 / 0.9));
}

.container.rockg-alert .rockg-zap--izq {
  left: -176px;
  animation: rockgZapIzq 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.25s both, rockgRayoFalla 5s linear 1s infinite;
}

.container.rockg-alert .rockg-zap--der {
  right: -176px;
  animation: rockgZapDer 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.4s both, rockgRayoFalla 5s linear 1.6s infinite;
}

.container.rockg-alert.rockg-lvl-2 .rockg-zap,
.container.rockg-alert.rockg-lvl-3 .rockg-zap {
  display: block;
}

/* ---------- nivel 3: estallidos de cristal (como el banner) ---------- */
.container.rockg-alert .rockg-burst {
  top: 50%;
  width: 560px;
  height: 560px;
  margin-top: -280px;
  filter: drop-shadow(0 0 24px rgb(255 30 30 / 0.6));
}

.container.rockg-alert .rockg-burst--izq {
  left: -380px;
  animation: rockgCristalIzq 0.7s cubic-bezier(0.2, 1.4, 0.4, 1) 0.1s both, rockgCristalGira 26s linear 0.8s infinite;
}

.container.rockg-alert .rockg-burst--der {
  right: -380px;
  animation: rockgCristalDer 0.7s cubic-bezier(0.2, 1.4, 0.4, 1) 0.2s both, rockgCristalGira 30s linear 0.9s infinite reverse;
}

.container.rockg-alert.rockg-lvl-3 .rockg-burst {
  display: block;
}

.container.rockg-alert.rockg-lvl-3 .rockg-zap {
  top: -60px;
}

/* ---------- leyenda: nombre cromado y placa blanca ---------- */
.container.rockg-alert.rockg-leyenda #line2.rockg-line2 {
  color: #ffffff;
  background-image: linear-gradient(180deg, #ffffff 0%, #ffffff 46%, #b9bcc8 54%, #eef0f5 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: none;
  filter: drop-shadow(6px 6px 0 rgb(200 0 0 / 1)) drop-shadow(0 0 26px rgb(255 26 26 / 0.6));
}

.container.rockg-alert.rockg-leyenda #line1.rockg-line1 {
  color: #0a0a0a;
  background-image: linear-gradient(180deg, #ffffff 0%, #d9dbe3 100%);
  box-shadow: 0 0 0 3px #060607, 0 0 0 6px rgb(var(--acc-rgb) / 1), 0 0 26px rgb(255 255 255 / 0.5);
}

.container.rockg-alert.rockg-leyenda .rockg-tier-badge {
  color: #0a0a0a;
  background: #ffffff;
}

.container.rockg-alert.rockg-lvl-3 .rockg-frame {
  --borde: 4px;
}

/* ---------- seguidor: tira compacta ----------
   Es la alerta que más salta, así que ocupa una sola línea arriba al centro. */
.container.rockg-alert.rockg-alert--follow .rockg-stage {
  top: 40px;
  width: fit-content;
  min-width: 620px;
  max-width: 1200px;
}

.container.rockg-alert.rockg-alert--follow .rockg-media,
.container.rockg-alert.rockg-alert--follow .rockg-hz,
.container.rockg-alert.rockg-alert--follow .rockg-boltico,
.container.rockg-alert.rockg-alert--follow .rockg-barcode,
.container.rockg-alert.rockg-alert--follow .rockg-micro,
.container.rockg-alert.rockg-alert--follow .rockg-tier-badge,
.container.rockg-alert.rockg-alert--follow .rockg-brk--br {
  display: none;
}

.container.rockg-alert.rockg-alert--follow .rockg-frame {
  min-height: 0;
  gap: 0;
  padding: 18px 46px 18px 34px;
  clip-path: polygon(18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 18px);
}

.container.rockg-alert.rockg-alert--follow .rockg-bar {
  top: 18px;
}

.container.rockg-alert.rockg-alert--follow .rockg-brk {
  width: 60px;
  height: 60px;
  top: -14px;
  left: -14px;
}

.container.rockg-alert.rockg-alert--follow #alert-message {
  flex-direction: row;
  align-items: center;
  gap: 22px;
}

.container.rockg-alert.rockg-alert--follow .rockg-head {
  margin: 0;
}

.container.rockg-alert.rockg-alert--follow #line1.rockg-line1 {
  flex: none;
  margin: 0 0 0 4px;
  padding: 7px 18px 3px 16px;
  font-size: 30px;
}

.container.rockg-alert.rockg-alert--follow #line2.rockg-line2 {
  flex: 0 1 auto;
  min-width: 0;
  margin: 0;
  padding: 4px 14px 6px 2px;
  font-size: 66px;
  text-shadow: 4px 4px 0 rgb(var(--acc-rgb) / 0.85), 0 0 22px rgb(var(--acc-rgb) / 0.45);
}

/* ---------- animaciones ---------- */
@keyframes rockgCaer {
  0% { opacity: 0; transform: translateY(-280px) scale(0.92, 0.7) skewX(-12deg); }
  55% { opacity: 1; transform: translateY(14px) scale(1.02, 1.04) skewX(2deg); }
  78% { transform: translateY(-4px) scale(1, 1) skewX(0deg); }
  100% { opacity: 1; transform: none; }
}

@keyframes rockgGolpe {
  0%, 100% { transform: none; }
  20% { transform: translate(-6px, 3px) rotate(-0.4deg); }
  40% { transform: translate(5px, -3px) rotate(0.3deg); }
  60% { transform: translate(-4px, 2px); }
  80% { transform: translate(2px, -1px); }
}

@keyframes rockgGolpeFuerte {
  0%, 100% { transform: none; }
  10% { transform: translate(-14px, 6px) rotate(-1deg) scale(1.02); }
  25% { transform: translate(12px, -8px) rotate(0.8deg); }
  40% { transform: translate(-9px, 5px) rotate(-0.5deg); }
  55% { transform: translate(7px, -4px); }
  70% { transform: translate(-4px, 2px); }
  85% { transform: translate(2px, -1px); }
}

@keyframes rockgEsquinaA {
  from { opacity: 0; transform: translate(-40px, -40px); }
  to { opacity: 1; transform: none; }
}

@keyframes rockgEsquinaB {
  from { opacity: 0; transform: translate(40px, 40px); }
  to { opacity: 1; transform: none; }
}

@keyframes rockgBorde {
  0% { background-position: 120% 0; }
  40%, 100% { background-position: -20% 0; }
}

@keyframes rockgBrillo {
  0%, 55% { transform: translateX(-200px) skewX(-14deg); }
  80%, 100% { transform: translateX(1200px) skewX(-14deg); }
}

@keyframes rockgBarra {
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
}

@keyframes rockgSaltar {
  0% { opacity: 0; transform: scale(0.3) rotate(-18deg); }
  100% { opacity: 1; transform: scale(1) rotate(0deg); }
}

@keyframes rockgOnda {
  0% { opacity: 0.95; transform: scale(0.6); }
  100% { opacity: 0; transform: scale(1.6); }
}

@keyframes rockgFlotar {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-7px) rotate(-2deg); }
}

@keyframes rockgEmblema {
  0% { opacity: 0; transform: scale(0) rotate(-40deg); }
  100% { opacity: 1; transform: scale(1) rotate(0deg); }
}

@keyframes rockgEtiqueta {
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: none; }
}

@keyframes rockgParpadeo {
  50% { opacity: 0.4; }
}

@keyframes rockgInsignia {
  0% { opacity: 0; transform: skewX(-14deg) scale(0.2); }
  100% { opacity: 1; transform: skewX(-14deg) scale(1); }
}

@keyframes rockgLatido {
  0%, 100% { filter: brightness(1); }
  50% { filter: brightness(1.4); }
}

@keyframes rockgGlitch {
  0% { opacity: 0; transform: translateX(-40px) skewX(-14deg); clip-path: inset(0 0 100% 0); }
  10% { opacity: 1; transform: translateX(18px) skewX(-26deg); clip-path: inset(10% 0 55% 0); }
  20% { transform: translateX(-12px) skewX(-14deg); clip-path: inset(60% 0 4% 0); }
  30% { transform: translateX(7px) skewX(-6deg); clip-path: inset(24% 0 30% 0); }
  45% { transform: translateX(-3px) skewX(-14deg); clip-path: inset(0 0 0 0); }
  60% { transform: translateX(2px) skewX(-14deg); clip-path: inset(40% 0 38% 0); }
  75%, 100% { opacity: 1; transform: skewX(-14deg); clip-path: inset(-30% -10% -30% -10%); }
}

@keyframes rockgNombre {
  0% { opacity: 0; transform: translateX(80px) scale(0.8) skewX(-12deg); }
  100% { opacity: 1; transform: none; }
}

/* glitch periódico del nombre (como el título de las escenas) */
@keyframes rockgGlitchA {
  0%, 84%, 100% { opacity: 0; transform: none; clip-path: inset(0 0 0 0); }
  86% { opacity: 1; transform: translateX(-16px); clip-path: inset(18% 0 62% 0); }
  90% { opacity: 1; transform: translateX(12px); clip-path: inset(58% 0 26% 0); }
  94% { opacity: 1; transform: translateX(-8px); clip-path: inset(36% 0 48% 0); }
}

@keyframes rockgGlitchB {
  0%, 84%, 100% { opacity: 0; transform: none; clip-path: inset(0 0 0 0); }
  86% { opacity: 1; transform: translateX(18px); clip-path: inset(42% 0 44% 0); }
  90% { opacity: 1; transform: translateX(-14px); clip-path: inset(78% 0 8% 0); }
  94% { opacity: 1; transform: translateX(9px); clip-path: inset(8% 0 80% 0); }
}

@keyframes rockgMonto {
  0% { opacity: 0; transform: translateY(18px) scale(0.6); }
  100% { opacity: 1; transform: none; }
}

@keyframes rockgMensaje {
  from { opacity: 0; transform: translateX(-20px); }
  to { opacity: 1; transform: none; }
}

@keyframes rockgRayoEntra {
  0% { opacity: 0; transform: translateY(-60px) scale(0.4) rotate(30deg); }
  100% { opacity: 1; transform: rotate(10deg); }
}

@keyframes rockgRayoFlota {
  0%, 100% { transform: translateY(-6px) rotate(10deg); }
  50% { transform: translateY(6px) rotate(10deg); }
}

@keyframes rockgRayoFalla {
  0%, 58%, 64%, 100% { opacity: 1; }
  59% { opacity: 0.3; }
  60% { opacity: 1; }
  62% { opacity: 0.5; }
}

@keyframes rockgZapIzq {
  0% { opacity: 0; transform: translate(80px, -120px) scale(0.3) rotate(-30deg); }
  100% { opacity: 1; transform: rotate(-12deg); }
}

@keyframes rockgZapDer {
  0% { opacity: 0; transform: translate(-80px, -120px) scale(0.3) rotate(40deg) scaleX(-1); }
  100% { opacity: 1; transform: rotate(14deg) scaleX(-1); }
}

@keyframes rockgCristalIzq {
  0% { opacity: 0; transform: translateX(260px) scale(0.2) rotate(-90deg); }
  100% { opacity: 1; transform: none; }
}

@keyframes rockgCristalDer {
  0% { opacity: 0; transform: translateX(-260px) scale(0.2) rotate(90deg); }
  100% { opacity: 1; transform: none; }
}

@keyframes rockgCristalGira {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes rockgAparecer {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes rockgRespirar {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

@keyframes rockgRayosEntrar {
  0% { opacity: 0; transform: scale(0.4); }
  100% { opacity: 1; transform: scale(1); }
}

@keyframes rockgGirar {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes rockgGirarAtras {
  from { transform: rotate(360deg); }
  to { transform: rotate(0deg); }
}

/* parpadeo del rayo, igual que en las escenas */
@keyframes rockgRelampago {
  0% { opacity: 0.95; }
  12% { opacity: 0; }
  22% { opacity: 0.8; }
  34% { opacity: 0.1; }
  46% { opacity: 0.6; }
  60%, 100% { opacity: 0; }
}

@keyframes rockgDestello {
  0% { opacity: 0; }
  12% { opacity: var(--o, 0.4); }
  100% { opacity: 0; }
}

@keyframes rockgChispa {
  0% { opacity: 1; transform: translate(0, 0) scale(1.3); }
  70% { opacity: 1; transform: translate(calc(var(--dx) * 0.85), calc(var(--dy) * 0.85)) scale(0.9); }
  100% { opacity: 0; transform: translate(var(--dx), calc(var(--dy) + 90px)) scale(0.3); }
}

@keyframes rockgLluvia {
  0% { opacity: 0; transform: translate(0, 0); }
  10% { opacity: 1; }
  85% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--dx), var(--dy)); }
}

@keyframes rockgConfeti {
  0% { opacity: 0; transform: translate(0, 0) rotate(0deg) rotateX(0deg); }
  8% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--dx), var(--dy)) rotate(var(--rot)) rotateX(900deg); }
}
`;

/** Añade !important a las declaraciones fuera de @keyframes (salvo animables y variables). */
function blindar(css) {
  let out = '';
  let depth = 0;
  let keyframesDepth = -1;
  let declStart = 0;
  for (let i = 0; i !== css.length; i += 1) {
    const ch = css[i];
    if (ch === '{') {
      const header = css.slice(declStart, i).trim();
      if (header.startsWith('@keyframes')) keyframesDepth = depth;
      depth += 1;
      out += ch;
      declStart = i + 1;
      continue;
    }
    if (ch === '}') {
      depth -= 1;
      if (depth === keyframesDepth) keyframesDepth = -1;
      out += ch;
      declStart = i + 1;
      continue;
    }
    if (ch === ';' && depth !== 0 && keyframesDepth === -1) {
      const decl = css.slice(declStart, i);
      const prop = decl.split(':')[0].replace(/\/\*[\s\S]*?\*\//g, '').trim();
      if (!prop.startsWith('--') && !SIN_IMPORTANT.has(prop) && !/!important\s*$/.test(decl)) {
        out = out.replace(/\s*$/, '') + ' !important';
      }
      out += ch;
      declStart = i + 1;
      continue;
    }
    out += ch;
    // los comentarios no cuentan como inicio de declaración
    if (ch === '/' && css[i + 1] === '*') {
      const end = css.indexOf('*/', i + 2);
      out += css.slice(i + 1, end + 2);
      i = end + 1;
      declStart = i + 1;
    }
  }
  return out;
}

// Tamaño general de la tarjeta (1 = diseño original a 1920×1080).
// 0.72 la deja más discreta para que no tape el directo.
export const ESCALA = 0.72;

// Multiplica todos los px del CSS por la escala (bordes finos nunca bajan de 1px).
function escalar(css, f) {
  return css.replace(/(-?\d*\.?\d+)px/g, (m, n) => {
    const v = parseFloat(n);
    let r = Math.round(v * f * 10) / 10;
    if (Math.abs(v) >= 1 && Math.abs(r) < 1) r = Math.sign(v);
    return r + 'px';
  });
}

export function renderCss() {
  return blindar(escalar(CSS.trim(), ESCALA)) + '\n';
}
