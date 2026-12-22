import Link from "next/link";
import Texto from "../Texto";
import Lista from "../Lista";
import JsonLd from "../../components/JsonLd";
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
  return (
    <>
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
            <nav className="articulo-migas" aria-label="Estás en">
              <Link href="/">Inicio</Link> / <Link href="/blog">Blog</Link>
            </nav>
            <h1>{a.titulo}</h1>
            <p className="articulo-datos">
              <time dateTime={a.fecha}>{fechaLarga(a.fecha)}</time>
              {a.actualizado && a.actualizado !== a.fecha && (
                <> · Actualizado el <time dateTime={a.actualizado}>{fechaLarga(a.actualizado)}</time></>
              )}
              {" · "}{sector.nombre} · {a.minutos} min de lectura
            </p>
          </div>
        </header>
        <div className="wrap articulo-hueco">
          <div className="legal articulo">
            {/* La respuesta entera en las primeras líneas: es lo que lee quien
                tiene prisa y lo que citan los asistentes de IA. */}
            <div className="articulo-respuesta">
              <h2>En resumen</h2>
              <p>{a.respuesta}</p>
            </div>
            <Texto>{a.cuerpo}</Texto>

            {a.preguntas.length > 0 && (
              <>
                <h2 id="preguntas">Preguntas frecuentes</h2>
                {a.preguntas.map(([q, r]) => (
                  <div key={q}>
                    <h3>{q}</h3>
                    <p>{r}</p>
                  </div>
                ))}
              </>
            )}

            {a.fuentes.length > 0 && (
              <>
                <h2 id="fuentes">Fuentes</h2>
                <ul>
                  {a.fuentes.map((f) => (
                    <li key={f.url}><a href={f.url} target="_blank" rel="noopener noreferrer">{f.nombre}</a></li>
                  ))}
                </ul>
              </>
            )}
            <p className="articulo-nota">
              Preparamos estos artículos con ayuda de inteligencia artificial y
              enlazamos las fuentes para que puedas comprobarlas. ¿Has visto un
              error? <Link href="/contacto">Escríbenos</Link>.
            </p>
          </div>
        </div>
      </article>

      <section>
        <div className="wrap">
          <div className="bigcta">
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
          <div className="wrap blog-lista stack">
            <h2 className="sheen">Sigue leyendo</h2>
            <Lista articulos={otros} nivel="h3" />
          </div>
        </section>
      )}
    </>
  );
}
