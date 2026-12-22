import Link from "next/link";
import Carrusel from "../components/Carrusel";
import Reveal from "../components/Reveal";
import { meta, ldServicio } from "../../datos/seo";
import JsonLd from "../components/JsonLd";
import Faq from "../components/Faq";
import { FAQ_CRM } from "../../datos/faq";
import TarjetaSector from "../components/TarjetaSector";
import PanelDemo from "../components/panel-demo/PanelDemo";
import "../components/panel-demo/panel.css";
import { PLANES_CRM } from "../../datos/precios";

/* /crm es el CRM para cualquier negocio (Josep, 21/12/2026): solo lo que traen
   sus planes, sin nombrarlos (eso es de /precios), y sin lo inmobiliario, que
   tiene su página (/crm/inmobiliarias) y aquí solo su tarjeta en «Por sector». Así cada
   página va a su búsqueda: «CRM para pymes» aquí, «CRM inmobiliario» allí. */
const DESDE = Math.min(...PLANES_CRM.map((p) => p.cuota));

export const metadata = meta({
  titulo: "CRM para pymes a medida, sin permanencia",
  descripcion: `CRM para pymes configurado a cómo trabajas: tus clientes, el embudo de ventas y las tareas del equipo en un mismo sitio. Desde ${DESDE} €/mes, sin permanencia y con la puesta en marcha gratis.`,
  ruta: "/crm",
});

const PROBLEMAS = [
  ["Campos que nadie rellena", "Te obliga a trabajar como lo hizo alguien en otro país, para otro negocio."],
  ["Funciones que pagas y no usas", "Y las tres que de verdad necesitas, no están."],
  ["El equipo lo esquiva", "Si estorba en vez de ayudar, deja de usarse en dos meses."],
];

/* Lo que trae: los tres puntos de `incluye` de precios.js, contados. */
const INCLUYE = [
  ["Contactos", "Cada cliente con todo su historial: quién es, qué te pidió y qué le dijiste."],
  ["Embudo de ventas", "En qué punto está cada venta y cuánto tienes en juego, de un vistazo."],
  ["Tareas del equipo", "Qué toca hacer, a quién y para cuándo. Nada se queda en un pósit."],
];

/* La puesta en marcha: lo que precios.js da por incluido (FAQ_PRECIOS). */
const PASOS = [
  ["01", "Nos cuentas cómo trabajas", "Media hora, gratis. Sin eso no tocamos nada."],
  ["02", "Lo configuramos", "Con tus estados, tus campos y tus listas. Ni uno de más."],
  ["03", "Pasamos tus datos", "Desde donde los tengas: un Excel, otro programa, la agenda del móvil."],
  ["04", "Enseñamos al equipo", "Para que lo use desde el primer día. También va incluido."],
];

/* Lo que se contrata aparte, con su página. */
const SUMAR = [
  ["Chatbot de WhatsApp", "Atiende, responde y coge citas a cualquier hora, también fuera de horario.", "/automatizaciones", "Cómo funciona el chatbot"],
  ["Automatizaciones a medida", "Recordatorios, seguimientos y avisos que se hacen solos, conectados con tus herramientas.", "/automatizaciones", "Ver las automatizaciones"],
];

/* Con enlace, las que tienen página: Inmobiliarias (la primera) y Restaurantes. */
const SECTORES = [
  ["Inmobiliarias", "Su propio CRM: portales y WhatsApp.", "/crm/inmobiliarias", "CRM inmobiliario"],
  ["Clínicas", "Pacientes, citas, fidelización."],
  ["Asesorías y gestorías", "Clientes, documentos, plazos."],
  ["Restaurantes", "Sala, reservas y clientes habituales.", "/restaurantes", "CRM para restaurantes"],
  ["Gimnasios", "Socios, altas y bajas, seguimiento."],
];

