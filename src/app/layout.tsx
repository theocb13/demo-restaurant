import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { photos, resto } from "@/lib/data";

// Polices auto-hébergées et préchargées, avec une police de secours aux mêmes dimensions (pas de décalage au chargement).
// Polices auto-hébergées et préchargées : Cormorant Garamond (titres) et Jost (texte, capitales espacées).
const jost = localFont({
  src: "../../node_modules/@fontsource-variable/jost/files/jost-latin-wght-normal.woff2",
  variable: "--font-jost",
  weight: "100 900",
  display: "swap",
});
const cormorant = localFont({
  src: [
    { path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2", style: "normal" },
    { path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2", style: "italic" },
  ],
  variable: "--font-cormorant",
  weight: "300 700",
  display: "swap",
  fallback: ["Garamond", "Georgia", "serif"],
});

const title = `${resto.name} — Bistrot méditerranéen au Mourillon, Toulon (site de démonstration)`;
const description =
  "Cuisine de la mer et du marché, terrasse ombragée, réservation de table en ligne. Démo de site pour un restaurant fictif, réalisée par Théo, développeur web freelance.";

export const metadata: Metadata = {
  metadataBase: new URL(resto.url),
  title,
  description,
  applicationName: resto.name,
  authors: [{ name: "Théo" }],
  creator: "Théo",
  keywords: ["restaurant Toulon", "bistrot Mourillon", "poisson", "cuisine méditerranéenne", "réservation en ligne", "site vitrine", "démo", "développeur freelance"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: `${resto.name} (démo)`,
    title,
    description,
    images: [{ url: `${photos.salle.src}?w=1200&h=630&fit=crop&q=70&auto=format`, width: 1200, height: 630, alt: photos.salle.alt }],
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#0c1a1d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${jost.variable} ${cormorant.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
