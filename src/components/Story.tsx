"use client";

import Image from "next/image";
import { useState } from "react";
import { photos, resto } from "@/lib/data";

// L'histoire du bistrot, révélée par un rideau qui glisse sur la photo.
export default function Story() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative isolate min-h-[620px] overflow-hidden md:min-h-[680px]">
      <Image src={photos.cuisine.src} alt={photos.cuisine.alt} fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-nuit/55" aria-hidden="true" />

      <div className={`absolute inset-0 flex items-center justify-center p-6 transition-opacity duration-500 ${open ? "pointer-events-none opacity-0" : "opacity-100"}`}>
        <div className="flex max-w-xl flex-col items-center gap-6 text-center">
          <p className="smallcaps text-laiton">Depuis {resto.founded}</p>
          <p className="serif text-5xl md:text-7xl">
            Une cuisine de <em>port</em>, sans chichis.
          </p>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="histoire-texte"
            onClick={() => setOpen(true)}
            className="smallcaps inline-flex min-h-12 items-center gap-3 bg-laiton px-6 text-nuit transition-colors hover:bg-ecume"
          >
            Lire notre histoire <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div
        id="histoire-texte"
        className="curtain absolute inset-y-0 right-0 flex w-full items-center bg-ecume text-ink md:w-[58%]"
        style={{ clipPath: open ? "inset(0 0 0 0)" : "inset(0 0 0 100%)" }}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="flex max-w-xl flex-col gap-5 px-6 py-10 md:px-14">
          <p className="smallcaps text-sea">Notre histoire</p>
          <p className="serif text-4xl md:text-5xl">
            Margaux en cuisine, <em>Julien</em> en salle.
          </p>
          <p className="leading-relaxed text-muted">
            Elle a fait ses classes dans les grandes maisons de la Côte, lui a grandi au-dessus du port. En {resto.founded}, ils reprennent un vieux bar de quartier à deux rues de la plage du Mourillon et en font le bistrot qu&apos;ils auraient aimé trouver : une carte courte, le poisson du matin, des vins du Var et du monde à table jusqu&apos;à minuit.
          </p>
          <p className="leading-relaxed text-muted">
            Ici, ce qui n&apos;est pas arrivé de la criée n&apos;est pas à la carte. Le pain vient de la boulangerie d&apos;à côté, les légumes de maraîchers à moins de 50 km.
          </p>
          <p className="font-display text-2xl italic">Margaux &amp; Julien</p>
          <button type="button" onClick={() => setOpen(false)} className="smallcaps mt-2 self-start border-b border-ink pb-1 hover:text-sea">
            ← Refermer
          </button>
        </div>
      </div>
    </div>
  );
}
