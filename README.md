<div align="center">

# Alertas RocKG

**Pack de alertas personalizadas para KICK · Botrix · OBS**

Estilo RocKG 2026: lienzo 1920×1080, placa angular arriba al centro y efectos que crecen con el evento: rayos de luz, relámpagos, estallidos de cristal y lluvia de chispas.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![KICK](https://img.shields.io/badge/KICK-53FC18?style=for-the-badge&logo=kick&logoColor=black)](https://kick.com)
[![OBS](https://img.shields.io/badge/OBS_Studio-302E31?style=for-the-badge&logo=obsstudio&logoColor=white)](https://obsproject.com)

[Ver preview local](#-preview-local) · [Instalar en Botrix](#-instalación-en-botrix) · [Documentación técnica](#-documentación-técnica)

</div>

---

## Sobre el proyecto

Repositorio de **ejemplo público** con el set completo de alertas del canal **RocKG** en [KICK](https://kick.com). Cada evento del stream — follow, sub, gift, host, propina y KICKs — tiene su propio diseño coherente con la identidad visual del canal.

El código está organizado para que puedas:

- **Previsualizar** todas las alertas en el navegador, sin conectar Botrix
- **Copiar y pegar** HTML, CSS y JS directamente en el panel de Botrix
- **Entender** cómo se estructura una alerta custom para KICK + OBS
- **Adaptar** colores, textos y animaciones a otro canal

> Las imágenes (emotes, logo, mascota) se suben desde el panel de Botrix. Las de `assets/` solo se usan en las previews.

---

## Identidad RocKG 2026

Sigue el mismo lenguaje que las escenas y marcos OBS del canal:

| | Color | Uso |
|:---:|:---:|-----|
| 🔴 | `#FF1A1A` | Borde, placas, sombras duras y brillo |
| ⬛ | `#060607` → `#17171A` | Fondo de la tarjeta con rayado diagonal |
| ⬜ | `#FFFFFF` | Nombre, esquinas HUD, cromado del nivel leyenda |

- **Tipografía:** [Bebas Neue](https://fonts.google.com/specimen/Bebas+Neue) / [Anton](https://fonts.google.com/specimen/Anton) en cursiva para títulos y nombre, [Inter](https://fonts.google.com/specimen/Inter) para textos pequeños (igual que las escenas, que usan Segoe UI / Inter)
- **Piezas:** logo G, rayo 3D rojo y metálico, placa inclinada `skewX(-14deg)`, esquinas HUD blancas, franjas de peligro, código de barras, micro‑texto `// …` con cuadro que parpadea, estallidos de cristal del banner
- **Sombra del nombre:** dura, `6px 6px 0` en rojo, como "EMPEZANDO"

Las piezas de marca están en [`scripts/lib/marca.mjs`](scripts/lib/marca.mjs).

---

## Alertas incluidas

| Evento | Carpeta | Título | Sube de nivel |
|--------|---------|--------|---------------|
| Seguidores | [`botrix/follow/`](botrix/follow/) | ¡NUEVO SEGUIDOR! | — |
| Suscripción | [`botrix/sub/`](botrix/sub/) | ¡NUEVA SUB! / ¡RESUB! | Emblema y color por meses |
| Sub regalada | [`botrix/gift/`](botrix/gift/) | ¡REGALÓ SUBS! | 5, 10, 20, 50 y 100 subs |
| Host | [`botrix/host/`](botrix/host/) | ¡NUEVO HOST! | — |
| Propina | [`botrix/tip/`](botrix/tip/) | ¡DONACIÓN! | 10, 25 y 50 |
| KICKs | [`botrix/kicks/`](botrix/kicks/) | ¡KICKS RECIBIDOS! | 500 a 50.000 KICKs |

### Niveles de efectos

Cada alerta lee `{amount}` y elige su nivel **sola**, sin variantes en Botrix.

| Nivel | Efectos | Cuándo |
|:-----:|---------|--------|
| 0 | Tarjeta que cae con rebote, título glitch, esquineros, brillo, onda y chispas junto al emote | Todas las alertas normales |
| 1 | + rayos de luz girando detrás de la tarjeta, halo de color, insignia | KICKs 500–1.999 · 5–9 subs regaladas · donación 10+ · sub de 12 meses |
| 2 | + relámpagos que golpean la tarjeta, rayos 3D a los lados, sacudida leve, chispas cayendo | KICKs 2.000–9.999 · 10–19 subs · donación 25+ · sub de 24 meses |
| 3 | + destello de pantalla, relámpagos de lado a lado, sacudida fuerte, estallidos de cristal blanco y rojo, lluvia de chispas y fragmentos | KICKs 10.000+ · 20+ subs · donación 50+ |

| KICKs | Nivel | Título | Insignia |
|------:|:-----:|--------|----------|
| 500 | 1 | ¡500 KICKS! | HOT |
| 1.000 | 1 | ¡1.000 KICKS! | FIRE |
| 2.000 | 2 | ¡2.000 KICKS! | MEGA |
| 5.000 | 2 | ¡5K KICKS! | ÉPICO |
| 10.000 | 3 | ¡10K KICKS! | ULTRA |
| 50.000 | 3 | ¡50K KICKS! (placa blanca y nombre cromado) | LEYENDA |

Los mínimos, títulos e insignias se cambian en [`scripts/lib/niveles.mjs`](scripts/lib/niveles.mjs) y luego se [regenera el código](#regenerar-el-código). **Revisa los de propinas**: dependen de la moneda en que te llegan las donaciones en Botrix.

La cantidad cuenta desde 0 al aparecer, los nombres largos se achican para caber y las etiquetas pasan a singular con 1 (1 SUB, 1 KICK, 1 MES).

### Lo que permite Kick

- **KICKs:** ya no hay catálogo de regalos. El selector de Kick solo ofrece 1, 10, 50, 100, 500, 1.000, 2.000, 5.000, 10.000 y 50.000 KICKs, y cada envío lleva un mensaje fijado en el chat. Por eso los niveles usan esos montos y la alerta muestra el mensaje.
- **Subs regaladas:** hasta 500 en una sola compra. Hay niveles hasta 100+.
- **Insignias de KICKs del canal:** Kick las da al acumular KICKs, pero no llegan como evento a Botrix, así que no tienen alerta.

### Emblemas de sub por meses

Si Botrix envía los meses en `{amount}`, la alerta de sub muestra el emblema del canal y toma su color:

| Meses | Emblema | Título | Nivel |
|------:|---------|--------|:-----:|
| 1 | Bronce | ¡NUEVA SUB! | 0 |
| 2 | Plata | ¡RESUB! | 0 |
| 3 | Oro | ¡RESUB! | 0 |
| 6 | Esmeralda | ¡MEDIO AÑO DE SUB! | 0 |
| 9 | Zafiro | ¡9 MESES DE SUB! | 0 |
| 12 | Amatista | ¡UN AÑO DE SUB! | 1 |
| 18 | Rubí | ¡AÑO Y MEDIO DE SUB! | 1 |
| 24 | Leyenda | ¡LEYENDA DEL CANAL! | 2 |

Los emblemas están en [`assets/emblemas/`](assets/emblemas/) y Botrix los carga desde GitHub con jsDelivr (`EMBLEMAS_URL` en `niveles.mjs`). **Para que se vean en el stream, el repo tiene que estar subido (push) y ser público.** Si no cargan, la alerta sale igual, sin emblema.

### Variantes de KICKs (opcional)

[`botrix/kicks/variants/`](botrix/kicks/variants/) tiene una carpeta por nivel con el nivel **fijo**. Solo hacen falta si quieres otra imagen o sonido por nivel usando las variantes de Botrix (`amount >= …`, ordenadas de mayor a menor).

Cada carpeta de alerta contiene:

```
botrix/follow/
├── html.html      → pestaña Html de Botrix
├── css.css        → pestaña CSS (es el mismo en todas las alertas)
├── js.js          → pestaña JavaScript (es el mismo en todas las alertas)
└── preview.html   → vista previa a 1920×1080 en el navegador
```

Los archivos `botrix/*.html` son referencias combinadas.

> **No edites `html.html`, `css.css` ni `js.js` a mano.** Se generan desde `scripts/lib/` (ver [Regenerar el código](#regenerar-el-código)).

---

## Estructura del repositorio

```
Alertas-RocKG/
│
├── botrix/                    # Código para pegar en Botrix
│   ├── follow/  sub/  gift/
│   ├── host/    tip/   kicks/
│   │   └── variants/          # Niveles fijos de KICKs (opcional)
│   └── *.html                 # Referencia combinada por tipo
│
├── scripts/
│   ├── build-alerts.mjs       # Genera las 6 alertas y las previews
│   ├── generate-kicks-variants.mjs
│   └── lib/
│       ├── niveles.mjs        # Mínimos, títulos e insignias de cada nivel
│       ├── estilos.mjs        # Todo el CSS (diseño y animaciones)
│       ├── botrix.mjs         # HTML y JS (efectos, relámpagos, partículas)
│       ├── marca.mjs          # Logo G, rayo 3D y estallidos de cristal
│       └── previews.mjs       # Páginas de preview
│
├── previews/
│   ├── todas-las-alertas.html # Galería de todas las alertas
│   ├── kicks-tiers.html       # Galería de los niveles de KICKs
│   └── escenas/               # Una página 1920×1080 por escena
│
├── assets/                    # Imágenes de las previews
│   └── emblemas/              # Emblemas de sub (los usa la alerta en vivo)
└── obs-custom-css.txt         # Fondo transparente para OBS
```

---

## Preview local

Abre en tu navegador:

```
previews/todas-las-alertas.html
previews/kicks-tiers.html
```

Cada recuadro muestra la fuente de OBS completa reducida. **↻ Repetir** reinicia la animación y **Abrir 1920×1080** la muestra a tamaño real (clic en la página para repetir).

---

## Instalación en Botrix

### Requisitos previos

1. Cuenta en [botrix.live](https://botrix.live) → **Login with Kick**
2. El bot `botrixlive` debe ser **moderador** en tu canal KICK

### Pasos por cada alerta

```
Settings → Alerts → [pestaña del evento]
```

1. **Sube la imagen** del emote o logo (botón verde de upload)
2. **Campo de texto del panel** → da igual lo que pongas: el HTML no usa `{text}`. El título va fijo y el nombre sale de `{name}`.
3. **Custom Code** → pega el contenido de la carpeta:

| Campo Botrix | Archivo |
|--------------|---------|
| Html | `html.html` |
| CSS | `css.css` |
| JavaScript | `js.js` |
| Campos personalizados | no modificar |

4. **Duración** → ver tabla abajo
5. **Test Alert** para probar
6. Copia la **Widget URL** → OBS → **Browser Source** a 1920×1080

### Ajustes del panel recomendados

| Opción | Valor |
|--------|-------|
| Duración: follow, sub, host | 6 segundos |
| Duración: gift, tip, KICKs | 8–9 segundos (los efectos de nivel 3 duran ~8 s) |
| Animación de entrada | Ninguna o Fade (la tarjeta ya tiene su entrada) |
| Disposición, fuente y colores del panel | Irrelevantes — el CSS custom los sobreescribe |

### Variables Botrix

```
{name}        → Nombre del viewer
{amount}      → Cantidad (subs, propina, viewers, KICKs) — decide el nivel
{message}     → Mensaje del viewer
{img}         → Imagen/GIF/video subido en el panel
{animation}   → Clase de animación (en #line2)
{disposition} → Clase de disposición (en .container)
{transition}  → Clase de transición (en .container)
```

---

## Configuración en OBS

| Campo | Valor |
|-------|-------|
| Ancho | `1920` |
| Alto | `1080` |
| FPS | `60` (o `30` si tu PC va justo) |
| Posición | Toda la pantalla, encima del juego y la cámara |
| Actualizar navegador cuando la escena esté activa | ✓ |
| CSS personalizado | Pegar `obs-custom-css.txt` |

Si tu lienzo de OBS no es 1920×1080, deja la fuente a 1920×1080 y estírala para cubrir la pantalla.

Después de editar código en Botrix: clic derecho en la fuente → **Actualizar**.

---

## Documentación técnica

### Arquitectura de una alerta

```mermaid
flowchart LR
    A[Evento KICK] --> B[Botrix]
    B --> C[Reemplaza variables]
    C --> D[HTML + CSS + JS]
    D --> E[JS elige el nivel con amount]
    E --> F[OBS Browser Source 1920×1080]
```

### Capas

```
.container.rockg-alert         lienzo fijo 100vw × 100vh
├── .rockg-fx--back            viñeta, halo y rayos de luz (detrás)
├── .rockg-stage               tarjeta arriba al centro (1000 px)
│   └── .rockg-shake           recibe la sacudida
│       ├── esquineros
│       └── .rockg-frame       borde animado + interior oscuro
│           ├── .alert-media   {img}
│           └── #alert-message tag, insignia, #line1 (título), #line2 ({name}), cantidad
│               #custom-message {message}
└── .rockg-fx--front           relámpagos (SVG), partículas y destellos (delante)
```

### Cómo procesa Botrix el custom code

- Reemplaza `{name}`, `{amount}`, `{message}`, `{img}`, `{text}`, `{animation}`, `{disposition}` y `{transition}` antes de usar el código. Por si lo hace también en las pestañas CSS/JS, ni el CSS ni el JS llevan esas palabras entre llaves.
- Si no hay cantidad, `{amount}` llega como `0` (la alerta la oculta).
- La pestaña JavaScript se rechaza si contiene etiquetas HTML: el JS no usa `<` ni `>`.
- Debajo de tu CSS sigue cargando su CSS base (`.center-view`, `.side-view`, texto centrado, sombras negras). El CSS generado lleva `!important` en todo lo que Botrix toca, salvo en las propiedades animadas.

### JavaScript (`js.js`)

1. Fondo transparente en `html` y `body`
2. Oculta la cantidad o el mensaje si llegan vacíos
3. Achica los nombres largos hasta que quepan
4. Elige el nivel según `{amount}` (o el fijo de una variante), cambia título e insignia y cuenta la cantidad desde 0
5. Lanza la coreografía del nivel: chispas, relámpagos SVG generados al azar, destellos, sacudidas, lluvia y confeti
6. Reintenta unos instantes si Botrix ejecuta el JS antes de pintar el HTML

Los destellos están espaciados (máximo ~2 por segundo) para no molestar la vista.

---

## Regenerar el código

Necesitas [Node.js](https://nodejs.org) (sin dependencias). Desde la raíz del repo:

```
node scripts/build-alerts.mjs
node scripts/generate-kicks-variants.mjs
```

El primero rehace `html.html`, `css.css`, `js.js` y `preview.html` de las 6 alertas, los `botrix/*.html` combinados y las previews. El segundo rehace las variantes de KICKs.

---

## Personalización

| Qué cambiar | Dónde |
|-------------|-------|
| Mínimos, títulos e insignias por nivel | `scripts/lib/niveles.mjs` |
| Títulos normales y etiquetas | `ALERTAS` en `scripts/build-alerts.mjs` |
| Colores, tamaños, posición de la tarjeta | `scripts/lib/estilos.mjs` (`--acc-rgb`, `.rockg-stage`) |
| Cuántos relámpagos, chispas y cuándo | `coreografia()` en `scripts/lib/botrix.mjs` |
| Imágenes y sonidos | Panel de Botrix |

Después de cualquier cambio: regenera y vuelve a pegar los tres archivos en Botrix.

---

## Solución de problemas

| Síntoma | Solución |
|---------|----------|
| La alerta sale pequeña o cortada en OBS | La fuente debe ser 1920×1080 y cubrir toda la pantalla |
| Texto centrado o cantidad debajo de la imagen | CSS viejo: vuelve a pegar el `css.css` completo |
| No salen rayos ni relámpagos | JS viejo o no pegado: vuelve a pegar `js.js`. Revisa también los mínimos en `niveles.mjs` |
| Los efectos se cortan antes de terminar | Sube la duración de esa alerta en Botrix a 8–9 s |
| Sale "0 KICKS" / "0 ESPECTADORES" | JS viejo: vuelve a pegar `js.js` |
| Nombre duplicado | Pegaste un HTML viejo: vuelve a pegar `html.html` |
| Botrix dice que el JS tiene etiquetas HTML | Pegaste el `.html` en la pestaña JavaScript; ahí va solo `js.js` |
| Imagen no aparece | Usa `{img}`, nunca `{image}` |
| Fuente incorrecta | Las fuentes vienen de Google Fonts; si no cargan, usa Impact / Arial Black |
| No sale el emblema de sub | Sube el repo a GitHub (público) y espera unos minutos a jsDelivr |
| Cambios no se reflejan | Guarda en Botrix y actualiza la fuente en OBS |

---

## Licencia y uso

Proyecto de ejemplo publicado como referencia open source. Puedes estudiarlo, hacer fork y adaptarlo libremente. Un crédito al repositorio se agradece.

---

<div align="center">

**RocKG** · Alertas para KICK

[Botrix](https://botrix.live) · [KICK](https://kick.com) · [OBS Studio](https://obsproject.com)

</div>
