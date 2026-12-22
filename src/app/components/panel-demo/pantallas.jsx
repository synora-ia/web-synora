"use client";

/* LAS PANTALLAS DE LA DEMO · copia de las del CRM (dashboard-synora), con
   datos inventados y solo con lo que traen los planes de /crm (precios.js):
   contactos, embudo de ventas y tareas del equipo. Nada de asistente,
   bandeja ni automatizaciones: esos van en los planes inmobiliarios o se
   contratan aparte. El estado vive en PanelDemo.jsx: aquí solo se pinta y se
   avisa de lo que se pulsa. Las clases, en globals.css («PANEL DE DEMO»). */

import { useLayoutEffect, useRef, useState } from "react";
import {
  CalendarClock, ChevronRight, Clock, Globe, ListTodo, Mail, PenLine, Phone, Plus, UserRound, X,
} from "lucide-react";
import {
  COLUMNAS, CONTACTOS, EQUIPO, ETIQUETAS, LISTAS, MOVIDO, TRAMOS, USUARIA, contactoDe,
  abierto, euros, fotoDe, iniciales, paraHoy, pendiente, tramoDe,
} from "./datos";

/* ── Piezas, las mismas que las de shadcn en el CRM ─────────────────────── */

export const Badge = ({ tono = "neutro", children }) => <span className={`pd-badge pd-t-${tono}`}>{children}</span>;
/* Su avatar si lo tiene (fotoDe, datos.js); si no, las iniciales. */
export const Avatar = ({ nombre, grande }) => {
  const foto = fotoDe(nombre);
  return (
    <span className={`pd-avatar${grande ? " grande" : ""}`} aria-hidden="true">
      {foto ? <img src={foto} alt="" width={grande ? 44 : 32} height={grande ? 44 : 32} /> : iniciales(nombre)}
    </span>
  );
};

function Cabecera({ seccion, titulo, linea, accion, onAccion }) {
  return (
    <div className="pd-cab">
      <div className="pd-cab-txt">
        {seccion && <span className="pd-migas">{seccion} <ChevronRight aria-hidden="true" /> {titulo}</span>}
        <h3 className="pd-h1">{titulo}</h3>
        {linea && <p className="pd-linea">{linea}</p>}
      </div>
      {accion && (
        <button type="button" className="pd-btn" onClick={onAccion}>
          <Plus aria-hidden="true" /> {accion}
        </button>
      )}
    </div>
  );
}

function Cifra({ rotulo, valor, pie, tono }) {
  return (
    <div className="pd-card pd-cifra">
      <span className="pd-gris">{rotulo}</span>
      <b className={tono ? `pd-c-${tono}` : undefined}>{valor}</b>
      {pie && <span className="pd-pie">{pie}</span>}
    </div>
  );
}

/* La fecha límite de una tarea, como en el CRM: «21 dic», y «· vencida» si
   ya pasó. Sin reloj todavía (antes de montar), en palabras. */
export function Vence({ dias, base }) {
  if (dias === null) return null;
  const texto = base
    ? new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short" }).format(new Date(base + dias * 864e5)).replace(".", "")
    : dias === 0 ? "hoy" : dias === 1 ? "mañana" : dias === -1 ? "ayer" : `en ${dias} días`;
  return (
    <span className={`pd-vence${dias < 0 ? " pd-c-warn" : ""}`}>
      <CalendarClock aria-hidden="true" />{texto}{dias < 0 ? " · vencida" : dias === 0 && base ? " · hoy" : ""}
    </span>
  );
}

/* El alto libre de una caja, al día: la demo no hace scroll, así que cada
   pantalla enseña lo que cabe (más al ampliar, y más en pantallas altas). */
function useAlto() {
  const ref = useRef(null);
  const [alto, setAlto] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mide = () => setAlto(el.clientHeight);
    mide();
    const ro = new ResizeObserver(mide);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, alto];
}

/* Una tabla con tantas filas como quepan. Si sobran, la última fila dice
   cuántas faltan y, sin ampliar, amplía la demo. La fila y la cabecera se
   miden (cambian con la fuente y el tamaño); hasta tenerlas, unas de reserva. */
