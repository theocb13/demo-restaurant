import type { Metadata } from "next";
import Link from "next/link";
import { resto } from "@/lib/data";

export const metadata: Metadata = {
  title: `Mentions légales — ${resto.name} (démo)`,
  description: "Mentions légales du site de démonstration Le Galet, restaurant fictif.",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegales() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-28">
      <Link href="/" className="text-sm font-semibold text-sea hover:underline">← Retour au site</Link>
      <h1 className="mt-6 font-display text-4xl font-medium tracking-tight md:text-6xl">Mentions légales</h1>
      <div className="mt-10 flex flex-col gap-8 text-lg leading-relaxed text-muted">
        <section>
          <h2 className="mb-2 font-display text-2xl font-medium text-ink">Site de démonstration</h2>
          <p>
            Ce site présente un restaurant <strong className="text-ink">fictif</strong>. Il a été conçu et développé par Théo, développeur web freelance, pour illustrer son travail. Le nom, l&apos;adresse, le téléphone, le chef, la carte, les prix et les avis sont inventés. Aucune réservation n&apos;est enregistrée et aucune donnée saisie n&apos;est envoyée.
          </p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-2xl font-medium text-ink">Hébergement</h2>
          <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-2xl font-medium text-ink">Photographies</h2>
          <p>Photos issues d&apos;Unsplash, utilisées selon la licence Unsplash. Les crédits figurent en bas de la page d&apos;accueil.</p>
        </section>
        <section>
          <h2 className="mb-2 font-display text-2xl font-medium text-ink">Données personnelles</h2>
          <p>Ce site ne dépose aucun cookie de suivi et ne collecte aucune donnée personnelle.</p>
        </section>
      </div>
    </main>
  );
}
