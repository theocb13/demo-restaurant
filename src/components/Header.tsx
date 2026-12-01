"use client";

import { useEffect, useState } from "react";
import { resto } from "@/lib/data";

const left = [
  { href: "#ardoise", label: "L'ardoise" },
  { href: "#carte", label: "La carte" },
  { href: "#histoire", label: "L'histoire" },
];
const right = [
  { href: "#groupes", label: "Groupes" },
  { href: "#infos", label: "Venir" },
];

// En-tête symétrique : liens de part et d'autre du nom, centré comme une enseigne.
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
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

  const link = "smallcaps relative py-2 text-ecume/85 transition-colors hover:text-laiton";

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-500 ${scrolled || open ? "border-b border-laiton/25 bg-nuit/95 backdrop-blur" : "border-b border-transparent"}`}>
      <div className="mx-auto grid h-18 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 md:h-20 md:px-8">
        <nav aria-label="Navigation principale" className="hidden gap-8 lg:flex">
          {left.map((l) => (
            <a key={l.href} href={l.href} className={link}>{l.label}</a>
          ))}
        </nav>
        <button
          type="button"
          className="smallcaps flex min-h-11 items-center gap-3 justify-self-start text-ecume lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M3 8h18M3 16h18" />}
          </svg>
          <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
        </button>

        <a href="#top" className="flex flex-col items-center text-ecume" aria-label={`${resto.name}, retour en haut de page`}>
          <span className="serif text-3xl italic md:text-[2.4rem]">Le Galet</span>
          <span className="smallcaps -mt-0.5 hidden text-[0.55rem] text-laiton sm:block">Bistrot · Le Mourillon</span>
        </a>

        <div className="flex items-center justify-end gap-8">
          {right.map((l) => (
            <a key={l.href} href={l.href} className={`${link} hidden lg:inline`}>{l.label}</a>
          ))}
          <a href="#reserver" className="smallcaps inline-flex min-h-11 items-center border border-laiton px-4 text-laiton transition-colors hover:bg-laiton hover:text-nuit md:px-5">
            Réserver
          </a>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="fade-up flex h-[calc(100dvh-4.5rem)] flex-col items-center justify-center gap-2 bg-nuit text-center lg:hidden">
          {[...left, ...right, { href: "#reserver", label: "Réserver une table" }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="serif py-2 text-5xl italic hover:text-laiton">
              {l.label}
            </a>
          ))}
          <p className="ornament mt-8 w-40" aria-hidden="true">◆</p>
          <a href={resto.phoneHref} className="smallcaps mt-6 text-laiton">{resto.phone}</a>
        </nav>
      )}
    </header>
  );
}
