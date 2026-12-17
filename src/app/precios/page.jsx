import Link from "next/link";
import Carrusel from "../components/Carrusel";
import Plegable from "../components/Plegable";
import Pregunta from "../components/Pregunta";
import Reveal from "../components/Reveal";
import JsonLd from "../components/JsonLd";
import { PagoProvider, ElegirPago, PlanesInmo, PlanesCrm, Factura } from "../components/Tarifas";
import { meta } from "../../datos/seo";
import {
  PLANES_INMO, PLANES_CRM, USUARIO_EXTRA, A_MEDIDA, SIN_CRM, EJEMPLO, FAQ_PRECIOS, NOTA_IVA, eur,
} from "../../datos/precios";

const desde = (lista) => Math.min(...lista.map((p) => p.cuota));

export const metadata = meta({
  titulo: "Precios del CRM para pymes e inmobiliarias",
  descripcion:
    `CRM para cualquier negocio desde ${desde(PLANES_CRM)} €/mes y CRM inmobiliario desde ${desde(PLANES_INMO)} €/mes, sin permanencia y con la puesta en marcha incluida. Webs, apps y automatizaciones con precio cerrado.`,
  ruta: "/precios",
});

/* Las preguntas de la página, también como datos estructurados: Google ya
   no las enseña desplegadas, pero los asistentes de IA las leen. */
const ldFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_PRECIOS.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

/* Lo que vale para todos los planes, en una franja bajo la cabecera. */
const CIFRAS = [
  [`${eur(USUARIO_EXTRA)} + IVA`, "Usuario extra al mes"],
  ["Gratis", "Puesta en marcha y migración"],
  ["Sin permanencia", "Te das de baja cuando quieras"],
  ["IA incluida", "Cada plan trae su saldo al mes"],
];

export default function Precios() {
  return (
    <Reveal>
      <JsonLd datos={ldFaq} />
      <PagoProvider>
        <section className="hero precios-hero">
          <div className="wrap">
            <div className="palabra-cabeza">
              <span className="eyebrow rv">CRM para cualquier negocio</span>
              <h1 className="sheen palabra-gigante rv">Precios</h1>
            </div>

            <PlanesCrm />

            <div className="pago-fila rv">
              <ElegirPago />
            </div>

            <dl className="cifras-precio rv">
              {CIFRAS.map(([cifra, txt]) => (
                <div key={txt}>
                  <dt>{txt}</dt>
                  <dd>{cifra}</dd>
                </div>
              ))}
            </dl>

            <p className="planes-nota rv">
              {NOTA_IVA} ¿No sabes cuál encaja?{" "}
              <Link className="ilink" href="/contacto?motivo=crm">Te lo decimos en media hora, gratis</Link>.
            </p>
          </div>
        </section>

        <section id="inmobiliarias">
          <div className="wrap stack">
            <div className="head center rv">
              <span className="eyebrow">Para inmobiliarias</span>
              <h2 className="sheen">El CRM que trabaja mientras tú enseñas pisos</h2>
              <p className="lead">
                Bot de WhatsApp y correo que responde a cualquier hora, captador
                de Idealista, fotos y tasaciones con IA, y un asistente que
                conoce tu cartera.
              </p>
              <ElegirPago />
            </div>
            <PlanesInmo />
          </div>
        </section>

        <section id="ejemplo">
          <div className="wrap split">
            <div className="head rv">
              <span className="eyebrow">Un ejemplo</span>
              <h2 className="sheen">{EJEMPLO.quien}</h2>
              <p className="lead">{EJEMPLO.caso}</p>
              <div className="chips chips-izq">
                {EJEMPLO.etiquetas.map((t) => (
                  <span className="chip" key={t}>{t}</span>
                ))}
              </div>
            </div>
            <div className="rv">
              <Factura />
            </div>
          </div>
        </section>
      </PagoProvider>

      <section id="a-medida">
        <div className="wrap stack">
          <div className="head center rv">
            <span className="eyebrow">Webs, apps y automatizaciones</span>
            <h2 className="sheen">Lo que va aparte de la cuota</h2>
            <p className="lead">
              Con precio cerrado y por escrito antes de empezar.
            </p>
          </div>
          <Carrusel clase="grid g4">
            {A_MEDIDA.map((x) => (
              <div className="card medida" key={x.nombre}>
                <h3>{x.nombre}</h3>
                <p className="medida-precio">{x.precio}</p>
                <p className="dim">{x.texto}</p>
                {x.extra && <p className="medida-extra">{x.extra}</p>}
              </div>
            ))}
          </Carrusel>
          {/* Plegado, para no llenar la página de cifras. Se abre solo al
              llegar con /precios#cuotas. */}
          <Plegable id="cuotas" className="rv" resumen="Ver los mantenimientos y cuotas aparte">
            <ul className="precio-lista">
              {SIN_CRM.map(([nombre, texto, precio]) => (
                <li key={nombre}>
                  <span className="pl-txt">
                    <b>{nombre}</b>
                    <span>{texto}</span>
                  </span>
                  <span className="pl-precio">{precio}</span>
                </li>
              ))}
            </ul>
          </Plegable>
        </div>
      </section>

      <section id="dudas">
        <div className="wrap stack">
          <div className="head center rv">
            <span className="eyebrow">Dudas</span>
            <h2 className="sheen">Preguntas sobre precios</h2>
          </div>
          <div className="faq rv">
            {FAQ_PRECIOS.map(([q, a]) => (
              <Pregunta key={q} pregunta={q}>{a}</Pregunta>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap rv">
          <div className="bigcta">
            <span className="eyebrow">Media hora gratis</span>
            <h2 className="sheen">¿No sabes qué plan te encaja?</h2>
            <p className="lead">
              Cuéntanos cómo trabajas. En media hora, gratis, te decimos qué
              plan necesitas y cuánto pagarías.
            </p>
            <Link className="btn" href="/contacto?motivo=precio">
              Pedir mi media hora
            </Link>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
