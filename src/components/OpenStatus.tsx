"use client";

import { openingHours } from "@/lib/data";
import { fmtTime, toMin } from "@/lib/format";
import { useParisNow } from "@/lib/time";

const dayNames = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

// Prochain service à venir (aujourd'hui plus tard, ou un jour suivant).
function nextService(dow: number, minutes: number) {
  for (let i = 0; i < 8; i++) {
    const d = (dow + i) % 7;
    const services = openingHours.find((o) => o.dow === d)?.services ?? [];
    for (const s of services) {
      if (i === 0 && minutes >= toMin(s.hours[0])) continue;
      const when = i === 0 ? "ce" : i === 1 ? "demain" : dayNames[d];
      const label = s.id === "midi" ? "midi" : "soir";
      return i === 0 ? `${when} ${label} à ${fmtTime(s.hours[0])}` : `${when} ${label}, ${fmtTime(s.hours[0])}`;
    }
  }
  return null;
}

export default function OpenStatus({ tone = "light" }: { tone?: "light" | "dark" }) {
  const now = useParisNow();
  const base = tone === "dark" ? "bg-cream/95 text-ink" : "bg-white text-ink border border-ink/10";

  if (!now) {
    return <span className={`inline-flex min-h-9 w-fit items-center rounded-full px-4 py-2 text-sm font-semibold ${base}`}>Service midi et soir</span>;
  }

  const services = openingHours.find((o) => o.dow === now.dow)?.services ?? [];
  const current = services.find((s) => now.minutes >= toMin(s.hours[0]) && now.minutes < toMin(s.hours[1]));
  const lastOrders = current && toMin(current.hours[1]) - now.minutes <= 45;

  return (
    <span role="status" className={`inline-flex min-h-9 w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${base}`}>
      <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${current ? (lastOrders ? "bg-amber-500" : "bg-green-600") : "bg-red-600"}`} />
      {current
        ? lastOrders
          ? `Dernières commandes · cuisine jusqu'à ${fmtTime(current.hours[1])}`
          : `En service · cuisine ouverte jusqu'à ${fmtTime(current.hours[1])}`
        : `Fermé · prochain service ${nextService(now.dow, now.minutes)}`}
    </span>
  );
}
