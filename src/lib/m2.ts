import { images } from "./images";

/** Contenu propre à la maquette 2. Tout ce qui manque encore est affiché « à compléter ». */
export const root = "/maquette-2";

export const m2Nav = [
  { href: root, label: "Accueil", short: "Accueil" },
  { href: `${root}/a-propos`, label: "À propos", short: "À propos" },
  { href: `${root}/services`, label: "Nos services", short: "Services" },
  { href: `${root}/secteurs`, label: "Nos secteurs d'intervention", short: "Secteurs" },
  { href: `${root}/equipes`, label: "Nos équipes", short: "Équipes" },
  { href: `${root}/references`, label: "Nos références", short: "Références" },
] as const;

export const contactHref = `${root}/contact`;

export const serviceIcons: Record<string, string> = {
  entreprises: "M4 21V4h10v17M14 9h6v12M7.500 8h3M7.500 12h3M7.500 16h3M17 13h0M17 17h0",
  evenements: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M9 15l2 2 4-4",
  "rondes-mobiles": "M3 16v-4l3-5h9l4 5h2v4h-2M8 16h7M5.500 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  residences: "M3 11l9-7 9 7M6 9v11h12V9M10 20v-6h4v6",
  gardiennage: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6l8-3ZM9 12l2 2 4-4",
  supervision: "M3 5h18v11H3zM8 20h8M12 16v4M7 12l3-3 2 2 4-4",
};

export const sectors = [
  { title: "Entreprises et bureaux", need: "Filtrer sans ralentir", text: "Accueil des visiteurs, contrôle des badges et fermeture des locaux chaque soir.", image: images.lobby },
  { title: "Chantiers", need: "Protéger le matériel la nuit", text: "Surveillance des engins et des matériaux, contrôle des entrées d'équipes et de camions.", image: images.worksite },
  { title: "Commerces", need: "Rassurer sans intimider", text: "Présence discrète en surface de vente, prévention du vol et gestion des tensions.", image: images.vest },
  { title: "Résidences", need: "Connaître chaque visage", text: "Tenue du portail, annonce des visiteurs et rondes dans les allées.", image: images.house },
  { title: "Entrepôts et sites logistiques", need: "Suivre chaque passage", text: "Registre des véhicules, surveillance des quais et rondes de clôture.", image: images.booth },
  { title: "Écoles et établissements", need: "Sécuriser les heures d'affluence", text: "Entrées et sorties encadrées, visiteurs identifiés, abords surveillés.", image: images.gate },
  { title: "Événements", need: "Garder une foule fluide", text: "Filtrage, orientation du public et protection des accès réservés.", image: images.crowd },
] as const;

export const roles = [
  { title: "Agent de sécurité", text: "Tient le poste, contrôle les accès, effectue les rondes et rédige la main courante.", image: images.suit, position: "36% 0%" },
  { title: "Chef de poste", text: "Organise la relève, veille au respect des consignes et reste votre contact sur place.", image: images.leader, position: "center" },
  { title: "Opérateur de surveillance", text: "Suit les écrans, lève les doutes et déclenche l'intervention.", image: images.operator, position: "center" },
  { title: "Équipe mobile", text: "Passe d'un site à l'autre, contrôle les postes et répond aux alertes.", image: images.carNight, position: "center" },
] as const;

export const path = [
  { title: "Sélection", text: "Entretien, pièces d'identité et références vérifiés avant l'embauche." },
  { title: "Formation", text: "Accueil, contrôle d'accès, gestes d'urgence et consignes." },
  { title: "Prise de poste", text: "Découverte du site avec un responsable, avant le premier service seul." },
  { title: "Encadrement", text: "Un responsable passe sur les sites et suit chaque agent." },
] as const;

export const commitments = [
  { title: "Des consignes écrites", text: "Chaque site a les siennes. Vous les validez, nos agents les appliquent." },
  { title: "Un interlocuteur unique", text: "Une seule personne suit votre dossier et vous répond." },
  { title: "Un compte rendu à chaque incident", text: "Vous savez ce qui s'est passé, quand, et ce qui a été fait." },
] as const;
