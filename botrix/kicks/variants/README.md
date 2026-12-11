# Variantes KICKs por nivel — RocKG

**Normalmente no las necesitas:** la alerta de [`botrix/kicks/`](../) cambia de nivel sola según la cantidad.
Usa estas carpetas solo si quieres otra imagen o sonido por nivel en Botrix.

Cada carpeta = una variante en Botrix con condición `amount >= …`. Ordénalas de mayor a menor (50000 arriba).

| Carpeta | Condición | Nivel | Título |
|---------|-----------|-------|--------|
| [500/](500/) | amount >= 500 | 1 | ¡500 KICKS! · HOT |
| [1000/](1000/) | amount >= 1000 | 1 | ¡1.000 KICKS! · FIRE |
| [2000/](2000/) | amount >= 2000 | 2 | ¡2.000 KICKS! · MEGA |
| [5000/](5000/) | amount >= 5000 | 2 | ¡5K KICKS! · ÉPICO |
| [10000/](10000/) | amount >= 10000 | 3 | ¡10K KICKS! · ULTRA |
| [50000/](50000/) | amount >= 50000 | 3 | ¡50K KICKS! · LEYENDA |

1. **Html** → pegar `html.html` entero
2. **CSS** → `css.css` (es el mismo en todas las alertas)
3. **JavaScript** → `js.js`
4. El campo de texto del panel no se usa
5. OBS: fuente **1920×1080** + `obs-custom-css.txt`

Preview: [previews/kicks-tiers.html](../../../previews/kicks-tiers.html)