function TablaQueCabe({ cabeza, filas, columnas, vacio, ampliar }) {
  const [ref, alto] = useAlto();
  const [medidas, setMedidas] = useState({ fila: 52, cabeza: 48 });
  useLayoutEffect(() => {
    const el = ref.current;
    const tr = el?.querySelector("tbody tr:not(.pd-mas)");
    const th = el?.querySelector("thead tr");
    if (!tr || !th) return;
    const fila = 51; // avatar de 32 + 18 de aire + la raya: el mínimo antes de repartir el sobrante
    const cabeza = Math.ceil(th.getBoundingClientRect().height) + el.offsetHeight - el.clientHeight + 10;
    if (fila !== medidas.fila || cabeza !== medidas.cabeza) setMedidas({ fila, cabeza });
  });
  const caben = alto ? Math.max(1, Math.floor((alto - medidas.cabeza) / medidas.fila)) : filas.length;
  const sobran = filas.length > caben;
  const vistas = sobran ? filas.slice(0, caben - 1) : filas;
  /* Las filas se reparten el alto que sobra, para no dejar un hueco abajo. */
  const altoFila = sobran && alto ? Math.floor(((alto - medidas.cabeza) / caben) * 10) / 10 : undefined;
  const faltan = filas.length - vistas.length;
  return (
    <div ref={ref} className="pd-card pd-tabla-caja" style={altoFila ? { "--pd-fila": `${altoFila}px` } : undefined}>
      <table className="pd-tabla">
        <thead><tr>{cabeza}</tr></thead>
        <tbody>
          {vistas}
          {sobran && (
            <tr className="pd-mas">
              <td colSpan={columnas}>
                {ampliar
                  ? <button type="button" className="pd-enlace" onClick={ampliar}>Ver {faltan} más</button>
                  : <span className="pd-gris">y {faltan} más</span>}
              </td>
            </tr>
          )}
          {!filas.length && <tr><td colSpan={columnas} className="pd-vacio">{vacio}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

/* ── Inicio ───────────────────────────────────────────────────────────── */

export function Inicio({ hoy, leads, tareas, ir, abrirLead }) {
  const [cajaTres, altoTres] = useAlto();
  const nItems = Math.max(2, Math.min(8, Math.floor((altoTres - 64) / 61)));
  const abiertos = leads.filter(abierto);
  const enJuego = abiertos.reduce((s, l) => s + l.valor, 0);
  const ganados = leads.filter((l) => l.estado === "GANADO");
  const nuevos = leads.filter((l) => l.estado === "NUEVO");
  const deHoy = tareas.filter(paraHoy).sort((a, b) => a.vence - b.vence);
  const vencidas = deHoy.filter((t) => t.vence < 0).length;
  /* «De dónde vienen» del CRM (inicio/widgets-mas.jsx): los orígenes, del que más trae al que menos. */
  const origenes = Object.entries(leads.reduce((o, l) => ({ ...o, [l.origen]: (o[l.origen] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1]);
  const pct = (n) => Math.round((n / leads.length) * 100);
  const saludo = hoy.h < 14 ? "Buenos días" : hoy.h < 21 ? "Buenas tardes" : "Buenas noches";
  return (
    <div className="pd-pila">
      <div className="pd-cab">
        <div className="pd-cab-txt">
          <span className="pd-migas">{hoy.fecha}</span>
          <h3 className="pd-h1">{saludo}, {USUARIA.nombre}</h3>
          <p className="pd-linea">
            Tienes <b>{deHoy.length} {deHoy.length === 1 ? "tarea" : "tareas"} para hoy</b>
            {vencidas ? <> (<span className="pd-c-warn">{vencidas} {vencidas === 1 ? "vencida" : "vencidas"}</span>)</> : null}
            {" "}y <b>{nuevos.length} {nuevos.length === 1 ? "lead nuevo" : "leads nuevos"}</b> sin tocar.
          </p>
        </div>
      </div>

      <div className="pd-cifras">
        <Cifra rotulo="Leads abiertos" valor={abiertos.length} pie={`de ${leads.length} en total`} />
        <Cifra rotulo="En juego" valor={euros(enJuego)} pie="en leads abiertos" />
        <Cifra rotulo="Para hoy" valor={deHoy.length} pie={vencidas ? `${vencidas} ${vencidas === 1 ? "vencida" : "vencidas"}` : "todo al día"} tono={vencidas ? "warn" : undefined} />
        <Cifra rotulo="Ganados" valor={ganados.length} pie={euros(ganados.reduce((s, l) => s + l.valor, 0))} tono="ok" />
      </div>

      <div className="pd-tres" ref={cajaTres}>
        <div className="pd-card">
          <div className="pd-card-cab"><b>Leads nuevos</b><button type="button" className="pd-enlace" onClick={() => ir("leads", "NUEVO")}>Ver todos</button></div>
          {nuevos.length ? (
            <ul className="pd-items">
              {nuevos.slice(0, nItems).map((l) => (
                <li key={l.id}>
                  <button type="button" className="pd-item" onClick={() => abrirLead(l.id)}>
                    <Avatar nombre={l.nombre} />
                    <span className="pd-item-txt"><b>{l.nombre}</b><span className="pd-gris">{l.origen} · {l.interes}</span></span>
                    <span className="pd-gris pd-peq">{l.mov}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : <p className="pd-vacio">Ninguno sin tocar.</p>}
        </div>
        <div className="pd-card">
          <div className="pd-card-cab"><b>Para hoy</b><button type="button" className="pd-enlace" onClick={() => ir("tareas")}>Ver tareas</button></div>
          {deHoy.length ? (
            <ul className="pd-items">
              {deHoy.slice(0, nItems).map((t) => (
                <li key={t.id}>
                  <button type="button" className="pd-item" onClick={() => ir("tareas")}>
                    <span className="pd-item-txt"><b>{t.titulo}</b><Vence dias={t.vence} base={hoy.base} /></span>
                    <Badge tono={ETIQUETAS[t.etiqueta]}>{t.etiqueta}</Badge>
                  </button>
                </li>
              ))}
            </ul>
          ) : <p className="pd-vacio">Nada para hoy.</p>}
        </div>
        <div className="pd-pila pd-col3">
          {/* «Lo que se ha movido» solo sale si hay sitio: ver panel.css. */}
          <div className="pd-card">
            <div className="pd-card-cab"><b>De dónde vienen</b></div>
            <ul className="pd-origenes">
              {origenes.slice(0, Math.max(3, nItems)).map(([origen, n]) => (
                <li key={origen}>
                  <span className="pd-origen-fila"><span>{origen}</span><span><b>{n}</b> <span className="pd-gris pd-peq">{pct(n)} %</span></span></span>
                  <span className="pd-progreso fina"><i className="pd-bg-invertido" style={{ width: `${(n / origenes[0][1]) * 100}%` }} /></span>
                </li>
              ))}
            </ul>
          </div>
          <div className="pd-card pd-movido-caja">
            <div className="pd-card-cab"><b>Lo que se ha movido</b></div>
            <ul className="pd-movido">
              {MOVIDO.map(([quien, que, hora]) => (
                <li key={que}><b>{quien}</b><span className="pd-gris pd-peq">{hora}</span><span className="pd-gris">{que}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* «Leads por estado» del CRM (inicio/widgets.jsx): la barra partida y su leyenda. */}
      <div className="pd-card pd-embudo">
        <div className="pd-card-cab"><b>Leads por estado</b><span className="pd-gris pd-peq">{leads.length} leads en total</span></div>
        <div className="pd-barra-partida" aria-hidden="true">
          {TRAMOS.map((t) => {
            const n = leads.filter((l) => l.estado === t.id).length;
            return n ? <i key={t.id} className={`pd-bg-${t.tono}`} style={{ flexGrow: n }} /> : null;
          })}
        </div>
        <div className="pd-leyenda">
          {TRAMOS.map((t) => {
            const n = leads.filter((l) => l.estado === t.id).length;
            return (
              <button type="button" key={t.id} onClick={() => ir("leads", t.id)}>
                <i className={`pd-bg-${t.tono}`} />{t.etiqueta} <b>{n}</b>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── Leads ────────────────────────────────────────────────────────────────
   El embudo «Por estado» es el del CRM (leads/Leads.jsx): seis tramos con su
   número, su valor y su barra, y ES el filtro (pulsar otra vez lo quita). */

const eurosCorto = (n) => (n >= 1000 ? `${(n / 1000).toLocaleString("es-ES", { maximumFractionDigits: 1 })} mil €` : euros(n));

export function Leads({ leads, filtro, setFiltro, abrirLead, aviso, ampliar }) {
  const abiertos = leads.filter(abierto);
  const visibles = leads.filter((l) => filtro === "TODOS" || l.estado === filtro);
  const tramos = TRAMOS.map((t) => {
    const del = leads.filter((l) => l.estado === t.id);
    return { ...t, n: del.length, valor: del.reduce((s, l) => s + l.valor, 0) };
  });
  const max = Math.max(...tramos.map((t) => t.n), 1);
  return (
    <div className="pd-pila">
      <Cabecera seccion="CRM" titulo="Leads" accion="Nuevo lead" onAccion={() => aviso("En tu CRM se abriría el formulario del lead nuevo.")}
        linea={<><b>{abiertos.length}</b> abiertos y <b>{euros(abiertos.reduce((s, l) => s + l.valor, 0))}</b> en juego</>} />
      <div className="pd-por-estado">
        <div className="pd-card-cab">
          <span className="pd-gris pd-peq">Por estado</span>
          {filtro !== "TODOS" && <button type="button" className="pd-enlace" onClick={() => setFiltro("TODOS")}>Quitar filtro</button>}
        </div>
        <div className="pd-tramos" role="group" aria-label="Filtrar por estado del lead">
          {tramos.map((t) => (
            <button type="button" key={t.id} className="pd-tramo-caja" aria-pressed={filtro === t.id}
              onClick={() => setFiltro(filtro === t.id ? "TODOS" : t.id)} aria-label={`${t.etiqueta}: ${t.n}`}>
              <span className="pd-gris pd-peq">{t.etiqueta}</span>
              <b>{t.n}</b>
              <span className="pd-gris pd-peq">{t.valor ? eurosCorto(t.valor) : "sin valor anotado"}</span>
              <span className="pd-progreso fina"><i className={`pd-bg-${t.tono}`} style={{ width: `${(t.n / max) * 100}%` }} /></span>
            </button>
          ))}
        </div>
      </div>
      <TablaQueCabe columnas={6} ampliar={ampliar} vacio="Ningún lead en este estado."
        cabeza={<><th>Lead</th><th className="pd-extra">Teléfono</th><th>Origen</th><th>Estado</th><th>Último movimiento</th><th className="der">Valor</th></>}
        filas={visibles.map((l) => (
          <tr key={l.id} onClick={() => abrirLead(l.id)}>
            <td>
              <button type="button" className="pd-celda-lead" onClick={(e) => { e.stopPropagation(); abrirLead(l.id); }}>
                <Avatar nombre={l.nombre} />
                <b>{l.nombre}</b>
              </button>
            </td>
            <td className="pd-num pd-extra">{l.tel}</td>
            <td>{l.origen}</td>
            <td><Badge tono={tramoDe(l.estado).tono}>{tramoDe(l.estado).etiqueta}</Badge></td>
            <td className="pd-gris">{l.mov}</td>
            <td className="der pd-num">{euros(l.valor)}</td>
          </tr>
        ))} />
    </div>
  );
}

/* La ficha, en un panel a la derecha (el Sheet del CRM). Como en leads/FichaLead.jsx,
   enlaza con la ficha de su contacto. */
export function FichaLead({ lead, cerrar, cambiarEstado, crearTarea, abrirContacto }) {
  return (
    <>
      <div className="pd-velo" onClick={cerrar} aria-hidden="true" />
      <aside className="pd-sheet" role="dialog" aria-modal="true" aria-label={`Ficha de ${lead.nombre}`}>
        <div className="pd-sheet-cab">
          <Avatar nombre={lead.nombre} grande />
          <div className="pd-item-txt"><b className="pd-sheet-nombre">{lead.nombre}</b><span className="pd-gris">{lead.origen} · {lead.mov}</span></div>
          <button type="button" className="pd-btn ghost icono" onClick={cerrar} aria-label="Cerrar la ficha"><X aria-hidden="true" /></button>
        </div>
        <div className="pd-sheet-cuerpo">
          <div className="pd-bloque">
            <span className="pd-rotulo">Estado</span>
            <div className="pd-estados">
              {TRAMOS.map((t) => (
                <button type="button" key={t.id} className={`pd-badge pd-t-${lead.estado === t.id ? t.tono : "borde"}`} aria-pressed={lead.estado === t.id} onClick={() => cambiarEstado(lead.id, t.id)}>
                  {t.etiqueta}
                </button>
              ))}
            </div>
          </div>
          <dl className="pd-datos">
            <dt><UserRound aria-hidden="true" />Contacto</dt>
            <dd><button type="button" className="pd-enlace fuerte" onClick={() => abrirContacto(lead.contacto)}>Ficha de contacto <ChevronRight aria-hidden="true" /></button></dd>
            <dt><Phone aria-hidden="true" />Teléfono</dt><dd>{lead.tel}</dd>
            <dt><Mail aria-hidden="true" />Correo</dt><dd>{lead.email}</dd>
            <dt><Globe aria-hidden="true" />Origen</dt><dd>{lead.origen}</dd>
            <dt><Clock aria-hidden="true" />Valor</dt><dd className="pd-num">{euros(lead.valor)}</dd>
          </dl>
          <div className="pd-bloque">
            <span className="pd-rotulo">Nota</span>
            <p className="pd-nota"><PenLine aria-hidden="true" />{lead.interes}</p>
          </div>
        </div>
        <div className="pd-sheet-pie">
          <button type="button" className="pd-btn" onClick={() => crearTarea(lead)}>
            <ListTodo aria-hidden="true" /> Crear una tarea
          </button>
        </div>
      </aside>
    </>
  );
}

/* La ficha de contacto (contactos/FichaContacto.jsx del CRM): quién es y «Sus
   leads», todo lo que quiere o ha querido, lo más reciente arriba; cada uno
   abre su ficha de lead. */
export function FichaContacto({ id, leads, cerrar, abrirLead, aviso }) {
  const c = contactoDe(id);
  const suyos = leads.filter((l) => l.contacto === id);
  return (
    <>
      <div className="pd-velo" onClick={cerrar} aria-hidden="true" />
      <aside className="pd-sheet" role="dialog" aria-modal="true" aria-label={`Ficha de contacto de ${c.nombre}`}>
        <div className="pd-sheet-cab">
          <Avatar nombre={c.nombre} grande />
          <div className="pd-item-txt"><b className="pd-sheet-nombre">{c.nombre}</b><span className="pd-gris">{c.lista} · {c.ultimo}</span></div>
          <button type="button" className="pd-btn ghost icono" onClick={cerrar} aria-label="Cerrar la ficha"><X aria-hidden="true" /></button>
        </div>
        <div className="pd-sheet-cuerpo">
          <dl className="pd-datos">
            <dt><Phone aria-hidden="true" />Teléfono</dt><dd>{c.tel}</dd>
            <dt><Mail aria-hidden="true" />Correo</dt><dd>{c.email}</dd>
          </dl>
          <div className="pd-bloque">
            <span className="pd-rotulo">Sus leads</span>
            {suyos.length ? (
              <ul className="pd-sus-leads">
                {suyos.map((l) => (
                  <li key={l.id}>
                    <button type="button" className="pd-su-lead" onClick={() => abrirLead(l.id)}>
                      <span className="pd-item-txt">
                        <span className="pd-su-lead-tit"><b>{l.interes}</b></span>
                        <span className="pd-gris pd-peq">{l.origen} · {euros(l.valor)} · {l.mov}</span>
                      </span>
                      <Badge tono={tramoDe(l.estado).tono}>{tramoDe(l.estado).etiqueta}</Badge>
                      <ChevronRight aria-hidden="true" className="pd-gris" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : <p className="pd-gris pd-peq">Ahora no tiene nada en marcha. Si vuelve a preguntar por algo, se le abrirá un lead aquí.</p>}
          </div>
        </div>
        <div className="pd-sheet-pie">
          <button type="button" className="pd-btn" onClick={() => aviso(`En tu CRM se abriría un lead nuevo para ${c.nombre.split(" ")[0]}.`)}>
            <Plus aria-hidden="true" /> Nuevo lead
          </button>
        </div>
      </aside>
    </>
  );
}

/* ── Contactos ────────────────────────────────────────────────────────── */

export function Contactos({ aviso, ampliar, abrirContacto }) {
  const [lista, setLista] = useState("Todas");
  const visibles = CONTACTOS.filter((c) => lista === "Todas" || c.lista === lista);
  return (
    <div className="pd-pila">
      <Cabecera seccion="CRM" titulo="Contactos" accion="Nuevo contacto" onAccion={() => aviso("En tu CRM se abriría el formulario del contacto nuevo.")}
        linea={<><b>{CONTACTOS.length}</b> contactos en {LISTAS.length - 1} listas</>} />
      <div className="pd-filtros" role="group" aria-label="Filtrar por lista">
        {LISTAS.map((l) => (
          <button type="button" key={l} className="pd-filtro" aria-pressed={lista === l} onClick={() => setLista(l)}>
            {l} <span className="pd-gris">{l === "Todas" ? CONTACTOS.length : CONTACTOS.filter((c) => c.lista === l).length}</span>
          </button>
        ))}
      </div>
      <TablaQueCabe columnas={6} ampliar={ampliar} vacio="Nadie en esta lista."
        cabeza={<><th>Contacto</th><th>Teléfono</th><th className="pd-extra">Correo</th><th className="pd-extra">Origen</th><th>Lista</th><th>Último contacto</th></>}
        filas={visibles.map((c) => (
          <tr key={c.id} onClick={() => abrirContacto(c.id)}>
            <td>
              <button type="button" className="pd-celda-lead" onClick={(e) => { e.stopPropagation(); abrirContacto(c.id); }}>
                <Avatar nombre={c.nombre} /><b>{c.nombre}</b>
              </button>
            </td>
            <td className="pd-num">{c.tel}</td>
            <td className="pd-gris pd-extra">{c.email}</td>
            <td className="pd-extra">{c.origen}</td>
            <td><Badge>{c.lista}</Badge></td>
            <td className="pd-gris">{c.ultimo}</td>
          </tr>
        ))} />
    </div>
  );
}

/* Las tarjetas de una columna que caben enteras; las demás, en «y N más».
   Se mide cada vez que cambia la columna o su alto (la demo no hace scroll). */
function CuerpoQueCabe({ n, children, vacio }) {
  const [ref, alto] = useAlto();
  const [caben, setCaben] = useState(n);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !alto) return;
    /* Las alturas no dependen de qué se ve (las ocultas miden igual: mismo
       ancho), así que el cálculo es estable y no rebota. */
    const altos = [...el.querySelectorAll(":scope > .pd-tarea")].map((h) => h.offsetHeight);
    const hueco = 8, reserva = 26;
    let c = 0, usado = 0;
    for (const [i, h] of altos.entries()) {
      usado += (i ? hueco : 0) + h;
      const resto = i < altos.length - 1 ? hueco + reserva : 0;
      if (usado + resto <= alto) c = i + 1; else break;
    }
    if (c !== caben) setCaben(c);
  });
  const faltan = n - caben;
  return (
    <div ref={ref} className="pd-columna-cuerpo">
      {children.map((h, i) => (i < caben || !alto ? h : <div key={h.key} className="pd-tarea pd-oculta" aria-hidden="true">{h.props.children}</div>))}
      {faltan > 0 && alto > 0 && <p className="pd-gris pd-peq pd-col-mas">y {faltan} más</p>}
      {!n && vacio}
    </div>
  );
}

/* ── Tareas ───────────────────────────────────────────────────────────────
   El tablero de la agenda del CRM (agenda/Tablero.jsx): columnas con su
   punto de color y su cuenta; las tarjetas se arrastran de una a otra (aquí
   con el arrastre del navegador, sin librerías) y la × las quita. */

export function Tareas({ tareas, mover, borrar, aviso, hoy }) {
  const [arrastrada, setArrastrada] = useState(null);
  const [encima, setEncima] = useState(null);
  const pend = tareas.filter(pendiente).length;
  const soltar = (col) => { if (arrastrada) mover(arrastrada, col); setArrastrada(null); setEncima(null); };
  return (
    <div className="pd-pila">
      <Cabecera seccion="CRM" titulo="Tareas" accion="Nueva tarea" onAccion={() => aviso("En tu CRM se abriría la tarea nueva: título, etiqueta, fecha y a quién.")}
        linea={<><b>{pend}</b> {pend === 1 ? "pendiente" : "pendientes"} en {COLUMNAS.length} columnas · arrastra para moverlas</>} />
      <div className="pd-tablero">
        {COLUMNAS.map((c) => {
          const suyas = tareas.filter((t) => t.col === c.id);
          return (
            <div key={c.id} className={`pd-columna${encima === c.id ? " encima" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setEncima(c.id); }}
              onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setEncima(null); }}
              onDrop={(e) => { e.preventDefault(); soltar(c.id); }}>
              <div className="pd-columna-cab">
                <span className="pd-col-punto" style={{ background: c.color }} aria-hidden="true" />
                <b>{c.titulo}</b>
                <span className="pd-badge pd-t-neutro">{suyas.length}</span>
                <button type="button" className="pd-btn ghost icono peq" aria-label={`Nueva tarea en «${c.titulo}»`}
                  onClick={() => aviso("En tu CRM se abriría la tarea nueva en esta columna.")}><Plus aria-hidden="true" /></button>
              </div>
              <CuerpoQueCabe n={suyas.length} vacio={<p className="pd-suelta">Suelta aquí una tarea</p>}>
                {suyas.map((t) => (
                  <article key={t.id} className={`pd-tarea${arrastrada === t.id ? " arrastrada" : ""}`} draggable
                    onDragStart={(e) => { e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(t.id)); setArrastrada(t.id); }}
                    onDragEnd={() => { setArrastrada(null); setEncima(null); }}>
                    <div className="pd-tarea-cab">
                      <Badge tono={ETIQUETAS[t.etiqueta]}>{t.etiqueta}</Badge>
                      <button type="button" className="pd-tarea-x" aria-label={`Eliminar la tarea «${t.titulo}»`} onClick={() => borrar(t.id)}><X aria-hidden="true" /></button>
                    </div>
                    <b>{t.titulo}</b>
                    {t.desc && <p className="pd-gris pd-peq">{t.desc}</p>}
                    {c.id !== "hecho" && <Vence dias={t.vence} base={hoy.base} />}
                  </article>
                ))}
              </CuerpoQueCabe>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Mi equipo ────────────────────────────────────────────────────────── */

export function Equipo({ aviso, tareas }) {
  return (
    <div className="pd-pila">
      <Cabecera seccion="Más" titulo="Mi equipo" accion="Invitar" onAccion={() => aviso("En tu CRM le llegaría la invitación por correo.")}
        linea={<><b>{EQUIPO.length}</b> personas · <b>{EQUIPO.filter((p) => p.conectada).length}</b> conectadas ahora</>} />
      <div className="pd-equipo">
        {EQUIPO.map((p) => {
          const suyas = tareas.filter((t) => t.quien === p.id && pendiente(t)).length;
          return (
            <div key={p.id} className="pd-card pd-persona">
              <span className="pd-avatar-caja"><Avatar nombre={p.nombre} grande /><i className={p.conectada ? "on" : undefined} /></span>
              <b>{p.nombre}</b>
              <span className="pd-gris">{p.papel}</span>
              <div className="pd-persona-cifras">
                <span><b>{p.leads}</b> {p.leads === 1 ? "lead" : "leads"}</span>
                <span><b>{suyas}</b> {suyas === 1 ? "tarea" : "tareas"}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
