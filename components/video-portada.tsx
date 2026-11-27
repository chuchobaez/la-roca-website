"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const clipBrasas = "https://videos.pexels.com/video-files/16834816/16834816-uhd_3840_2160_30fps.mp4";

export default function VideoPortada() {
  const video = useRef<HTMLVideoElement>(null);
  const pedidoManual = useRef<boolean | undefined>(undefined);
  const visible = useRef(true);
  const [enMarcha, setEnMarcha] = useState(false);
  const [mostrarVideo, setMostrarVideo] = useState(false);
  const [disponible, setDisponible] = useState(true);

  function reproducir() {
    const medio = video.current;
    if (!medio) return;
    if (!medio.getAttribute("src")) medio.src = clipBrasas;
    void medio.play().catch(() => {});
  }

  useEffect(() => {
    const medio = video.current;
    if (!medio) return;
    const preferencia = window.matchMedia("(prefers-reduced-motion: reduce)");

    function sincronizar() {
      const permitido = pedidoManual.current ?? !preferencia.matches;
      if (permitido && visible.current && !document.hidden) reproducir();
      else medio?.pause();
    }

    function cambiarPreferencia() {
      pedidoManual.current = undefined;
      sincronizar();
    }

    const observador = "IntersectionObserver" in window
      ? new IntersectionObserver(([entrada]) => {
          visible.current = entrada.isIntersecting;
          sincronizar();
        })
      : undefined;

    observador?.observe(medio);
    preferencia.addEventListener("change", cambiarPreferencia);
    document.addEventListener("visibilitychange", sincronizar);
    sincronizar();

    return () => {
      medio.pause();
      observador?.disconnect();
      preferencia.removeEventListener("change", cambiarPreferencia);
      document.removeEventListener("visibilitychange", sincronizar);
    };
  }, []);

  function alternar() {
    if (enMarcha) {
      pedidoManual.current = false;
      video.current?.pause();
    } else {
      pedidoManual.current = true;
      reproducir();
    }
  }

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
          onPlaying={() => { setEnMarcha(true); setMostrarVideo(true); }}
          onPause={() => setEnMarcha(false)}
          onError={() => { setMostrarVideo(false); setEnMarcha(false); setDisponible(false); }}
        />
      </div>
      {disponible && (
        <button className="video-control" type="button" onClick={alternar}>
          {enMarcha ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          <span>{enMarcha ? "Pausar video" : "Reproducir video"}</span>
        </button>
      )}
    </>
  );
}
