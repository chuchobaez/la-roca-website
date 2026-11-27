"use client";

import { Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const enlaces = [
  ["#inicio", "Inicio"],
  ["#carta", "La carta"],
  ["#espacios", "Salón y jardín"],
  ["#reservas", "Reservas"],
  ["#eventos", "Eventos"],
  ["#visita", "Ubicación"],
] as const;

export default function MenuLateral({ mapa, telefono }: { mapa: string; telefono: string }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [abierto, setAbierto] = useState(false);
  const temporizador = useRef<number | undefined>(undefined);
  const destinoPendiente = useRef<string | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(temporizador.current), []);

  function abrir() {
    dialogo.current?.showModal();
    setAbierto(Boolean(dialogo.current?.open));
  }

  function terminarCierre() {
    window.clearTimeout(temporizador.current);
    const panel = dialogo.current;
    if (!panel?.open) return;
    panel.close();
    delete panel.dataset.cerrando;

    const destino = destinoPendiente.current;
    destinoPendiente.current = undefined;
    if (destino) {
      if (window.location.hash === destino) document.getElementById(destino.slice(1))?.scrollIntoView();
      else window.location.hash = destino;
    }
  }

  function cerrar(destino?: string) {
    const panel = dialogo.current;
    if (!panel?.open || panel.dataset.cerrando) return;
    destinoPendiente.current = destino;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      terminarCierre();
      return;
    }
    panel.dataset.cerrando = "true";
    temporizador.current = window.setTimeout(terminarCierre, 420);
  }

  return (
    <>
      <button type="button" className="menu-abrir" aria-label="Abrir menú" aria-expanded={abierto} aria-controls="menu-lateral" onClick={abrir}>
        <Menu size={23} aria-hidden="true" />
      </button>
      <dialog
        ref={dialogo}
        className="menu-lateral"
        id="menu-lateral"
        aria-labelledby="menu-titulo"
        onClose={() => setAbierto(false)}
        onCancel={(evento) => { evento.preventDefault(); cerrar(); }}
        onAnimationEnd={(evento) => {
          if (evento.target === evento.currentTarget && evento.animationName === "salir-panel") terminarCierre();
        }}
        onClick={(evento) => {
          if (evento.target !== evento.currentTarget) return;
          const panel = evento.currentTarget.getBoundingClientRect();
          if (evento.clientX < panel.left || evento.clientX > panel.right || evento.clientY < panel.top || evento.clientY > panel.bottom) cerrar();
        }}
      >
        <div className="menu-contenido">
          <div className="menu-cabecera">
            <h2 id="menu-titulo">La Roca</h2>
            <button type="button" className="menu-cerrar" aria-label="Cerrar menú" onClick={() => cerrar()}><X size={24} aria-hidden="true" /></button>
          </div>
          <nav className="menu-enlaces" aria-label="Menú lateral">
            {enlaces.map(([destino, nombre]) => <a key={destino} href={destino} onClick={(evento) => {
              if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
              evento.preventDefault();
              cerrar(destino);
            }}>{nombre}</a>)}
          </nav>
          <div className="menu-pie">
            <h3>Contacto</h3>
            <a href={mapa} target="_blank" rel="noopener noreferrer"><MapPin size={17} aria-hidden="true" /> Bulnes 780, Asunción</a>
            <a href={telefono}><Phone size={17} aria-hidden="true" /> +595 21 600 311</a>
            <a href="mailto:eventos@laroca.com.py"><Mail size={17} aria-hidden="true" /> eventos@laroca.com.py</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
