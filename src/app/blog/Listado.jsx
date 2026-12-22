import Link from "next/link";
import Tarjetas, { Datos } from "./Tarjetas";
import Reveal from "../components/Reveal";
import { SECTORES, sectoresVivos } from "@/datos/blog";

const rutaPagina = (n) => (n === 1 ? "/blog" : `/blog/pagina/${n}`);

/* Lo común a /blog, /blog/pagina/N y /blog/sector/X: cabecera, filtro por
   sector, artículo destacado, tarjetas y páginas. Todo son enlaces de
   verdad, sin JavaScript: funcionan siempre y los buscadores los siguen. */
export default function Listado({ titulo, entradilla, articulos, destacado, sector, pagina = 1, paginas = 1 }) {
  return (
    <Reveal>
      <section className="legal-hero">
        <div className="wrap hero-copy">
          <h1 className="sheen rv">{titulo}</h1>
          <p className="lead rv">{entradilla}</p>
        </div>
      </section>
      <section className="legal-wrap">
        <div className="wrap blog-listado">
          <nav className="blog-filtro rv rv-ya" aria-label="Sectores">
            <Link href="/blog" aria-current={sector ? undefined : "page"}>Todos</Link>
            {sectoresVivos().map((s) => (
              <Link key={s} href={`/blog/sector/${s}`} aria-current={s === sector ? "page" : undefined}>{SECTORES[s].corto}</Link>
            ))}
          </nav>
          {destacado && (
            <div className="rv rv-ya">
              <Link className="card blog-destacado" href={`/blog/${destacado.slug}`}>
                <Datos a={destacado}> · {destacado.minutos} min de lectura</Datos>
                <h2>{destacado.titulo}</h2>
                <p>{destacado.descripcion}</p>
              </Link>
            </div>
          )}
          {articulos.length > 0 && <Tarjetas articulos={articulos} />}
          {!destacado && !articulos.length && <p className="dim center">Estamos preparando los primeros artículos.</p>}
          {paginas > 1 && (
            <nav className="blog-paginas rv" aria-label="Páginas">
              {pagina > 1 && <Link href={rutaPagina(pagina - 1)} rel="prev">Anterior</Link>}
              {Array.from({ length: paginas }, (_, i) => i + 1).map((n) => (
                <Link key={n} href={rutaPagina(n)} aria-label={`Página ${n}`} aria-current={n === pagina ? "page" : undefined}>{n}</Link>
              ))}
              {pagina < paginas && <Link href={rutaPagina(pagina + 1)} rel="next">Siguiente</Link>}
            </nav>
          )}
        </div>
      </section>
    </Reveal>
  );
}
