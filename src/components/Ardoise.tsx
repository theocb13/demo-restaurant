"use client";

import { ardoise, lunchMenu } from "@/lib/data";
import { useParisNow } from "@/lib/time";

const longFmt = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Paris" });

// L'ardoise du jour, écrite « à la craie » : elle change automatiquement selon le jour.
export default function Ardoise() {
  const now = useParisNow();
  const dow = now?.dow ?? 2;
  const closed = dow === 1;
  const day = ardoise[closed ? 2 : dow];
  const date = now ? longFmt.format(new Date()).replace(/ 1 /, " 1er ") : "Aujourd'hui";

  return (
    <div className="slate relative mx-auto max-w-2xl -rotate-1 px-8 pt-12 pb-10 md:px-14 md:pt-14 md:pb-12">
      <span aria-hidden="true" className="absolute -top-5 left-1/2 h-10 w-px -translate-x-1/2 bg-laiton/70" />
      <p className="chalk text-center text-2xl first-letter:uppercase md:text-3xl">{closed ? "Fermé le lundi · voici l'ardoise de demain" : date}</p>
      <p className="chalk mt-1 text-center text-5xl md:text-6xl">L&apos;ardoise</p>
      <svg aria-hidden="true" viewBox="0 0 200 12" className="mx-auto mt-2 h-3 w-40 text-white/60"><path d="M2 8 C 50 2, 150 12, 198 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>

      <dl className="mt-8 flex flex-col gap-5 text-center">
        <div>
          <dt className="smallcaps text-[0.65rem] text-white/55">Pêche du jour · arrivée de la criée à {day.criee}</dt>
          <dd className="chalk mt-1 text-3xl md:text-4xl">{day.peche}, à la plancha</dd>
        </div>
        <div className="grid gap-5 border-t border-dashed border-white/20 pt-5 md:grid-cols-3">
          {[
            ["Entrée", day.entree],
            ["Plat", day.plat],
            ["Dessert", day.dessert],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="smallcaps text-[0.65rem] text-white/55">{k}</dt>
              <dd className="chalk mt-1 text-2xl leading-tight">{v}</dd>
            </div>
          ))}
        </div>
      </dl>

      <p className="mt-8 flex flex-col items-center gap-x-6 gap-y-1 border-t border-dashed border-white/20 pt-5 text-white/80 sm:flex-row sm:justify-center">
        <span><span className="chalk text-2xl">{lunchMenu.options[0].price} €</span><span className="ml-2 text-sm text-white/60">{lunchMenu.options[0].label.toLowerCase()}</span></span>
        <span><span className="chalk text-2xl">{lunchMenu.options[1].price} €</span><span className="ml-2 text-sm text-white/60">les trois</span></span>
      </p>
      <p className="mt-2 text-center text-xs text-white/45">{lunchMenu.days}, le midi · {lunchMenu.note}</p>
    </div>
  );
}
