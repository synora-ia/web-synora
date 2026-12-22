import Link from "next/link";

/* Pinta el cuerpo de un artículo. Entiende solo lo que se usa: ## y ###,
   párrafos, listas (- y 1.), tablas, citas (>), **negrita** y enlaces
   [texto](url). Todo sale como texto de React: aunque un artículo trajera
   HTML o un script, se vería escrito, no se ejecutaría. */

const MARCA = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

function Enlace({ href, children }) {
  if (/^\/(?!\/)/.test(href)) return <Link href={href}>{children}</Link>;
  if (/^https:\/\//.test(href)) return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
  return children;
}

function enLinea(texto) {
  const trozos = [];
  let desde = 0;
  for (const m of texto.matchAll(MARCA)) {
    if (m.index > desde) trozos.push(texto.slice(desde, m.index));
    trozos.push(
      m[1] ? <strong key={m.index}>{enLinea(m[1])}</strong> : <Enlace key={m.index} href={m[3]}>{m[2]}</Enlace>
    );
    desde = m.index + m[0].length;
  }
  if (desde < texto.length) trozos.push(texto.slice(desde));
  return trozos;
}

const ancla = (t) =>
  t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const celdas = (linea) => linea.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

function Tabla({ lineas }) {
  const [cabecera, , ...filas] = lineas.map(celdas);
  return (
    <table className="ltable">
      <thead>
        <tr>{cabecera.map((c, i) => <th key={i} scope="col">{enLinea(c)}</th>)}</tr>
      </thead>
      <tbody>
        {filas.map((f, i) => (
          <tr key={i}>{f.map((c, j) => <td key={j} data-l={cabecera[j]}>{enLinea(c)}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}

const TIPOS = [
  ["titulo", /^#{2,3}\s/],
  ["lista", /^[-*]\s/],
  ["orden", /^\d+\.\s/],
  ["cita", /^>\s?/],
  ["tabla", /^\|/],
];
const tipoDe = (l) => TIPOS.find(([, re]) => re.test(l))?.[0] ?? "parrafo";

/* Junta las líneas seguidas del mismo tipo en un bloque. */
function bloques(texto) {
  const salida = [];
  let abierto = null;
  for (const linea of texto.split("\n")) {
    const l = linea.trim();
    if (!l) {
      abierto = null;
      continue;
    }
    const tipo = tipoDe(l);
    if (abierto?.tipo === tipo && tipo !== "titulo") abierto.lineas.push(l);
    else salida.push((abierto = { tipo, lineas: [l] }));
  }
  return salida;
}

export default function Texto({ children }) {
  return bloques(children).map(({ tipo, lineas }, i) => {
    if (tipo === "titulo") {
      const t = lineas[0].replace(/^#+\s/, "");
      const T = lineas[0].startsWith("###") ? "h3" : "h2";
      return <T key={i} id={ancla(t)}>{enLinea(t)}</T>;
    }
    if (tipo === "lista" || tipo === "orden") {
      const L = tipo === "lista" ? "ul" : "ol";
      return <L key={i}>{lineas.map((l, j) => <li key={j}>{enLinea(l.replace(/^([-*]|\d+\.)\s/, ""))}</li>)}</L>;
    }
    if (tipo === "cita") return <blockquote key={i}><p>{enLinea(lineas.map((l) => l.replace(/^>\s?/, "")).join(" "))}</p></blockquote>;
    if (tipo === "tabla" && lineas.length > 2) return <Tabla key={i} lineas={lineas} />;
    return <p key={i}>{enLinea(lineas.join(" "))}</p>;
  });
}
