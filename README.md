# Synora · Aurora (Next.js)

La maqueta `synora-rediseno/01-aurora/index.html` convertida en una web
Next.js 16 de verdad. Mismo diseño, mismas fuentes y mismo texto.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # comprueba que todo compila antes de publicar
```

## Estructura

```
src/
├── datos/
│   ├── titular.js            ← DATOS LEGALES DE LA EMPRESA (rellenar)
│   ├── precios.js            ← TODOS LOS PRECIOS (planes, módulos, proyectos, preguntas)
│   └── seo.js                títulos, descripciones y datos estructurados
└── app/
    ├── layout.jsx            fuentes, tema, nav y pie comunes
    ├── globals.css           tokens y clases de toda la web
    ├── page.jsx              /                  Inicio
    ├── crm/                  /crm               CRM para pymes (con el panel para probar)
    │   └── inmobiliarias/    /crm/inmobiliarias (planes inmo y FAQ propia)
    ├── restaurantes/         /restaurantes (CRM: sala, reservas y WhatsApp, sin precios)
    ├── desarrollo/           /desarrollo
    ├── automatizaciones/     /automatizaciones
    ├── precios/              /precios
    ├── contacto/             /contacto
    ├── api/contacto/         recibe el formulario y lo reenvía a n8n
    ├── aviso-legal/ · privacidad/ · cookies/
    ├── not-found.jsx         404
    ├── opengraph-image.jsx · sitemap.js · robots.js
    └── components/           Nav, Footer, Carrusel, Reveal, FormContacto,
                              Pregunta (desplegable animado), TarjetaSector,
                              panel-demo/ (el CRM para probarlo en /crm),
                              Legal, Atmos…
