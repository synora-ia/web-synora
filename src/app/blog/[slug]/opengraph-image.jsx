import { ImageResponse } from "next/og";
import { articulo, articulos, SECTORES } from "@/datos/blog";
import { fuente, TEMAS, VARIANTE } from "@/lib/tarjeta";

/* La imagen de cada artículo al compartirlo: el título sobre el fondo de la
   web. Se genera al compilar, sin fotos ni coste. */
export const alt = "Artículo del blog de Synora";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const generateStaticParams = () => articulos().map(({ slug }) => ({ slug }));

export default async function Imagen({ params }) {
  const a = articulo((await params).slug);
  const t = TEMAS[VARIANTE];
  const [m700, m500, logo] = await Promise.all([
    fuente("Manrope:wght@700"),
    fuente("Manrope:wght@500"),
    fuente("Instrument+Sans:ital,wght@1,700"),
  ]);
  const fonts = [
    m700 && { name: "Manrope", data: m700, weight: 700, style: "normal" },
    m500 && { name: "Manrope", data: m500, weight: 500, style: "normal" },
    logo && { name: "Instrument Sans", data: logo, weight: 700, style: "italic" },
  ].filter(Boolean);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "70px 80px", background: t.fondo, backgroundImage: t.brillos, fontFamily: fonts.length ? "Manrope" : "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 28, fontWeight: 500, color: t.pie }}>{SECTORES[a.sector].nombre}</div>
        <div style={{ display: "flex", fontSize: a.titulo.length > 70 ? 56 : 66, fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 1.12, color: t.logo }}>{a.titulo}</div>
        <div style={{ display: "flex", alignItems: "flex-end", fontFamily: logo ? "Instrument Sans" : undefined, fontSize: 58, fontWeight: 700, fontStyle: "italic", letterSpacing: "-0.035em", lineHeight: 1, color: t.logo }}>
          synora.
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
