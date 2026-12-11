// Piezas de la identidad RocKG 2026 (tomadas de las escenas y marcos OBS del canal).

// Logo "G" (mismo polígono que el logo oficial)
export const LOGO_POINTS =
  '0.0,256.6 244.1,462.5 391.0,336.2 281.6,248.4 187.8,248.4 289.0,338.2 244.3,376.2 101.3,256.6 183.0,187.8 306.0,187.8 438.3,297.5 486.6,257.2 367.3,155.5 551.3,0.0 2.6,0.0 70.6,64.0 375.6,64.0 306.0,123.0 160.8,123.0';

export function logoSvg(clase) {
  return `<svg class="${clase}" viewBox="0 0 551.3 462.5" aria-hidden="true"><polygon points="${LOGO_POINTS}" fill="#ffffff"/></svg>`;
}

// Rayo 3D de las escenas (rojo delante, metálico detrás)
const BOLT = '72.8,0.0 10.4,140.0 52.0,140.0 28.6,250.0 119.6,100.0 75.4,100.0 114.4,0.0';
const BOLT_LUZ = '72.8,0.0 10.4,140.0 52.0,140.0 46.8,165.0 72.8,50.0 91.0,0.0';
const BOLT_SOMBRA = '28.6,250.0 119.6,100.0 75.4,100.0 65.0,130.0 96.2,125.0';

export function boltSvg(clase) {
  return `<svg class="${clase}" viewBox="-10 -10 150 270" aria-hidden="true">` +
    `<g transform="translate(34,26) scale(.78)">` +
    `<polygon points="${BOLT}" fill="#060606" stroke="#060606" stroke-width="12.5" stroke-linejoin="round"/>` +
    `<polygon points="${BOLT}" fill="#d9dbe3"/><polygon points="${BOLT_LUZ}" fill="#ffffff"/><polygon points="${BOLT_SOMBRA}" fill="#8e919e"/></g>` +
    `<g><polygon points="${BOLT}" fill="#060606" stroke="#060606" stroke-width="12.5" stroke-linejoin="round"/>` +
    `<polygon points="${BOLT}" fill="#ff1e1e"/><polygon points="${BOLT_LUZ}" fill="#ff7a7a"/><polygon points="${BOLT_SOMBRA}" fill="#9c0000"/></g>` +
    `</svg>`;
}

// Estallido de cristal (como los del banner): puntas irregulares, determinista
function rng(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

function estrella(seed, puntas, rMin, rMax, rIn) {
  const r = rng(seed);
  const pts = [];
  for (let i = 0; i !== puntas * 2; i += 1) {
    const ang = (Math.PI * i) / puntas + (r() - 0.5) * 0.12;
    const rad = i % 2 ? rIn * (0.8 + r() * 0.4) : rMin + r() * (rMax - rMin);
    pts.push(`${(Math.cos(ang) * rad).toFixed(1)},${(Math.sin(ang) * rad).toFixed(1)}`);
  }
  return pts.join(' ');
}

export function burstSvg(clase, tono, seed) {
  const fuera = estrella(seed, 13, 150, 250, 62);
  const medio = estrella(seed + 7, 13, 110, 190, 50);
  const dentro = estrella(seed + 13, 11, 60, 120, 36);
  const [a, b, c] = tono === 'blanco'
    ? ['#c9ccd6', '#f2f3f7', '#ffffff']
    : ['#9c0000', '#e00b0b', '#ff5a5a'];
  return `<svg class="${clase}" viewBox="-260 -260 520 520" aria-hidden="true">` +
    `<polygon points="${fuera}" fill="#060606" stroke="#ff1a1a" stroke-width="3" stroke-linejoin="miter"/>` +
    `<polygon points="${fuera}" fill="${a}" transform="scale(.94)"/>` +
    `<polygon points="${medio}" fill="${b}"/>` +
    `<polygon points="${dentro}" fill="${c}"/>` +
    `</svg>`;
}
