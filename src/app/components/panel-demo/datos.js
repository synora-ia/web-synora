/* DATOS DE LA DEMO DEL PANEL (/crm)
   El panel no hace scroll: cada pantalla enseña lo que cabe (más al
   ampliar, y más cuanto más grande sea la pantalla). Los que no caben se
   cuentan igual en las cifras.
   Todo inventado y fijo: no hay servidor ni base de datos detrás. Un negocio
   cualquiera (no inmobiliario), porque /crm es el CRM para cualquier negocio,
   y solo lo que traen sus planes (precios.js): contactos, embudo y tareas.
   Los estados, sus tonos y el orden son los del CRM de verdad
   (dashboard-synora/src/components/leads/reglas.js). */

export const USUARIA = { nombre: "Laura", apellido: "Ferrer", papel: "Gerente", empresa: "Tu negocio" };

/* Avatares: Miniavs de DiceBear generados una vez y guardados como archivo
   (public/panel-demo/<nombre-sin-tildes>.svg): ellas con melena, coleta o
   rizos; ellos con pelo corto y, a veces, bigote. El dibujo es de Webpixels,
   con licencia CC BY 4.0: la cita va dentro de cada SVG. Las empresas no
   tienen archivo y se quedan con iniciales. */
const CON_AVATAR = new Set([
  "Laura Ferrer", "Dani Ros", "Sara Peris",
  "Marta Gil", "Ana Ruiz", "Lucía Martín", "Elena Soler", "Irene Navarro", "Marina Sanchis", "Teresa Llopis", "Nuria Castell",
  "Jordi Puig", "Pablo Serra", "Carlos Vidal", "Raúl Ortega", "Sergio Blasco", "Marc Ferrando", "Óscar Peiró",
]);
export const fotoDe = (nombre) =>
  CON_AVATAR.has(nombre)
    ? `/panel-demo/${nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "-")}.svg`
    : null;

export const TRAMOS = [
  { id: "NUEVO", etiqueta: "Nuevo", tono: "warn" },
  { id: "CONTACTADO", etiqueta: "Contactado", tono: "info" },
  { id: "PENDIENTE_VISITA", etiqueta: "Pendiente visita", tono: "info" },
  { id: "EN_NEGOCIACION", etiqueta: "En negociación", tono: "invertido" },
  { id: "GANADO", etiqueta: "Ganado", tono: "ok" },
  { id: "PERDIDO", etiqueta: "Perdido", tono: "neutro" },
];
export const tramoDe = (id) => TRAMOS.find((t) => t.id === id) || TRAMOS[0];
export const abierto = (l) => !["GANADO", "PERDIDO"].includes(l.estado);

/* Como en el CRM (ESCENARIOS.md del dashboard): la persona es contacto desde
   el primer día y cada lead es una oportunidad suya (`contacto`). Un contacto
   puede tener varios: Carlos ganó uno y tiene otro abierto; Ana perdió uno el
   año pasado y ha vuelto. Nombre, teléfono y correo del lead salen de su contacto. */
