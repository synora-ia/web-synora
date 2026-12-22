import { ImageResponse } from "next/og";
import { fuente, TEMAS, VARIANTE } from "@/lib/tarjeta";

/* TARJETA PARA COMPARTIR (y la que Google suele enseñar en Imágenes)
   La imagen que sale al pegar el enlace en WhatsApp, LinkedIn, Telegram o
   X, y la candidata principal de Google para la miniatura de la marca. Se
   genera una vez al compilar. Todo va CENTRADO: Google y las redes recortan
   la miniatura por los lados (a cuadrado o 4:3), y así el logo y la frase
   sobreviven a cualquier recorte. Los colores son los de la web en cada tema
   (lib/tarjeta.js, TEMAS); VARIANTE elige cuál se publica.
   Next la aplica a todas las páginas que no tengan la suya. */
export const alt = "Synora — Tu negocio no necesita trabajar más, necesita trabajar solo.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Imagen() {
  const t = TEMAS[VARIANTE];
  /* El logo de la web va en Instrument Sans itálica; el resto en Manrope. */
  const [m600, m500, logo] = await Promise.all([
    fuente("Manrope:wght@600"),
    fuente("Manrope:wght@500"),
    fuente("Instrument+Sans:ital,wght@1,700"),
  ]);
  const fonts = [
    m600 && { name: "Manrope", data: m600, weight: 600, style: "normal" },
    m500 && { name: "Manrope", data: m500, weight: 500, style: "normal" },
    logo && { name: "Instrument Sans", data: logo, weight: 700, style: "italic" },
  ].filter(Boolean);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: t.fondo,
          backgroundImage: t.brillos,
          fontFamily: fonts.length ? "Manrope" : "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            fontFamily: logo ? "Instrument Sans" : undefined,
            fontSize: 168,
            fontWeight: 700,
            fontStyle: "italic",
            letterSpacing: "-0.035em",
            lineHeight: 1,
            color: t.logo,
          }}
        >
          synora.
        </div>

        <div style={{ display: "flex", width: 120, height: 1, background: t.linea, margin: "40px 0 30px" }} />

        {/* La frase del hero en dos líneas: estrecha, para que no la corte
            la miniatura. */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", fontSize: 36, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.25, color: t.frase }}>
          <span>Tu negocio no necesita trabajar más,</span>
          <span>necesita trabajar solo.</span>
        </div>
        <div style={{ display: "flex", marginTop: 22, fontSize: 25, fontWeight: 500, letterSpacing: "0.01em", color: t.pie }}>
          CRM a medida · Webs y apps · Automatizaciones
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
