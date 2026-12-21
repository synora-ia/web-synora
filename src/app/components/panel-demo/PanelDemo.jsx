"use client";

/* EL PANEL DEL CRM, PARA PROBARLO · /crm
   ─────────────────────────────────────────────────────────────────────────
   Copia navegable del CRM de verdad (dashboard-synora): la misma piel
   (shadcn, tema neutral, Inter 400/500, iconos Lucide), el mismo menú y las
   mismas pantallas, con datos inventados (./datos.js) y solo con lo que
   traen los planes de /crm: contactos, embudo y tareas. Nada sale de la
   página: cambiar un estado o mover una tarea solo cambia lo que se ve aquí.
   · Se pinta solo en el navegador (después de montar): así Google y las IA
     no leen los nombres y las cifras inventadas como contenido de /crm.

   · «Ampliar» lo abre encima de la página (portal a <body>, para que no lo
     encierre ningún transform de la animación de entrada). Esc lo cierra.
   · En pantallas de menos de 900 px la sección entera no se pinta
     (.panel-demo-seccion en globals.css): no aporta en el móvil.
   · El día de la semana, la hora del saludo y las fechas de la agenda
     salen del reloj del visitante, después de montar (sin desajustes de
     hidratación). */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Inter } from "next/font/google";
import {
  Bell, Blocks, Contact, House, Inbox, ListTodo, Maximize2, Minimize2, Search, UsersRound,
} from "lucide-react";
import { LEADS, TAREAS, USUARIA, paraHoy } from "./datos";
import { Avatar, Contactos, Equipo, FichaContacto, FichaLead, Inicio, Leads, Tareas } from "./pantallas";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });

/* El menú de navegacion.js del CRM, con lo que traen los planes de /crm. */
const MENU = [
  { grupo: null, items: [
    { id: "inicio", label: "Inicio", Icono: House },
  ] },
  { grupo: "Clientes", items: [
    { id: "leads", label: "Leads", Icono: Inbox },
    { id: "contactos", label: "Contactos", Icono: Contact },
    { id: "tareas", label: "Tareas", Icono: ListTodo },
  ] },
  { grupo: "Más", items: [
    { id: "equipo", label: "Mi equipo", Icono: UsersRound },
    { id: "ajustes", label: "Ajustes", Icono: Blocks },
  ] },
];


/* Lunes a viernes; el fin de semana enseña el lunes. Sin reloj (antes de
   montar), un miércoles a media mañana. */
function useHoy() {
  const [hoy, setHoy] = useState({ dia: 2, h: 10, fecha: "", dias: null, base: null });
  useEffect(() => {
    const d = new Date();
    const dow = (d.getDay() + 6) % 7; // 0 = lunes
    const lunes = new Date(d); lunes.setDate(d.getDate() - dow + (dow > 4 ? 7 : 0));
    const f = new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long" }).format(d);
    setHoy({
      dia: dow > 4 ? 0 : dow,
      h: d.getHours(),
      fecha: f.charAt(0).toUpperCase() + f.slice(1),
      dias: Array.from({ length: 5 }, (_, i) => new Date(lunes.getFullYear(), lunes.getMonth(), lunes.getDate() + i).getDate()),
      base: new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12).getTime(),
    });
  }, []);
  return hoy;
}