/* Más gente, para que al ampliar no quede media pantalla vacía. */
const MAS = ["Beatriz Cano", "Hugo Lara", "Silvia Moya", "Adrián Roca", "Celia Pons", "Tomás Gallego", "Rocío Vera", "Iván Mestre", "Paula Ferri", "Andrés Molina", "Clara Bosch", "Víctor Sanz", "Eva Domingo", "Rubén Tormo", "Noelia Prats", "Álex Cervera", "Inés Garrido", "Joan Alcover", "Miriam Coll", "David Esteve", "Carmen Rius", "Gonzalo Peña", "Lola Marín", "Nacho Verdú", "Alicia Bonet", "Samuel Ortiz", "Julia Crespo", "Martín Sala", "Diana Roig", "Quique Leal"];
const MAS_CONTACTOS = MAS.map((nombre, i) => ({
  id: `mas-${i}`, nombre, tel: `600 000 ${String(101 + i * 7)}`,
  email: `${nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(" ", ".")}@correo.es`,
  lista: i % 3 ? "Interesados" : "Clientes", origen: ["WhatsApp", "Web", "WhatsApp", "Correo", "Web", "Manual"][i % 6], ultimo: `hace ${1 + (i >> 2)} sem`,
}));
export const CONTACTOS = [
  { id: "marta", nombre: "Marta Gil", tel: "612 345 678", email: "marta.gil@correo.es", lista: "Interesados", origen: "WhatsApp", ultimo: "hace 12 min" },
  { id: "jordi", nombre: "Jordi Puig", tel: "634 112 908", email: "jordi@puigasesores.es", lista: "Interesados", origen: "Web", ultimo: "hace 40 min" },
  { id: "irene", nombre: "Irene Navarro", tel: "615 330 972", email: "irene.navarro@correo.es", lista: "Interesados", origen: "Web", ultimo: "hace 1 h" },
  { id: "sergio", nombre: "Sergio Blasco", tel: "688 401 257", email: "sblasco@correo.es", lista: "Interesados", origen: "WhatsApp", ultimo: "hace 2 h" },
  { id: "nuria", nombre: "Nuria Castell", tel: "625 774 019", email: "nuria.castell@correo.es", lista: "Clientes", origen: "CSV", ultimo: "hace 3 h" },
  { id: "elena", nombre: "Elena Soler", tel: "611 554 302", email: "elena.soler@correo.es", lista: "Interesados", origen: "WhatsApp", ultimo: "hace 5 h" },
  { id: "lucia", nombre: "Lucía Martín", tel: "622 908 761", email: "lucia@martinestudio.es", lista: "Interesados", origen: "Manual", ultimo: "hoy" },
  { id: "pablo", nombre: "Pablo Serra", tel: "699 873 120", email: "pserra@correo.es", lista: "Interesados", origen: "WhatsApp", ultimo: "hoy" },
  { id: "ana", nombre: "Ana Ruiz", tel: "655 220 431", email: "ana.ruiz@correo.es", lista: "Interesados", origen: "Correo", ultimo: "ayer" },
  { id: "carlos", nombre: "Carlos Vidal", tel: "644 781 230", email: "cvidal@correo.es", lista: "Clientes", origen: "Web", ultimo: "ayer" },
  { id: "marina", nombre: "Marina Sanchis", tel: "607 512 884", email: "marina.sanchis@correo.es", lista: "Clientes", origen: "Manual", ultimo: "ayer" },
  { id: "teresa", nombre: "Teresa Llopis", tel: "610 908 433", email: "tllopis@correo.es", lista: "Clientes", origen: "Web", ultimo: "hace 2 d" },
  { id: "marc", nombre: "Marc Ferrando", tel: "633 019 846", email: "marc.ferrando@correo.es", lista: "Clientes", origen: "WhatsApp", ultimo: "hace 3 d" },
  { id: "oscar", nombre: "Óscar Peiró", tel: "649 207 615", email: "operio@correo.es", lista: "Clientes", origen: "CSV", ultimo: "hace 4 d" },
  { id: "raul", nombre: "Raúl Ortega", tel: "677 302 118", email: "raul.ortega@correo.es", lista: "Interesados", origen: "Correo", ultimo: "hace 6 d" },
  { id: "alba", nombre: "Gestoría Albà", tel: "963 410 220", email: "hola@gestoriaalba.es", lista: "Proveedores", origen: "Manual", ultimo: "hace 1 sem" },
  { id: "ripoll", nombre: "Imprenta Ripoll", tel: "961 230 875", email: "pedidos@ripoll.es", lista: "Proveedores", origen: "Manual", ultimo: "hace 2 sem" },
  { id: "turia", nombre: "Limpiezas Turia", tel: "960 118 342", email: "info@limpiezasturia.es", lista: "Proveedores", origen: "Manual", ultimo: "hace 1 mes" },
  ...MAS_CONTACTOS,
];
export const contactoDe = (id) => CONTACTOS.find((c) => c.id === id);

