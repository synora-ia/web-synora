/* /blog/rss.xml — para lectores de noticias y buscadores. */
import { articulos } from "@/datos/blog";
import { SITIO } from "@/datos/seo";

export const dynamic = "force-static";

const x = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = articulos().slice(0, 30).map((a) => `
    <item>
      <title>${x(a.titulo)}</title>
      <link>${SITIO.url}/blog/${a.slug}</link>
      <guid>${SITIO.url}/blog/${a.slug}</guid>
      <pubDate>${new Date(`${a.fecha}T08:00:00Z`).toUTCString()}</pubDate>
      <description>${x(a.descripcion)}</description>
    </item>`).join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Blog de Synora</title>
    <link>${SITIO.url}/blog</link>
    <description>CRM, inteligencia artificial y automatización para pymes, por sectores.</description>
    <language>es-ES</language>${items}
  </channel>
</rss>
`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } }
  );
}
