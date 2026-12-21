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
export const CONTACTOS = [
  { id: "marta", nombre: "Marta Gil", tel: "612 345 678", email: "marta.gil@correo.es", lista: "Interesados", ultimo: "hace 9 h" },
  { id: "jordi", nombre: "Jordi Puig", tel: "634 112 908", email: "jordi@puigasesores.es", lista: "Interesados", ultimo: "hace 2 h" },
  { id: "ana", nombre: "Ana Ruiz", tel: "655 220 431", email: "ana.ruiz@correo.es", lista: "Interesados", ultimo: "ayer" },
  { id: "lucia", nombre: "Lucía Martín", tel: "622 908 761", email: "lucia@martinestudio.es", lista: "Interesados", ultimo: "hoy" },
  { id: "elena", nombre: "Elena Soler", tel: "611 554 302", email: "elena.soler@correo.es", lista: "Interesados", ultimo: "hace 2 d" },
  { id: "pablo", nombre: "Pablo Serra", tel: "699 873 120", email: "pserra@correo.es", lista: "Interesados", ultimo: "hace 3 d" },
  { id: "carlos", nombre: "Carlos Vidal", tel: "644 781 230", email: "cvidal@correo.es", lista: "Clientes", ultimo: "ayer" },
  { id: "raul", nombre: "Raúl Ortega", tel: "677 302 118", email: "raul.ortega@correo.es", lista: "Interesados", ultimo: "hace 2 sem" },
  { id: "irene", nombre: "Irene Navarro", tel: "615 330 972", email: "irene.navarro@correo.es", lista: "Interesados", ultimo: "hace 4 d" },
  { id: "sergio", nombre: "Sergio Blasco", tel: "688 401 257", email: "sblasco@correo.es", lista: "Interesados", ultimo: "hace 5 d" },
  { id: "marina", nombre: "Marina Sanchis", tel: "607 512 884", email: "marina.sanchis@correo.es", lista: "Clientes", ultimo: "hace 1 sem" },
  { id: "teresa", nombre: "Teresa Llopis", tel: "610 908 433", email: "tllopis@correo.es", lista: "Clientes", ultimo: "hace 3 sem" },
  { id: "marc", nombre: "Marc Ferrando", tel: "633 019 846", email: "marc.ferrando@correo.es", lista: "Clientes", ultimo: "hace 1 mes" },
  { id: "nuria", nombre: "Nuria Castell", tel: "625 774 019", email: "nuria.castell@correo.es", lista: "Clientes", ultimo: "hace 2 meses" },
  { id: "oscar", nombre: "Óscar Peiró", tel: "649 207 615", email: "operio@correo.es", lista: "Clientes", ultimo: "hace 3 meses" },
  { id: "alba", nombre: "Gestoría Albà", tel: "963 410 220", email: "hola@gestoriaalba.es", lista: "Proveedores", ultimo: "hace 1 sem" },
  { id: "ripoll", nombre: "Imprenta Ripoll", tel: "961 230 875", email: "pedidos@ripoll.es", lista: "Proveedores", ultimo: "hace 2 sem" },
  { id: "turia", nombre: "Limpiezas Turia", tel: "960 118 342", email: "info@limpiezasturia.es", lista: "Proveedores", ultimo: "hace 1 mes" },
];
export const contactoDe = (id) => CONTACTOS.find((c) => c.id === id);

const OPORTUNIDADES = [
  { id: "marta", contacto: "marta", origen: "WhatsApp", estado: "NUEVO", mov: "hace 9 h", valor: 1200, interes: "Pide presupuesto para el mes que viene." },
  { id: "jordi", contacto: "jordi", origen: "Web", estado: "NUEVO", mov: "hace 2 h", valor: 850, interes: "Rellenó el formulario de la web: quiere saber horarios y precio." },
  { id: "ana", contacto: "ana", origen: "Correo", estado: "CONTACTADO", mov: "ayer", valor: 2400, interes: "Le mandamos la propuesta el lunes." },
  { id: "lucia", contacto: "lucia", origen: "Manual", estado: "EN_NEGOCIACION", mov: "hoy", valor: 3600, interes: "Duda entre el plan anual y el mensual." },
  { id: "elena", contacto: "elena", origen: "WhatsApp", estado: "CONTACTADO", mov: "hace 2 d", valor: 700, interes: "Preguntó por el aparcamiento." },
  { id: "pablo", contacto: "pablo", origen: "WhatsApp", estado: "PENDIENTE_VISITA", mov: "hace 3 d", valor: 1600, interes: "Viene el jueves a las 16:00." },
  { id: "carlos-2", contacto: "carlos", origen: "Correo", estado: "CONTACTADO", mov: "ayer", valor: 1500, interes: "Ya es cliente: quiere ampliarlo a su segunda tienda." },
  { id: "carlos", contacto: "carlos", origen: "Web", estado: "GANADO", mov: "hace 5 d", valor: 1900, interes: "Firmó el viernes." },
  { id: "raul", contacto: "raul", origen: "Correo", estado: "PERDIDO", mov: "hace 2 sem", valor: 500, interes: "Se quedó con otra opción más cerca de casa." },
  { id: "irene", contacto: "irene", origen: "Web", estado: "CONTACTADO", mov: "hace 4 d", valor: 950, interes: "Quiere empezar en enero." },
  { id: "sergio", contacto: "sergio", origen: "WhatsApp", estado: "PENDIENTE_VISITA", mov: "hace 5 d", valor: 1300, interes: "Viene con su pareja el viernes." },
  { id: "marina", contacto: "marina", origen: "Manual", estado: "GANADO", mov: "hace 1 sem", valor: 2100, interes: "Pagó el plan anual." },
  { id: "ana-antes", contacto: "ana", origen: "Web", estado: "PERDIDO", mov: "hace 1 año", valor: 1800, interes: "El año pasado lo dejó por precio." },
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
  { id: 4, col: "hacer", etiqueta: "Importante", titulo: "Preparar la reunión con Lucía", desc: "Duda entre el plan anual y el mensual.", vence: 2, quien: "dani" },
  { id: 5, col: "curso", etiqueta: "Visita", titulo: "Visita de Pablo Serra", desc: "El jueves a las 16:00.", vence: 3, quien: "dani" },
  { id: 6, col: "curso", etiqueta: "Llamada", titulo: "Seguimiento a Elena Soler", desc: "No ha contestado desde el martes.", vence: 1, quien: "sara" },
  { id: 7, col: "curso", etiqueta: "Email", titulo: "Presupuesto para Irene", desc: "Quiere empezar en enero.", vence: 4, quien: "sara" },
  { id: 8, col: "hecho", etiqueta: "Email", titulo: "Factura de Carlos Vidal", desc: "", vence: null, quien: "laura" },
  { id: 9, col: "hecho", etiqueta: "Importante", titulo: "Dar de alta a Marina Sanchis", desc: "Pagó el plan anual.", vence: null, quien: "laura" },
];
export const pendiente = (t) => t.col !== "hecho";
export const paraHoy = (t) => pendiente(t) && t.vence !== null && t.vence <= 0;

export const EQUIPO = [
  { id: "laura", nombre: "Laura Ferrer", papel: "Gerente", leads: 4, conectada: true },
  { id: "dani", nombre: "Dani Ros", papel: "Comercial", leads: 5, conectada: true },
  { id: "sara", nombre: "Sara Peris", papel: "Atención al cliente", leads: 2, conectada: false },
];

export const iniciales = (n) => n.split(/\s+/).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
export const euros = (n) => `${n.toLocaleString("es-ES", { useGrouping: "always" })} €`;