export default function PanelDemo() {
  const hoy = useHoy();
  const [pantalla, setPantalla] = useState("inicio");
  const [filtro, setFiltro] = useState("TODOS");
  const [leads, setLeads] = useState(LEADS);
  const [tareas, setTareas] = useState(TAREAS);
  const [ficha, setFicha] = useState(null);
  /* Una ficha a la vez: la del lead o la de su contacto. */
  const [fichaContacto, setFichaContacto] = useState(null);
  const abrirLead = (id) => { setFichaContacto(null); setFicha(id); };
  const abrirContacto = (id) => { setFicha(null); setFichaContacto(id); };
  const [toast, setToast] = useState(null);
  const [campana, setCampana] = useState(false);
  const [grande, setGrande] = useState(false);
  const [montado, setMontado] = useState(false);
  const zona = useRef(null);
  const botonAmpliar = useRef(null);
  const tToast = useRef(null);

  useEffect(() => setMontado(true), []);

  const aviso = useCallback((texto) => {
    clearTimeout(tToast.current);
    setToast(texto);
    tToast.current = setTimeout(() => setToast(null), 2800);
  }, []);
  useEffect(() => () => clearTimeout(tToast.current), []);

  const ir = useCallback((id, conFiltro) => {
    if (id === "ajustes") { aviso("Los ajustes no entran en la demo."); return; }
    setPantalla(id);
    setFicha(null);
    setFichaContacto(null);
    setCampana(false);
    if (conFiltro) setFiltro(conFiltro);
    zona.current?.scrollTo(0, 0);
  }, [aviso]);

  const cambiarEstado = (id, estado) => setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, estado, mov: "ahora" } : l)));
  const mover = (id, col) => setTareas((ts) => {
    const t = ts.find((x) => x.id === id);
    return t && t.col !== col ? [...ts.filter((x) => x.id !== id), { ...t, col }] : ts;
  });
  const borrar = (id) => { setTareas((ts) => ts.filter((t) => t.id !== id)); aviso("Tarea eliminada."); };
  const crearTarea = (l) => {
    setTareas((ts) => [{ id: Date.now(), col: "hacer", etiqueta: "Llamada", titulo: `Llamar a ${l.nombre}`, desc: l.interes, vence: 0, quien: "laura" }, ...ts]);
    setFicha(null);
    ir("tareas");
    aviso(`Tarea creada: llamar a ${l.nombre.split(" ")[0]} hoy.`);
  };

  /* La campana: lo que pide atención ahora (las vencidas y los nuevos). */
  const vencidas = tareas.filter((t) => paraHoy(t) && t.vence < 0);
  const avisos = [
    ...vencidas.map((t) => ({ texto: `Tarea vencida: ${t.titulo}`, cuando: "ayer" })),
    ...leads.filter((l) => l.estado === "NUEVO").map((l) => ({ texto: `${l.nombre} ha entrado desde ${l.origen === "Web" ? "la web" : l.origen}`, cuando: l.mov })),
    { texto: "Dani Ros ha movido «Visita de Pablo Serra» a En curso", cuando: "hace 3 h" },
  ].slice(0, 4);

  /* Ampliado: Esc cierra, la página de detrás no se desplaza y el foco vuelve al botón. */
  useEffect(() => {
    if (!grande) return;
    const tecla = (e) => {
      if (e.key !== "Escape") return;
      if (ficha || fichaContacto) { setFicha(null); setFichaContacto(null); } else setGrande(false);
    };
    document.addEventListener("keydown", tecla);
    const antes = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tecla);
      document.documentElement.style.overflow = antes;
      botonAmpliar.current?.focus();
    };
  }, [grande, ficha, fichaContacto]);

  const lead = useMemo(() => leads.find((l) => l.id === ficha), [leads, ficha]);

  const PANTALLAS = {
    inicio: <Inicio hoy={hoy} leads={leads} tareas={tareas} ir={ir} abrirLead={abrirLead} />,
    leads: <Leads leads={leads} filtro={filtro} setFiltro={setFiltro} abrirLead={abrirLead} aviso={aviso} ampliar={grande ? null : () => setGrande(true)} />,
    contactos: <Contactos aviso={aviso} abrirContacto={abrirContacto} ampliar={grande ? null : () => setGrande(true)} />,
    tareas: <Tareas tareas={tareas} mover={mover} borrar={borrar} aviso={aviso} hoy={hoy} />,
    equipo: <Equipo aviso={aviso} tareas={tareas} />,
  };
  const actual = MENU.flatMap((g) => g.items).find((i) => i.id === pantalla);

  const panel = (
    <div className={`pd ${inter.className}${grande ? " pd-grande" : ""}`} role="region" aria-label="Demo del CRM de Synora: puedes usarla">
      <div className="pd-ventana">
        <span className="pd-luces" aria-hidden="true"><i /><i /><i /></span>
        <span className="pd-url">crm.synora.es</span>
        <span className="pd-ventana-der">
          <span className="pd-gris pd-peq">Demo con datos de ejemplo</span>
          <button type="button" ref={grande ? undefined : botonAmpliar} className="pd-btn outline peq" onClick={() => setGrande((g) => !g)}>
            {grande ? <><Minimize2 aria-hidden="true" /> Reducir</> : <><Maximize2 aria-hidden="true" /> Ampliar</>}
          </button>
        </span>
      </div>
      <div className="pd-app">
        <nav className="pd-menu" aria-label="Menú de la demo">
          <span className="pd-logo">synora<em>.</em></span>
          {MENU.map((g, gi) => (
            <div key={gi} className="pd-grupo">
              {g.grupo && <span className="pd-grupo-tit">{g.grupo}</span>}
              {g.items.map(({ id, label, Icono }) => (
                <button type="button" key={id} className="pd-menu-item" aria-current={pantalla === id ? "page" : undefined} onClick={() => ir(id)}>
                  <Icono aria-hidden="true" /><span>{label}</span>
                  {id === "tareas" && tareas.filter(paraHoy).length > 0 && <span className="pd-cuenta">{tareas.filter(paraHoy).length}</span>}
                </button>
              ))}
            </div>
          ))}
          <div className="pd-cuenta-usuaria">
            <Avatar nombre={`${USUARIA.nombre} ${USUARIA.apellido}`} />
            <span className="pd-item-txt"><b>{USUARIA.nombre} {USUARIA.apellido}</b><span className="pd-gris">{USUARIA.empresa} · {USUARIA.papel}</span></span>
          </div>
        </nav>
        <div className="pd-cuerpo">
          <header className="pd-barra">
            <span className="pd-gris pd-peq">{actual?.label}</span>
            <span className="pd-barra-der">
              <button type="button" className="pd-btn ghost icono" aria-label="Buscar" onClick={() => aviso("El buscador encuentra cualquier cosa del CRM (Ctrl K).")}><Search aria-hidden="true" /></button>
              <span className="pd-campana-caja">
                <button type="button" className="pd-btn ghost icono" aria-label="Avisos" aria-expanded={campana} onClick={() => setCampana((c) => !c)}>
                  <Bell aria-hidden="true" />{vencidas.length > 0 && <i className="pd-campana-punto" />}
                </button>
                {campana && (
                  <div className="pd-pop" role="menu">
                    <b className="pd-pop-tit">Avisos</b>
                    {avisos.map((a) => (
                      <span key={a.texto} className="pd-pop-item" role="menuitem"><span>{a.texto}</span><span className="pd-gris pd-peq">{a.cuando}</span></span>
                    ))}
                  </div>
                )}
              </span>
            </span>
          </header>
          <div className="pd-zona" ref={zona} onClick={() => campana && setCampana(false)}>
            {PANTALLAS[pantalla]}
          </div>
          {lead && (
            <FichaLead lead={lead} cerrar={() => setFicha(null)} cambiarEstado={cambiarEstado} crearTarea={crearTarea} abrirContacto={abrirContacto} />
          )}
          {fichaContacto && (
            <FichaContacto id={fichaContacto} leads={leads} cerrar={() => setFichaContacto(null)} abrirLead={abrirLead} aviso={aviso} />
          )}
          {toast && <div className="pd-toast" role="status">{toast}</div>}
        </div>
      </div>
    </div>
  );

  /* Hasta montar, solo el hueco: el panel no sale en el HTML del servidor. */
  if (!montado) return <div className="pd-hueco" aria-hidden="true" />;

  return (
    <>
      {/* Ampliado, en su sitio queda un hueco del mismo alto para que la página no salte. */}
      {grande ? <div className="pd-hueco" aria-hidden="true" /> : panel}
      {grande && montado && createPortal(
        <>
          <div className="pd-fondo" onClick={() => setGrande(false)} aria-hidden="true" />
          {panel}
        </>,
        document.body
      )}
    </>
  );
}
