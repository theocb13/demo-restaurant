import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import MenuCard from "@/components/MenuCard";
import TableBooking from "@/components/TableBooking";
import OpenStatus from "@/components/OpenStatus";
import AccessMap from "@/components/AccessMap";
import { lunchMenu, openingHours, photos, resto, reviews, signatures } from "@/lib/data";
import { fmtTime } from "@/lib/format";

const keywords = ["Poisson de la criée", "Légumes du marché", "Tout fait maison", "Vins du Var", "Terrasse ombragée", "Cuisine au feu"];

const stats = [
  { value: `${resto.founded}`, label: "Ouverture du bistrot" },
  { value: `${resto.covers}`, label: "Couverts, salle et terrasse" },
  { value: "100 %", label: "Fait maison, du pain au dessert" },
  { value: "300 m", label: "De la plage du Mourillon" },
];

const sourcing = [
  { title: "La pêche", text: "Achetée chaque matin aux pêcheurs du port. Ce qui n'est pas arrivé n'est pas à la carte." },
  { title: "Le marché", text: "Légumes et herbes de maraîchers varois, à moins de 50 km du bistrot." },
  { title: "La cave", text: "Une trentaine de références, presque toutes de domaines du Var et de Provence." },
];

const gallery = [
  { ...photos.plantes, cls: "col-span-2 row-span-2" },
  { ...photos.pates, cls: "" },
  { ...photos.table, cls: "" },
  { ...photos.verres, cls: "" },
  { ...photos.cuisine, cls: "" },
];

