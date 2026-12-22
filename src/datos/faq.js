/* PREGUNTAS FRECUENTES POR PÁGINA
   Las enseñan CRM, CRM inmobiliario, Restaurantes, Desarrollo y Automatizaciones (con sus datos estructurados
   FAQPage) y las lee /llms.txt. Son las preguntas tal como las haría un dueño
   de pyme, a Google o a un asistente de IA: que la respuesta esté aquí, escrita
   de una vez y con las cifras de precios.js, es lo que hace que nos citen.
   Solo respuestas que la web ya sostiene en otro sitio. */
import { PLANES_INMO, PLANES_CRM, A_MEDIDA, SIN_CRM, USUARIO_EXTRA, MESES_ANUAL } from "./precios";

const plan = (id) => [...PLANES_INMO, ...PLANES_CRM].find((p) => p.id === id);
const lista = (xs) => xs.slice(0, -1).join(", ") + " y " + xs.at(-1);
const proyecto = (n) => A_MEDIDA.find((x) => x.nombre === n)?.precio;
const cuota = (n) => SIN_CRM.find(([x]) => x === n)?.[2];

/* /crm: el CRM para cualquier negocio. Solo lo que traen sus planes
   (contactos, embudo y tareas), sin nombrarlos y sin lo inmobiliario, que
   tiene sus preguntas en FAQ_INMO (21/12/2026). */
const PERSONAS = { 1: "una persona", 2: "dos personas", 5: "hasta cinco", 10: "hasta diez" };
const porPersonas = (p) => `${p.cuota} € para ${PERSONAS[p.usuarios] || `hasta ${p.usuarios}`}`;
export const FAQ_CRM = [
  ["¿Qué es un CRM y para qué le sirve a una pyme?",
    "Es el programa donde tienes a todos tus clientes en un mismo sitio: quién te ha escrito, qué le dijiste, en qué punto está cada venta y qué le toca hacer a cada persona del equipo. Sustituye al Excel, las libretas y los mensajes sueltos, y hace que nada dependa de la memoria de nadie."],
  ["¿En qué se diferencia el CRM de Synora de uno de suscripción?",
    "Es nuestro, no una plantilla de terceros. Lo configuramos según cómo trabaja tu negocio, con tus estados, tus campos y tus listas; la puesta en marcha es gratis y no hay permanencia."],
  ["¿Cuánto cuesta un CRM para una pyme con Synora?",
    `Desde ${Math.min(...PLANES_CRM.map((p) => p.cuota))} €/mes. Todos los planes traen lo mismo (contactos, embudo de ventas y tareas del equipo) y solo cambia cuántas personas lo usan: ${lista(PLANES_CRM.map(porPersonas))}, al mes. Cada persona más, ${USUARIO_EXTRA} €/mes. Todo sin IVA y sin permanencia; la puesta en marcha es gratis y pagando al año tienes 12 meses por ${MESES_ANUAL}.`],
  ["¿Puedo pasar mis clientes desde un Excel?",
    "Sí. Pasar tus datos desde donde los tengas (un Excel, otro programa o la agenda del móvil) entra en la puesta en marcha, igual que configurarlo y enseñar a tu equipo a usarlo. No pagas nada por eso."],
  ["¿Se puede conectar el CRM con WhatsApp?",
    `Sí, aparte del plan. El chatbot de WhatsApp (${cuota("Chatbot de WhatsApp por su cuenta")}) atiende, responde y coge citas a cualquier hora, y con una automatización a medida (${proyecto("Automatización a medida")}) lo que entra por WhatsApp queda apuntado en el CRM.`],
  ["¿Hay permanencia?",
    "No. Te das de baja cuando quieras. Si un día subimos precios, te avisamos con 3 meses de antelación."],
  ["¿Sirve como CRM para mi sector?",
    "Sí: lo configuramos según cómo trabaja cada negocio. Sirve para clínicas (dentales, de fisioterapia o estética), asesorías y gestorías, gimnasios o restaurantes, entre otros."],
];

/* /crm/inmobiliarias. Solo lo que ya cuentan precios.js y el resto de la web. */
const esencial = () => plan("inmo-esencial");
const completo = () => plan("inmo-completo");
export const FAQ_INMO = [
  ["¿Qué es un CRM inmobiliario?",
    "Es el programa donde una inmobiliaria tiene juntos sus contactos, sus propiedades y sus visitas: quién preguntó por qué piso, qué se le dijo y qué toca hacer ahora. El de Synora, además, publica los inmuebles en los portales y responde solo a los contactos nuevos."],
  ["¿Cuánto cuesta el CRM inmobiliario de Synora?",
    `${esencial().nombre} cuesta ${esencial().cuota} €/mes y ${completo().nombre}, ${completo().cuota} €/mes, los dos con hasta ${esencial().usuarios} usuarios. Cada usuario más, ${USUARIO_EXTRA} €/mes. Sin IVA, sin permanencia y con la puesta en marcha gratis; pagando al año tienes 12 meses por ${MESES_ANUAL}.`],
  ["¿Publica los inmuebles en Idealista?",
    `Sí. Das de alta el inmueble una vez y sale en Idealista y en los portales, con la ficha traducida automáticamente. Va incluido desde ${esencial().nombre}.`],
  ["¿Puede contestar por WhatsApp a los contactos que llegan?",
    `Sí. El bot de WhatsApp responde a cualquier hora con la información de tus inmuebles y deja el contacto apuntado en el CRM, y el bot de correo pasa al WhatsApp a quien te escribe por email. Van incluidos en ${completo().nombre}; en ${esencial().nombre} se añaden por ${esencial().extra.cuota} €/mes.`],
  ["¿Puedo pasar mis datos desde otro programa?",
    "Sí. Pasamos tus contactos e inmuebles desde donde los tengas y enseñamos a tu equipo a usarlo. Va incluido en la puesta en marcha, que es gratis."],
];

