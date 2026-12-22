/* Letra y colores de las tarjetas para compartir: la de la web
   (app/opengraph-image.jsx) y la de cada artículo del blog. */

/* Manrope (la letra de la web) en TTF, que es lo que admite el generador.
   Si no se puede descargar al compilar, sale con la letra por defecto en
   vez de romper la compilación. */
export async function fuente(familia) {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=${familia}`, {
      headers: { "User-Agent": "Mozilla/4.0" },
    }).then((r) => r.text());
    const url = css.match(/src:\s*url\((https:[^)]+)\)/)?.[1];
    return url ? await fetch(url).then((r) => r.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

/* Dos versiones, como los dos temas de la web. Josep eligió la clara (21/10).
   Los degradados acaban en el mismo color a opacidad 0, no en «transparent»:
   el generador mezclaría con negro y en la clara saldría una mancha gris. */
export const VARIANTE = "clara";
export const TEMAS = {
  oscura: {
    fondo: "#07080B",
    brillos:
      "radial-gradient(ellipse 60% 48% at 50% 112%, rgba(60,242,255,.55) 0%, rgba(60,242,255,0) 75%), radial-gradient(ellipse 42% 55% at 18% 100%, rgba(83,80,255,.55) 0%, rgba(83,80,255,0) 75%), radial-gradient(ellipse 42% 55% at 84% 100%, rgba(51,109,234,.62) 0%, rgba(51,109,234,0) 75%)",
    logo: "#F4F6FA",
    frase: "#C9CED8",
    pie: "#7E8696",
    linea: "rgba(255,255,255,.14)",
  },
  clara: {
    fondo: "#F1F2F7",
    brillos:
      "radial-gradient(ellipse 60% 48% at 50% 112%, rgba(255,80,140,.34) 0%, rgba(255,80,140,0) 75%), radial-gradient(ellipse 42% 55% at 18% 100%, rgba(234,51,91,.26) 0%, rgba(234,51,91,0) 75%), radial-gradient(ellipse 42% 55% at 84% 100%, rgba(255,140,175,.34) 0%, rgba(255,140,175,0) 75%)",
    logo: "#0E1016",
    frase: "#3A404C",
    pie: "#6B7280",
    linea: "rgba(14,16,22,.12)",
  },
};
