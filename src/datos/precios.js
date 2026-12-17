/* ═══════════════════════════════════════════════════════════════════════════
   PRECIOS · único sitio donde se cambian
   La página /precios, los planes, el formulario de contacto, /llms.txt y los
   datos estructurados salen de aquí.

   ORIGEN DE CADA CIFRA
   · Planes inmobiliarios y de CRM general, bot de WhatsApp y correo, usuario
     extra, pago anual (10 meses por 12), puesta en marcha gratis y saldo de
     IA incluido: tarifa de diciembre de 2026 (precios-synora.html).
   · El precio de fundador es interno: NO se publica en la web.
   · Web desde 600 €, panel desde 300 €, tienda y app (PWA) desde 800 €:
     cifras de Josep (20/10).
   · SIN CONFIRMAR (propuestas de oct. 2026): automatización desde 250 € y
     las cuotas de SIN_CRM.
   Todas las cuotas van SIN IVA; la página enseña debajo el precio con IVA.
   ═══════════════════════════════════════════════════════════════════════════ */

export const IVA = 0.21;
export const NOTA_IVA = "Precios sin IVA (21 %).";

/* 1.560,90 € · 129 € · con punto también en 4 cifras, como el resto de
   precios de la web. Los céntimos solo si los hay. */
export const eur = (n) => {
  const r = Math.round(n * 100) / 100;
  const d = Number.isInteger(r) ? 0 : 2;
  return `${r.toLocaleString("es-ES", { useGrouping: "always", minimumFractionDigits: d, maximumFractionDigits: d })} €`;
};

/* Pago anual: se pagan estos meses y se tienen 12. */
export const MESES_ANUAL = 10;

/* Cada persona más de las que incluye el plan, al mes. */
export const USUARIO_EXTRA = 12;

/* Planes del CRM inmobiliario. `cuota`, al mes y sin IVA. */
export const PLANES_INMO = [
  {
    id: "inmo-esencial",
    nombre: "Inmo Esencial",
    para: "Para ordenar la cartera y publicar más rápido.",
    cuota: 69,
    usuarios: 3,
    incluye: [
      "CRM de contactos, propiedades y visitas",
      "Publicación en Idealista y portales",
      "Asistente con IA, por texto y por voz",
      "Traducción automática de fichas",
    ],
    /* Lo que se le puede sumar (en Inmo Completo ya va dentro). */
    extra: { nombre: "Bot de WhatsApp y correo", cuota: 29 },
  },
  {
    id: "inmo-completo",
    nombre: "Inmo Completo",
    para: "Para que los clientes te lleguen solos.",
    cuota: 129,
    usuarios: 3,
    destacado: true,
    etiqueta: "Todo incluido",
    base: "Todo lo de Inmo Esencial, y además:",
    incluye: [
      "Bot de WhatsApp que responde a cualquier hora",
      "Bot de correo que pasa los contactos al WhatsApp",
      "Captador de propietarios en Idealista",
      "Editor de fotos con IA: quitar muebles, amueblar, cielo",
      "Tasaciones con IA y galería",
    ],
  },
];

/* CRM para cualquier negocio: contactos, embudo y tareas, sin los módulos
   inmobiliarios. Solo cambia cuántas personas lo usan. En /precios van tres
   en fila y Solo (`solo: true`) en una franja debajo. */
const CRM_INCLUYE = ["Contactos y su historial", "Embudo de ventas", "Tareas del equipo"];
export const PLANES_CRM = [
  { id: "solo", nombre: "Solo", usuarios: 1, cuota: 39, solo: true, para: "Para quien trabaja por su cuenta." },
  { id: "esencial", nombre: "Esencial", usuarios: 2, cuota: 59, para: "Para ordenar el día a día de un negocio pequeño.", incluye: CRM_INCLUYE },
  { id: "crecimiento", nombre: "Crecimiento", usuarios: 5, cuota: 99, destacado: true, etiqueta: "Recomendado", para: "Para un equipo que ya no cabe en una hoja de cálculo.", incluye: CRM_INCLUYE },
  { id: "pro", nombre: "Pro", usuarios: 10, cuota: 129, para: "Para varias personas o varias oficinas.", incluye: CRM_INCLUYE },
];

export const TODOS_LOS_PLANES = [...PLANES_INMO, ...PLANES_CRM];
export const PRECIO_MINIMO = Math.min(...TODOS_LOS_PLANES.map((p) => p.cuota));

/* Ejemplo de factura de la página: un agente con Inmo Completo. Las
   etiquetas son lo que incluye, para enseñarlo de un vistazo. */
