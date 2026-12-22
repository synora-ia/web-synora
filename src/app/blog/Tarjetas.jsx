import Link from "next/link";
import { SECTORES, fechaCorta } from "@/datos/blog";

export function Datos({ a, children }) {
  return (
    <p className="blog-datos">
      {SECTORES[a.sector].corto} · <time dateTime={a.fecha}>{fechaCorta(a.fecha)}</time>{children}
    </p>
  );
}

/* Tarjetas de artículos, de tres en tres. La última fila siempre queda
   llena (ver .blog-tarjetas). El .rv va en el <li> y no en la tarjeta: las
   dos animan «transform» y se pisarían. */
export default function Tarjetas({ articulos, nivel: H = "h2" }) {
  return (
    <ul className="blog-tarjetas">
      {articulos.map((a) => (
        <li className="rv" key={a.slug}>
          <Link className="card blog-tarjeta" href={`/blog/${a.slug}`}>
            <Datos a={a} />
            <H>{a.titulo}</H>
          </Link>
        </li>
      ))}
    </ul>
  );
}
