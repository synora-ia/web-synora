import Lista from "./Lista";
import JsonLd from "../components/JsonLd";
import { articulos } from "@/datos/blog";
import { meta, SITIO, ORG_ID } from "@/datos/seo";

export const metadata = {
  ...meta({
    titulo: "Blog de CRM, IA y automatización para pymes",
    descripcion: "Qué cambia para tu negocio y qué hacer: CRM, inteligencia artificial, WhatsApp y automatización, explicado por sectores y con las fuentes a la vista.",
    ruta: "/blog",
  }),
};
metadata.alternates.types = { "application/rss+xml": "/blog/rss.xml" };

export default function Blog() {
  const lista = articulos();
  return (
    <>
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${SITIO.url}/blog#blog`,
          name: "Blog de Synora",
          url: `${SITIO.url}/blog`,
          inLanguage: "es-ES",
          publisher: { "@id": ORG_ID },
          blogPost: lista.slice(0, 20).map((a) => ({
            "@type": "BlogPosting", headline: a.titulo, url: `${SITIO.url}/blog/${a.slug}`, datePublished: a.fecha,
          })),
        }}
      />
      <section className="legal-hero">
        <div className="wrap hero-copy">
          <h1 className="sheen rv">Blog</h1>
          <p className="lead rv">
            CRM, inteligencia artificial y automatización, sector por sector:
            qué cambia y qué puedes hacer en tu negocio.
          </p>
        </div>
      </section>
      <section className="legal-wrap">
        <div className="wrap blog-lista">
          {lista.length ? <Lista articulos={lista} /> : <p className="dim center">Estamos preparando los primeros artículos.</p>}
        </div>
      </section>
    </>
  );
}
