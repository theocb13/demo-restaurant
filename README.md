# Le Galet · bistrot méditerranéen (démo)

Site vitrine pour un restaurant de quartier, avec carte filtrable et réservation de table en ligne.

**[Voir le site en ligne](https://demo-restaurant-lime.vercel.app)**

![Aperçu du site](docs/apercu.png)

> Site de démonstration : « Le Galet » est une entreprise fictive. L'adresse, le téléphone, le chef et les avis sont inventés, et aucune réservation n'est réellement enregistrée.

## Fonctionnalités

- **Réservation de table en 4 étapes** : nombre de couverts, date, service midi ou soir avec créneaux tous les quarts d'heure, coordonnées, placement (salle ou terrasse), occasion et allergies. Les disponibilités simulées dépendent de la taille de la table.
- **Ajout à l'agenda** : la confirmation génère un fichier `.ics` avec la réservation
- **Carte interactive** : onglets accessibles au clavier, filtres « végétarien » et « sans gluten », plats signature
- **Statut du service en direct** (heure de Paris) : en service, dernières commandes, ou prochain service
- Formule du midi, assiettes signature, groupes et privatisation, FAQ, plan d'accès, horaires par service
- Barre d'action fixe sur mobile (appeler, réserver)
- Données structurées `Restaurant` (schema.org), responsive et accessible

## Stack

- [Next.js 16](https://nextjs.org) (App Router, pages statiques) et React 19
- TypeScript
- Tailwind CSS 4
- Polices auto-hébergées et préchargées (`next/font`), CSS inliné, photos servies par le CDN d'Unsplash
- Hébergement sur [Vercel](https://vercel.com), redéployé à chaque push sur `main`

## Lancer en local

Prérequis : Node.js 20 ou plus récent.

```bash
git clone https://github.com/theocb13/demo-restaurant.git
cd demo-restaurant
npm install
npm run dev
```

Puis ouvrir http://localhost:3000. Pour la version de production : `npm run build` puis `npm start`.

## Structure

| Fichier | Contenu |
| --- | --- |
| `src/lib/data.ts` | Textes, carte, formule du midi, horaires par service, avis, photos |
| `src/app/page.tsx` | Page d'accueil |
| `src/components/TableBooking.tsx` | Module de réservation de table |
| `src/components/MenuCard.tsx` | Carte avec onglets et filtres |
| `src/components/OpenStatus.tsx` | Statut du service en direct |
| `src/app/globals.css` | Couleurs et polices (bloc `@theme`) |

## Crédits

Photos : [Unsplash](https://unsplash.com) (licence Unsplash). Les photographes sont crédités dans le pied de page du site.

## Auteur

Conçu et développé par **Théo**, développeur web freelance à Marseille : [https://theo-dev-silk.vercel.app](https://theo-dev-silk.vercel.app).
