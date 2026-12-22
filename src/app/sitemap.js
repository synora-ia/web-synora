import { articulos, delSector, sectoresVivos, sectorIndexable } from "../datos/blog";

const BASE = "https://synora.es";

const RUTAS = [
  { ruta: "", prioridad: 1 },
  { ruta: "/crm", prioridad: 0.9 },
  { ruta: "/crm/inmobiliarias", prioridad: 0.9 },
  { ruta: "/restaurantes", prioridad: 0.8 },
  { ruta: "/desarrollo", prioridad: 0.8 },
  { ruta: "/automatizaciones", prioridad: 0.8 },
  { ruta: "/precios", prioridad: 0.8 },
  { ruta: "/contacto", prioridad: 0.7 },
  { ruta: "/blog", prioridad: 0.7 },
  { ruta: "/aviso-legal", prioridad: 0.2 },
  { ruta: "/privacidad", prioridad: 0.2 },
  { ruta: "/cookies", prioridad: 0.2 },
];

export default function sitemap() {
  const paginas = RUTAS.map(({ ruta, prioridad }) => ({
    url: `${BASE}${ruta}`,
    lastModified: new Date(),
    priority: prioridad,
  }));
  /* Los artículos llevan su fecha de verdad, no la de la compilación. */
  const blog = articulos().map((a) => ({
    url: `${BASE}/blog/${a.slug}`,
    lastModified: a.actualizado || a.fecha,
    priority: 0.6,
  }));
  const sectores = sectoresVivos().filter(sectorIndexable).map((s) => ({
    url: `${BASE}/blog/sector/${s}`,
    lastModified: delSector(s)[0].fecha,
    priority: 0.6,
  }));
  return [...paginas, ...sectores, ...blog];
}
