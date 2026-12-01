"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { openingHours, resto, type Service } from "@/lib/data";
import { fmtTime, toMin } from "@/lib/format";

type Step = 1 | 2 | 3 | 4;

const subscribe = () => () => {};
const now = typeof window !== "undefined" ? new Date() : null;
const todayKey = now ? new Date(now.getFullYear(), now.getMonth(), now.getDate()) : null;
// La date du jour n'existe que côté navigateur : évite un écart entre serveur et client.
function useToday(): Date | null {
  return useSyncExternalStore(subscribe, () => todayKey, () => null);
}

const dayFmt = new Intl.DateTimeFormat("fr-FR", { weekday: "short" });
const dateFmt = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short" });
const longFmt = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" });

const toTime = (min: number) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

// Disponibilités simulées, stables pour une date donnée : plus la table est grande, plus c'est complet.
function isTaken(date: Date, minutes: number, covers: number) {
  const r = Math.abs((Math.sin(date.getDate() * 31 + date.getMonth() * 7 + minutes) * 10000) % 1);
  return r < 0.18 + covers * 0.05;
}

const MAX_COVERS = 8;
const seatings = ["Peu importe", "En salle", "En terrasse"] as const;
const occasions = ["Aucune", "Anniversaire", "Dîner en amoureux", "Repas d'affaires", "Autre"] as const;

function pad(n: number) {
  return String(n).padStart(2, "0");
}

