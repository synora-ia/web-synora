import Link from "next/link";
import Texto, { indice } from "../Texto";
import Tarjetas from "../Tarjetas";
import JsonLd from "../../components/JsonLd";
import Pregunta from "../../components/Pregunta";
import Reveal from "../../components/Reveal";
import { articulos, articulo, relacionados, fechaLarga, ldArticulo, SECTORES } from "@/datos/blog";
import { meta } from "@/datos/seo";

/* Solo existen los artículos que hay en contenido/blog; lo demás, 404. */
export const dynamicParams = false;
export const generateStaticParams = () => articulos().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const a = articulo((await params).slug);
  const m = meta({ titulo: a.tituloSeo || a.titulo, descripcion: a.descripcion, ruta: `/blog/${a.slug}`, imagen: `/blog/${a.slug}/opengraph-image`, alt: a.titulo });
  Object.assign(m.openGraph, { type: "article", publishedTime: a.fecha, modifiedTime: a.actualizado || a.fecha, section: SECTORES[a.sector].nombre });
  return m;
}

export default async function Articulo({ params }) {
  const a = articulo((await params).slug);
  const sector = SECTORES[a.sector];
  const otros = relacionados(a);
  const apartados = [
    ...indice(a.cuerpo),
    ...(a.preguntas.length ? [["preguntas", "Preguntas frecuentes"]] : []),
    ...(a.fuentes.length ? [["fuentes", "Fuentes"]] : []),
  ];
  return (
    <Reveal>
      <JsonLd datos={ldArticulo(a)} />
      {a.preguntas.length > 0 && (
        <JsonLd
          datos={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: a.preguntas.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })),
          }}
        />
      )}
      <article>
        <header className="legal-hero">
          <div className="wrap articulo-cabeza">
            <nav className="articulo-migas rv" aria-label="Estás en">
              <Link href="/">Inicio</Link> / <Link href="/blog">Blog</Link>
            </nav>
            <h1 className="sheen rv">{a.titulo}</h1>
            <p className="articulo-datos rv">
              <time dateTime={a.fecha}>{fechaLarga(a.fecha)}</time>
              {a.actualizado && a.actualizado !== a.fecha && (
                <> · Actualizado el <time dateTime={a.actualizado}>{fechaLarga(a.actualizado)}</time></>
              )}
              {" · "}{sector.nombre} · {a.minutos} min de lectura
            </p>
          </div>
        </header>
        <div className="wrap articulo-hueco">
          {/* La respuesta entera en las primeras líneas: es lo que lee quien
              tiene prisa y lo que citan los asistentes de IA. */}
          <div className="articulo-respuesta rv rv-ya">
            <h2>En resumen</h2>
            <p>{a.respuesta}</p>
          </div>
          <div className="articulo-cuerpo">
            <nav className="articulo-indice rv rv-ya" aria-labelledby="indice">
              <p id="indice">En este artículo</p>
              <ul>
                {apartados.map(([id, t]) => <li key={id}><a href={`#${id}`}>{t}</a></li>)}
              </ul>
            </nav>
            <div className="legal articulo">
              <Texto>{a.cuerpo}</Texto>

              {a.preguntas.length > 0 && (
                <section className="rv">
                  <h2 id="preguntas">Preguntas frecuentes</h2>
                  <div className="faq">
                    {a.preguntas.map(([q, r]) => <Pregunta key={q} pregunta={q}>{r}</Pregunta>)}
                  </div>
                </section>
              )}

              {a.fuentes.length > 0 && (
                <section className="rv">
                  <h2 id="fuentes">Fuentes</h2>
                  <ul>
                    {a.fuentes.map((f) => (
                      <li key={f.url}><a href={f.url} target="_blank" rel="noopener noreferrer">{f.nombre}</a></li>
                    ))}
                  </ul>
                </section>
              )}
              <p className="articulo-nota rv">
                Preparamos estos artículos con ayuda de inteligencia artificial y
                enlazamos las fuentes para que puedas comprobarlas. ¿Has visto un
                error? <Link href="/contacto">Escríbenos</Link>.
              </p>
            </div>
          </div>
        </div>
      </article>

      <section>
        <div className="wrap">
          <div className="bigcta rv">
            <h2 className="sheen">¿Lo vemos en tu negocio?</h2>
            <p className="lead">
              Media hora gratis: nos cuentas cómo trabajas y te decimos qué
              merece la pena y qué no.
            </p>
            <div className="cta-row">
              <Link className="btn" href="/contacto">Hablemos</Link>
              <Link className="btn ghost" href={sector.servicio[0]}>{sector.servicio[1]}</Link>
            </div>
          </div>
        </div>
      </section>

      {otros.length > 0 && (
        <section className="flush">
          <div className="wrap stack">
            <h2 className="sheen rv">Sigue leyendo</h2>
            <Tarjetas articulos={otros} nivel="h3" />
          </div>
        </section>
      )}
    </Reveal>
  );
}
