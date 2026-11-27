"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Mail, Send } from "lucide-react";
import { hoyEnAsuncion } from "../lib/visita";

export default function ContactoEventos({ demo }: { demo: boolean }) {
  const [fechaMinima, setFechaMinima] = useState("");
  const [estado, setEstado] = useState({ texto: "", error: false });
  const [enviando, setEnviando] = useState(false);
  const ocupado = useRef(false);

  useEffect(() => setFechaMinima(hoyEnAsuncion()), []);

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (ocupado.current) return;
    const formulario = evento.currentTarget;
    ocupado.current = true;
    setEnviando(true);
    setEstado({ texto: "", error: false });

    try {
      const respuesta = await fetch("/api/eventos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(formulario))),
        signal: AbortSignal.timeout(12000),
      });
      const resultado = await respuesta.json();
      if (!respuesta.ok) {
        setEstado({ texto: resultado.mensaje, error: true });
        return;
      }
      formulario.reset();
      setEstado({
        texto: resultado.simulado ? "Prueba completada. No se envió ningún correo." : "Tu consulta fue enviada.",
        error: false,
      });
    } catch {
      setEstado({ texto: "No pudimos enviar la consulta. Intentá de nuevo.", error: true });
    } finally {
      ocupado.current = false;
      setEnviando(false);
    }
  }

  return (
    <form className="formulario-visita" method="post" onSubmit={enviar} aria-busy={enviando}>
      <div className="formulario-encabezado"><Mail size={22} aria-hidden="true" /><h3>Consultá por tu fecha</h3></div>
      <div className="formulario-fila formulario-dos">
        <label>Fecha tentativa<input type="date" name="fecha" min={fechaMinima || undefined} required /></label>
        <label>Nombre<input name="nombre" autoComplete="name" minLength={2} maxLength={90} required /></label>
      </div>
      <label>Correo electrónico<input name="correo" type="email" autoComplete="email" maxLength={254} required /></label>
      <label>Contanos qué estás organizando<textarea name="mensaje" rows={3} minLength={10} maxLength={1200} required /></label>
      <div hidden><label>Sitio web<input name="sitio" tabIndex={-1} autoComplete="off" /></label></div>
      {demo && <p className="formulario-nota">Modo demo. Usá datos ficticios.</p>}
      <button className="boton boton-oscuro" type="submit" disabled={enviando}><Send size={18} aria-hidden="true" />{enviando ? "Procesando…" : demo ? "Probar consulta" : "Enviar consulta"}</button>
      {estado.texto && <p className="formulario-estado" data-error={estado.error || undefined} role="status">{estado.texto}</p>}
    </form>
  );
}
