import Link from "next/link";
import { SECTORES, fechaLarga } from "@/datos/blog";

/* Los artículos, uno por fila: fecha y sector a la izquierda, título y
   resumen a la derecha. La usan /blog y el final de cada artículo. */
export default function Lista({ articulos, nivel: H = "h2" }) {
  return (
    <div className="rows">
      {articulos.map((a) => (
        <Link className="rrow blog-fila" key={a.slug} href={`/blog/${a.slug}`}>
          <div className="blog-dato">
            <time dateTime={a.fecha}>{fechaLarga(a.fecha)}</time>
            <span>{SECTORES[a.sector].nombre}</span>
          </div>
          <div className="blog-resumen">
            <H>{a.titulo}</H>
            <p>{a.descripcion}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