const OPORTUNIDADES = [
  { id: "marta", contacto: "marta", origen: "WhatsApp", estado: "NUEVO", mov: "hace 12 min", valor: 1200, interes: "Pide presupuesto para el mes que viene." },
  { id: "jordi", contacto: "jordi", origen: "Web", estado: "NUEVO", mov: "hace 40 min", valor: 850, interes: "Rellenó el formulario de la web: quiere saber horarios y precio." },
  { id: "irene", contacto: "irene", origen: "Web", estado: "NUEVO", mov: "hace 1 h", valor: 950, interes: "Quiere empezar en enero." },
  { id: "sergio", contacto: "sergio", origen: "WhatsApp", estado: "NUEVO", mov: "hace 2 h", valor: 1300, interes: "Pregunta si hay plaza por las tardes." },
  { id: "nuria", contacto: "nuria", origen: "Correo", estado: "NUEVO", mov: "hace 3 h", valor: 2200, interes: "Pide precio para su equipo de seis." },
  { id: "elena", contacto: "elena", origen: "WhatsApp", estado: "NUEVO", mov: "hace 5 h", valor: 700, interes: "Preguntó por el aparcamiento." },
  { id: "lucia", contacto: "lucia", origen: "Manual", estado: "EN_NEGOCIACION", mov: "hoy", valor: 3600, interes: "Duda entre el plan anual y el mensual." },
  { id: "pablo", contacto: "pablo", origen: "WhatsApp", estado: "PENDIENTE_VISITA", mov: "hoy", valor: 1600, interes: "Viene a verlo esta semana." },
  { id: "ana", contacto: "ana", origen: "Correo", estado: "CONTACTADO", mov: "ayer", valor: 2400, interes: "Ya tiene la propuesta." },
  { id: "carlos-2", contacto: "carlos", origen: "Correo", estado: "CONTACTADO", mov: "ayer", valor: 1500, interes: "Ya es cliente: quiere ampliarlo a su segunda tienda." },
  { id: "marina", contacto: "marina", origen: "Manual", estado: "GANADO", mov: "ayer", valor: 2100, interes: "Pagó el plan anual." },
  { id: "teresa", contacto: "teresa", origen: "Web", estado: "EN_NEGOCIACION", mov: "hace 2 d", valor: 2800, interes: "Pide una condición de pago distinta." },
  { id: "marc", contacto: "marc", origen: "WhatsApp", estado: "PENDIENTE_VISITA", mov: "hace 3 d", valor: 1250, interes: "Prefiere venir por la mañana." },
  { id: "oscar", contacto: "oscar", origen: "Web", estado: "GANADO", mov: "hace 4 d", valor: 1750, interes: "Renovó un año más." },
  { id: "carlos", contacto: "carlos", origen: "Web", estado: "GANADO", mov: "hace 5 d", valor: 1900, interes: "Firmó el viernes." },
  { id: "raul", contacto: "raul", origen: "Correo", estado: "PERDIDO", mov: "hace 6 d", valor: 500, interes: "Se quedó con otra opción más cerca de casa." },
  { id: "ana-antes", contacto: "ana", origen: "Web", estado: "PERDIDO", mov: "hace 1 año", valor: 1800, interes: "El año pasado lo dejó por precio." },
  ...MAS_CONTACTOS.map((c, i) => ({
    id: c.id, contacto: c.id, origen: c.origen, mov: c.ultimo, valor: 600 + ((i * 370) % 2400), interes: "Pidió información.",
    estado: c.lista === "Clientes" ? "GANADO" : ["CONTACTADO", "PENDIENTE_VISITA", "CONTACTADO", "EN_NEGOCIACION", "CONTACTADO", "PERDIDO", "PENDIENTE_VISITA"][i % 7],
  })),
];
export const LEADS = OPORTUNIDADES.map((l) => {
  const c = contactoDe(l.contacto);
  return { ...l, nombre: c.nombre, tel: c.tel, email: c.email };
});

export const LISTAS = ["Todas", "Clientes", "Interesados", "Proveedores"];

/* EL TABLERO DE TAREAS · el de la agenda del CRM (agenda/Tablero.jsx y
   agenda/constantes.js): columnas con su punto de color y tarjetas con su
   etiqueta, título, descripción y fecha límite. `vence`, en días desde hoy
   (negativo: vencida; null: sin fecha). */
