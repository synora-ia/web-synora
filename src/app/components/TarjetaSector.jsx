import Link from "next/link";

/* Tarjeta de sector (portada y /crm). Si el sector tiene página propia, la
   tarjeta entera es el enlace y lleva su flecha, como los pilares de la
   portada; si no, es una tarjeta quieta: una que se levanta y no lleva a
   ningún sitio parece rota. «enlace» cambia el texto de la flecha (por
   defecto, el del sector). */
export default function TarjetaSector({ titulo, texto, href, enlace }) {
  if (!href) {
    return (
      <div className="card sector">
        <h3>{titulo}</h3>
        <p>{texto}</p>
      </div>
    );
  }
  return (
    <Link className="card sector" href={href}>
      <h3>{titulo}</h3>
      <p>{texto}</p>
      <span className="go">
        {enlace || `Ver el CRM para ${titulo.toLowerCase()}`}
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </Link>
  );
}
