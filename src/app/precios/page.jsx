import Link from "next/link";
import Faq from "../components/Faq";
import Reveal from "../components/Reveal";
import { PagoProvider, ElegirPago, PlanesInmo, PlanesCrm, Factura } from "../components/Tarifas";
import { meta } from "../../datos/seo";
import {
  PLANES_INMO, PLANES_CRM, USUARIO_EXTRA, EJEMPLO, FAQ_PRECIOS, NOTA_IVA, eur,
} from "../../datos/precios";

const desde = (lista) => Math.min(...lista.map((p) => p.cuota));

export const metadata = meta({
  titulo: "Precios del CRM para pymes e inmobiliarias",
  descripcion:
    `CRM para cualquier negocio desde ${desde(PLANES_CRM)} €/mes y CRM inmobiliario desde ${desde(PLANES_INMO)} €/mes, sin permanencia, con la puesta en marcha incluida y pago mensual o anual.`,
  ruta: "/precios",
});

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
                Bot de WhatsApp y correo que responde a cualquier hora, publicación
                en Idealista y portales, fotos y tasaciones con IA, y un asistente que
                conoce tu cartera.{" "}
                <Link className="ilink" href="/crm/inmobiliarias">Ver qué hace</Link>.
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

      <Faq titulo="Preguntas sobre precios" preguntas={FAQ_PRECIOS} />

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
