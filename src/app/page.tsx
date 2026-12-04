import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import MenuCard from "@/components/MenuCard";
import TableBooking from "@/components/TableBooking";
import OpenStatus from "@/components/OpenStatus";
import AccessMap from "@/components/AccessMap";
import Ardoise from "@/components/Ardoise";
import Story from "@/components/Story";
import { openingHours, photos, resto, reviews, signatures } from "@/lib/data";
import { fmtTime } from "@/lib/format";

const roman = ["I", "II", "III"];

const sourcing = [
  { title: "La pêche", text: "Achetée chaque matin aux pêcheurs du port. Ce qui n'est pas arrivé n'est pas à la carte." },
  { title: "Le marché", text: "Légumes et herbes de maraîchers varois, à moins de 50 km du bistrot." },
  { title: "La cave", text: "Une trentaine de références, presque toutes de domaines du Var et de Provence." },
];

const keyInfo = [
  { href: "#reserver", label: "Réserver", sub: "une table" },
  { href: "#carte", label: "La carte", sub: "& l'ardoise" },
  { href: resto.phoneHref, label: "Appeler", sub: resto.phone },
  { href: "#infos", label: "Venir", sub: "Le Mourillon" },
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

const serviceText = (dow: number) => {
  const s = openingHours.find((o) => o.dow === dow)!.services;
  if (!s.length) return "Fermé";
  return s.map((x) => `${fmtTime(x.hours[0])} – ${fmtTime(x.hours[1])}`).join(" · ");
};

function Heading({ kicker, children, id }: { kicker: string; children: React.ReactNode; id?: string }) {
  return (
    <div className="reveal mx-auto mb-14 flex max-w-3xl flex-col items-center gap-5 text-center md:mb-20">
      <p className="smallcaps text-laiton">{kicker}</p>
      <h2 id={id} className="serif text-5xl md:text-7xl">{children}</h2>
      <p className="ornament w-48" aria-hidden="true">◆</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <Header />

      <main id="top">
        {/* Héros cinématographique */}
        <section className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pt-24 pb-10 text-center">
          <div className="kenburns absolute inset-0 -z-20">
            <Image src={photos.salle.src} alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(12_26_29/0.55),rgb(12_26_29/0.92)_75%)]" aria-hidden="true" />

          <p className="smallcaps fade-up text-laiton">Bistrot méditerranéen · {resto.district}, {resto.city}</p>
          <h1 className="serif fade-up mt-6 text-[clamp(3.8rem,13vw,10rem)]" style={{ animationDelay: "120ms" }}>
            La mer,
            <br />
            <em className="text-laiton">le soir venu.</em>
          </h1>
          <p className="fade-up mt-6 max-w-xl text-lg leading-relaxed text-ecume/85 md:text-xl" style={{ animationDelay: "240ms" }}>
            Poisson de la criée, légumes du marché, vins du Var. Une cuisine de port, sans chichis, à 300 m de la plage.
          </p>
          <div className="fade-up mt-6" style={{ animationDelay: "320ms" }}>
            <OpenStatus tone="dark" />
          </div>

          <nav aria-label="Accès rapide" className="fade-up mt-12 grid w-full max-w-3xl grid-cols-2 border border-laiton/40 bg-nuit/40 backdrop-blur-sm md:grid-cols-4" style={{ animationDelay: "420ms" }}>
            {keyInfo.map((k, i) => (
              <a
                key={k.label}
                href={k.href}
                className={`group flex min-h-24 flex-col items-center justify-center gap-1 border-laiton/40 px-3 py-4 transition-colors hover:bg-laiton hover:text-nuit ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
              >
                <span className="serif text-3xl italic">{k.label}</span>
                <span className="smallcaps text-[0.6rem] text-ecume/60 group-hover:text-nuit/70">{k.sub}</span>
              </a>
            ))}
          </nav>
        </section>

        {/* L'ardoise */}
        <section id="ardoise" className="px-5 py-24 md:py-36">
          <Heading kicker="Écrite chaque matin">Ce matin, à la criée…</Heading>
          <Ardoise />
        </section>

        {/* Signatures */}
        <section aria-labelledby="signatures-titre" className="border-y border-laiton/15 bg-ardoise px-5 py-24 md:py-36">
          <Heading id="signatures-titre" kicker="Toute l'année à la carte">Trois assiettes.</Heading>
          <ul className="mx-auto grid max-w-6xl gap-16 md:grid-cols-3 md:gap-10">
            {signatures.map((sig, i) => {
              const p = photos[sig.photo];
              return (
                <li key={sig.name} className={`reveal flex flex-col items-center gap-5 text-center ${i === 1 ? "md:-mt-10" : "md:mt-10"}`}>
                  <span className="serif text-3xl text-laiton italic">{roman[i]}</span>
                  <div className="relative aspect-[3/4] w-full max-w-[300px] overflow-hidden rounded-[50%] border border-laiton/40 p-2">
                    <div className="relative h-full w-full overflow-hidden rounded-[50%]">
                      <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 300px, 80vw" className="object-cover transition-transform duration-1000 hover:scale-110" />
                    </div>
                  </div>
                  <h3 className="serif text-4xl">{sig.name}</h3>
                  <p className="max-w-xs leading-relaxed text-ecume/75">{sig.text}</p>
                  <p className="serif text-3xl text-laiton italic">{sig.price} €</p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* La carte */}
        <section id="carte" className="px-5 py-24 md:py-36">
          <Heading kicker="Courte, fraîche, de saison">À table.</Heading>
          <MenuCard />
        </section>

        {/* L'histoire */}
        <section id="histoire" aria-label="Notre histoire">
          <Story />
          <ul className="mx-auto grid max-w-6xl gap-px bg-laiton/20 md:grid-cols-3">
            {sourcing.map((x, i) => (
              <li key={x.title} className="reveal flex flex-col items-center gap-3 bg-nuit px-6 py-14 text-center">
                <span className="serif text-2xl text-laiton italic">{roman[i]}.</span>
                <h3 className="serif text-4xl">{x.title}</h3>
                <p className="max-w-xs leading-relaxed text-ecume/75">{x.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Avis */}
        <section id="avis" className="px-5 py-24 md:py-36">
          <Heading kicker="Ils sont venus, ils reviennent">Le livre d&apos;or.</Heading>
          <ul className="mx-auto grid max-w-6xl md:grid-cols-3">
            {reviews.map((r, i) => (
              <li key={r.name} className={`reveal flex flex-col items-center gap-5 px-6 py-8 text-center md:px-10 ${i ? "border-t border-laiton/25 md:border-t-0 md:border-l" : ""}`}>
                <span role="img" aria-label="5 étoiles sur 5" className="text-laiton tracking-[0.4em]">★★★★★</span>
                <blockquote className="serif text-2xl leading-snug italic md:text-[1.7rem]">« {r.text} »</blockquote>
                <p>
                  <span className="block font-medium">{r.name}</span>
                  <span className="smallcaps text-[0.6rem] text-ecume/55">{r.occasion}</span>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-center text-sm text-ecume/70">Avis fictifs, rédigés pour la démonstration.</p>
        </section>

        {/* Réservation */}
        <section id="reserver" className="border-t border-laiton/15 bg-ardoise px-5 py-24 md:py-36">
          <Heading kicker="Réservation en ligne, confirmée tout de suite">Votre table.</Heading>
          <div className="mx-auto max-w-5xl">
            <TableBooking />
            <p className="mt-6 text-center text-ecume/70">
              Une question ? <a href={resto.phoneHref} className="text-laiton underline underline-offset-4">{resto.phone}</a>
            </p>
          </div>
        </section>

        {/* Groupes */}
        <section id="groupes" className="relative isolate overflow-hidden px-5 py-24 md:py-36">
          <Image src={photos.rustique.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
          <Heading kicker="Groupes & privatisation">Les grandes tablées.</Heading>
          <p className="reveal mx-auto -mt-6 mb-14 max-w-xl text-center text-lg leading-relaxed text-ecume/85">
            Dès 9 personnes, nous composons un menu avec vous. Le bistrot se privatise entièrement jusqu&apos;à {resto.covers} convives, terrasse comprise.
          </p>
          <ul className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Menu partage", p: "39 €", d: "Entrées au centre, plat au choix, dessert." },
              { t: "Menu du large", p: "52 €", d: "Apéritif, entrée, poisson entier, dessert, vins compris." },
              { t: "Privatisation", p: "Sur devis", d: "Le bistrot rien que pour vous, en semaine ou le dimanche soir." },
              { t: "Sur mesure", p: "Sur devis", d: "Végétarien, sans gluten, gâteau d'anniversaire : on s'adapte." },
            ].map((f) => (
              <li key={f.t} className="frame reveal flex flex-col items-center gap-3 bg-nuit/70 p-7 text-center backdrop-blur-sm">
                <span className="serif text-3xl">{f.t}</span>
                <span className="serif text-2xl text-laiton italic">{f.p}</span>
                <span className="text-[15px] leading-relaxed text-ecume/75">{f.d}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${resto.email}?subject=${encodeURIComponent("Demande groupe ou privatisation")}`} className="smallcaps inline-flex min-h-12 items-center bg-laiton px-7 text-nuit transition-colors hover:bg-ecume">
              Demander un devis
            </a>
            <a href={resto.phoneHref} className="smallcaps inline-flex min-h-12 items-center border border-ecume/40 px-7 hover:bg-ecume hover:text-nuit">{resto.phone}</a>
          </div>
        </section>

        {/* Galerie */}
        <section aria-labelledby="galerie-titre" className="border-t border-laiton/15 px-5 py-24 md:py-36">
          <Heading id="galerie-titre" kicker="Salle, terrasse, cuisine ouverte">Bienvenue au Galet.</Heading>
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {[photos.terrasse, photos.pates, photos.verres, photos.plantes].map((g, i) => (
              <li key={g.src} className={`reveal relative overflow-hidden ${i % 2 ? "aspect-[3/4] md:mt-16" : "aspect-[3/4] rounded-t-full"}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition-transform duration-1000 hover:scale-105" />
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-titre" className="bg-ardoise px-5 py-24 md:py-32">
          <Heading id="faq-titre" kicker="Bon à savoir">Vos questions.</Heading>
          <div className="mx-auto max-w-3xl border-t border-laiton/25">
            {faq.map((f) => (
              <details key={f.q} className="group border-b border-laiton/25">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-2xl md:text-[1.7rem]">
                  {f.q}
                  <span aria-hidden="true" className="text-laiton transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 leading-relaxed text-ecume/75">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Infos pratiques */}
        <section id="infos" className="px-5 py-24 md:py-36">
          <Heading kicker="Accès & horaires">Venir au bistrot.</Heading>
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div className="reveal flex flex-col gap-6">
              <AccessMap label={resto.address} landmarks={[resto.name, "Plage du Mourillon"]} />
              <ul className="grid gap-4 text-[15px] text-ecume/70 sm:grid-cols-3">
                <li><strong className="smallcaps mb-1 block text-[0.65rem] text-laiton">En voiture</strong>Parking du Mourillon à 3 min à pied.</li>
                <li><strong className="smallcaps mb-1 block text-[0.65rem] text-laiton">En bus</strong>Arrêt « Mourillon » à 100 m.</li>
                <li><strong className="smallcaps mb-1 block text-[0.65rem] text-laiton">Accessibilité</strong>Salle et terrasse de plain-pied.</li>
              </ul>
            </div>
            <div className="reveal flex flex-col gap-8">
              <OpenStatus tone="dark" />
              <table className="w-full">
                <caption className="sr-only">Horaires des services</caption>
                <tbody>
                  {openingHours.map((o) => (
                    <tr key={o.day} className="border-b border-laiton/15">
                      <th scope="row" className="py-3 text-left font-display text-2xl font-normal">{o.day}</th>
                      <td className={`py-3 text-right text-[15px] tabular-nums ${o.services.length ? "" : "text-ecume/70"}`}>{serviceText(o.dow)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <address className="flex flex-col gap-1 text-lg not-italic">
                <span>{resto.address}</span>
                <a href={resto.phoneHref} className="text-laiton hover:underline">{resto.phone}</a>
                <a href={`mailto:${resto.email}`} className="hover:text-laiton">{resto.email}</a>
              </address>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-laiton/25 bg-nuit pb-24 md:pb-0">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 pt-20 text-center">
          <p className="ornament w-56" aria-hidden="true">◆</p>
          <p className="serif text-7xl italic md:text-9xl">Le Galet</p>
          <p className="max-w-md text-ecume/70">Bistrot méditerranéen au {resto.district}, à {resto.city}. Poisson du port, légumes du marché, tout fait maison. Bons cadeaux disponibles au bistrot.</p>
          <nav aria-label="Pied de page" className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {[["#ardoise", "L'ardoise"], ["#carte", "La carte"], ["#reserver", "Réserver"], ["#groupes", "Groupes"], ["#infos", "Venir"]].map(([h, l]) => (
              <a key={h} href={h} className="smallcaps text-ecume/80 hover:text-laiton">{l}</a>
            ))}
          </nav>
          <div className="mt-6 flex w-full flex-col gap-4 border-t border-laiton/15 py-8 text-left text-sm text-ecume/65 md:flex-row md:items-center md:justify-between">
            <p>
              <strong className="font-medium text-ecume">Site de démonstration réalisé par <a href="https://theo-dev-silk.vercel.app" className="underline underline-offset-4">Théo</a></strong>, développeur web freelance. Le Galet est une entreprise fictive : adresse, téléphone et avis sont inventés.
            </p>
            <Link href="/mentions-legales" className="shrink-0 underline underline-offset-4 hover:text-ecume">Mentions légales</Link>
          </div>
          <p className="w-full pb-10 text-left text-xs leading-relaxed text-ecume/55">
            Photos : Unsplash —{" "}
            {Object.values(photos).map((p, i, arr) => (
              <span key={p.page}>
                <a href={p.page} className="underline underline-offset-2 hover:text-ecume">{p.credit}</a>
                {i < arr.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </footer>

      {/* Barre d'action mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-laiton/40 bg-nuit/95 backdrop-blur md:hidden">
        <a href={resto.phoneHref} className="smallcaps flex min-h-14 items-center justify-center text-ecume">Appeler</a>
        <a href="#reserver" className="smallcaps flex min-h-14 items-center justify-center bg-laiton text-nuit">Réserver</a>
      </div>

      <a href="https://theo-dev-silk.vercel.app" className="smallcaps fixed bottom-4 left-4 z-30 hidden border border-laiton/40 bg-nuit/90 px-3 py-2 text-[0.6rem] text-ecume md:block hover:underline">
        Démo · site réalisé par Théo
      </a>
    </>
  );
}
