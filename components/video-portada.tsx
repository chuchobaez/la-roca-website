"use client";

import Image from "next/image";
import { LoaderCircle, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function VideoPortada() {
  const video = useRef<HTMLVideoElement>(null);
  const alternar = useRef<() => void>(() => {});
  const [estado, cambiarEstado] = useState<"quieto" | "cargando" | "reproduciendo">("quieto");
  const [mostrarVideo, setMostrarVideo] = useState(false);

  useEffect(() => {
    const medio = video.current;
    if (!medio) return;
    const preferencia = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ciclo = new AbortController();
    let visible = true;
    let pedidoManual: boolean | undefined;
    let descargando = false;
    let fallo = false;
    let archivo: string | undefined;

    function permitido() {
      return (pedidoManual ?? !preferencia.matches) && visible && !document.hidden;
    }

    async function descargar() {
      descargando = true;
      cambiarEstado("cargando");
      try {
        const respuesta = await fetch("/api/video-portada", { signal: ciclo.signal });
        if (!respuesta.ok) throw new Error("Video no disponible");

        // Un blob solo está disponible después de recibir el último byte.
        const clip = await respuesta.blob();
        if (!clip.size) throw new Error("Video vacío");
        if (ciclo.signal.aborted) return;

        archivo = URL.createObjectURL(clip);
        medio!.src = archivo;
      } catch {
        if (ciclo.signal.aborted) return;
        fallo = true;
      } finally {
        descargando = false;
        if (!ciclo.signal.aborted) {
          cambiarEstado("quieto");
          if (archivo) sincronizar();
        }
      }
    }

    function sincronizar() {
      if (!permitido()) {
        if (!medio!.paused) medio!.pause();
        return;
      }
      if (archivo && medio!.paused) void medio!.play().catch(() => cambiarEstado("quieto"));
      else if (!archivo && !descargando && !fallo) void descargar();
    }

    function cambiarPreferencia() {
      pedidoManual = undefined;
      if (preferencia.matches) setMostrarVideo(false);
      sincronizar();
    }

    function errorDeReproduccion() {
      fallo = true;
      if (archivo) URL.revokeObjectURL(archivo);
      archivo = undefined;
      setMostrarVideo(false);
      cambiarEstado("quieto");
    }

    const observador = "IntersectionObserver" in window
      ? new IntersectionObserver(([entrada]) => {
          visible = entrada.isIntersecting;
          sincronizar();
        })
      : undefined;

    alternar.current = () => {
      if (!medio.paused || descargando) {
        pedidoManual = false;
        medio.pause();
      } else {
        pedidoManual = true;
        fallo = false;
        sincronizar();
      }
    };

    observador?.observe(medio);
    medio.addEventListener("error", errorDeReproduccion);
    preferencia.addEventListener("change", cambiarPreferencia);
    document.addEventListener("visibilitychange", sincronizar);
    sincronizar();

    return () => {
      ciclo.abort();
      medio.removeEventListener("error", errorDeReproduccion);
      medio.pause();
      medio.removeAttribute("src");
      medio.load();
      if (archivo) URL.revokeObjectURL(archivo);
      observador?.disconnect();
      preferencia.removeEventListener("change", cambiarPreferencia);
      document.removeEventListener("visibilitychange", sincronizar);
      alternar.current = () => {};
    };
  }, []);

  return (
    <>
      <div className="portada-medio" aria-hidden="true">
        <Image src="/brasas.jpg" alt="" className="portada-foto" fill preload sizes="100vw" />
        <video
          ref={video}
          className="portada-video"
          data-visible={mostrarVideo}
          muted
          loop
          playsInline
          preload="none"
          onPlaying={() => { cambiarEstado("reproduciendo"); setMostrarVideo(true); }}
          onPause={() => cambiarEstado((actual) => actual === "reproduciendo" ? "quieto" : actual)}
        />
      </div>
      <button className="video-control" type="button" onClick={() => alternar.current()}>
        {estado === "cargando" ? <LoaderCircle size={18} className="video-cargando" aria-hidden="true" />
          : estado === "reproduciendo" ? <Pause size={18} aria-hidden="true" />
          : <Play size={18} aria-hidden="true" />}
        <span>{estado === "cargando" ? "Video cargando · Omitir reproducción"
          : estado === "reproduciendo" ? "Pausar video" : "Reproducir video"}</span>
      </button>
    </>
  );
}