export const EJEMPLO = {
  plan: "inmo-completo",
  quien: "Un agente con todo",
  caso: "Un agente que entra con Inmo Completo: CRM inmobiliario, bots de WhatsApp y correo, editor de fotos y asistente.",
  etiquetas: ["Bot de WhatsApp", "Bot de correo", "Captador", "Editor de fotos", "Asistente", "Tasaciones"],
};

/* Proyectos: lo que no es cuota mensual, en el orden en que se enseñan. */
export const A_MEDIDA = [
  /* Panel aparte (Josep, 20/10): la web de 600 € no lo lleva. Va dentro de
     la tarjeta de la web (`extra`) para no dejar una tarjeta huérfana.
     OJO: el CRM NO sustituye al panel. La publicación del CRM saca fichas
     (inmuebles) a los portales; el panel cambia el contenido de la web. */
  { nombre: "Web a medida", precio: "desde 600 €", texto: "Rápida, pensada para el móvil y lista para posicionar. El código es tuyo.", extra: "Con panel de gestión para cambiar tú textos, fotos o blog: desde 300 € más." },
  { nombre: "Tienda online", precio: "desde 800 €", texto: "Catálogo, carrito, pago online y la gestión de productos y pedidos. Se conecta con tu stock, envíos o facturación si hace falta." },
  { nombre: "App para Android e iOS", precio: "desde 800 €", texto: "Se instala desde el navegador en cualquier móvil, sin pasar por las tiendas de apps. Para tus clientes o para tu equipo." },
  { nombre: "Automatización a medida", precio: "desde 250 €", texto: "Cada flujo que conecta tus herramientas: WhatsApp, correo, tu programa de gestión, el TPV, la facturación…" },
];

/* Cuotas aparte: el mantenimiento de lo que se entrega y el chatbot por su
   cuenta, sin CRM. */
export const SIN_CRM = [
  ["Chatbot de WhatsApp por su cuenta", "Atiende, responde y coge reservas o citas 24/7, sin necesidad de CRM. La IA, según uso", "89 €/mes"],
  ["Mantenimiento de web o app", "Servidor, copias de seguridad, actualizaciones y pequeños cambios", "desde 29 €/mes"],
  ["Mantenimiento de tienda", "Lo mismo que la web, más pagos, envíos y stock vigilados", "desde 49 €/mes"],
  ["Mantenimiento de automatizaciones", "Servidor, vigilancia y arreglos si otra herramienta cambia", "desde 29 €/mes"],
];

/* Preguntas frecuentes de la página. */
export const FAQ_PRECIOS = [
  ["¿Los precios llevan IVA?", "El precio grande es sin IVA, como en la mayoría de CRM. Debajo tienes el precio con el IVA del 21 % incluido. Si eres autónomo o empresa, ese IVA te lo deduces en tu declaración trimestral, así que tu coste real es el precio sin IVA."],
  ["¿Cómo funciona el pago anual?", `Pagas ${MESES_ANUAL} meses y tienes 12. Se cobra una vez al año.`],
  ["¿Hay permanencia?", "No. Te das de baja cuando quieras. Si un día subimos precios, te avisamos con 3 meses de antelación."],
  ["¿Hay que pagar la puesta en marcha?", "No. Configurar el CRM, pasar tus datos desde donde los tengas y enseñar a tu equipo a usarlo va incluido."],
  ["¿La IA tiene límite?", "Cada plan trae un saldo de IA al mes pensado para el uso normal de un agente. Te avisamos al llegar al 80 %."],
  ["¿Cuántas personas pueden usarlo?", `Los planes inmobiliarios incluyen hasta 3 usuarios. En el CRM general, Solo incluye 1; Esencial, 2; Crecimiento, 5, y Pro, 10. Cada persona más cuesta ${USUARIO_EXTRA} €/mes + IVA.`],
  ["¿Cómo sé qué plan necesito?", "Empezamos por media hora gratis: nos cuentas cómo trabajas y te decimos qué plan encaja."],
  ["¿Podré cambiar yo la web?", "Sí. Los textos, las fotos o el blog los cambias tú con el panel de gestión, desde 300 €, o nos los pides con el mantenimiento. Y si usas nuestro CRM inmobiliario, los inmuebles que das de alta allí se publican en Idealista y en los portales."],
  ["¿La web o la app que nos hagáis es nuestra?", "Sí. Te entregamos el código: no te quedas atado a nosotros. Si quieres, la mantenemos nosotros."],
];
