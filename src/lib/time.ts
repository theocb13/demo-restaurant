import { useSyncExternalStore } from "react";

// Heure de Paris, quel que soit le fuseau du visiteur.
export function parisNow(): { dow: number; minutes: number; isoDate: string } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Paris",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const dows = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return {
    dow: dows.indexOf(get("weekday")),
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
    isoDate: `${get("year")}-${get("month")}-${get("day")}`,
  };
}

// Valeur recalculée chaque minute côté navigateur ; null pendant le rendu serveur.
let cache: { key: string; value: ReturnType<typeof parisNow> } | null = null;
function snapshot() {
  const key = String(Math.floor(Date.now() / 60000));
  if (!cache || cache.key !== key) cache = { key, value: parisNow() };
  return cache.value;
}
function subscribe(cb: () => void) {
  const id = setInterval(cb, 30000);
  return () => clearInterval(id);
}
export function useParisNow() {
  return useSyncExternalStore(subscribe, snapshot, () => null);
}
