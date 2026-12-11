// Niveles de efectos por cantidad. Edita aquí y regenera con:
//   node scripts/build-alerts.mjs && node scripts/generate-kicks-variants.mjs
//
// nivel 0: alerta normal (entrada animada + chispas junto a la tarjeta)
// nivel 1: + rayos de luz detrás de la tarjeta
// nivel 2: + relámpagos que golpean la tarjeta, rayos 3D a los lados, sacudida leve
// nivel 3: + destello de pantalla, relámpagos de lado a lado, sacudida fuerte,
//           estallidos de cristal, lluvia de chispas y confeti
//
// "min" es la cantidad mínima ({amount} de Botrix) para ese nivel.
// "leyenda" activa el estilo del nivel máximo (cristales blanco y rojo, nombre cromado).
// "color" (r g b) cambia el color de la alerta; "tinta" es el color del texto sobre la placa.
// "emblema" es la imagen de assets/emblemas/ que se muestra junto al emote.

// Los emblemas se cargan desde GitHub (el repo debe ser público y estar subido).
export const EMBLEMAS_URL = 'https://cdn.jsdelivr.net/gh/JMrtnzz/Alertas-RocKG@main/assets/emblemas/';

export const NIVELES = {
  // Kick: el selector de KICKs solo ofrece 1, 10, 50, 100, 500, 1.000, 2.000, 5.000,
  // 10.000 y 50.000 por envío, así que los niveles coinciden con esos montos.
  kicks: [
    { min: 500, nivel: 1, titulo: '¡500 KICKS!', insignia: 'HOT' },
    { min: 1000, nivel: 1, titulo: '¡1.000 KICKS!', insignia: 'FIRE' },
    { min: 2000, nivel: 2, titulo: '¡2.000 KICKS!', insignia: 'MEGA' },
    { min: 5000, nivel: 2, titulo: '¡5K KICKS!', insignia: 'ÉPICO' },
    { min: 10000, nivel: 3, titulo: '¡10K KICKS!', insignia: 'ULTRA' },
    { min: 50000, nivel: 3, titulo: '¡50K KICKS!', insignia: 'LEYENDA', leyenda: true },
  ],
  // Kick permite regalar hasta 500 subs en una sola compra.
  gift: [
    { min: 5, nivel: 1, titulo: '¡LLUVIA DE SUBS!', insignia: 'COMBO' },
    { min: 10, nivel: 2, titulo: '¡TORMENTA DE SUBS!', insignia: 'MEGA' },
    { min: 20, nivel: 3, titulo: '¡DILUVIO DE SUBS!', insignia: 'ÉPICO' },
    { min: 50, nivel: 3, titulo: '¡50 SUBS DE GOLPE!', insignia: 'LEYENDA', leyenda: true },
    { min: 100, nivel: 3, titulo: '¡100+ SUBS REGALADAS!', insignia: 'LEYENDA', leyenda: true },
  ],
  // Sub: {amount} son los meses suscrito (si Botrix los envía).
  // Mismos escalones que los emblemas de sub del canal.
  sub: [
    { min: 1, nivel: 0, titulo: '¡NUEVA SUB!', insignia: 'BRONCE', emblema: '01_1mes_Bronce_72.png', color: '214 128 58' },
    { min: 2, nivel: 0, titulo: '¡RESUB!', insignia: 'PLATA', emblema: '02_2meses_Plata_72.png', color: '196 202 214', tinta: '#0a0a0a' },
    { min: 3, nivel: 0, titulo: '¡RESUB!', insignia: 'ORO', emblema: '03_3meses_Oro_72.png', color: '255 190 20', tinta: '#0a0a0a' },
    { min: 6, nivel: 0, titulo: '¡MEDIO AÑO DE SUB!', insignia: 'ESMERALDA', emblema: '04_6meses_Esmeralda_72.png', color: '46 214 74', tinta: '#0a0a0a' },
    { min: 9, nivel: 0, titulo: '¡9 MESES DE SUB!', insignia: 'ZAFIRO', emblema: '05_9meses_Zafiro_72.png', color: '40 178 255', tinta: '#0a0a0a' },
    { min: 12, nivel: 1, titulo: '¡UN AÑO DE SUB!', insignia: 'AMATISTA', emblema: '06_12meses_Amatista_72.png', color: '178 76 255' },
    { min: 18, nivel: 1, titulo: '¡AÑO Y MEDIO DE SUB!', insignia: 'RUBÍ', emblema: '07_18meses_Rubi_72.png' },
    { min: 24, nivel: 2, titulo: '¡LEYENDA DEL CANAL!', insignia: 'LEYENDA', emblema: '08_24meses_Leyenda_72.png', leyenda: true },
  ],
  // La moneda depende de cómo te lleguen las donaciones en Botrix: ajusta los mínimos.
  tip: [
    { min: 10, nivel: 1, titulo: '¡GRAN DONACIÓN!', insignia: 'TOP' },
    { min: 25, nivel: 2, titulo: '¡MEGA DONACIÓN!', insignia: 'MEGA' },
    { min: 50, nivel: 3, titulo: '¡DONACIÓN ÉPICA!', insignia: 'LEYENDA', leyenda: true },
  ],
};
