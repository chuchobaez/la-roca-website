"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CalendarDays, Users } from "lucide-react";
import IconoWhatsApp from "./icono-whatsapp";
import { fechaValida, hoyEnAsuncion, mostrarFecha, whatsapp } from "../lib/visita";

export default function FormularioReserva() {
  const [fechaMinima, setFechaMinima] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  useEffect(() => setFechaMinima(hoyEnAsuncion()), []);

  function preparar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    const leer = (campo: string) => String(datos.get(campo) ?? "").trim();
    const fecha = leer("fecha");
    const hora = leer("hora");
    const personas = Number(leer("personas"));
    const nombre = leer("nombre");
    if (!fechaValida(fecha) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(hora) ||
        !Number.isInteger(personas) || personas < 1 || personas > 100 || nombre.length < 2) {
      setError("Revisá la fecha, la hora, la cantidad de personas y tu nombre.");
      return;
    }

    const notas = leer("notas");
    setMensaje([
      "Hola, quisiera consultar por una reserva en La Roca de Asunción.",
      "",
      `Fecha: ${mostrarFecha(fecha)}`,
      `Hora: ${hora}`,
      `Personas: ${personas}`,
      `Nombre: ${nombre}`,
      ...(notas ? [`Aclaraciones: ${notas}`] : []),
    ].join("\n"));
    setError("");
  }

  return (
    <form className="formulario-visita" method="post" onSubmit={preparar} onChange={() => { setMensaje(""); setError(""); }}>
      <div className="formulario-encabezado"><CalendarDays size={23} aria-hidden="true" /><h3>Datos de la mesa</h3></div>
      <div className="formulario-fila">
        <label>Fecha<input type="date" name="fecha" min={fechaMinima || undefined} required /></label>
        <label>Hora<input type="time" name="hora" required /></label>
        <label>Personas<span className="campo-icono"><Users size={17} aria-hidden="true" /><input type="number" name="personas" defaultValue={2} min={1} max={100} required /></span></label>
      </div>
      <label>Nombre<input name="nombre" autoComplete="name" minLength={2} maxLength={90} required /></label>
      <label>Aclaraciones <span className="campo-opcional">(opcional)</span><textarea name="notas" rows={2} maxLength={350} /></label>
      <button className="boton boton-oscuro" type="submit">Preparar solicitud</button>
      {error && <p className="formulario-estado" data-error role="alert">{error}</p>}
      {mensaje && (
        <div className="reserva-vista">
          <p className="formulario-estado" role="status">Tu mensaje está listo para revisar.</p>
          <pre>{mensaje}</pre>
          <a className="boton boton-whatsapp" href={whatsapp(mensaje)} target="_blank" rel="noopener noreferrer"><IconoWhatsApp /> Abrir WhatsApp</a>
        </div>
      )}
    </form>
  );
}
