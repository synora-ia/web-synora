import Listado from "../../Listado";
import { pagina, paginas } from "@/datos/blog";
import { meta } from "@/datos/seo";

/* De la 2 en adelante; la 1 es /blog. */
export const dynamicParams = false;
export const generateStaticParams = () => Array.from({ length: paginas() - 1 }, (_, i) => ({ n: String(i + 2) }));

export async function generateMetadata({ params }) {
  const { n } = await params;
  return meta({
    titulo: `Blog, página ${n}`,
    descripcion: `Más artículos de Synora sobre CRM, inteligencia artificial y automatización para pymes. Página ${n} de ${paginas()}.`,
    ruta: `/blog/pagina/${n}`,
  });
}

export default async function Pagina({ params }) {
  const n = Number((await params).n);
  return <Listado titulo="Blog" entradilla={`Página ${n} de ${paginas()}`} articulos={pagina(n)} pagina={n} paginas={paginas()} />;
}