const faq = [
  { q: "Peut-on venir sans réserver ?", a: "Oui, dans la limite des places disponibles. Le midi en semaine, il y a souvent une table. Le week-end et le soir en été, mieux vaut réserver." },
  { q: "Vous adaptez les plats aux allergies ?", a: "Bien sûr. Tout est préparé sur place, ce qui nous permet d'adapter la plupart des plats. Précisez-le à la réservation et rappelez-le en arrivant." },
  { q: "Les enfants sont-ils les bienvenus ?", a: "Avec plaisir. Nous avons des chaises hautes et un menu enfant à 12 € (poisson ou pâtes, dessert et boisson)." },
  { q: "Les chiens sont-ils acceptés ?", a: "Oui, en terrasse. Une gamelle d'eau fraîche les attend." },
  { q: "Où se garer ?", a: "Le parking du Mourillon est à 3 minutes à pied. Le bus s'arrête à 100 m du bistrot." },
  { q: "Quels moyens de paiement acceptez-vous ?", a: "Carte bancaire, espèces et titres-restaurant (le midi en semaine). Les chèques ne sont pas acceptés." },
];

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: `${resto.name} (démo)`,
  description: "Site de démonstration d'un restaurant fictif, réalisé par Théo, développeur web freelance.",
  url: resto.url,
  image: `${photos.salle.src}?w=1200&q=70&auto=format`,
  telephone: "+33123456789",
  servesCuisine: ["Méditerranéenne", "Poisson", "Fait maison"],
  priceRange: "€€",
  acceptsReservations: true,
  hasMenu: `${resto.url}/#carte`,
  address: {
    "@type": "PostalAddress",
    streetAddress: resto.street,
    postalCode: resto.postalCode,
    addressLocality: resto.city,
    addressCountry: "FR",
  },
  openingHoursSpecification: openingHours.flatMap((o) =>
    o.services.map((s) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${days[o.dow]}`,
      opens: s.hours[0],
      closes: s.hours[1],
    })),
  ),
};

function Stars({ className = "text-saffron" }: { className?: string }) {
  return (
    <span role="img" className={`flex gap-0.5 ${className}`} aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
        </svg>
      ))}
    </span>
  );
}

const serviceText = (dow: number) => {
  const s = openingHours.find((o) => o.dow === dow)!.services;
  if (!s.length) return "Fermé";
  return s.map((x) => `${fmtTime(x.hours[0])} – ${fmtTime(x.hours[1])}`).join(" · ");
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <Header />

      <main id="top">
        {/* Héros */}
        <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-cream">
          <Image src={photos.salle.src} alt="" fill loading="eager" fetchPriority="low" sizes="100vw" quality={55} className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/30" aria-hidden="true" />
          <div className="mx-auto w-full max-w-7xl px-5 pt-28 pb-12 md:px-8 md:pt-36 md:pb-14">
            <div className="flex max-w-4xl flex-col gap-7">
              <div>
                <OpenStatus tone="dark" />
              </div>
              <h1 className="font-display text-[2.9rem] leading-[1.02] font-medium tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                La mer dans l&apos;assiette, <em className="text-saffron">le marché</em> sur l&apos;ardoise.
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-cream/90 md:text-xl">
                Un bistrot de quartier au Mourillon, à deux pas de la plage. Poisson du port, légumes du Var, vins de Bandol et une terrasse à l&apos;ombre des platanes.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#reserver" className="group inline-flex items-center gap-2 rounded-full bg-saffron px-7 py-4 font-semibold text-ink transition-colors hover:bg-cream">
                  Réserver une table
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </a>
                <a href="#carte" className="rounded-full border border-cream/40 px-7 py-4 font-semibold backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink">
                  Voir la carte
                </a>
              </div>
            </div>
            <dl className="mt-14 hidden grid-cols-4 gap-6 border-t border-cream/20 pt-6 text-sm md:grid">
              <div><dt className="text-cream/70">Cuisine</dt><dd className="mt-1 font-semibold">Méditerranéenne, fait maison</dd></div>
              <div><dt className="text-cream/70">Formule du midi</dt><dd className="mt-1 font-semibold">Dès {lunchMenu.options[0].price} €, du mardi au vendredi</dd></div>
              <div><dt className="text-cream/70">Adresse</dt><dd className="mt-1 font-semibold">{resto.district}, {resto.city}</dd></div>
              <div><dt className="text-cream/70">Téléphone</dt><dd className="mt-1 font-semibold"><a href={resto.phoneHref} className="hover:underline">{resto.phone}</a></dd></div>
            </dl>
          </div>
        </section>

        {/* Bandeau défilant */}
        <div className="overflow-hidden border-b border-ink/10 bg-cream py-5" aria-hidden="true">
          <div className="marquee flex w-max gap-10 font-display text-2xl italic md:text-3xl">
            {[...keywords, ...keywords].map((k, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap">
                {k}
                <span className="text-base text-sea not-italic">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Le lieu */}
        <section id="lieu" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="reveal flex flex-col gap-6">
              <p className="eyebrow text-sea">Le bistrot</p>
              <h2 className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">
                Une carte courte, <em className="text-sea">qui change avec la mer.</em>
              </h2>
              <p className="text-lg leading-relaxed text-muted">
                Depuis {resto.founded}, {resto.name} cuisine ce que le port et le marché offrent le matin même. Quatre entrées, quatre plats, quatre desserts : c&apos;est ce qui nous permet de tout faire maison, jusqu&apos;au pain.
              </p>
              <p className="text-lg leading-relaxed text-muted">
                Le midi, l&apos;ardoise attire les habitués du quartier. Le soir, la terrasse s&apos;allume et l&apos;on prend le temps d&apos;un verre de Bandol face aux platanes.
              </p>
              <a href="#cuisine" className="mt-2 inline-flex items-center gap-2 self-start border-b border-ink pb-1 font-semibold hover:text-sea">
                Découvrir la cuisine <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="reveal relative pb-16 lg:pb-0">
              <div className="relative ml-auto aspect-[4/5] w-[78%] overflow-hidden rounded-[2rem] bg-sand">
                <Image src={photos.terrasse.src} alt={photos.terrasse.alt} fill sizes="(min-width: 1024px) 38vw, 78vw" className="object-cover" />
              </div>
              <div className="absolute bottom-0 left-0 aspect-square w-[46%] overflow-hidden rounded-[1.5rem] border-[6px] border-cream bg-sand shadow-xl lg:-bottom-10">
                <Image src={photos.service.src} alt={photos.service.alt} fill sizes="(min-width: 1024px) 22vw, 46vw" className="object-cover" />
              </div>
            </div>
          </div>

          <dl className="mt-24 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-ink/10 pt-12 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="reveal flex flex-col-reverse justify-end">
                <dt className="mt-2 text-muted">{s.label}</dt>
                <dd className="font-display text-4xl font-medium md:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Signatures */}
        <section aria-labelledby="signatures-titre" className="bg-ink text-cream">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
            <div className="reveal mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="flex max-w-2xl flex-col gap-4">
                <p className="eyebrow text-saffron">Nos signatures</p>
                <h2 id="signatures-titre" className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">Les assiettes qu&apos;on vient chercher.</h2>
              </div>
              <a href="#carte" className="inline-flex items-center gap-2 self-start border-b border-cream/50 pb-1 font-semibold hover:border-saffron hover:text-saffron md:self-auto">
                Toute la carte <span aria-hidden="true">→</span>
              </a>
            </div>
            <ul className="grid gap-10 md:grid-cols-3 md:gap-6">
              {signatures.map((s, i) => {
                const p = photos[s.photo];
                return (
                  <li key={s.name} className={`reveal group ${i === 1 ? "md:mt-16" : ""}`}>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-cream/10">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                      <span className="absolute top-4 right-4 rounded-full bg-cream px-4 py-2 font-display text-lg font-semibold text-ink">{s.price} €</span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-medium md:text-3xl">{s.name}</h3>
                    <p className="mt-2 leading-relaxed text-cream/75">{s.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* La carte */}
        <section id="carte" className="bg-sand/70">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
            <div className="reveal mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="flex max-w-2xl flex-col gap-4">
                <p className="eyebrow text-sea">La carte</p>
                <h2 className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">Courte, fraîche, de saison.</h2>
              </div>
              <p className="max-w-sm text-lg text-muted">Filtrez les plats végétariens ou sans gluten. La carte change au fil de la pêche et des saisons.</p>
            </div>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
              <MenuCard />
              <aside className="flex flex-col gap-6 self-start rounded-[2rem] bg-ink p-8 text-cream lg:sticky lg:top-24" aria-labelledby="formule-titre">
                <p className="eyebrow text-saffron">{lunchMenu.days}</p>
                <h3 id="formule-titre" className="font-display text-3xl font-medium">{lunchMenu.title}</h3>
                <ul className="flex flex-col gap-4">
                  {lunchMenu.options.map((o) => (
                    <li key={o.label} className="flex items-baseline gap-3">
                      <span className="text-cream/90">{o.label}</span>
                      <span className="leader" aria-hidden="true" />
                      <span className="shrink-0 font-display text-2xl font-semibold whitespace-nowrap">{o.price} €</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-cream/75">{lunchMenu.note}</p>
                <a href="#reserver" className="rounded-full bg-saffron px-6 py-3.5 text-center font-semibold text-ink transition-colors hover:bg-cream">
                  Réserver pour le midi
                </a>
              </aside>
            </div>
          </div>
        </section>

        {/* La cuisine */}
        <section id="cuisine" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div className="reveal relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand">
              <Image src={photos.dressage.src} alt={photos.dressage.alt} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
            </div>
            <div className="reveal flex flex-col gap-8">
              <p className="eyebrow text-sea">La cuisine</p>
              <blockquote className="font-display text-3xl leading-snug font-medium md:text-[2.6rem]">
                « Je ne décide de la carte qu&apos;après être passé au port. Si la daurade est belle, elle est à l&apos;ardoise. Sinon, on fait autre chose. »
              </blockquote>
              <p className="text-muted">
                <strong className="text-ink">Antoine</strong>, chef et fondateur (personnage fictif)
              </p>
              <ul className="grid gap-6 border-t border-ink/10 pt-8 sm:grid-cols-3">
                {sourcing.map((s) => (
                  <li key={s.title} className="flex flex-col gap-2">
                    <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                    <p className="text-[15px] leading-relaxed text-muted">{s.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Avis */}
        <section id="avis" className="bg-sea text-cream">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
            <div className="reveal mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div className="flex max-w-2xl flex-col gap-4">
                <p className="eyebrow text-saffron">Ils en parlent</p>
                <h2 className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">Ce que nos clients retiennent.</h2>
              </div>
              <div className="flex items-center gap-4">
                <p className="font-display text-6xl font-medium">4,8</p>
                <div className="flex flex-col gap-1">
                  <Stars />
                  <p className="text-sm text-cream/80">Note moyenne fictive, pour la démo</p>
                </div>
              </div>
            </div>
            <ul className="grid gap-6 md:grid-cols-3">
              {reviews.map((r) => (
                <li key={r.name} className="reveal flex flex-col gap-6 rounded-[2rem] border border-cream/20 bg-cream/[0.06] p-8">
                  <Stars />
                  <blockquote className="font-display text-xl leading-relaxed md:text-[1.35rem]">« {r.text} »</blockquote>
                  <p className="mt-auto flex items-center gap-3 border-t border-cream/20 pt-5">
                    <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-saffron font-semibold text-ink">{r.name[0]}</span>
                    <span>
                      <span className="block font-semibold">{r.name}</span>
                      <span className="text-sm text-cream/80">{r.occasion}</span>
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Réservation */}
        <section id="reserver" className="bg-sand/70">
          <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
            <div className="reveal mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="flex max-w-2xl flex-col gap-4">
                <p className="eyebrow text-sea">Réservation</p>
                <h2 className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">Votre table en 4 clics.</h2>
              </div>
              <p className="max-w-sm text-lg text-muted">
                Confirmation immédiate, disponibilités en temps réel. Une question ? <a href={resto.phoneHref} className="font-semibold text-ink underline underline-offset-4">{resto.phone}</a>
              </p>
            </div>
            <TableBooking />
          </div>
        </section>

        {/* Groupes */}
        <section id="groupes" className="relative isolate overflow-hidden bg-ink text-cream">
          <Image src={photos.rustique.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-30" />
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-2 lg:items-center">
            <div className="reveal flex flex-col gap-6">
              <p className="eyebrow text-saffron">Groupes & privatisation</p>
              <h2 className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">Anniversaires, équipes, grandes tablées.</h2>
              <p className="text-lg leading-relaxed text-cream/85">
                Dès 9 personnes, nous composons un menu avec vous. Le bistrot se privatise entièrement jusqu&apos;à {resto.covers} convives, terrasse comprise.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={`mailto:${resto.email}?subject=${encodeURIComponent("Demande groupe ou privatisation")}`} className="rounded-full bg-saffron px-7 py-4 font-semibold text-ink transition-colors hover:bg-cream">
                  Demander un devis
                </a>
                <a href={resto.phoneHref} className="rounded-full border border-cream/40 px-7 py-4 font-semibold hover:bg-cream hover:text-ink">{resto.phone}</a>
              </div>
            </div>
            <ul className="reveal grid gap-4 sm:grid-cols-2">
              {[
                { t: "Menu partage", p: "39 €", d: "Assortiment d'entrées au centre, plat au choix, dessert." },
                { t: "Menu du large", p: "52 €", d: "Apéritif, entrée, poisson entier en plat, dessert, vins compris." },
                { t: "Privatisation", p: "Sur devis", d: "Le bistrot rien que pour vous, en semaine ou le dimanche soir." },
                { t: "Sur mesure", p: "Sur devis", d: "Végétarien, sans gluten, gâteau d'anniversaire : on s'adapte." },
              ].map((f) => (
                <li key={f.t} className="flex flex-col gap-2 rounded-3xl border border-cream/20 bg-ink/50 p-6 backdrop-blur-sm">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-xl font-semibold">{f.t}</span>
                    <span className="font-semibold text-saffron">{f.p}</span>
                  </span>
                  <span className="text-[15px] leading-relaxed text-cream/80">{f.d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Galerie */}
        <section aria-labelledby="galerie-titre" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="reveal mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 id="galerie-titre" className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">Bienvenue au Galet.</h2>
            <p className="text-muted">Une salle chaleureuse, une terrasse ombragée, une cuisine ouverte.</p>
          </div>
          <ul className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[240px] md:grid-cols-4 md:gap-4">
            {gallery.map((g) => (
              <li key={g.src} className={`reveal relative overflow-hidden rounded-3xl bg-sand ${g.cls}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-105" />
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-titre" className="border-t border-ink/10 bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-[1fr_1.6fr]">
            <div className="reveal flex flex-col gap-4">
              <p className="eyebrow text-sea">Bon à savoir</p>
              <h2 id="faq-titre" className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-5xl">Vos questions, nos réponses.</h2>
            </div>
            <div className="divide-y divide-ink/10 border-y border-ink/10">
              {faq.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-6 py-5 text-lg font-semibold">
                    {f.q}
                    <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/15 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-6 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Infos pratiques */}
        <section id="infos" className="border-t border-ink/10">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
            <div className="reveal flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <p className="eyebrow text-sea">Accès & horaires</p>
                <h2 className="font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-6xl">Venir au bistrot.</h2>
              </div>
              <AccessMap label={resto.address} landmarks={[resto.name, "Plage du Mourillon"]} />
              <ul className="grid gap-4 text-[15px] text-muted sm:grid-cols-3">
                <li><strong className="block text-ink">En voiture</strong>Parking du Mourillon à 3 min à pied.</li>
                <li><strong className="block text-ink">En bus</strong>Arrêt « Mourillon » à 100 m.</li>
                <li><strong className="block text-ink">Accessibilité</strong>Salle et terrasse de plain-pied.</li>
              </ul>
            </div>
            <div className="reveal flex flex-col gap-6 lg:pt-28">
              <OpenStatus />
              <div className="rounded-[2rem] bg-white p-6 md:p-8">
                <h3 className="mb-4 font-display text-3xl font-medium">Horaires</h3>
                <table className="w-full text-[15px]">
                  <caption className="sr-only">Horaires des services</caption>
                  <tbody className="divide-y divide-ink/10">
                    {openingHours.map((o) => (
                      <tr key={o.day}>
                        <th scope="row" className="py-3 text-left font-medium">{o.day}</th>
                        <td className={`py-3 text-right tabular-nums ${o.services.length ? "" : "text-muted"}`}>{serviceText(o.dow)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <address className="flex flex-col gap-1 text-lg not-italic">
                <span>{resto.address}</span>
                <a href={resto.phoneHref} className="font-semibold hover:text-sea">{resto.phone}</a>
                <a href={`mailto:${resto.email}`} className="hover:text-sea">{resto.email}</a>
              </address>
            </div>
          </div>
        </section>

        {/* Appel final */}
        <section className="bg-saffron text-ink">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-center md:px-8">
            <div className="flex max-w-2xl flex-col gap-3">
              <h2 className="font-display text-4xl leading-tight font-medium md:text-5xl">Une table vous attend.</h2>
              <p className="text-lg text-ink/80">Offrez un repas au Galet : bons cadeaux disponibles au bistrot, de 30 à 150 €.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#reserver" className="rounded-full bg-ink px-7 py-4 font-semibold text-cream transition-colors hover:bg-sea">Réserver maintenant</a>
              <a href={resto.phoneHref} className="rounded-full border border-ink/40 px-7 py-4 font-semibold hover:bg-ink/10">{resto.phone}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink pb-20 text-cream md:pb-0">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 pb-10 md:grid-cols-2 md:px-8 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <p className="font-display text-3xl font-medium">{resto.name}</p>
            <p className="max-w-xs text-cream/75">Bistrot méditerranéen au {resto.district}, à {resto.city}. Poisson du port, légumes du marché, tout fait maison.</p>
            <div role="group" className="flex gap-3" aria-label="Réseaux sociaux (démo)">
              {[
                { n: "Instagram", d: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01" },
                { n: "Facebook", d: "M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6.5v3.5H9V21h3.5v-8.5h2.7l.5-3.5h-3.2V6.8c0-.5.4-.8.8-.8H15Z" },
              ].map((s) => (
                <span key={s.n} title={`${s.n} (démo)`} className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream/80">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={s.d} /></svg>
                  <span className="sr-only">{s.n} (démo)</span>
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-cream/70 uppercase">Le bistrot</p>
            <ul className="flex flex-col gap-2.5">
              <li><a href="#carte" className="hover:text-saffron">La carte</a></li>
              <li><a href="#cuisine" className="hover:text-saffron">La cuisine</a></li>
              <li><a href="#groupes" className="hover:text-saffron">Groupes</a></li>
              <li><a href="#reserver" className="hover:text-saffron">Réserver</a></li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-cream/70 uppercase">Services</p>
            <ul className="flex flex-col gap-2.5 text-cream/85">
              <li>Mar – sam : midi et soir</li>
              <li>Dimanche : midi</li>
              <li className="text-cream/70">Lundi : fermé</li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-cream/70 uppercase">Contact</p>
            <address className="flex flex-col gap-2.5 text-cream/85 not-italic">
              <span>{resto.address}</span>
              <a href={resto.phoneHref} className="hover:text-saffron">{resto.phone}</a>
              <a href={`mailto:${resto.email}`} className="hover:text-saffron">{resto.email}</a>
            </address>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col gap-4 border-t border-cream/15 py-8 text-sm text-cream/75 md:flex-row md:items-center md:justify-between">
            <p>
              <strong className="font-semibold text-cream">Site de démonstration réalisé par Théo</strong>, développeur web freelance. {resto.name} est une entreprise fictive : adresse, téléphone, chef et avis sont inventés.
            </p>
            <Link href="/mentions-legales" className="shrink-0 underline underline-offset-4 hover:text-cream">Mentions légales</Link>
          </div>
          <p className="pb-10 text-xs leading-relaxed text-cream/70">
            Photos : Unsplash —{" "}
            {Object.values(photos).map((p, i, arr) => (
              <span key={p.page}>
                <a href={p.page} className="underline underline-offset-2 hover:text-cream">{p.credit}</a>
                {i < arr.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </footer>

      {/* Barre d'action mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-ink/10 bg-cream/95 p-3 backdrop-blur md:hidden">
        <a href={resto.phoneHref} className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-ink/20 font-semibold">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" /></svg>
          Appeler
        </a>
        <a href="#reserver" className="flex min-h-12 flex-[1.4] items-center justify-center rounded-full bg-sea font-semibold text-white">Réserver une table</a>
      </div>

      {/* Badge démo */}
      <p className="fixed bottom-20 left-4 z-30 rounded-full bg-ink/90 px-3.5 py-2 text-xs font-medium text-cream shadow-lg backdrop-blur md:bottom-4">
        Démo · site réalisé par <strong>Théo</strong>
      </p>
    </>
  );
}
