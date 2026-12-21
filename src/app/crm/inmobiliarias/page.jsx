import Link from "next/link";
import Carrusel from "../../components/Carrusel";
import Reveal from "../../components/Reveal";
import JsonLd from "../../components/JsonLd";
import Faq from "../../components/Faq";
import { PagoProvider, ElegirPago, PlanesInmo } from "../../components/Tarifas";
import { meta, ldServicio } from "../../../datos/seo";
import { FAQ_INMO } from "../../../datos/faq";
import { PLANES_INMO } from "../../../datos/precios";

/* CRM INMOBILIARIO
   La página del producto más propio de Synora. Mismas piezas que /crm
   (carrusel de problemas, filas, FAQ y cierre) y los planes de
   /precios. Cada cifra y cada plan sale de precios.js: aquí no se escribe
   ningún precio a mano. */

const plan = (id) => PLANES_INMO.find((p) => p.id === id);
const ESENCIAL = plan("inmo-esencial");
const COMPLETO = plan("inmo-completo");
const DESDE = Math.min(...PLANES_INMO.map((p) => p.cuota));

export const metadata = meta({
  titulo: "CRM inmobiliario con WhatsApp e Idealista",
  descripcion: `CRM para inmobiliarias: publica en Idealista y portales, responde por WhatsApp a cualquier hora y prepara las fotos con IA. Desde ${DESDE} €/mes, sin permanencia.`,
  ruta: "/crm/inmobiliarias",
});

const PROBLEMAS = [
  ["Contactos que llegan de noche", "Preguntan por un piso a las once. A la mañana siguiente ya han llamado a otra agencia."],
  ["El mismo piso, cinco veces", "Lo das de alta en cada portal, a mano, y lo traduces aparte."],
  ["Fotos que nadie abre", "Un piso vacío o con muebles viejos pasa de largo en el portal, aunque esté bien de precio."],
];

/* Qué hace solo y en qué plan va. El plan sale de precios.js. */
const MODULOS = [
  {
    nombre: "Responder",
    plan: COMPLETO,
    texto: "Nadie se queda sin respuesta, aunque escriba de madrugada.",
    tags: ["Bot de WhatsApp 24/7", "Bot de correo que pasa al WhatsApp", "Contacto apuntado en el CRM"],
  },
  {
    nombre: "Publicar",
    plan: ESENCIAL,
    texto: "Das de alta el inmueble una vez y sale en todas partes.",
    tags: ["Idealista y portales", "Traducción automática de fichas"],
  },
  {
    nombre: "Enseñar",
    plan: COMPLETO,
    texto: "Fotos que venden y una tasación para empezar a hablar.",
    tags: ["Editor de fotos con IA", "Quitar muebles, amueblar, cielo", "Tasaciones con IA"],
  },
  {
    nombre: "Organizar",
    plan: ESENCIAL,
    texto: "Contactos, propiedades y visitas en un sitio, y cada cliente con su historial.",
    tags: ["Contactos, propiedades y visitas"],
  },
];

export default function CrmInmobiliarias() {
  return (
    <Reveal>
      <JsonLd
        datos={ldServicio({
          nombre: "CRM inmobiliario",
          tipo: "CRM para inmobiliarias",
          descripcion: "CRM para inmobiliarias con publicación en Idealista y portales, bot de WhatsApp y correo, editor de fotos y tasaciones con IA.",
          ruta: "/crm/inmobiliarias",
          padre: ["CRM para pymes", "/crm"],
          desde: PLANES_INMO.map((p) => [`Plan ${p.nombre}`, p.cuota]),
        })}
      />
      <section className="hero">
        <div className="wrap hero-copy">
          <span className="eyebrow rv">CRM inmobiliario</span>
          <h1 className="sheen rv">
            El CRM inmobiliario que contesta{" "}
            <br />
            <em className="glow-txt">mientras enseñas pisos</em>.
          </h1>
          <p className="lead rv">
            Publica en Idealista y los portales, responde por WhatsApp a
            cualquier hora y deja las fotos listas para vender.
          </p>
          <div className="cta-row rv">
            <a className="btn" href="#planes">
              Ver planes
            </a>
            <Link className="btn ghost" href="/contacto?motivo=crm">
              Pedir mi media hora
            </Link>
          </div>
        </div>
      </section>

      <section className="flush">
        <div className="wrap stack">
          <div className="head center rv rv-ya">
            <span className="eyebrow">El problema</span>
            <h2 className="sheen">Dónde se te van los clientes</h2>
          </div>
          <Carrusel clase="grid g3">
            {PROBLEMAS.map(([titulo, texto]) => (
              <div className="card" key={titulo}>
                <h3>{titulo}</h3>
                <p className="dim">{texto}</p>
              </div>
            ))}
          </Carrusel>
        </div>
      </section>

      <section id="que-hace">
        <div className="wrap stack">
          <div className="head center rv">
            <span className="eyebrow">Qué hace solo</span>
            <h2 className="sheen">
              Cuatro trabajos que{" "}
              <br />
              ya no haces a mano
            </h2>
          </div>
          <div className="rows rv">
            {MODULOS.map((m) => (
              <div className="rrow" key={m.nombre}>
                <div>
                  <h3>{m.nombre}</h3>
                  <span className="tick">{m.plan === ESENCIAL ? "Desde" : "En"} {m.plan.nombre}</span>
                </div>
                <div>
                  <p>{m.texto}</p>
                  <div className="tags">
                    {m.tags.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PagoProvider>
        <section id="planes">
          <div className="wrap stack">
            <div className="head center rv">
              <span className="eyebrow">Planes</span>
              <h2 className="sheen">Dos planes, sin permanencia</h2>
              <p className="lead">
                Puesta en marcha y migración gratis. El bot de WhatsApp y correo,
                dentro de Inmo Completo o aparte en Inmo Esencial.
              </p>
              <ElegirPago />
            </div>
            <PlanesInmo />
            <p className="planes-nota rv">
              Todos los precios, en <Link className="ilink" href="/precios">Precios</Link>.
            </p>
          </div>
        </section>
      </PagoProvider>

      <Faq titulo="Preguntas sobre el CRM inmobiliario" preguntas={FAQ_INMO} />

      <section>
        <div className="wrap rv">
          <div className="bigcta">
            <span className="eyebrow">Media hora gratis</span>
            <h2 className="sheen">Cuéntanos cómo trabaja tu agencia</h2>
            <p className="lead">
              Te decimos qué plan encaja con tu forma de trabajar. Sin
              compromiso.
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