/* /restaurantes. Sin precios hasta que haya un plan cerrado (Josep, 22/12/2026). */
export const FAQ_RESTAURANTES = [
  ["¿Qué es un CRM para restaurantes?",
    "Es el programa donde un restaurante tiene juntos la sala, las reservas y los clientes: qué mesas hay libres, quién viene hoy y a qué hora, y qué sabes de cada persona. Sustituye a la libreta, al Excel y a los mensajes repartidos entre varios móviles."],
  ["¿Puedo ver mi sala en un plano?",
    "Sí. Se dibuja tu sala tal como es, con sus mesas, la barra y la terraza, y cada mesa se marca como libre, ocupada o reservada. Arriba ves cuántas quedan y para cuántas personas."],
  ["¿Puede coger reservas por WhatsApp?",
    "Sí. Un chatbot contesta a cualquier hora, pide nombre, hora y personas y deja la reserva apuntada. Si no sabe responder, la conversación queda guardada para que la siga alguien de tu equipo. Los alérgenos conviene que los confirme siempre una persona."],
  ["¿Cómo se reducen los no-shows en un restaurante?",
    "Con un recordatorio el día antes y una forma fácil de cancelar. Quien no puede venir contesta al WhatsApp y tienes tiempo de dar la mesa a otro. No los elimina todos: para grupos grandes o fechas señaladas, muchos restaurantes piden además una tarjeta o una señal."],
  ["¿Se conecta con CoverManager, TheFork o mi programa de reservas?",
    "Depende de lo que ese programa y tu plan dejen conectar. Lo comprobamos en la media hora gratis y te decimos sí o no antes de empezar."],
  ["¿Cuánto se tarda en ponerlo en marcha?",
    "Depende de lo que haya que conectar. La fecha te la damos por escrito antes de empezar, y se monta sin parar el restaurante: configuramos la sala, pasamos tus clientes y enseñamos a tu equipo."],
];

export const FAQ_DESARROLLO = [
  ["¿Cuánto cuesta una página web en España?",
    `En Synora, una página web a medida cuesta ${proyecto("Web a medida")}, y si quieres un panel de gestión para cambiar tú textos, fotos o blog, desde 300 € más. Una tienda online, ${proyecto("Tienda online")}. El precio exacto se cierra por escrito antes de empezar.`],
  ["¿Qué es una app PWA?",
    `Es una app que se instala desde el navegador, en Android y en iPhone, sin pasar por App Store ni Google Play. Sirve para tus clientes (reservas, pedidos, fidelización) o para tu equipo (partes de trabajo, operativa en la calle). En Synora cuestan ${proyecto("App para Android e iOS")}.`],
  ["¿El código de la web o la app es mío?",
    "Sí. Te entregamos el código: no te quedas atado a nosotros. Si quieres, la mantenemos nosotros."],
  ["¿Quién mantiene la web después de entregarla?",
    `Puedes llevarla tú o dejarla con nosotros: el mantenimiento de web o app (servidor, copias de seguridad, actualizaciones y pequeños cambios) cuesta ${cuota("Mantenimiento de web o app")}.`],
  ["¿La web se conecta con el CRM?",
    "Sí. Lo que entra por el formulario de tu web llega solo al CRM, y lo que das de alta en el CRM (inmuebles, productos…) se puede publicar solo en la web."],
];

export const FAQ_AUTOMATIZACIONES = [
  ["¿Se puede automatizar WhatsApp Business con IA?",
    "Sí. Un chatbot con IA atiende tu WhatsApp a cualquier hora con la información de tu negocio, responde las preguntas de siempre, apunta citas o reservas y deja cada conversación guardada para que la retomes tú cuando haga falta."],
  ["¿Se pueden enviar recordatorios de citas por WhatsApp?",
    "Sí. Cada cliente recibe el recordatorio de su cita el día antes, sin que nadie tenga que mandarlo, y si no puede venir contesta al mensaje y te enteras a tiempo."],
  ["¿Qué se puede automatizar en una pyme?",
    "Casi todo lo que se repite cada día: contestar a los contactos nuevos, mandar recordatorios de citas, hacer el seguimiento de presupuestos, pasar datos de un programa a otro sin copiar y pegar, avisar al equipo y preparar los informes."],
  ["¿Tengo que cambiar de programas para automatizar?",
    "No. Conectamos las herramientas que ya usas: WhatsApp, correo, calendarios, hojas de cálculo, tu programa de gestión, el TPV o la facturación. Tampoco hace falta usar nuestro CRM."],
  ["¿Cuánto cuesta automatizar un proceso?",
    `Cada automatización cuesta ${proyecto("Automatización a medida")}, con el precio exacto por escrito antes de empezar. Si quieres que la vigilemos y la arreglemos si otra herramienta cambia, el mantenimiento cuesta ${cuota("Mantenimiento de automatizaciones")}.`],
  ["¿Trabajáis con n8n?",
    "Sí. Montamos buena parte de las automatizaciones con n8n, y cuando una herramienta no tiene conexión hecha, la programamos a medida."],
  ["¿Cuánto se tarda en automatizar algo?",
    "Un flujo sencillo, unos días; si hay que tocar varios sistemas, unas semanas. La fecha exacta te la damos por escrito antes de empezar, y se monta en paralelo, sin parar tu negocio."],
];
