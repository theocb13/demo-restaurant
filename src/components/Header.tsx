"use client";

import { useEffect, useState } from "react";
import { resto } from "@/lib/data";

const links = [
  { href: "#carte", label: "La carte" },
  { href: "#cuisine", label: "La cuisine" },
  { href: "#avis", label: "Avis" },
  { href: "#groupes", label: "Groupes" },
  { href: "#infos", label: "Accès & horaires" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,color] duration-300 ${
        solid ? "bg-cream/95 text-ink shadow-[0_1px_0_rgb(23_32_30/0.08)] backdrop-blur" : "bg-transparent text-cream"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`flex h-10 w-10 items-center justify-center rounded-full border font-display text-lg italic transition-colors ${
              solid ? "border-ink/20" : "border-cream/40"
            }`}
          >
            G
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-semibold tracking-tight md:text-2xl">{resto.name}</span>
            <span className={`mt-1 text-[11px] tracking-[0.2em] uppercase ${solid ? "text-muted" : "text-cream/80"}`}>
              Bistrot · {resto.district}
            </span>
          </span>
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 text-[15px] font-medium lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
          <a href="#reserver" className={`rounded-full px-5 py-3 transition-colors ${solid ? "bg-ink text-cream hover:bg-sea" : "bg-cream text-ink hover:bg-sand"}`}>
            Réserver une table
          </a>
        </nav>

        <button
          type="button"
          className={`flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${solid ? "border-ink/15" : "border-cream/40"}`}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="h-[calc(100dvh-4.5rem)] overflow-y-auto bg-cream px-5 pt-4 pb-10 lg:hidden">
          <ul className="flex flex-col border-t border-ink/10">
            {links.map((l, i) => (
              <li key={l.href} className="rise border-b border-ink/10" style={{ animationDelay: `${i * 50}ms` }}>
                <a href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-5 font-display text-3xl">
                  {l.label}
                  <span aria-hidden="true" className="text-xl text-sea">→</span>
                </a>
              </li>
            ))}
          </ul>
          <a href="#reserver" onClick={() => setOpen(false)} className="mt-8 block rounded-full bg-sea px-5 py-4 text-center text-lg font-semibold text-white">
            Réserver une table
          </a>
          <div className="mt-8 flex flex-col gap-1 text-muted">
            <a href={resto.phoneHref} className="text-lg font-semibold text-ink">{resto.phone}</a>
            <span>{resto.address}</span>
          </div>
        </nav>
      )}
    </header>
  );
}
