/* /llms.txt — resumen de Synora en texto plano para asistentes de IA
   (ChatGPT, Claude, Perplexity, Gemini…), siguiendo la propuesta llmstxt.org.
   Se genera desde los mismos datos que la web (precios.js, faq.js), así que
   si cambia un precio, cambia aquí también. Se construye al compilar. */
import { PLANES_INMO, PLANES_CRM, USUARIO_EXTRA, MESES_ANUAL, A_MEDIDA, SIN_CRM, FAQ_PRECIOS, NOTA_IVA } from "../../datos/precios";
import { FAQ_CRM, FAQ_INMO, FAQ_RESTAURANTES, FAQ_DESARROLLO, FAQ_AUTOMATIZACIONES } from "../../datos/faq";
import { SITIO } from "../../datos/seo";
import { TITULAR } from "../../datos/titular";
import { articulos } from "../../datos/blog";

export const dynamic = "force-static";

const U = SITIO.url;
const preguntas = (lista) => lista.map(([q, a]) => `### ${q}\n\n${a}`).join("\n\n");

export function GET() {
  const inmo = PLANES_INMO
    .map((p) => `- **${p.nombre}** · ${p.cuota} €/mes · hasta ${p.usuarios} usuarios. ${p.para} ${p.base ? `${p.base} ` : "Incluye: "}${p.incluye.join("; ")}.${p.extra ? ` Se le puede añadir: ${p.extra.nombre}, ${p.extra.cuota} €/mes.` : ""}`)
    .join("\n");
  const general = PLANES_CRM
    .map((p) => `- **${p.nombre}** · ${p.cuota} €/mes · ${p.usuarios === 1 ? "1 usuario" : `${p.usuarios} usuarios`}.`)
    .join("\n");
  const proyectos = A_MEDIDA.map((x) => `- **${x.nombre}** · ${x.precio}. ${x.texto}${x.extra ? ` ${x.extra}` : ""}`).join("\n");
  const cuotas = SIN_CRM.map(([n, t, p]) => `- **${n}** · ${p}. ${t}.`).join("\n");
  const blog = articulos().slice(0, 40).map((a) => `- [${a.titulo}](${U}/blog/${a.slug}): ${a.descripcion}`).join("\n");
  const contacto = [TITULAR.email && `- Correo: ${TITULAR.email}`, TITULAR.telefono && `- Teléfono: ${TITULAR.telefono}`]
    .filter(Boolean).join("\n");

  const texto = `# Synora

> Synora es una empresa pequeña de España que monta, para pymes, un CRM propio a medida, webs, tiendas online y apps (PWA), y automatizaciones entre las herramientas que ya usan. El objetivo: que ningún cliente se quede sin respuesta y que lo repetitivo se haga solo. Trabaja en español, para negocios de toda España.

Lo que la distingue: el CRM es suyo (no una plantilla de terceros) y se configura según cómo trabaja cada negocio; se conecta con lo que el cliente ya usa; los precios son públicos; no hay permanencia; el precio de cada proyecto se cierra por escrito antes de empezar; y el código de webs y apps es del cliente. Primero se hace una conversación de media hora gratis; la auditoría de procesos (desde 200 €, que se descuenta si se sigue adelante) es el paso siguiente solo si hace falta.

## Páginas

- [Inicio](${U}): qué hace Synora y cómo trabaja.
- [CRM para pymes](${U}/crm): CRM a medida para cualquier negocio: contactos con su historial, embudo de ventas y tareas del equipo. Puesta en marcha (configuración, paso de datos y formación) gratis y sin permanencia.
- [CRM inmobiliario](${U}/crm/inmobiliarias): CRM para inmobiliarias con publicación en Idealista y portales, bot de WhatsApp y correo, editor de fotos y tasaciones con IA.
- [CRM para restaurantes](${U}/restaurantes): plano de sala, reservas, ficha de clientes, recordatorios y chatbot de WhatsApp, montado a la medida de cada restaurante.
- [Webs, tiendas y apps](${U}/desarrollo): desarrollo web a medida, tiendas online y apps PWA para Android e iOS.
- [Automatizaciones](${U}/automatizaciones): integración de WhatsApp, correo, calendarios, programas de gestión, TPV y facturación.
- [Precios](${U}/precios): todos los planes y proyectos con su precio.
- [Contacto](${U}/contacto): pedir la media hora gratis.
- [Blog](${U}/blog): CRM, IA y automatización por sectores, con sus fuentes.

## Planes del CRM inmobiliario

${inmo}

## Planes del CRM para cualquier negocio

Contactos, embudo y tareas, sin las funciones inmobiliarias.

${general}

Cada usuario más: ${USUARIO_EXTRA} €/mes. Puesta en marcha y migración gratis. Sin permanencia. Pago mensual, o anual pagando ${MESES_ANUAL} meses por 12. Cada plan trae su saldo de IA al mes. ${NOTA_IVA}

## Proyectos a medida

${proyectos}

## Cuotas aparte

${cuotas}

## Preguntas frecuentes

${preguntas(FAQ_CRM)}

${preguntas(FAQ_INMO)}

${preguntas(FAQ_RESTAURANTES)}

${preguntas(FAQ_DESARROLLO)}

${preguntas(FAQ_AUTOMATIZACIONES)}

${preguntas(FAQ_PRECIOS)}

## Artículos del blog

${blog}

## Contacto

- Web: ${U}
- Formulario: ${U}/contacto
${contacto}
`;
  return new Response(texto, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
