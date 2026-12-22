import Link from "next/link";
import Carrusel from "../components/Carrusel";
import Reveal from "../components/Reveal";
import JsonLd from "../components/JsonLd";
import Faq from "../components/Faq";
import Tarjetas from "../blog/Tarjetas";
import { meta, ldServicio } from "../../datos/seo";
import { FAQ_RESTAURANTES } from "../../datos/faq";
import { delSector } from "../../datos/blog";

/* CRM PARA RESTAURANTES
   Hermana de /crm/inmobiliarias: sala, reservas, clientes y, como una función
   más, el chatbot. Sin precios hasta que haya un plan cerrado, y sin esquemas
   ni imágenes del sistema debajo del título (22/12/2026). */

export const metadata = meta({
  titulo: "CRM para restaurantes: sala, reservas y WhatsApp",
  descripcion: "CRM para restaurantes con el plano de la sala, las reservas y la ficha de cada cliente en un mismo sitio, y un chatbot de WhatsApp que atiende a todas horas.",
  ruta: "/restaurantes",
});

const PROBLEMAS = [
  ["Reservas en cinco sitios", "El teléfono, WhatsApp, Instagram, la web y la libreta. Y alguien tiene que juntarlas."],
  ["Mensajes en plena cena", "Preguntan si hay mesa cuando nadie puede mirar el móvil. Al rato han reservado en otro."],
  ["Clientes sin nombre", "Viene cada mes, pero si hoy no está quien lo conoce, se le trata como si fuera nuevo."],
];

const FUNCIONES = [
  ["Sala", "Tu plano con las mesas, la barra y la terraza. De un vistazo: qué está libre, ocupado o reservado y cuántas plazas quedan."],
  ["Reservas", "Las que entran por WhatsApp, por la web o por teléfono, en una sola lista. Con nombre, hora, personas y notas."],
  ["Clientes", "Cada persona con su historial: cuándo vino, qué celebró, qué mesa prefiere y qué hay que tener en cuenta."],
  ["WhatsApp", "Un chatbot contesta las preguntas de siempre y coge reservas a cualquier hora. Lo que no sabe, te lo pasa."],
  ["Recordatorios", "Un mensaje el día antes. Si no pueden venir, te enteras a tiempo de dar la mesa a otro."],
  ["Equipo", "Las tareas del día, con quién y para cuándo: pedidos, grupos, eventos."],
];

const CHAT = [
  ["cliente", "Hola, ¿tenéis mesa para 4 mañana a las 21:30?"],
  ["bot", "Hola. Te la apunto: 4 personas, mañana a las 21:30. ¿A nombre de quién?"],
  ["cliente", "Marta. ¿Puede ser en la terraza?"],
  ["bot", "Anotado, Marta. Lo de la terraza te lo confirma el equipo por aquí."],
];

const FUENTE = "https://www.vinetur.com/es/2026022496663/la-restauracion-espanola-reduce-la-tasa-de-no-show-al-33-en-2025-segun-thefork.html";

export default function Restaurantes() {
  const articulos = delSector("hosteleria").slice(0, 3);
  return (
    <Reveal>
      <JsonLd
        datos={ldServicio({
          nombre: "CRM para restaurantes",
          tipo: "CRM y gestión de sala y reservas para restaurantes",
          descripcion: "CRM para restaurantes con plano de sala, reservas, ficha de clientes, recordatorios y chatbot de WhatsApp, montado a la medida de cada restaurante.",
          ruta: "/restaurantes",
          padre: ["CRM para pymes", "/crm"],
        })}
      />
      <section className="hero">
        <div className="wrap hero-copy">
          <h1 className="sheen rv">
            El CRM para restaurantes que ordena{" "}
            <br />
            <em className="glow-txt">la sala y las reservas</em>.
          </h1>
          <p className="lead rv">
            Tus mesas, tus reservas y tus clientes en un mismo sitio, montado a
            la medida de tu restaurante.
          </p>
          <div className="cta-row rv">
            <Link className="btn" href="/contacto?motivo=crm">
              Pedir mi media hora gratis
            </Link>
            <a className="btn ghost" href="#que-hace">
              Ver qué hace
            </a>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap stack">
          <div className="head center rv">
            <h2 className="sheen">Dónde se pierden mesas y clientes</h2>
          </div>
          <Carrusel clase="grid g3 tres">
            {PROBLEMAS.map(([titulo, texto]) => (
              <div className="card" key={titulo}>
                <h3>{titulo}</h3>
                <p className="dim">{texto}</p>
              </div>
            ))}
          </Carrusel>
          <p className="dim center rv">
            En España, el 3,3 % de las reservas de 2025 acabó en mesa vacía,{" "}
            <a className="ilink" href={FUENTE} target="_blank" rel="noopener noreferrer">
              según TheFork
            </a>
            .
          </p>
        </div>
      </section>

      <section id="que-hace">
        <div className="wrap stack">
          <div className="head center rv">
            <h2 className="sheen">Qué lleva el CRM de tu restaurante</h2>
            <p className="lead">
              Lo configuramos contigo y lo pruebas con tu equipo antes de
              empezar.
            </p>
          </div>
          <div className="rows rv">
            {FUNCIONES.map(([nombre, texto]) => (
              <div className="rrow" key={nombre}>
                <div>
                  <h3>{nombre}</h3>
                </div>
                <div>
                  <p>{texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap split rv">
          <div className="head">
            <h2 className="sheen">Coge reservas por WhatsApp mientras sirves</h2>
            <p className="lead">
              Contesta con tu horario, tu carta y tus normas, y deja la
              conversación guardada para tu equipo.
            </p>
          </div>
          <figure className="chat">
            {CHAT.map(([quien, texto]) => (
              <p className={quien} key={texto}>
                <span className="oculto">{quien === "bot" ? "Chatbot: " : "Cliente: "}</span>
                {texto}
              </p>
            ))}
            <figcaption>Conversación de ejemplo</figcaption>
          </figure>
        </div>
      </section>

      <Faq titulo="Preguntas sobre el CRM para restaurantes" preguntas={FAQ_RESTAURANTES} />

      {articulos.length > 0 && (
        <section>
          <div className="wrap stack">
            <h2 className="sheen rv">Artículos para restaurantes</h2>
            <Tarjetas articulos={articulos} nivel="h3" />
          </div>
        </section>
      )}

      <section>
        <div className="wrap rv">
          <div className="bigcta">
            <h2 className="sheen">Cuéntanos cómo llevas hoy la sala</h2>
            <p className="lead">
              En media hora, gratis, te decimos qué te quitaríamos de encima y
              qué dejaríamos como está.
            </p>
            <div className="cta-row">
              <Link className="btn" href="/contacto?motivo=crm">
                Pedir mi media hora
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