```

## Fidelidad a la maqueta

Comparado con la maqueta abierta al lado, al mismo tamaño: **333 de 336
propiedades calculadas idénticas** (tipografía, tamaños, pesos, interletrado,
rellenos, rejillas y dimensiones de cada bloque). Las 3 diferencias son el
arreglo de contraste de `--t3`, intencionado.

## Qué ha cambiado respecto a la maqueta  · marcado `[FIX]` en el código

| Cambio | Por qué |
|---|---|
| `<meta viewport>` | No existía: en móvil la página se pintaba a 981 px y ninguna media query funcionaba |
| Nav a 375 px | «Automatizaciones» se salía de la pantalla y no se podía pulsar. Ahora el carril se desliza, con fundido en los bordes, y centra el enlace activo |
| `--t3` | 3,4:1 en oscuro y 2,8:1 en claro, por debajo del mínimo AA (4,5:1). Ahora 4,85:1 y 4,6:1 |
| Hero sin esperar a JS | En Next el observador llega con la hidratación: el titular quedaba invisible hasta entonces. Ahora entra con CSS en el primer pintado |
| Sin JS, todo visible | Las animaciones de entrada solo ocultan algo si hay JavaScript |
| Tema recordado | La elección se guarda y se aplica antes de pintar: sin fogonazo blanco |
| Rutas reales | El `data-go` que escondía `div`s ahora son 4 URLs con título y SEO propios, y el botón atrás funciona |
| Fuentes autoalojadas | `next/font` en vez de Google Fonts: no se envía la IP del visitante a Google y no hay salto de texto. Fuera DM Mono 500 e Instrument Sans normal, que no usaba nadie |
| Salto al contenido | Enlace oculto para teclado |
| 404, sitemap, robots | No existían |
| Pie | «Dirección A · Aurora» era una etiqueta interna de la maqueta; ahora enlaza los textos legales |

## Legal

Los tres textos siguen la LSSI-CE, el RGPD, la LOPDGDD y la Guía de cookies
de la AEPD, y describen **lo que esta web hace hoy**: sin cookies, sin
analítica y un formulario de contacto (con su información de protección de
datos junto al botón).

**Antes de publicar** hay que rellenar `src/datos/titular.js`. Mientras falte
un dato, la web enseña una marca ámbar «Pendiente» en su lugar.

**No hay aviso de cookies, y es a propósito**: no hay nada que consentir. El
único dato que se guarda (`aurora-theme`, si pulsas el botón de tema) es una
preferencia elegida por el usuario y está exceptuada. Si se añade analítica,
un píxel, un vídeo incrustado o un chat de terceros:

1. hace falta un aviso **previo** con «Rechazar» tan visible como «Aceptar»;
2. hay que actualizar `/cookies` y el apartado 2 y 4 de `/privacidad`.

**Formulario de contacto**: lo recibe `src/app/api/contacto/route.js` y lo
reenvía al webhook de n8n de `CONTACTO_WEBHOOK_URL` (ver `.env.example`). Sin
esa variable no se envía nada y el visitante ve un aviso con el correo.

## Seguridad

- **Formulario** (`api/contacto`): solo acepta envíos hechos desde la propia
  web, de 20 KB como mucho y cinco por conexión cada diez minutos.
- **Cabeceras** (`next.config.mjs`): la política de contenido solo deja cargar
  cosas de la propia web y de Google Analytics. Un vídeo, un mapa o un chat de
  fuera no se verá hasta añadir allí su dirección.
- **Optimizador de imágenes apagado** (`images.unoptimized`): no se usa
  `next/image`. Si algún día se usa, valorar antes si compensa encenderlo.
- **Una vez al mes**: `npm audit`. Los fallos graves de Next salen a menudo y
  se arreglan subiendo de versión.

Los textos son una base sólida, no asesoramiento jurídico: conviene que los
revise la gestoría o un abogado cuando estén los datos reales.

## SEO y rendimiento

- **Títulos, descripciones y tarjeta para compartir**: todas las páginas usan
  `meta()` de `src/datos/seo.js`. La imagen que sale en WhatsApp/LinkedIn la
  genera `src/app/opengraph-image.jsx` al compilar.
- **Datos estructurados**: `Organization` + `WebSite` en la home; `Service` +
  `BreadcrumbList` en CRM, CRM inmobiliario (migas de tres niveles), Desarrollo
  y Automatizaciones. Los datos legales
  (razón social, NIF, dirección, correo) entran solos al rellenar `titular.js`.
- **CSS dentro del HTML** (`experimental.inlineCss` en `next.config.mjs`).
  Medido con Lighthouse en móvil y la red frenada de verdad (4G lenta,
  procesador ×4), el LCP bajó de 2,7–3,0 s a 2,0–2,5 s: había dos hojas de
  estilo que bloqueaban el pintado.
- **Para asistentes de IA**: `/llms.txt` (resumen en texto, generado desde
  `precios.js` y `faq.js`), preguntas frecuentes con FAQPage en CRM, CRM
  inmobiliario, Desarrollo, Automatizaciones y Precios, y los planes y precios como `Offer` en los datos
  estructurados. Todo el contenido sale en el HTML, sin depender de JavaScript.
- **IndexNow** (Bing, y con él ChatGPT): tras publicar cambios de texto,
  `node scripts/indexnow.mjs` avisa de todas las páginas del sitemap (o
  `node scripts/indexnow.mjs crm` de una sola, sin barra). La clave es el `.txt` de
  `public/`: no se borra.
- **`.rv-ya`**: lo que va justo después del hero entra por CSS, sin esperar
  al JavaScript.
- Google retiró en mayo de 2026 los resultados enriquecidos de FAQ: una
  sección de preguntas sigue sirviendo para el visitante y para que te citen
  los asistentes de IA, pero no da «desplegables» en Google.

## Blog

Los artículos son archivos de `contenido/blog/`: `mi-articulo.md` sale en
`/blog/mi-articulo`. No hay base de datos. Entran solos en el listado (el
último en grande y nueve tarjetas por página), en `/blog/sector/<sector>`, el
sitemap, `/blog/rss.xml` y `/llms.txt`. Un sector con menos de tres artículos
tiene página, pero va con `noindex`. El blog se enlaza desde el pie, no
desde el menú de arriba.

```
---
titulo: "Lo que se lee arriba"
tituloSeo: "Opcional: más corto, para Google (50 caracteres o menos)"
descripcion: "Entre 120 y 160 caracteres"
fecha: "2026-12-22"
actualizado: "2027-01-10"          (opcional: si se corrige algo después)
sector: "talleres"                 (los que hay, en src/datos/blog.js)
respuesta: "La respuesta entera en dos o tres frases"
fuentes: [{"nombre": "INE: …", "url": "https://…"}]
preguntas: [["¿Pregunta?", "Respuesta."]]
---

