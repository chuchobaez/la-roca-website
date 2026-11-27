"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, Users, ClipboardList } from "lucide-react";
import CalendarioReserva from "./calendario-reserva";
import IconoWhatsApp from "./icono-whatsapp";
import { fechaValida, hoyEnAsuncion, mostrarFecha, whatsapp } from "../lib/visita";

const pasos = ["Fecha", "Hora", "Datos"];
const titulos = ["¿Qué día querés venir?", "¿A qué hora?", "Datos de la mesa"];
const horasRapidas = ["12:00", "12:30", "13:00", "19:30", "20:00", "20:30"];

export default function FormularioReserva() {
  const [fechaMinima, setFechaMinima] = useState("");
  const [paso, setPaso] = useState(0);
  const [fecha, setFecha] = useState("");
  const [horas, setHoras] = useState("");
  const [minutos, setMinutos] = useState("");
  const titulo = useRef<HTMLHeadingElement>(null);
  const enfocar = useRef(false);
  const horaValida = /^([01]?\d|2[0-3])$/.test(horas) && /^[0-5]?\d$/.test(minutos);
  const hora = horaValida ? `${horas.padStart(2, "0")}:${minutos.padStart(2, "0")}` : "";

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  useEffect(() => setFechaMinima(hoyEnAsuncion()), []);

  useEffect(() => {
    if (enfocar.current) titulo.current?.focus();
  }, [paso]);

  function irA(destino: number) {
    enfocar.current = true;
    setMensaje("");
    setError("");
    if (destino === 0) setFechaMinima(hoyEnAsuncion());
    setPaso(destino);
  }

  function continuar() {
    if (paso === 0 && !fechaValida(fecha)) {
      setFechaMinima(hoyEnAsuncion());
      setError("Elegí una fecha a partir de hoy.");
      return;
    }
    if (paso === 1 && !horaValida) {
      setError("Ingresá una hora de 00 a 23 y minutos de 00 a 59.");
      return;
    }
    irA(paso + 1);
  }

  function preparar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (paso < 2) {
      continuar();
      return;
    }
    if (!fechaValida(fecha)) {
      irA(0);
      setError("Elegí una fecha a partir de hoy.");
      return;
    }
    const datos = new FormData(evento.currentTarget);
    const leer = (campo: string) => String(datos.get(campo) ?? "").trim();
    const personas = Number(leer("personas"));
    const nombre = leer("nombre");
    if (!horaValida ||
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
      <ol className="reserva-pasos" aria-label="Pasos de la reserva">
        {pasos.map((nombre, indice) => (
          <li key={nombre} aria-current={indice === paso ? "step" : undefined}><span>{indice + 1}</span>{nombre}</li>
        ))}
      </ol>
      <div className="formulario-encabezado">
        {paso === 0 ? <CalendarDays size={23} aria-hidden="true" /> : paso === 1 ? <Clock3 size={23} aria-hidden="true" /> : <ClipboardList size={23} aria-hidden="true" />}
        <h3 ref={titulo} tabIndex={-1}>{titulos[paso]}</h3>
      </div>
      {paso > 0 && <p className="reserva-seleccion">{mostrarFecha(fecha)}{paso === 2 && ` · ${hora}`}</p>}
      {paso === 0 && fechaMinima && (
        <CalendarioReserva hoy={fechaMinima} fecha={fecha} elegir={(valor) => { setFecha(valor); setError(""); }} />
      )}
      {paso === 1 && (
        <>
          <div className="reserva-horas" role="group" aria-label="Horas sugeridas">
            {horasRapidas.map((valor) => (
              <button key={valor} type="button" aria-pressed={valor === hora} onClick={() => {
                const [h, m] = valor.split(":");
                setHoras(h);
                setMinutos(m);
                setError("");
              }}>{valor}</button>
            ))}
          </div>
          <fieldset className="reserva-hora-manual">
            <legend>Ingresá la hora que prefieras (24 h)</legend>
            <label>Hora<input type="text" inputMode="numeric" pattern="[0-9]{1,2}" maxLength={2} placeholder="00" value={horas} onChange={(evento) => setHoras(evento.target.value)} /></label>
            <label>Minutos<input type="text" inputMode="numeric" pattern="[0-9]{1,2}" maxLength={2} placeholder="00" value={minutos} onChange={(evento) => setMinutos(evento.target.value)} /></label>
          </fieldset>
        </>
      )}
      <fieldset className="reserva-datos" hidden={paso !== 2} disabled={paso !== 2}>
        <label>Personas<span className="campo-icono"><Users size={17} aria-hidden="true" /><input type="number" name="personas" defaultValue={2} min={1} max={100} required /></span></label>
        <label>Nombre<input name="nombre" autoComplete="name" minLength={2} maxLength={90} required /></label>
        <label>Aclaraciones <span className="campo-opcional">(opcional)</span><textarea name="notas" rows={2} maxLength={350} /></label>
      </fieldset>
      <div className="reserva-acciones">
        {paso > 0 && <button className="boton reserva-atras" type="button" onClick={() => irA(paso - 1)}><ArrowLeft size={18} aria-hidden="true" />Atrás</button>}
        <button className="boton boton-oscuro" type="submit">
          {paso < 2 ? <>Continuar<ArrowRight size={18} aria-hidden="true" /></> : <><ClipboardList size={18} aria-hidden="true" />Preparar solicitud</>}
        </button>
      </div>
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
