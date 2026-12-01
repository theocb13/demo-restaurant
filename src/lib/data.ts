// Données de la démo — entreprise fictive.
// Remplace ces valeurs par celles d'un vrai client.

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const resto = {
  name: "Le Galet",
  tagline: "Bistrot méditerranéen",
  city: "Toulon",
  district: "Le Mourillon",
  street: "8 rue de l'Exemple",
  postalCode: "83000",
  address: "8 rue de l'Exemple, 83000 Toulon",
  phone: "01 23 45 67 89",
  phoneHref: "tel:+33123456789",
  email: "contact@exemple.fr",
  founded: 2017,
  covers: 42,
  url: host ? `https://${host}` : "http://localhost:3000",
};

const u = (id: string) => `https://images.unsplash.com/${id}`;

export const photos = {
  salle: {
    src: u("photo-1766832255363-c9f060ade8b0"),
    alt: "Salle du restaurant, tables dressées dans une lumière chaude",
    credit: "Tanja Tepavac",
    page: "https://unsplash.com/photos/elegant-dining-tables-set-in-a-cozy-restaurant-interior-jSH-7IjJVsQ",
  },
  rustique: {
    src: u("photo-1555396273-367ea4eb4db5"),
    alt: "Salle rustique aux tables en bois",
    credit: "Shawn",
    page: "https://unsplash.com/photos/interior-of-rustic-cafe-with-wooden-tables-nmpW_WwwVSc",
  },
  terrasse: {
    src: u("photo-1569096651661-820d0de8b4ab"),
    alt: "Terrasse avec tables et chaises devant une grande vitrine",
    credit: "Mihai Moisa",
    page: "https://unsplash.com/photos/restaurant-patio-with-outdoor-seating-Djtc1T38-GY",
  },
  table: {
    src: u("photo-1537047902294-62a40c20a6ae"),
    alt: "Table dressée pour le dîner",
    credit: "Chris Liverani",
    page: "https://unsplash.com/photos/formal-dinner-setup-oCsaxvGCehM",
  },
  verres: {
    src: u("photo-1776775451865-384d785eb96d"),
    alt: "Tables vides avec chaises et verres à vin",
    credit: "Haberdoedas",
    page: "https://unsplash.com/photos/empty-restaurant-tables-with-chairs-and-glasses--5RPt2CfWZ4",
  },
  plantes: {
    src: u("photo-1600093463592-8e36ae95ef56"),
    alt: "Salle aux tables en bois, plantes suspendues et suspensions en osier",
    credit: "Ruben Ramirez",
    page: "https://unsplash.com/photos/rustic-cafe-interior-with-wooden-furniture-xhKG01FN2uk",
  },
  plancha: {
    src: u("photo-1777891257657-d142af8928da"),
    alt: "Poisson entier grillé, servi avec une salsa de légumes frais",
    credit: "Husien Bisky",
    page: "https://unsplash.com/photos/whole-grilled-fish-with-fresh-salsa-on-a-plate-g8CdCjiVJ44",
  },
  sardines: {
    src: u("photo-1534121222821-9e2e2936f059"),
    alt: "Sardines grillées",
    credit: "Elle Hughes",
    page: "https://unsplash.com/photos/fishes-grilled-sySLTGTLd78",
  },
  poulpe: {
    src: u("photo-1768322264423-4b0adf0cf31b"),
    alt: "Poisson et poulpe grillés, légumes et salade",
    credit: "Aleksandar Rusev",
    page: "https://unsplash.com/photos/grilled-fish-and-octopus-with-vegetables-and-salad-Kp69hyN0D7Y",
  },
  pates: {
    src: u("photo-1563379926898-05f4575a45d8"),
    alt: "Pâtes aux crevettes",
    credit: "Olayinka Babalola",
    page: "https://unsplash.com/photos/cooked-noodles-with-shrimps-r01ZopTiEV8",
  },
  dressage: {
    src: u("photo-1775497950071-965cf9e20b2f"),
    alt: "Le chef dresse une assiette avec des herbes fraîches",
    credit: "Alfonso Betancourt",
    page: "https://unsplash.com/photos/chef-garnishing-a-small-dish-with-fresh-greens-Bq44jpoeFf4",
  },
  cuisine: {
    src: u("photo-1622021142947-da7dedc7c39a"),
    alt: "Cuisinier en veste blanche qui taille des légumes",
    credit: "Pylyp Sukhenko",
    page: "https://unsplash.com/photos/chef-chopping-vegetables-in-restaurant-kitchen-y-XZf_TNRms",
  },
  service: {
    src: u("photo-1564758564527-b97d79cb27c1"),
    alt: "Assiette dressée tenue à deux mains",
    credit: "Spencer Davis",
    page: "https://unsplash.com/photos/two-hands-holding-white-plate-with-foods-5dsZnCVDHd0",
  },
};

