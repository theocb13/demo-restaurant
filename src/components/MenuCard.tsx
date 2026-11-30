"use client";

import { useRef, useState } from "react";
import { menu, type Dish } from "@/lib/data";

const tagStyle: Record<NonNullable<Dish["tags"]>[number], { short: string; cls: string; label: string }> = {
  "végé": { short: "V", cls: "bg-olive/12 text-olive", label: "Végétarien" },
  "sans gluten": { short: "SG", cls: "bg-sea/10 text-sea", label: "Sans gluten" },
  signature: { short: "✦", cls: "bg-ink text-cream", label: "Plat signature" },
};

export default function MenuCard() {
  const [active, setActive] = useState(menu[0].id);
  const [veggie, setVeggie] = useState(false);
  const [glutenFree, setGlutenFree] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const section = menu.find((m) => m.id === active)!;
  const filtered = section.dishes.filter(
    (d) => (!veggie || d.tags?.includes("végé")) && (!glutenFree || d.tags?.includes("sans gluten")),
  );
  const filtersApply = section.id !== "vins";

  // Navigation au clavier entre les onglets (flèches gauche/droite).
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + menu.length) % menu.length;
    setActive(menu[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <div className="relative min-w-0 rounded-[2rem] bg-cream p-2 shadow-[0_30px_80px_-40px_rgb(23_32_30/0.5)]">
      <div className="rounded-[1.6rem] border border-ink/15 px-5 py-8 md:px-12 md:py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div role="tablist" aria-label="Rubriques de la carte" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1">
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
                className={`min-h-11 shrink-0 rounded-full px-5 py-2.5 font-display text-lg transition-colors ${
                  m.id === active ? "bg-ink text-cream" : "text-ink hover:bg-sand"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          {filtersApply && (
            <fieldset className="flex flex-wrap gap-2">
              <legend className="sr-only">Filtrer les plats</legend>
              {[
                { on: veggie, set: setVeggie, label: "Végétarien" },
                { on: glutenFree, set: setGlutenFree, label: "Sans gluten" },
              ].map((f) => (
                <label key={f.label} className="cursor-pointer">
                  <input type="checkbox" checked={f.on} onChange={(e) => f.set(e.target.checked)} className="peer sr-only" />
                  <span className="flex min-h-10 items-center gap-2 rounded-full border border-ink/15 px-4 text-sm font-medium transition-colors peer-checked:border-sea peer-checked:bg-sea peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sea">
                    <span aria-hidden="true">{f.on ? "✓" : "+"}</span>
                    {f.label}
                  </span>
                </label>
              ))}
            </fieldset>
          )}
        </div>

        <div id="panel-carte" role="tabpanel" aria-labelledby={`tab-${section.id}`} className="mt-10">
          <p className="font-display text-xl text-muted italic">{section.intro}</p>
          {filtered.length === 0 ? (
            <p className="mt-8 rounded-2xl bg-sand/70 px-5 py-4 text-muted">
              Aucun plat de cette rubrique ne correspond aux deux filtres. Demandez à l&apos;équipe : la cuisine adapte volontiers.
            </p>
          ) : (
            <ul className="mt-8 grid gap-x-14 gap-y-8 md:grid-cols-2">
              {filtered.map((d) => (
                <li key={d.name} className="flex flex-col gap-1.5">
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-display text-xl font-semibold md:text-[1.35rem]">{d.name}</h3>
                    <span className="leader" aria-hidden="true" />
                    <span className="shrink-0 font-display text-xl font-semibold whitespace-nowrap tabular-nums">{d.price} €</span>
                  </div>
                  <p className="text-[15px] leading-relaxed text-muted">{d.desc}</p>
                  {d.tags && (
                    <ul className="mt-1 flex flex-wrap gap-1.5" aria-label="Particularités">
                      {d.tags.map((t) => (
                        <li key={t} className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${tagStyle[t].cls}`}>
                          <span aria-hidden="true">{tagStyle[t].short}</span>
                          {tagStyle[t].label}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="mt-12 border-t border-ink/10 pt-6 text-sm leading-relaxed text-muted">
          Prix nets, service compris. Allergènes : la liste complète est disponible sur demande, n&apos;hésitez pas à prévenir l&apos;équipe à la réservation.
        </p>
      </div>
    </div>
  );
}
