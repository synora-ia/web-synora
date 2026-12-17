"use client";

import Link from "next/link";
import { createContext, useContext, useState } from "react";
import Carrusel from "./Carrusel";
import { IVA, MESES_ANUAL, PLANES_INMO, PLANES_CRM, EJEMPLO, eur } from "@/datos/precios";

/* TARIFAS DE /precios
   Las piezas que cambian con «Mensual · Anual». Comparten la elección con un
   contexto, así que los dos interruptores de la página van a la par. Sin
   JavaScript se ve el precio mensual (es lo que sale en el HTML). */

const Pago = createContext({ anual: false, setAnual: () => {} });

export function PagoProvider({ children }) {
  const [anual, setAnual] = useState(false);
  return <Pago.Provider value={{ anual, setAnual }}>{children}</Pago.Provider>;
}

const MESES_GRATIS = 12 - MESES_ANUAL;
const conPago = (href, anual) => (anual ? `${href}&pago=anual` : href);

function Check() {
  return (
    <svg className="plan-check" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <circle cx="9" cy="9" r="8.25" fill="none" stroke="currentColor" strokeOpacity=".35" />
      <path d="M5.6 9.2l2.2 2.2 4.6-4.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* El precio grande sin IVA, debajo con IVA y, en anual, lo que sale al mes
   y lo que te ahorras. */
function Precio({ cuota }) {
  const { anual } = useContext(Pago);
  const v = anual ? cuota * MESES_ANUAL : cuota;
  return (
    <div className="precio">
      <p className="plan-precio">
        <b>{eur(v)}</b>
        <span>{anual ? "/año" : "/mes"} + IVA</span>
      </p>
      <p className="precio-iva">
        {eur(v * (1 + IVA))} {anual ? "al año" : "al mes"} con IVA
      </p>
      {anual && (
        <p className="precio-ahorro">
          Equivale a {eur(v / 12)} al mes · ahorras {eur(cuota * MESES_GRATIS)}
        </p>
      )}
    </div>
  );
}

/* Interruptor «Mensual · Anual». */
export function ElegirPago({ className = "" }) {
  const { anual, setAnual } = useContext(Pago);
  return (
    <div className={`pago ${className}`} role="group" aria-label="Forma de pago">
      <button type="button" aria-pressed={!anual} onClick={() => setAnual(false)}>
        Mensual
      </button>
      <button type="button" aria-pressed={anual} onClick={() => setAnual(true)}>
        Anual <span className="pago-regalo">{MESES_GRATIS} meses gratis</span>
      </button>
    </div>
  );
}

const usuarios = (n) => (n === 1 ? "1 usuario" : `Hasta ${n} usuarios`);

/* Una tarjeta de plan: nombre, precio, para quién, puesta en marcha, lo
   que incluye y el botón. `lista` ya trae los usuarios donde tocan. */
function Plan({ p, lista }) {
  const { anual } = useContext(Pago);
  return (
    <article className={`plan rv${p.destacado ? " plan-dest" : ""}`}>
      <div className="plan-top">
        <h2 className="plan-nombre">{p.nombre}</h2>
        {p.etiqueta && <span className="plan-tag">{p.etiqueta}</span>}
      </div>
      <Precio cuota={p.cuota} />
      <p className="plan-para">{p.para}</p>
      <p className="plan-puesta">Puesta en marcha · gratis</p>
      <ul className="plan-lista">
        {p.base && <li className="plan-base">{p.base}</li>}
        {lista.map((i) => (
          <li key={i}>
            <Check />
            {i}
          </li>
        ))}
      </ul>
      {p.extra && (
        <p className="plan-extra">
          <span>Añade el {p.extra.nombre.charAt(0).toLowerCase() + p.extra.nombre.slice(1)}</span>
          <b className="nw">
            +{eur(anual ? p.extra.cuota * MESES_ANUAL : p.extra.cuota)}
            {anual ? "/año" : "/mes"} + IVA
          </b>
        </p>
      )}
      <Link
        className={`btn plan-cta${p.destacado ? "" : " ghost"}`}
        href={conPago(`/contacto?motivo=crm&plan=${p.id}`, anual)}
      >
        Empezar con {p.nombre}
      </Link>
    </article>
  );
}

const iDestacado = (lista) => Math.max(0, lista.findIndex((p) => p.destacado));

export function PlanesInmo() {
  return (
    <Carrusel clase="planes dos" inicio={iDestacado(PLANES_INMO)} rv={false}>
      {PLANES_INMO.map((p) => (
        <Plan key={p.id} p={p} lista={[...p.incluye, usuarios(p.usuarios)]} />
      ))}
    </Carrusel>
  );
}

/* CRM general: tres planes en fila y Solo en una franja debajo, para no
   romper la fila de tres. */
export function PlanesCrm() {
  const { anual } = useContext(Pago);
  const fila = PLANES_CRM.filter((p) => !p.solo);
  const solo = PLANES_CRM.find((p) => p.solo);
  return (
    <>
      <Carrusel clase="planes" inicio={iDestacado(fila)} rv={false}>
        {fila.map((p) => (
          <Plan key={p.id} p={p} lista={[usuarios(p.usuarios), ...p.incluye]} />
        ))}
      </Carrusel>
      {solo && (
        <div className="plan-solo rv">
          <div className="ps-txt">
            <b>¿Trabajas por tu cuenta?</b>
            <span>
              Plan {solo.nombre}: el mismo CRM para {usuarios(solo.usuarios).toLowerCase()}, con la
              puesta en marcha gratis.
            </span>
          </div>
          <Precio cuota={solo.cuota} />
          <Link className="btn ghost" href={conPago(`/contacto?motivo=crm&plan=${solo.id}`, anual)}>
            Empezar con {solo.nombre}
          </Link>
        </div>
      )}
    </>
  );
}

/* La factura del ejemplo: el plan, su IVA y el total, y lo que pagaría con
   la otra forma de pago. */
export function Factura() {
  const { anual } = useContext(Pago);
  const plan = PLANES_INMO.find((p) => p.id === EJEMPLO.plan);
  const v = anual ? plan.cuota * MESES_ANUAL : plan.cuota;
  return (
    <div className="card factura">
      <div className="fac-fila">
        <span>{plan.nombre}</span>
        <span className="fac-n">{eur(v)} {anual ? "/año" : "/mes"}</span>
      </div>
      <div className="fac-fila dim">
        <span>IVA ({Math.round(IVA * 100)} %)</span>
        <span className="fac-n">{eur(v * IVA)}</span>
      </div>
      <div className="fac-fila fac-total">
        <span>Total en la factura</span>
        <span className="fac-n">{eur(v * (1 + IVA))}</span>
      </div>
      <div className="fac-fila dim">
        <span>Puesta en marcha</span>
        <span className="fac-n">0 €</span>
      </div>
      <div className="fac-fila dim">
        <span>{anual ? "Pagando mensual serían" : "Pagando anual, al año"}</span>
        <span className="fac-n">
          {eur((anual ? plan.cuota * 12 : plan.cuota * MESES_ANUAL) * (1 + IVA))} con IVA
        </span>
      </div>
    </div>
  );
}
