"use client";

import { useEffect } from "react";

export default function PanelesScroll() {
  useEffect(() => {
    if (!("ResizeObserver" in window)) return;
    const recorrido = document.querySelector<HTMLElement>(".recorrido");
    if (!recorrido) return;

    const paneles = Array.from(recorrido.querySelectorAll<HTMLElement>(":scope > .panel-scroll"));
    const medir = (panel: HTMLElement) =>
      panel.style.setProperty("--altura-panel", `${panel.offsetHeight}px`);
    const observador = new ResizeObserver((entradas) => {
      for (const { target } of entradas) medir(target as HTMLElement);
    });

    for (const panel of paneles) {
      medir(panel);
      observador.observe(panel);
    }
    recorrido.dataset.panelesListos = "true";

    return () => {
      observador.disconnect();
      delete recorrido.dataset.panelesListos;
      for (const panel of paneles) panel.style.removeProperty("--altura-panel");
    };
  }, []);

  return null;
}
