/* SEO COMÚN
   Cada página llama a meta() con su título, descripción y ruta, y recibe
   todo lo que Google y las redes necesitan, igual en todas:
     · <title> y description
     · canonical (para que Google no cuente dos veces la misma página)
     · Open Graph y tarjeta de Twitter/X: lo que pinta WhatsApp, LinkedIn o
       Telegram al compartir el enlace. La imagen la pone opengraph-image.jsx.

   Títulos: lo que la gente escribe en Google primero, la marca al final, y
   por debajo de ~60 caracteres para que no se corten. Descripciones: entre
   ~120 y 160, con una razón para pulsar. */
import { TITULAR } from "./titular";
import { TODOS_LOS_PLANES } from "./precios";

export const SITIO = {
  url: "https://synora.es",
  nombre: "Synora",
  locale: "es_ES",
};

export function meta({ titulo, descripcion, ruta, absoluto = false, imagen = "/opengraph-image", alt = "Synora — Tu negocio no necesita trabajar más, necesita trabajar solo." }) {
  const tituloCompleto = absoluto ? titulo : `${titulo} · ${SITIO.nombre}`;
  return {
    title: absoluto ? { absolute: titulo } : titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: {
      title: tituloCompleto,
      description: descripcion,
      url: `${SITIO.url}${ruta === "/" ? "" : ruta}`,
      siteName: SITIO.nombre,
      locale: SITIO.locale,
      type: "website",
      /* Explícita: si una página define sus propios datos de compartir,
         Next deja de heredarle la imagen de app/opengraph-image.jsx. */
      images: [{ url: imagen, width: 1200, height: 630, alt }],
    },
    twitter: { card: "summary_large_image", title: tituloCompleto, description: descripcion, images: [imagen] },
  };
}

/* Datos estructurados (JSON-LD). Google recomienda los de la empresa en la
   home; los datos legales entran solos en cuanto se rellenen en titular.js. */
export const ORG_ID = `${SITIO.url}/#empresa`;

export function ldEmpresa() {
  const org = {
    "@type": "Organization",
    "@id": ORG_ID,
    name: TITULAR.nombreComercial,
    url: SITIO.url,
    logo: `${SITIO.url}/logo.png`,
    description:
      "Montamos el CRM a medida, la web o app y las automatizaciones que hacen que una pyme funcione sin estar encima.",
    areaServed: { "@type": "Country", name: "España" },
    knowsAbout: ["CRM a medida", "Automatización de procesos", "Desarrollo web", "Aplicaciones móviles"],
  };
  if (TITULAR.razonSocial) org.legalName = TITULAR.razonSocial;
  if (TITULAR.nif) org.vatID = TITULAR.nif;
  if (TITULAR.email) org.email = TITULAR.email;
  if (TITULAR.domicilio) org.address = { "@type": "PostalAddress", streetAddress: TITULAR.domicilio, addressCountry: "ES" };
  if (TITULAR.telefono) org.telephone = TITULAR.telefono;
  if (TITULAR.email || TITULAR.telefono) {
    org.contactPoint = { "@type": "ContactPoint", contactType: "sales", areaServed: "ES", availableLanguage: "es",
      ...(TITULAR.email && { email: TITULAR.email }), ...(TITULAR.telefono && { telephone: TITULAR.telefono }) };
  }
  if (TITULAR.redes?.length) org.sameAs = TITULAR.redes;
  /* Los planes del CRM con su precio: es lo que un asistente de IA necesita
     para responder «¿cuánto cuesta?» sin inventar. Salen de precios.js. */
  org.hasOfferCatalog = {
    "@type": "OfferCatalog",
    name: "Planes del CRM de Synora",
    itemListElement: TODOS_LOS_PLANES.map((p) => ({
      "@type": "Offer",
      name: `Plan ${p.nombre}`,
      description: p.para ?? `CRM para cualquier negocio: contactos, embudo y tareas. ${p.usuarios === 1 ? "1 usuario" : `${p.usuarios} usuarios`}.`,
      price: p.cuota,
      priceCurrency: "EUR",
      priceSpecification: { "@type": "UnitPriceSpecification", price: p.cuota, priceCurrency: "EUR", unitText: "MONTH", valueAddedTaxIncluded: false },
      url: `${SITIO.url}/precios`,
    })),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      org,
      { "@type": "WebSite", "@id": `${SITIO.url}/#web`, url: SITIO.url, name: SITIO.nombre, inLanguage: "es-ES", publisher: { "@id": ORG_ID } },
    ],
  };
}

/* desde: [[nombre, precio mínimo en €], …] → ofertas «desde X €».
   padre: [nombre, ruta] si la página cuelga de otra (p. ej. CRM inmobiliario
   dentro de CRM), para que las migas tengan los tres niveles. */
export function ldServicio({ nombre, tipo, descripcion, ruta, desde = [], padre }) {
  const migas = [["Inicio", SITIO.url], ...(padre ? [[padre[0], `${SITIO.url}${padre[1]}`]] : []), [nombre, `${SITIO.url}${ruta}`]];
  const url = `${SITIO.url}${ruta}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#servicio`,
        name: nombre,
        serviceType: tipo,
        description: descripcion,
        url,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: "España" },
        ...(desde.length && {
          offers: desde.map(([n, precio]) => ({
            "@type": "Offer",
            name: n,
            priceCurrency: "EUR",
            priceSpecification: { "@type": "PriceSpecification", minPrice: precio, priceCurrency: "EUR", valueAddedTaxIncluded: false },
            url: `${SITIO.url}/precios`,
          })),
        }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: migas.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
      },
    ],
  };
}
