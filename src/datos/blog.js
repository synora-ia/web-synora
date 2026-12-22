/* BLOG
   Cada artículo es un archivo de contenido/blog/<slug>.md. No hay base de
   datos: se leen al compilar y las páginas salen ya hechas. El nombre del
   archivo es la dirección: contenido/blog/mi-articulo.md → /blog/mi-articulo.

   La cabecera va entre dos líneas «---», una clave por línea y el valor en
   JSON (textos entre comillas dobles). Ver el README, «Blog».

   Si a un artículo le falta algo o está mal escrito, la compilación se para
   con el nombre del archivo: es mejor que publicar una página rota, y el
   alojamiento sigue sirviendo la versión anterior. */
import fs from "node:fs";
import path from "node:path";
import { SITIO, ORG_ID } from "./seo";

const CARPETA = path.join(process.cwd(), "contenido", "blog");

/* Sectores: el nombre que se enseña (y el corto, para tarjetas y filtro) y la página de servicio a la que lleva
   el artículo. Un sector nuevo se añade aquí y en el flujo de n8n. */
const CRM = ["/crm", "Ver el CRM"];
const AUTO = ["/automatizaciones", "Ver las automatizaciones"];
export const SECTORES = {
  pymes: { corto: "Pymes", nombre: "Pymes y autónomos", servicio: CRM },
  inmobiliarias: { corto: "Inmobiliarias", nombre: "Inmobiliarias", servicio: ["/crm/inmobiliarias", "Ver el CRM inmobiliario"] },
  clinicas: { corto: "Clínicas", nombre: "Clínicas y salud", servicio: AUTO },
  hosteleria: { corto: "Hostelería", nombre: "Hostelería y turismo", servicio: ["/restaurantes", "Ver el CRM para restaurantes"] },
  comercio: { corto: "Comercio", nombre: "Comercio y tiendas online", servicio: ["/desarrollo", "Ver webs y tiendas"] },
  talleres: { corto: "Talleres", nombre: "Talleres y automoción", servicio: AUTO },
  asesorias: { corto: "Asesorías", nombre: "Asesorías y despachos", servicio: AUTO },
  reformas: { corto: "Reformas", nombre: "Construcción y reformas", servicio: CRM },
  industria: { corto: "Industria", nombre: "Industria y logística", servicio: AUTO },
  belleza: { corto: "Belleza y gimnasios", nombre: "Peluquería, estética y gimnasios", servicio: AUTO },
  formacion: { corto: "Academias", nombre: "Academias y formación", servicio: CRM },
};

const FECHA = /^\d{4}-\d{2}-\d{2}$/;

function leer(archivo) {
  const falla = (motivo) => {
    throw new Error(`contenido/blog/${archivo}: ${motivo}`);
  };
  const crudo = fs.readFileSync(path.join(CARPETA, archivo), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const partes = crudo.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!partes) falla("falta la cabecera entre «---»");

  const a = { slug: archivo.replace(/\.md$/, ""), cuerpo: partes[2].trim() };
  for (const linea of partes[1].split("\n")) {
    if (!linea.trim()) continue;
    const [, clave, valor] = linea.match(/^(\w+):\s*(.+)$/) || falla(`no se entiende la línea «${linea}»`);
    try {
      a[clave] = JSON.parse(valor);
    } catch {
      falla(`el valor de «${clave}» no está bien escrito (¿faltan comillas dobles?)`);
    }
  }

  if (!/^[a-z0-9-]+$/.test(a.slug)) falla("el nombre solo puede llevar minúsculas sin tilde, números y guiones");
  for (const c of ["titulo", "descripcion", "fecha", "sector", "respuesta"]) if (!a[c]) falla(`falta «${c}»`);
  if (!SECTORES[a.sector]) falla(`el sector «${a.sector}» no existe en src/datos/blog.js`);
  for (const c of ["fecha", "actualizado"]) if (a[c] && !FECHA.test(a[c])) falla(`«${c}» va como 2026-12-31`);
  a.fuentes ??= [];
  a.preguntas ??= [];
  if (!a.fuentes.every((f) => f.nombre && /^https:\/\//.test(f.url))) falla("cada fuente necesita «nombre» y «url» con https");
  if (!a.preguntas.every((p) => Array.isArray(p) && p.length === 2)) falla("cada pregunta va como [\"pregunta\", \"respuesta\"]");
  a.minutos = Math.max(1, Math.round(a.cuerpo.split(/\s+/).length / 220));
  return a;
}

/* Del más nuevo al más antiguo. */
export function articulos() {
  if (!fs.existsSync(CARPETA)) return [];
  return fs
    .readdirSync(CARPETA)
    .filter((f) => f.endsWith(".md"))
    .map(leer)
    .sort((x, y) => y.fecha.localeCompare(x.fecha) || x.slug.localeCompare(y.slug));
}

/* El listado: en la primera página, el último artículo en grande y nueve
   tarjetas; en las demás, nueve. */
const POR_PAGINA = 9;
export const paginas = () => Math.max(1, Math.ceil((articulos().length - 1) / POR_PAGINA));
export const pagina = (n) => articulos().slice(1 + (n - 1) * POR_PAGINA, 1 + n * POR_PAGINA);

/* Solo tienen página y filtro los sectores con algún artículo. Hasta que
   llegan a tres, la página existe pero no se ofrece a los buscadores: con uno
   o dos enlaces es una página vacía. */
export const delSector = (s) => articulos().filter((a) => a.sector === s);
export const sectoresVivos = () => Object.keys(SECTORES).filter((s) => delSector(s).length);
export const sectorIndexable = (s) => delSector(s).length >= 3;

export const articulo = (slug) => articulos().find((a) => a.slug === slug);

/* Los del mismo sector primero; se completa con los más recientes. */
export function relacionados(a, cuantos = 3) {
  const otros = articulos().filter((x) => x.slug !== a.slug);
  return [...otros.filter((x) => x.sector === a.sector), ...otros.filter((x) => x.sector !== a.sector)].slice(0, cuantos);
}

export const fechaLarga = (f) =>
  new Date(`${f}T12:00:00Z`).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Madrid" });

export const fechaCorta = (f) =>
  new Date(`${f}T12:00:00Z`).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Madrid" });

export function ldArticulo(a) {
  const url = `${SITIO.url}/blog/${a.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#articulo`,
        headline: a.titulo,
        description: a.descripcion,
        abstract: a.respuesta,
        url,
        mainEntityOfPage: url,
        image: `${url}/opengraph-image`,
        datePublished: a.fecha,
        dateModified: a.actualizado || a.fecha,
        inLanguage: "es-ES",
        articleSection: SECTORES[a.sector].nombre,
        author: { "@type": "Organization", "@id": ORG_ID, name: SITIO.nombre, url: SITIO.url },
        publisher: { "@type": "Organization", "@id": ORG_ID, name: SITIO.nombre, url: SITIO.url, logo: { "@type": "ImageObject", url: `${SITIO.url}/logo.png` } },
        ...(a.fuentes.length && { citation: a.fuentes.map((f) => ({ "@type": "CreativeWork", name: f.nombre, url: f.url })) }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [["Inicio", SITIO.url], ["Blog", `${SITIO.url}/blog`], [a.titulo, url]].map(([name, item], i) => ({
          "@type": "ListItem", position: i + 1, name, item,
        })),
      },
    ],
  };
}
