import Listado from "../../Listado";
import { SECTORES, delSector, sectoresVivos, sectorIndexable } from "@/datos/blog";
import { meta } from "@/datos/seo";

export const dynamicParams = false;
export const generateStaticParams = () => sectoresVivos().map((sector) => ({ sector }));

const entradilla = (nombre) => `CRM, inteligencia artificial y automatización para ${nombre.toLowerCase()}.`;

export async function generateMetadata({ params }) {
  const { sector } = await params;
  const { nombre } = SECTORES[sector];
  return {
    ...meta({
      titulo: `${nombre}: CRM, IA y automatización`,
      descripcion: `Artículos sobre ${entradilla(nombre)} Qué cambia, qué puedes hacer en tu negocio y las fuentes a la vista.`,
      ruta: `/blog/sector/${sector}`,
    }),
    ...(!sectorIndexable(sector) && { robots: { index: false, follow: true } }),
  };
}

export default async function Sector({ params }) {
  const { sector } = await params;
  const { nombre } = SECTORES[sector];
  return <Listado titulo={nombre} entradilla={entradilla(nombre)} articulos={delSector(sector)} sector={sector} />;
}
