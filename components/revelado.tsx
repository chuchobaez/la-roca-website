"use client";

import { useEffect } from "react";

export default function Revelado() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elementos = document.querySelectorAll<HTMLElement>("[data-revelar]");
    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue;
        entrada.target.setAttribute("data-visible", "true");
        observador.unobserve(entrada.target);
      }
    }, { rootMargin: "0px 0px -6% 0px" });
    for (const elemento of elementos) {
      if (elemento.getBoundingClientRect().top < window.innerHeight * .9) continue;
      elemento.dataset.visible = "false";
      observador.observe(elemento);
    }
    return () => {
      observador.disconnect();
      for (const elemento of elementos) delete elemento.dataset.visible;
    };
  }, []);
  return null;
}