Texto con ## y ### para los apartados, listas, tablas, **negrita** y
[enlaces](/crm).
```

- **Los propone n8n** (flujo «Blog Synora · propuesta cada 2 días») como *pull
  request*. Se lee y se corrige en GitHub: al aceptarla se publica; si se
  cierra, no sale. El repositorio es público: las propuestas también se ven.
- **Antes de aceptar**, abre las fuentes y comprueba las cifras y las fechas. El
  pie de cada artículo dice que se prepara con IA y que las fuentes están enlazadas.
- Si a un archivo le falta algo, la compilación se para y dice cuál es.
- Lo pinta `src/app/blog/Texto.jsx`, sin librerías y sin admitir HTML.

## El panel para probar (/crm)

`components/panel-demo/` es una copia navegable del CRM para que el visitante
lo use, **solo con lo que traen los planes de /crm** (`PLANES_CRM` en
`precios.js`): Inicio, Leads (con el embudo «Por estado» y la ficha),
Contactos, Tareas (el tablero de la agenda del CRM) y Mi equipo. Nada de
asistente, bandeja, agenda ni automatizaciones: van en los planes
inmobiliarios o se contratan aparte, y enseñarlos aquí sería prometer lo que
el plan no trae. Todo con datos inventados (`datos.js`): cambiar un estado,
crear o arrastrar una tarea solo cambia lo que se ve.

- **La piel es la del CRM, no la de la web**: los grises oklch, los tonos de
  estado, Inter 400/500 e iconos Lucide (`lucide-react`), copiados de
  `dashboard-synora/src/app/globals.css` y `GUIA-DE-ESTILO.md`. Las clases
  llevan el prefijo `.pd-` (`panel.css`, solo la carga /crm). El embudo copia
  `leads/Leads.jsx` y el tablero `agenda/Tablero.jsx`; si el CRM cambia, se
  cambia aquí a mano.
- **Se pinta solo en el navegador** (después de montar): el HTML del servidor
  lleva un hueco vacío, para que Google y las IA no lean los nombres y las
  cifras inventadas como contenido de /crm.
- **Ampliar** lo abre encima de la página (portal a `<body>`); Esc lo cierra.
- **Por debajo de 900 px no se pinta**: en el móvil no aporta.
- **No hace scroll en ninguna pantalla**: cada una enseña lo que cabe, y
  más al ampliar y cuanto más alta sea la pantalla. Las tablas
  (`TablaQueCabe`) y las columnas de tareas (`CuerpoQueCabe`) miden su alto
  y enseñan lo que quepa, con «y N más» al final. Lo que no cabe se corta:
  si se añade algo, hay que probarlo en 1280×820 sin ampliar.
- **Más datos cuanto más sitio**: en Inicio caben más leads y tareas, y al
  ampliar salen «Lo que se ha movido» y las columnas extra (`.pd-extra`:
  teléfono en Leads; correo y origen en Contactos). Los umbrales están juntos
  en `panel.css`, medidos sobre el hueco del panel (`@container pdzona`).
- El día, la hora del saludo y las fechas de las tareas salen del reloj del
  visitante.
- Las tareas se arrastran con el arrastre del navegador (HTML5), sin
  librerías.
- **Los avatares** (`public/panel-demo/*.svg`, uno por persona) son Miniavs de
  DiceBear hechos a mano y guardados como archivo: no hay dependencia. El dibujo
  es de Webpixels con licencia CC BY 4.0, que pide citarlo: la cita va en el
  `<metadata>` de cada SVG y no se borra. Qué persona tiene avatar lo dice
  `fotoDe` (datos.js); las empresas, con iniciales.

## Títulos con salto de línea

Cuando un título lleva `<br />`, la línea de antes acaba en `{" "}`. Sin
ese espacio, Google y los asistentes leen las dos palabras pegadas
(«quitartetrabajo»).

## Pendiente

- Rellenar `src/datos/titular.js` (y con él, el correo del pie y de Contacto).
  Ahí van también `telefono` y `redes` (Instagram, LinkedIn, Google Business):
  salen solos en los datos estructurados (`sameAs`). Urgente: en Google hay
  otras empresas llamadas Synora y las redes ayudan a que no os confunda.
- Cambiar el correo de Gmail por uno del dominio (`@synora.es`).
- `/sobre-nosotros`: cuando estén los datos de quién hay detrás (nombre, foto,
  trayectoria). Ayudaría también al blog: un artículo firmado por una persona
  da más confianza que uno firmado por la marca.
- Poner `CONTACTO_WEBHOOK_URL` en el alojamiento (el n8n de producción).
- **Precios** (`src/datos/precios.js`): tarifa de diciembre de 2026 (planes
  inmobiliarios y de CRM general, pago mensual o anual, sin IVA). El precio de
  fundador es interno y no se publica. Sin confirmar: la automatización desde
  250 € y las cuotas aparte (chatbot por su cuenta y mantenimientos).
- Portada: decidir la comparativa «Sin/Con Synora» (repite «Un lunes») y los
  sectores (sin enlace; solo inmobiliarias y clínicas tienen ejemplo de precio).
- Sustituye a synora.es sin redirecciones (decidido: la web actual no tiene
  tráfico). Tras publicar: alta en Google Search Console y enviar el sitemap.
- «El código es tuyo» y «sin permanencia»: que los contratos digan lo mismo.