export const COLUMNAS = [
  { id: "hacer", titulo: "Por hacer", color: "#6366f1" },
  { id: "curso", titulo: "En curso", color: "#f59e0b" },
  { id: "hecho", titulo: "Hecho", color: "#10b981" },
];
/* Las cinco etiquetas del CRM y su tono (ninguna roja: el rojo es de lo que falla). */
export const ETIQUETAS = { Urgente: "warn", Importante: "violet", Llamada: "info", Visita: "ok", Email: "neutro" };
export const TAREAS = [
  { id: 1, col: "hacer", etiqueta: "Urgente", titulo: "Revisar la propuesta de Ana", desc: "La mira esta semana con su socio.", vence: -1, quien: "laura" },
  { id: 2, col: "hacer", etiqueta: "Llamada", titulo: "Llamar a Marta Gil", desc: "Pide presupuesto para el mes que viene.", vence: 0, quien: "laura" },
  { id: 3, col: "hacer", etiqueta: "Email", titulo: "Mandar la tarifa a Jordi", desc: "Preguntó por horarios y precio.", vence: 0, quien: "dani" },
  { id: 4, col: "hacer", etiqueta: "Llamada", titulo: "Contestar a Irene Navarro", desc: "Entró esta mañana por la web.", vence: 0, quien: "sara" },
  { id: 5, col: "hacer", etiqueta: "Importante", titulo: "Preparar la reunión con Lucía", desc: "Duda entre el plan anual y el mensual.", vence: 2, quien: "dani" },
  { id: 6, col: "hacer", etiqueta: "Email", titulo: "Precio de equipo para Nuria", desc: "Son seis personas.", vence: 2, quien: "laura" },
  { id: 7, col: "hacer", etiqueta: "Visita", titulo: "Enseñar el local a Marc", desc: "Prefiere venir por la mañana.", vence: 3, quien: "dani" },
  { id: 8, col: "hacer", etiqueta: "Llamada", titulo: "Felicitar a Teresa", desc: "Cumple un año como clienta.", vence: 6, quien: "sara" },
  { id: 9, col: "curso", etiqueta: "Visita", titulo: "Visita de Pablo Serra", desc: "A las 16:00, con Dani.", vence: 0, quien: "dani" },
  { id: 10, col: "curso", etiqueta: "Llamada", titulo: "Seguimiento a Elena Soler", desc: "No ha contestado al último mensaje.", vence: 0, quien: "sara" },
  { id: 11, col: "curso", etiqueta: "Email", titulo: "Presupuesto para Sergio", desc: "Quiere venir por las tardes.", vence: 1, quien: "sara" },
  { id: 12, col: "curso", etiqueta: "Importante", titulo: "Condiciones de pago de Teresa", desc: "Pide pagarlo en dos veces.", vence: 1, quien: "laura" },
  { id: 13, col: "curso", etiqueta: "Email", titulo: "Segunda tienda de Carlos", desc: "Falta confirmar la fecha.", vence: 3, quien: "dani" },
  { id: 14, col: "curso", etiqueta: "Llamada", titulo: "Recuperar a Raúl Ortega", desc: "Se fue por la distancia.", vence: 7, quien: "sara" },
  { id: 15, col: "curso", etiqueta: "Email", titulo: "Encuesta a los clientes", desc: "La reciben todos a la vez.", vence: 8, quien: "laura" },
  { id: 16, col: "hecho", etiqueta: "Email", titulo: "Factura de Carlos Vidal", desc: "Enviada y pagada.", vence: null, quien: "laura" },
  { id: 17, col: "hecho", etiqueta: "Importante", titulo: "Dar de alta a Marina Sanchis", desc: "Pagó el plan anual.", vence: null, quien: "laura" },
  { id: 18, col: "hecho", etiqueta: "Llamada", titulo: "Renovación de Óscar Peiró", desc: "Sigue un año más.", vence: null, quien: "dani" },
  { id: 19, col: "hecho", etiqueta: "Visita", titulo: "Visita de Lucía Martín", desc: "Le gustó. Falta decidir el plan.", vence: null, quien: "dani" },
  { id: 20, col: "hecho", etiqueta: "Email", titulo: "Propuesta para Ana Ruiz", desc: "Enviada por correo.", vence: null, quien: "sara" },
  { id: 21, col: "hecho", etiqueta: "Llamada", titulo: "Pedir los folletos", desc: "Llegan el lunes.", vence: null, quien: "sara" },
  { id: 22, col: "hecho", etiqueta: "Email", titulo: "Bienvenida a Marina", desc: "Con los horarios y los accesos.", vence: null, quien: "sara" },
  { id: 23, col: "hecho", etiqueta: "Importante", titulo: "Repasar los precios", desc: "Listos para enero.", vence: null, quien: "laura" },
  { id: 24, col: "hecho", etiqueta: "Email", titulo: "Recordatorio de citas", desc: "Sale solo el día de antes.", vence: null, quien: "laura" },
];
/* «Lo que se ha movido» del CRM (inicio/widgets-mas.jsx). */
export const MOVIDO = [
  ["Dani", "cerró la visita de Lucía", "9:52"],
  ["Sara", "mandó la propuesta a Ana", "9:40"],
  ["Laura", "dio de alta a Marina", "9:15"],
  ["Dani", "renovó a Óscar Peiró", "ayer"],
  ["Sara", "mandó los recordatorios", "ayer"],
  ["Laura", "cobró a Carlos Vidal", "ayer"],
];
export const pendiente = (t) => t.col !== "hecho";
export const paraHoy = (t) => pendiente(t) && t.vence !== null && t.vence <= 0;

export const EQUIPO = [
  { id: "laura", nombre: "Laura Ferrer", papel: "Gerente", leads: 11, conectada: true },
  { id: "dani", nombre: "Dani Ros", papel: "Comercial", leads: 12, conectada: true },
  { id: "sara", nombre: "Sara Peris", papel: "Atención al cliente", leads: 6, conectada: false },
];

export const iniciales = (n) => n.split(/\s+/).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
export const euros = (n) => `${n.toLocaleString("es-ES", { useGrouping: "always" })} €`;