// Fichier .ics pour ajouter la réservation à son agenda.
function icsHref(date: Date, time: string, covers: number) {
  const [h, m] = time.split(":").map(Number);
  const start = new Date(date);
  start.setHours(h, m, 0, 0);
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
  const stamp = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Le Galet demo//FR",
    "BEGIN:VEVENT",
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:Table pour ${covers} – ${resto.name}`,
    `LOCATION:${resto.address}`,
    "DESCRIPTION:Réservation de démonstration (restaurant fictif).",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
}

const field = "w-full rounded-sm border border-ink/20 bg-white/60 px-4 py-3 text-base font-normal";

export default function TableBooking() {
  const today = useToday();
  const [step, setStep] = useState<Step>(1);
  const [covers, setCovers] = useState<number | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [service, setService] = useState<Service["id"] | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", seating: seatings[0] as string, occasion: occasions[0] as string, notes: "" });

  const days = useMemo(() => {
    if (!today) return [];
    const out: Date[] = [];
    for (let i = 0; out.length < 14 && i < 30; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      if (openingHours.find((o) => o.dow === d.getDay())?.services.length) out.push(d);
    }
    return out;
  }, [today]);

  const services = useMemo(() => {
    if (!date || !covers) return [];
    const list = openingHours.find((o) => o.dow === date.getDay())?.services ?? [];
    const isToday = today && date.getTime() === today.getTime();
    const minNow = isToday ? new Date().getHours() * 60 + new Date().getMinutes() + 30 : 0;
    return list.map((s) => {
      const [open, close] = s.hours.map(toMin);
      const slots: { time: string; taken: boolean }[] = [];
      // Dernière arrivée 45 min avant la fermeture de la cuisine.
      for (let m = open; m <= close - 45; m += 15) {
        if (m < minNow) continue;
        slots.push({ time: toTime(m), taken: isTaken(date, m, covers) });
      }
      return { ...s, slots };
    });
  }, [date, covers, today]);

  const reference = useMemo(() => {
    if (!date || !time || !covers) return "";
    return `GAL-${pad(date.getDate())}${pad(date.getMonth() + 1)}-${time.replace(":", "")}-${covers}`;
  }, [date, time, covers]);

  const reset = () => {
    setStep(1);
    setCovers(null);
    setDate(null);
    setService(null);
    setTime(null);
    setDone(false);
    setForm({ name: "", phone: "", email: "", seating: seatings[0], occasion: occasions[0], notes: "" });
  };

  const labels = ["Couverts", "Date", "Horaire", "Coordonnées"];

  if (done && covers && date && time) {
    return (
      <div className="rounded-sm bg-cream p-8 text-ink md:p-12" role="status" aria-live="polite">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-5 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sea text-white">
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
          </span>
          <h3 className="font-display text-4xl font-medium italic md:text-5xl">À très vite, {form.name.split(" ")[0]} !</h3>
          <p className="text-lg leading-relaxed text-muted">
            Table pour <strong className="text-ink">{covers} {covers > 1 ? "personnes" : "personne"}</strong> le{" "}
            <strong className="text-ink">{longFmt.format(date)}</strong> à <strong className="text-ink">{fmtTime(time)}</strong>
            {form.seating !== seatings[0] && <> ({form.seating.toLowerCase()})</>}. Un SMS de confirmation vous serait envoyé au {form.phone}.
          </p>
          <p className="font-mono text-sm tracking-wider text-muted">Référence {reference}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={icsHref(date, time, covers)}
              download="reservation-le-galet.ics"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-cream hover:bg-sea"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4.5" width="18" height="16" rx="2.5" /><path d="M3 9.5h18M8 2.5v4M16 2.5v4" /></svg>
              Ajouter à mon agenda
            </a>
            <button type="button" onClick={reset} className="min-h-12 rounded-full border border-ink px-6 py-3 font-semibold hover:bg-ink hover:text-cream">
              Nouvelle réservation
            </button>
          </div>
          <p className="rounded-sm bg-sand px-4 py-3 text-sm text-muted">Démonstration : aucune réservation n&apos;a été envoyée.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-sm bg-cream p-5 text-ink md:p-10">
      <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Étapes de la réservation">
        {labels.map((label, i) => {
          const n = (i + 1) as Step;
          const active = n === step;
          const passed = n < step;
          return (
            <li key={label} className="flex flex-col gap-2">
              <span className={`h-1.5 rounded-full ${passed || active ? "bg-sea" : "bg-sand"}`} />
              <span className={`text-xs font-medium md:text-sm ${active ? "text-ink" : "text-muted"}`} aria-current={active ? "step" : undefined}>
                <span className="hidden sm:inline">{n}. </span>
                {label}
              </span>
            </li>
          );
        })}
      </ol>

      {step === 1 && (
        <fieldset>
          <legend className="mb-5 font-display text-3xl font-medium italic md:text-4xl">Combien serez-vous ?</legend>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {Array.from({ length: MAX_COVERS }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={covers === n}
                aria-label={`${n} ${n > 1 ? "personnes" : "personne"}`}
                onClick={() => {
                  setCovers(n);
                  setTime(null);
                  setStep(2);
                }}
                className={`flex min-h-16 flex-col items-center justify-center rounded-sm border font-display text-2xl font-semibold transition-colors hover:border-sea ${
                  covers === n ? "border-sea bg-sea text-white" : "border-ink/10"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <p className="mt-5 text-muted">
            Plus de {MAX_COVERS} personnes ?{" "}
            <a href="#groupes" className="font-semibold text-ink underline underline-offset-4 hover:text-sea">Découvrez nos formules groupes</a>.
          </p>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset>
          <legend className="mb-1 font-display text-3xl font-medium italic md:text-4xl">Quel jour ?</legend>
          <p className="mb-5 text-muted">Table pour {covers} · fermé le lundi, et le dimanche soir</p>
          {days.length === 0 ? (
            <p className="text-muted">Chargement du calendrier…</p>
          ) : (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-7">
              {days.map((d) => {
                const selected = date?.getTime() === d.getTime();
                const isToday = today && d.getTime() === today.getTime();
                return (
                  <button
                    key={d.toISOString()}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setDate(d);
                      setTime(null);
                      setService(null);
                      setStep(3);
                    }}
                    className={`flex min-h-16 flex-col items-center justify-center rounded-sm border px-2 py-3 transition-colors hover:border-sea ${
                      selected ? "border-sea bg-sea text-white" : "border-ink/10"
                    }`}
                  >
                    <span className="text-sm capitalize">{isToday ? "Auj." : dayFmt.format(d).replace(".", "")}</span>
                    <span className="font-semibold">{dateFmt.format(d).replace(".", "")}</span>
                  </button>
                );
              })}
            </div>
          )}
        </fieldset>
      )}

      {step === 3 && date && (
        <fieldset>
          <legend className="mb-1 font-display text-3xl font-medium italic md:text-4xl">À quelle heure ?</legend>
          <p className="mb-6 text-muted first-letter:uppercase">{longFmt.format(date)} · table pour {covers}</p>
          {services.every((s) => s.slots.every((x) => x.taken)) ? (
            <p className="rounded-sm bg-sand/70 px-5 py-4 text-muted">
              Complet ce jour-là pour {covers} {covers! > 1 ? "personnes" : "personne"}. Essayez une autre date, ou appelez-nous au{" "}
              <a href={resto.phoneHref} className="font-semibold text-ink underline">{resto.phone}</a> : il reste parfois une table au comptoir.
            </p>
          ) : (
            <div className="flex flex-col gap-8">
              {services.map((s) => (
                <div key={s.id}>
                  <p className="mb-3 flex items-baseline justify-between gap-4 border-b border-ink/10 pb-2">
                    <span className="font-display text-2xl italic">{s.label}</span>
                    <span className="text-sm text-muted">{fmtTime(s.hours[0])} – {fmtTime(s.hours[1])}</span>
                  </p>
                  {s.slots.length === 0 ? (
                    <p className="text-sm text-muted">Ce service est passé.</p>
                  ) : (
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-8">
                      {s.slots.map((x) => (
                        <button
                          key={x.time}
                          type="button"
                          disabled={x.taken}
                          aria-pressed={time === x.time}
                          aria-label={x.taken ? `${x.time}, complet` : x.time}
                          onClick={() => {
                            setTime(x.time);
                            setService(s.id);
                            setStep(4);
                          }}
                          className={`min-h-12 rounded-sm border px-2 py-3 font-medium tabular-nums transition-colors ${
                            x.taken
                              ? "cursor-not-allowed border-transparent bg-sand/60 text-muted line-through"
                              : time === x.time
                                ? "border-sea bg-sea text-white"
                                : "border-ink/10 hover:border-sea"
                          }`}
                        >
                          {x.time}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </fieldset>
      )}

      {step === 4 && covers && date && time && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
          className="grid gap-8 lg:grid-cols-[1fr_340px]"
        >
          <fieldset className="flex flex-col gap-5">
            <legend className="mb-1 font-display text-3xl font-medium italic md:text-4xl">Vos coordonnées</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-medium">
                Prénom et nom
                <input required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">
                Téléphone
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  pattern="[0-9\s+.\-]{10,}"
                  title="Un numéro de téléphone valide, par exemple 06 12 34 56 78"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={field}
                />
              </label>
            </div>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Email <span className="font-normal text-muted">(facultatif, pour recevoir un rappel)</span>
              <input type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} />
            </label>
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-sm font-medium">Placement souhaité</legend>
              <div className="flex flex-wrap gap-2">
                {seatings.map((s) => (
                  <label key={s} className="cursor-pointer">
                    <input type="radio" name="seating" value={s} checked={form.seating === s} onChange={() => setForm({ ...form, seating: s })} className="peer sr-only" />
                    <span className="block rounded-full border border-ink/15 px-4 py-2.5 text-[15px] transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sea hover:border-ink/40">
                      {s}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Une occasion particulière ?
              <select value={form.occasion} onChange={(e) => setForm({ ...form, occasion: e.target.value })} className={field}>
                {occasions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Allergies ou demandes <span className="font-normal text-muted">(facultatif)</span>
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Ex. : allergie aux fruits à coque, chaise haute pour bébé…"
                className={field}
              />
            </label>
            <p className="text-xs leading-relaxed text-muted">Vos coordonnées servent uniquement à gérer votre réservation. Démonstration : rien n&apos;est envoyé.</p>
          </fieldset>

          <aside className="flex flex-col gap-4 self-start rounded-sm border border-ink/10 bg-sand/50 p-6 lg:sticky lg:top-24" aria-label="Récapitulatif">
            <p className="smallcaps text-sea">Votre table</p>
            <dl className="flex flex-col gap-3 text-[15px]">
              <div className="flex justify-between gap-4"><dt className="text-muted">Couverts</dt><dd className="font-medium">{covers}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Date</dt><dd className="text-right font-medium first-letter:uppercase">{longFmt.format(date)}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Service</dt><dd className="font-medium">{service === "midi" ? "Midi" : "Soir"}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Arrivée</dt><dd className="font-medium tabular-nums">{time}</dd></div>
            </dl>
            <p className="border-t border-ink/10 pt-4 text-xs leading-relaxed text-muted">
              Table gardée 15 minutes. Annulation gratuite jusqu&apos;à 2 h avant, par SMS ou téléphone.
            </p>
            <button type="submit" className="mt-1 min-h-12 rounded-full bg-sea px-6 py-3 font-semibold text-white hover:bg-sea-dark">
              Confirmer la réservation
            </button>
          </aside>
        </form>
      )}

      {step > 1 && (
        <button
          type="button"
          onClick={() => setStep((s) => (s - 1) as Step)}
          className="mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-muted hover:text-ink"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          Étape précédente
        </button>
      )}
    </div>
  );
}
