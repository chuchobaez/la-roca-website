"use client";

import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { useRef } from "react";

export default function FotoEditorial({ src, alt, clase }: { src: string; alt: string; clase: string }) {
  const dialogo = useRef<HTMLDialogElement>(null);

  return (
    <figure className={`foto ${clase}`} data-revelar>
      <button type="button" className="foto-abrir" aria-label={`Ampliar: ${alt}`} onClick={() => dialogo.current?.showModal()}>
        <Image src={src} alt={alt} fill sizes="(min-width: 800px) 48vw, 94vw" />
        <span className="foto-control"><Maximize2 size={19} aria-hidden="true" /></span>
      </button>
      <figcaption>Fotografía ilustrativa</figcaption>
      <dialog className="foto-dialogo" ref={dialogo} aria-label={alt}>
        <div className="foto-ampliada"><Image src={src} alt={alt} fill sizes="92vw" /></div>
        <form method="dialog"><button className="foto-control foto-cerrar" aria-label="Cerrar imagen"><X size={21} aria-hidden="true" /></button></form>
      </dialog>
    </figure>
  );
}