// Les assiettes mises en avant (photos ci-dessus).
export const signatures = [
  { name: "Pêche du jour à la plancha", text: "Le poisson choisi le matin à la criée, saisi à la plancha, servi avec les légumes du marché.", price: 26, photo: "plancha" as const },
  { name: "Poulpe grillé de Méditerranée", text: "Cuit longuement puis grillé au feu vif, pommes grenaille et sauce vierge aux câpres.", price: 24, photo: "poulpe" as const },
  { name: "Sardines marinées et grillées", text: "Notre grand classique de l'été, au citron, à l'ail et au thym frais.", price: 14, photo: "sardines" as const },
];

export type Dish = {
  name: string;
  desc: string;
  price: number;
  tags?: ("végé" | "sans gluten" | "signature")[];
  pairing?: string;
};

export type MenuSection = {
  id: string;
  label: string;
  intro: string;
  dishes: Dish[];
};

export const menu: MenuSection[] = [
  {
    id: "entrees",
    label: "Entrées",
    intro: "À partager ou non, pour ouvrir l'appétit.",
    dishes: [
      { name: "Panisses dorées", desc: "Frites de pois chiche, aïoli maison au citron", price: 8, tags: ["végé", "sans gluten"], pairing: "Côtes de Provence blanc" },
      { name: "Tartare de daurade", desc: "Agrumes, fenouil croquant, huile d'olive de la Crau", price: 14, tags: ["sans gluten"], pairing: "Cassis blanc, iodé et salin" },
      { name: "Burrata & tomates anciennes", desc: "Basilic, pignons torréfiés, vinaigre de figue", price: 13, tags: ["végé"], pairing: "Bandol rosé" },
      { name: "Sardines marinées et grillées", desc: "Citron, ail, thym frais, pain grillé", price: 14, tags: ["signature"], pairing: "Bandol rosé" },
      { name: "Soupe de poissons de roche", desc: "Rouille, croûtons aillés, gruyère", price: 12, pairing: "Bandol rosé, servi frais" },
    ],
  },
  {
    id: "plats",
    label: "Plats",
    intro: "Le poisson arrive chaque matin du port, la carte suit la pêche.",
    dishes: [
      { name: "Pêche du jour à la plancha", desc: "Légumes du marché rôtis, sauce vierge", price: 26, tags: ["sans gluten", "signature"], pairing: "Côtes de Provence blanc" },
      { name: "Poulpe grillé de Méditerranée", desc: "Pommes grenaille, sauce vierge aux câpres", price: 24, tags: ["sans gluten", "signature"], pairing: "Bandol rosé de gastronomie" },
      { name: "Risotto aux encornets", desc: "Encre de seiche, citron confit, persillade", price: 22, pairing: "Cassis blanc" },
      { name: "Épaule d'agneau confite 7 heures", desc: "Pois chiches au cumin, jus au thym", price: 24, tags: ["sans gluten"], pairing: "Bandol rouge, mourvèdre" },
      { name: "Linguine aux légumes du soleil", desc: "Courgette, poivron, tomate séchée, pistou", price: 18, tags: ["végé"], pairing: "Coteaux varois rouge, léger" },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    intro: "Faits maison, comme tout le reste.",
    dishes: [
      { name: "Tarte au citron de Menton", desc: "Meringue brûlée minute", price: 9, tags: ["signature"], pairing: "Muscat de Beaumes-de-Venise" },
      { name: "Fiadone corse", desc: "Brocciu, zeste d'orange, coulis de fruits rouges", price: 8, tags: ["sans gluten"], pairing: "Muscat du Cap Corse" },
      { name: "Mousse au chocolat noir", desc: "Huile d'olive et fleur de sel", price: 8, tags: ["sans gluten"], pairing: "Banyuls rimage" },
      { name: "Assiette de fromages", desc: "Sélection de la fromagerie du marché", price: 10, pairing: "Bandol rouge" },
    ],
  },
  {
    id: "vins",
    label: "Vins",
    intro: "Une sélection de domaines varois et provençaux, au verre ou à la bouteille.",
    dishes: [
      { name: "Bandol rosé", desc: "Domaine de l'Exemple · verre 12 cl / bouteille", price: 7 },
      { name: "Côtes de Provence blanc", desc: "Rolle et ugni blanc · verre 12 cl / bouteille", price: 6 },
      { name: "Bandol rouge", desc: "Mourvèdre, garrigue et fruits noirs · verre 12 cl / bouteille", price: 9 },
      { name: "Limonade artisanale", desc: "Citron ou orange sanguine, sans alcool", price: 5 },
    ],
  },
];

// L'ardoise change chaque jour (0 = dimanche).
export const ardoise: Record<number, { peche: string; criee: string; entree: string; plat: string; dessert: string }> = {
  0: { peche: "Loup de ligne", criee: "7 h 45", entree: "Tartinade de poivrons grillés", plat: "Aïoli du dimanche", dessert: "Tarte fine aux pommes" },
  1: { peche: "—", criee: "—", entree: "—", plat: "—", dessert: "—" },
  2: { peche: "Daurade royale", criee: "7 h 40", entree: "Velouté de potimarron, noisettes", plat: "Encornets farcis à la sétoise", dessert: "Riz au lait, caramel beurre salé" },
  3: { peche: "Pageot rouge", criee: "7 h 35", entree: "Poireaux vinaigrette, œuf mimosa", plat: "Bourride de lotte", dessert: "Crème caramel" },
  4: { peche: "Sar commun", criee: "7 h 50", entree: "Salade de pois chiches, harissa douce", plat: "Daube provençale", dessert: "Navettes & café gourmand" },
  5: { peche: "Rouget de roche", criee: "7 h 30", entree: "Accras de morue, sauce chien", plat: "Bouillabaisse du Galet", dessert: "Baba au rhum ambré" },
  6: { peche: "Saint-Pierre", criee: "7 h 20", entree: "Carpaccio de poulpe", plat: "Pieds-paquets à l'ancienne", dessert: "Profiteroles, chocolat chaud" },
};

export const lunchMenu = {
  title: "Formule du midi",
  days: "Du mardi au vendredi",
  options: [
    { label: "Entrée + plat ou plat + dessert", price: 21 },
    { label: "Entrée + plat + dessert", price: 26 },
  ],
  note: "Ardoise du jour, selon le marché et la pêche.",
};

// Avis fictifs, pour la démonstration.
export const reviews = [
  { name: "Élodie V.", text: "La daurade du jour était parfaite, la terrasse ombragée aussi. On a réservé en ligne à 11 h pour le midi même, aucun souci.", occasion: "Déjeuner en terrasse" },
  { name: "Marc & Léa", text: "Un vrai bistrot comme on les aime : carte courte, produits frais, service souriant. La tarte au citron vaut le détour.", occasion: "Dîner en amoureux" },
  { name: "Nadia B.", text: "Ils ont adapté tout le menu pour mon fils allergique au gluten sans faire d'histoires. Merci à toute l'équipe.", occasion: "Repas en famille" },
];

// 0 = dimanche … 6 = samedi. Plusieurs services par jour possibles.
export type Service = { id: "midi" | "soir"; label: string; hours: [string, string] };
export const openingHours: { day: string; dow: number; services: Service[] }[] = [
  { day: "Lundi", dow: 1, services: [] },
  { day: "Mardi", dow: 2, services: [{ id: "midi", label: "Midi", hours: ["12:00", "14:00"] }, { id: "soir", label: "Soir", hours: ["19:30", "22:30"] }] },
  { day: "Mercredi", dow: 3, services: [{ id: "midi", label: "Midi", hours: ["12:00", "14:00"] }, { id: "soir", label: "Soir", hours: ["19:30", "22:30"] }] },
  { day: "Jeudi", dow: 4, services: [{ id: "midi", label: "Midi", hours: ["12:00", "14:00"] }, { id: "soir", label: "Soir", hours: ["19:30", "22:30"] }] },
  { day: "Vendredi", dow: 5, services: [{ id: "midi", label: "Midi", hours: ["12:00", "14:00"] }, { id: "soir", label: "Soir", hours: ["19:30", "23:00"] }] },
  { day: "Samedi", dow: 6, services: [{ id: "midi", label: "Midi", hours: ["12:00", "14:30"] }, { id: "soir", label: "Soir", hours: ["19:30", "23:00"] }] },
  { day: "Dimanche", dow: 0, services: [{ id: "midi", label: "Midi", hours: ["12:00", "14:30"] }] },
];
