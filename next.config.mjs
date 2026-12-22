/** @type {import('next').NextConfig} */

/* CABECERAS DE SEGURIDAD (22/12/2026)
   La política de contenido dice de dónde puede cargar cosas la web: de sí
   misma y de Google Analytics. Si algún día se añade un vídeo, un mapa o un
   chat de fuera, hay que apuntarlo aquí o el navegador lo bloqueará.
   Lleva 'unsafe-inline' porque las páginas se generan al compilar y Next
   escribe sus scripts dentro del HTML. */
const DEV = process.env.NODE_ENV !== "production";
const GOOGLE = "https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com";
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://*.googletagmanager.com${DEV ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: ${GOOGLE}`,
  "font-src 'self'",
  `connect-src 'self' ${GOOGLE}${DEV ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");
const SEGURIDAD = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  ...(DEV ? [] : [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]),
];

const nextConfig = {
  poweredByHeader: false,
  /* La web no usa next/image. Así se apaga /_next/image, que es por donde
     entran varios de los fallos graves de Next de 2026. */
  images: { unoptimized: true },
  async headers() {
    return [{ source: "/(.*)", headers: SEGURIDAD }];
  },
  experimental: {
    /* El CSS de la web es pequeño (~13 KB). Va dentro del HTML en vez de en
       ficheros aparte: en una 4G lenta cada fichero que bloquea el pintado
       cuesta ~0,5 s de espera, y eran dos. Medido con Lighthouse y la red
       frenada de verdad: ver README. */
    inlineCss: true,
  },
  /* La dirección principal es synora.es (sin www): es la de las canónicas,
     el sitemap, los datos estructurados y llms.txt. www.synora.es redirige
     aquí de forma permanente (308) para que Google y las IA no vean dos
     copias de la misma web. */
  async redirects() {
    return [
      {
        source: "/:ruta*",
        has: [{ type: "host", value: "www.synora.es" }],
        destination: "https://synora.es/:ruta*",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
