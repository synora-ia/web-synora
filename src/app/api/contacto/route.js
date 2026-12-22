/* RECEPCIÓN DEL FORMULARIO DE CONTACTO
   ─────────────────────────────────────────────────────────────────────────
   El navegador manda aquí el formulario; el servidor lo valida y lo reenvía
   al webhook de n8n. Así la URL del webhook no queda a la vista de nadie en
   el código público (en synora.es iba escrita a pelo en el navegador).

   Configuración (en .env.local, o en las variables del alojamiento):
     CONTACTO_WEBHOOK_URL     obligatoria. Sin ella el formulario responde
                              «sin conectar» y NO se pierde nada en silencio.
     CONTACTO_WEBHOOK_SECRETO opcional. Se manda en la cabecera
                              X-Synora-Secreto para que n8n compruebe que
                              la petición viene de la web.

   Se reenvían los mismos campos que el formulario de synora.es (nombre,
   apellidos, telefono, email, consulta), así que el workflow de n8n que ya
   existe sirve sin tocarlo. Lo nuevo (empresa, interés) va además dentro de
   `consulta`, para que tampoco se pierda si el workflow solo lee ese campo.

   Antispam sin cookies ni servicios de terceros (un reCAPTCHA de Google
   obligaría a poner aviso de cookies): un campo trampa que una persona no
   ve y un tiempo mínimo entre que se abre el formulario y se envía. Ese
   tiempo lo mide el propio navegador (`ms`): antes se mandaba la hora a la
   que se abrió y se restaba de la del servidor, y con el reloj del móvil
   adelantado el mensaje se tiraba en silencio diciendo «gracias».

   Contra abusos (22/12/2026): solo acepta JSON enviado desde la propia web,
   con un tamaño máximo y `LIMITE` mensajes por conexión cada diez minutos. La
   cuenta vive en memoria (hay un solo servidor) y se borra al reiniciar.

   No se guarda nada aquí ni se escribe en los registros del servidor ningún
   dato personal. */

const MAX = { nombre: 80, apellidos: 120, email: 160, telefono: 30, empresa: 120, consulta: 4000 };
const INTERESES = ["CRM", "Web o app", "Automatizaciones", "Auditoría", "Aún no lo sé"];
const TIEMPO_MINIMO_MS = 3000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const limpia = (v, max) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
const json = (cuerpo, status = 200) => Response.json(cuerpo, { status });

const MAX_BYTES = 20_000;
const LIMITE = 5;
const LIMITE_COMUN = 30;
const VENTANA_MS = 10 * 60_000;
/* Direcciones de red interna: si el proxy no pasa la del visitante, todos
   llegan con la misma y el tope tiene que ser el de toda la web. */
const INTERNA = /^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|::|f[cd]|local)/i;
const envios = new Map(); // conexión → horas de sus últimos envíos

/* El navegador siempre dice desde qué web envía un formulario. */
function esDeLaWeb(req) {
  try {
    return new URL(req.headers.get("origin")).host === (req.headers.get("x-forwarded-host") || req.headers.get("host"));
  } catch {
    return false;
  }
}

/* La última dirección de la lista es la que pone nuestro proxy; las de antes
   las puede inventar quien envía. */
function demasiados(req) {
  const ahora = Date.now();
  for (const [ip, horas] of envios) if (ahora - horas.at(-1) > VENTANA_MS) envios.delete(ip);
  const ip = (req.headers.get("x-forwarded-for") || "local").split(",").at(-1).trim();
  const horas = (envios.get(ip) || []).filter((h) => ahora - h < VENTANA_MS);
  if (horas.length >= (INTERNA.test(ip) ? LIMITE_COMUN : LIMITE)) return true;
  envios.set(ip, [...horas, ahora]);
  return false;
}

/* Lee el cuerpo sin pasar del máximo, diga lo que diga su cabecera. */
async function leeJson(req) {
  const trozos = [];
  let total = 0;
  for await (const t of req.body) {
    total += t.length;
    if (total > MAX_BYTES) return null;
    trozos.push(t);
  }
  const d = JSON.parse(Buffer.concat(trozos).toString("utf8"));
  return d && typeof d === "object" && !Array.isArray(d) ? d : null;
}

export async function POST(req) {
  if (!esDeLaWeb(req)) return json({ ok: false, error: "origen" }, 403);
  if (!req.headers.get("content-type")?.startsWith("application/json")) return json({ ok: false, error: "formato" }, 415);

  let d = null;
  try {
    d = await leeJson(req);
  } catch {}
  if (!d) return json({ ok: false, error: "formato" }, 400);

  /* Bots: si rellenan el campo trampa o envían en menos de 3 s, se les
     responde «ok» igual (para no darles pistas) y no se reenvía nada. */
  const ms = Number(d.ms);
  if (limpia(d.web, 200) || !(ms >= TIEMPO_MINIMO_MS)) {
    return json({ ok: true });
  }

  const f = {
    nombre: limpia(d.nombre, MAX.nombre),
    apellidos: limpia(d.apellidos, MAX.apellidos),
    email: limpia(d.email, MAX.email).toLowerCase(),
    telefono: limpia(d.telefono, MAX.telefono),
    empresa: limpia(d.empresa, MAX.empresa),
    consulta: String(d.consulta ?? "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, " ").trim().slice(0, MAX.consulta),
    interes: (Array.isArray(d.interes) ? d.interes : []).filter((i) => INTERESES.includes(i)),
  };

  const errores = {};
  if (!f.nombre) errores.nombre = "Dinos cómo te llamas.";
  if (!EMAIL.test(f.email)) errores.email = "Revisa el correo: así no nos llega.";
  if (f.consulta.length < 10) errores.consulta = "Cuéntanos un poco más (al menos una frase).";
  if (Object.keys(errores).length) return json({ ok: false, errores }, 422);

  if (demasiados(req)) return json({ ok: false, error: "limite" }, 429);

  const url = process.env.CONTACTO_WEBHOOK_URL;
  if (!url) return json({ ok: false, error: "sin-conectar" }, 503);

  const extra = [
    f.interes.length && `Le interesa: ${f.interes.join(", ")}`,
    f.empresa && `Empresa: ${f.empresa}`,
  ].filter(Boolean);
  const consulta = extra.length ? `${f.consulta}\n\n— ${extra.join(" · ")}` : f.consulta;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CONTACTO_WEBHOOK_SECRETO && { "X-Synora-Secreto": process.env.CONTACTO_WEBHOOK_SECRETO }),
      },
      body: JSON.stringify({
        nombre: f.nombre,
        apellidos: f.apellidos,
        telefono: f.telefono,
        email: f.email,
        consulta,
        empresa: f.empresa,
        interes: f.interes,
        origen: "web · /contacto",
        fecha: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return json({ ok: false, error: "destino" }, 502);
  } catch {
    return json({ ok: false, error: "destino" }, 502);
  }

  return json({ ok: true });
}
