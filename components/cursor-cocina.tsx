"use client";

import { useEffect, useRef } from "react";

export default function CursorCocina() {
  const vapor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const capa = vapor.current;
    if (!capa) return;

    const movimiento = window.matchMedia("(any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    let animacion: Animation | undefined;

    function cancelar() {
      animacion?.cancel();
      if (capa?.hidePopover && capa.matches(":popover-open")) capa.hidePopover();
    }

    function animar(evento: PointerEvent) {
      if (!capa || !movimiento.matches || evento.pointerType !== "mouse" || evento.button !== 0) return;
      if (evento.target instanceof Element && evento.target.closest("input, textarea, select, [contenteditable]")) return;

      cancelar();
      capa.style.left = `${evento.clientX}px`;
      capa.style.top = `${evento.clientY}px`;
      capa.showPopover?.();
      animacion = capa.animate([
        { opacity: 1, transform: "translate(-50%, -90%) scale(.85)" },
        { opacity: 1, offset: .28 },
        { opacity: 0, transform: "translate(-50%, calc(-90% - 14px)) scale(1.12)" },
      ], { duration: 480, easing: "ease-out" });
      animacion.onfinish = cancelar;
    }

    window.addEventListener("pointerdown", animar, { passive: true });
    movimiento.addEventListener("change", cancelar);
    return () => {
      cancelar();
      window.removeEventListener("pointerdown", animar);
      movimiento.removeEventListener("change", cancelar);
    };
  }, []);

  return (
    <div ref={vapor} className="vapor-cursor" popover="manual" aria-hidden="true">
      <svg viewBox="0 0 36 36" fill="none">
        <path d="M8 30c-7-7 7-9 0-16m10 16c-9-8 9-15 0-24m10 24c-7-7 7-9 0-16" />
      </svg>
    </div>
  );
}