export default function Crm() {
  return (
    <Reveal>
      <JsonLd datos={ldServicio({ nombre: "CRM para pymes", tipo: "Implantación de CRM a medida", descripcion: "CRM para pymes configurado a la medida de cada negocio: contactos con su historial, embudo de ventas y tareas del equipo. La puesta en marcha (configuración, paso de datos y formación) es gratis y no hay permanencia.", ruta: "/crm", desde: [["CRM para pymes", DESDE]] })} />
      <section className="hero">
        <div className="wrap hero-copy">
          <span className="eyebrow rv">CRM para pymes</span>
          <h1 className="sheen rv">
            El CRM para pymes que se adapta a tu empresa.{" "}
            <br />
            <em className="glow-txt">No al revés</em>.
          </h1>
          <p className="lead rv">
            Tus clientes, tus ventas y las tareas del equipo en un mismo sitio,
            configurado a cómo trabajas. Sin permanencia y con la puesta en
            marcha gratis.
          </p>
          <div className="cta-row rv">
            <Link className="btn" href="/contacto?motivo=crm">
              Pedir mi media hora
            </Link>
            <Link className="btn ghost" href="/precios">
              Ver precios
            </Link>
          </div>
        </div>
      </section>

      {/* El panel del CRM para usarlo: la piel y las pantallas del CRM de
          verdad, con datos de ejemplo. Solo en pantallas de 900px o más. */}
      <section className="flush panel-demo-seccion">
        <div className="wrap rv rv-ya">
          <PanelDemo />
        </div>
      </section>

      <section>
        <div className="wrap stack">
          <div className="head center rv">
            <span className="eyebrow">El problema</span>
            <h2 className="sheen">
              ¿Probaste un CRM?{" "}
              <br />Seguro que acabaste volviendo al Excel.
            </h2>
          </div>
          <Carrusel clase="grid g3">
            {PROBLEMAS.map(([titulo, texto]) => (
              <div className="card" key={titulo}>
                <h3>{titulo}</h3>
                <p className="dim">{texto}</p>
              </div>
            ))}
          </Carrusel>
          <p className="lead center rv">
            Nosotros lo montamos al revés: primero miramos cómo trabajas,
            después lo configuramos a tu manera.
          </p>
        </div>
      </section>

      <section id="incluye">
        <div className="wrap stack">
          <div className="head center rv">
            <span className="eyebrow">Qué incluye</span>
            <h2 className="sheen">Todo lo que necesitas para no perder ni un cliente</h2>
          </div>
          <Carrusel clase="grid g3">
            {INCLUYE.map(([titulo, texto]) => (
              <div className="card" key={titulo}>
                <h3>{titulo}</h3>
                <p className="dim">{texto}</p>
              </div>
            ))}
          </Carrusel>
          <p className="lead center rv">
            Todos los planes traen lo mismo: solo cambia cuántas personas lo
            usáis. Desde {DESDE} €/mes, sin permanencia.
          </p>
          <div className="cta-row center rv">
            <Link className="btn ghost" href="/precios">
              Ver precios
            </Link>
          </div>
        </div>
      </section>

      <section id="puesta-en-marcha">
        <div className="wrap stack">
          <div className="head center rv">
            <span className="eyebrow">Puesta en marcha</span>
            <h2 className="sheen">Te lo dejamos funcionando. Gratis.</h2>
          </div>
          <div className="steps rv">
            {PASOS.map(([n, titulo, texto]) => (
              <div className="step" key={n}>
                <span className="n">{n}</span>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap stack">
          <div className="head center rv">
            <span className="eyebrow">Cuando lo necesites</span>
            <h2 className="sheen">Y si quieres más, se lo sumamos</h2>
            <p className="lead">Se contratan aparte y se conectan con tu CRM.</p>
          </div>
          <Carrusel clase="sectors dos">
            {SUMAR.map(([titulo, texto, href, enlace]) => (
              <TarjetaSector key={titulo} titulo={titulo} texto={texto} href={href} enlace={enlace} />
            ))}
          </Carrusel>
        </div>
      </section>

      <section>
        <div className="wrap stack">
          <div className="head center rv">
            <span className="eyebrow">Por sector</span>
            <h2 className="sheen">Lo configuramos para tu sector</h2>
            <p className="lead">
              El mismo CRM, ajustado a cómo trabaja cada tipo de negocio.
            </p>
          </div>
          <Carrusel clase="sectors cinco">
            {SECTORES.map(([titulo, texto, href, enlace]) => (
              <TarjetaSector key={titulo} titulo={titulo} texto={texto} href={href} enlace={enlace} />
            ))}
          </Carrusel>
        </div>
      </section>

      <Faq titulo="Preguntas sobre el CRM" preguntas={FAQ_CRM} />

      <section>
        <div className="wrap rv">
          <div className="bigcta">
            <span className="eyebrow">¿Por dónde empiezo?</span>
            <h2 className="sheen">¿No sabes qué plan necesitas?</h2>
            <p className="lead">
              Normal. Empezamos por media hora, gratis: nos cuentas cómo
              trabajas y te decimos qué plan encaja. Si hay que mirar
              más a fondo, la auditoría (desde 200 €) se descuenta si seguimos.
            </p>
            <div className="cta-row">
              <Link className="btn" href="/contacto?motivo=crm">
                Pedir mi media hora
              </Link>
              <Link className="btn ghost" href="/precios">
                Ver precios
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
