"use client";

import { useRef, useState } from "react";
import { menu, type Dish } from "@/lib/data";

const tagLabel: Record<NonNullable<Dish["tags"]>[number], string> = {
  "végé": "Végétarien",
  "sans gluten": "Sans gluten",
  signature: "Signature de la maison",
};

// La carte, présentée comme un menu imprimé : centrée, rubriques en onglets,
// filtres végétarien / sans gluten, et accords mets-vins dépliables.
export default function MenuCard() {
  const [active, setActive] = useState(menu[0].id);
  const [veggie, setVeggie] = useState(false);
  const [glutenFree, setGlutenFree] = useState(false);
  const [pairing, setPairing] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const section = menu.find((m) => m.id === active)!;
  const filtersApply = section.id !== "vins";
  const filtered = section.dishes.filter(
    (d) => !filtersApply || ((!veggie || d.tags?.includes("végé")) && (!glutenFree || d.tags?.includes("sans gluten"))),
  );

  // Navigation au clavier entre les onglets (flèches gauche/droite).
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + menu.length) % menu.length;
    setActive(menu[next].id);
    tabs.current[next]?.focus();
  };

  const toggles = [
    { on: veggie, set: setVeggie, label: "Végétarien" },
    { on: glutenFree, set: setGlutenFree, label: "Sans gluten" },
    { on: pairing, set: setPairing, label: "Accords mets-vins" },
  ];

  return (
    <div className="mx-auto max-w-4xl bg-cream p-2 text-ink shadow-[0_40px_90px_-40px_rgb(0_0_0/0.8)] md:p-3">
      <div className="border border-ink/25 px-5 py-10 outline outline-1 outline-offset-[-8px] outline-ink/15 md:px-14 md:py-14">
        <p className="smallcaps text-center text-muted">Le Galet · Bistrot méditerranéen</p>
        <p className="mt-2 text-center font-display text-5xl italic md:text-6xl">La carte</p>

        <div role="tablist" aria-label="Rubriques de la carte" className="mt-8 flex justify-center gap-1 overflow-x-auto border-y border-ink/15 py-2">
          {menu.map((m, i) => (
            <button
              key={m.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              type="button"
              id={`tab-${m.id}`}
              aria-selected={m.id === active}
              aria-controls="panel-carte"
              tabIndex={m.id === active ? 0 : -1}
              onKeyDown={(e) => onKey(e, i)}
              onClick={() => setActive(m.id)}
              className={`smallcaps min-h-11 shrink-0 px-3 transition-colors md:px-5 ${m.id === active ? "text-ink underline decoration-laiton decoration-2 underline-offset-[10px]" : "text-muted hover:text-ink"}`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <fieldset className="mt-5 flex flex-wrap justify-center gap-2">
          <legend className="sr-only">Options d&apos;affichage</legend>
          {toggles.map((f) => {
            const disabled = !filtersApply && f.label !== "Accords mets-vins";
            return (
              <label key={f.label} className={disabled ? "pointer-events-none opacity-40" : "cursor-pointer"}>
                <input type="checkbox" disabled={disabled} checked={f.on} onChange={(e) => f.set(e.target.checked)} className="peer sr-only" />
                <span className="flex min-h-10 items-center gap-2 border border-ink/20 px-3.5 text-sm transition-colors peer-checked:border-sea peer-checked:bg-sea peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-laiton">
                  <span aria-hidden="true" className="w-3 text-center">{f.on ? "✓" : "+"}</span>
                  {f.label}
                </span>
              </label>
            );
          })}
        </fieldset>

        <div id="panel-carte" role="tabpanel" aria-labelledby={`tab-${section.id}`} className="mt-10">
          <p className="text-center font-display text-xl text-muted italic">{section.intro}</p>
          {filtered.length === 0 ? (
            <p className="mt-8 bg-sand/70 px-5 py-4 text-center text-muted">
              Aucun plat de cette rubrique ne correspond aux deux filtres. Demandez à l&apos;équipe : la cuisine adapte volontiers.
            </p>
          ) : (
            <ul className="mt-10 flex flex-col gap-8 text-center">
              {filtered.map((d) => (
                <li key={d.name} className="flex flex-col items-center gap-1">
                  <h3 className="font-display text-[1.7rem] leading-tight font-medium md:text-3xl">
                    {d.tags?.includes("signature") && (
                      <span aria-hidden="true" className="mr-2 text-laiton">✦</span>
                    )}
                    {d.name}
                  </h3>
                  <p className="max-w-md text-[15px] leading-relaxed text-muted">{d.desc}</p>
                  <p className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm">
                    <span className="font-display text-2xl italic tabular-nums">{d.price} €</span>
                    {d.tags?.map((t) => (
                      <span key={t} className="smallcaps text-[0.625rem] text-sea">{tagLabel[t]}</span>
                    ))}
                  </p>
                  {pairing && d.pairing && (
                    <p className="fade-up mt-1 text-sm text-sea italic">
                      Accord · {d.pairing}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="mt-12 border-t border-ink/15 pt-6 text-center text-sm leading-relaxed text-muted">
          Prix nets, service compris. ✦ Signature de la maison. Allergènes : liste complète sur demande.
        </p>
      </div>
    </div>
  );
}
