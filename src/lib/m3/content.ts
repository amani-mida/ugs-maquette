import { images } from "./images";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  position?: string;
  facts: { label: string; value: string }[];
  intro: { title: string; paragraphs: string[] };
  covers: string[];
};

export const services: Service[] = [
  {
    slug: "entreprises",
    title: "Sécurité d'entreprise",
    summary: "Vos équipes, vos locaux et vos opérations sous bonne garde.",
    image: images.headset,
    facts: [
      { label: "Dispositif", value: "Accueil + ronde" },
      { label: "Horaires", value: "24h/24 ou planifié" },
      { label: "Accès", value: "Badge + registre" },
      { label: "Engagement", value: "30 jours" },
    ],
    intro: {
      title: "Filtrer les entrées sans créer de file",
      paragraphs: [
        "Salariés, livreurs et visiteurs passent par les mêmes portes. Le poste d'accueil vérifie chaque identité et garde le hall fluide.",
        "Le dispositif grandit avec vous : d'un comptoir unique à un immeuble entier, avec les mêmes consignes écrites.",
      ],
    },
    covers: [
      "Contrôle des identités à chaque point d'entrée",
      "Rondes de hall et d'étages à heures fixes",
      "Suivi des livraisons et du quai",
      "Fermeture du site et mise sous alarme",
    ],
  },
  {
    slug: "evenements",
    title: "Sécurité événementielle",
    summary: "Public, équipes et salles encadrés du montage au départ.",
    image: images.reception,
    position: "75% center",
    facts: [
      { label: "Dispositif", value: "Filtrage + foule" },
      { label: "Horaires", value: "Montage au démontage" },
      { label: "Accès", value: "Billet + palpation" },
      { label: "Engagement", value: "À l'événement" },
    ],
    intro: {
      title: "Une foule qui circule est une foule calme",
      paragraphs: [
        "Nous dessinons les flux avant l'ouverture : entrées, sorties, zones tampons et accès des secours.",
        "Un chef de dispositif reste joignable toute la soirée et décide avec votre régie.",
      ],
    },
    covers: [
      "Plan de circulation validé avec la salle",
      "Filtrage et palpation aux entrées",
      "Protection de la scène et des coulisses",
      "Compte rendu remis le lendemain",
    ],
  },
  {
    slug: "rondes-mobiles",
    title: "Rondes mobiles",
    summary: "Des passages visibles et tracés pour garder l'œil sur vos sites.",
    image: images.carFast,
    facts: [
      { label: "Dispositif", value: "Véhicule + GPS" },
      { label: "Horaires", value: "Passages aléatoires" },
      { label: "Accès", value: "Trousseau scellé" },
      { label: "Engagement", value: "30 jours" },
    ],
    intro: {
      title: "Jamais à la même heure, toujours tracé",
      paragraphs: [
        "Les horaires varient chaque nuit pour rester imprévisibles, et chaque point de contrôle est horodaté.",
        "En cas d'alarme, le véhicule le plus proche quitte sa tournée et se rend sur place.",
      ],
    },
    covers: [
      "Contrôle des portes, clôtures et éclairages",
      "Pointage GPS à chaque passage",
      "Levée de doute sur alarme",
      "Photos jointes au rapport de nuit",
    ],
  },
  {
    slug: "residences",
    title: "Protection résidentielle",
    summary: "Une présence fiable pour les villas, cités et copropriétés.",
    image: images.wood,
    facts: [
      { label: "Dispositif", value: "Guérite + ronde" },
      { label: "Horaires", value: "Nuit ou continu" },
      { label: "Accès", value: "Liste des résidents" },
      { label: "Engagement", value: "30 jours" },
    ],
    intro: {
      title: "Des visages que les résidents connaissent",
      paragraphs: [
        "La même équipe revient semaine après semaine. Elle connaît les familles, les véhicules et les habitudes.",
        "Les visiteurs sont annoncés avant l'ouverture du portail, sans exception.",
      ],
    },
    covers: [
      "Tenue de la guérite et du portail",
      "Annonce des visiteurs et livreurs",
      "Rondes à pied dans les allées",
      "Surveillance renforcée pendant les congés",
    ],
  },
  {
    slug: "gardiennage",
    title: "Gardiennage",
    summary: "Des agents formés à l'accueil, à la ronde et à l'alerte.",
    image: images.gate,
    facts: [
      { label: "Dispositif", value: "Poste fixe" },
      { label: "Horaires", value: "8h ou 12h" },
      { label: "Accès", value: "Consigne écrite" },
      { label: "Engagement", value: "30 jours" },
    ],
    intro: {
      title: "Un poste tenu, une consigne écrite",
      paragraphs: [
        "Chaque agent prend son service avec un cahier de poste propre à votre site.",
        "La relève se fait sur place, avec transmission orale et signature des deux agents.",
      ],
    },
    covers: [
      "Présence continue au poste",
      "Main courante numérique",
      "Alerte et premiers gestes",
      "Remplacement garanti en cas d'absence",
    ],
  },
  {
    slug: "supervision",
    title: "Supervision de site",
    summary: "Un responsable qui contrôle les équipes, les postes et les rapports.",
    image: images.screens,
    facts: [
      { label: "Dispositif", value: "Chef de site" },
      { label: "Horaires", value: "Jour + astreinte" },
      { label: "Accès", value: "Portail client" },
      { label: "Engagement", value: "90 jours" },
    ],
    intro: {
      title: "Un seul interlocuteur pour tout le dispositif",
      paragraphs: [
        "Le superviseur passe sans prévenir, corrige sur place et vous rend compte.",
        "Vous suivez les mêmes chiffres que lui, au même moment.",
      ],
    },
    covers: [
      "Contrôles inopinés de jour comme de nuit",
      "Mise à jour des consignes",
      "Formation continue des agents",
      "Réunion mensuelle de suivi",
    ],
  },
];

export type Post = {
  slug: string;
  title: string;
  category: string;
  date: string;
  image: string;
  lead: string;
  sections: { title: string; text: string }[];
};

export const posts: Post[] = [
  {
    slug: "anticiper-les-risques",
    title: "Anticiper plutôt que réagir",
    category: "Prévention",
    date: "12 décembre 2026",
    image: images.cameras,
    lead: "Un incident laisse presque toujours des signes avant-coureurs. Encore faut-il les noter.",
    sections: [
      { title: "Tenir une main courante", text: "Une porte mal fermée ou un véhicule inconnu paraît anodin. Répété trois fois, c'est une piste." },
      { title: "Relire chaque mois", text: "Une heure de lecture avec votre chef de site suffit à repérer les horaires et les lieux sensibles." },
    ],
  },
  {
    slug: "choisir-son-prestataire",
    title: "Bien choisir son prestataire",
    category: "Conseils",
    date: "4 décembre 2026",
    image: images.neon,
    lead: "Le tarif horaire dit peu de choses. Voici ce qu'il faut demander avant de signer.",
    sections: [
      { title: "Qui emploie les agents ?", text: "La sous-traitance en cascade brouille les responsabilités. Exigez un employeur unique." },
      { title: "Que se passe-t-il en cas d'absence ?", text: "Demandez un délai de remplacement écrit, pas une promesse orale." },
    ],
  },
  {
    slug: "proteger-sa-maison",
    title: "La sécurité commence chez soi",
    category: "Résidentiel",
    date: "27 novembre 2026",
    image: images.house,
    lead: "Quelques habitudes simples découragent l'essentiel des intrusions.",
    sections: [
      { title: "Éclairer les angles morts", text: "Un détecteur de mouvement côté jardin vaut mieux qu'un projecteur allumé toute la nuit." },
      { title: "Prévenir avant de partir", text: "Signalez vos absences au poste de garde pour déclencher des passages supplémentaires." },
    ],
  },
  {
    slug: "reussir-un-evenement",
    title: "Un événement sans débordement",
    category: "Événementiel",
    date: "18 novembre 2026",
    image: images.concert,
    lead: "La sécurité d'une soirée se joue bien avant l'ouverture des portes.",
    sections: [
      { title: "Compter les entrées", text: "Une jauge suivie en direct permet de ralentir le flux avant la saturation." },
      { title: "Garder une voie libre", text: "L'accès des secours se vérifie à l'ouverture, puis toutes les heures." },
    ],
  },
  {
    slug: "controle-d-acces",
    title: "Qui entre, qui sort",
    category: "Contrôle d'accès",
    date: "9 novembre 2026",
    image: images.waterfront,
    lead: "Un badge ne protège que si quelqu'un vérifie qui le porte.",
    sections: [
      { title: "Désactiver sans attendre", text: "Un badge perdu doit être coupé dans l'heure. Nommez une personne responsable." },
      { title: "Accompagner les visiteurs", text: "Un visiteur seul dans un couloir est une faille, même avec un autocollant." },
    ],
  },
  {
    slug: "plan-de-surete",
    title: "Bâtir un plan de sûreté",
    category: "Méthode",
    date: "2 novembre 2026",
    image: images.tower,
    lead: "Un bon plan tient sur quelques pages et chacun sait où le trouver.",
    sections: [
      { title: "Partir du terrain", text: "Marchez le site de nuit. Les plans d'architecte ne montrent ni l'ombre ni le bruit." },
      { title: "Tester deux fois par an", text: "Un exercice court révèle plus de défauts qu'une longue réunion." },
    ],
  },
];

export const testimonials = [
  {
    quote: "Trois prestataires remplacés par un seul contrat. Les vols au quai ont cessé en quelques semaines.",
    name: "Client exemple 1",
    role: "Responsable de site",
    image: images.clientA,
    stats: [
      { value: "9/10", label: "Clients qui nous recommandent" },
      { value: "-62%", label: "Incidents la première année" },
    ],
  },
  {
    quote: "Les agents étaient en place une heure avant l'ouverture, les trois jours. Je n'ai rien eu à relancer.",
    name: "Client exemple 2",
    role: "Direction d'événements",
    image: images.clientB,
    stats: [
      { value: "9 min", label: "Délai moyen de renfort" },
      { value: "0", label: "Pointage manqué sur 40 dates" },
    ],
  },
  {
    quote: "Le superviseur a vu une faille dans notre relève de nuit avant qu'elle ne nous coûte cher.",
    name: "Client exemple 3",
    role: "Gestion de copropriété",
    image: images.clientC,
    stats: [
      { value: "24/7", label: "Présence sans interruption" },
      { value: "-48%", label: "Entrées non autorisées" },
    ],
  },
];

export const regions = [
  { name: "Sud", cities: ["Abidjan", "Grand-Bassam", "Dabou", "Aboisso"] },
  { name: "Ouest", cities: ["San-Pédro", "Daloa", "Man", "Gagnoa"] },
  { name: "Centre", cities: ["Yamoussoukro", "Bouaké", "Dimbokro"] },
  { name: "Nord et Est", cities: ["Korhogo", "Odienné", "Abengourou"] },
] as const;

export const milestones = [
  { year: "2011", title: "Premier contrat", text: "Un immeuble de bureaux, deux agents et un cahier de consignes." },
  { year: "2014", title: "Rondes mobiles", text: "Huit véhicules prennent la route avec pointage GPS." },
  { year: "2017", title: "Supervision terrain", text: "Des contrôles inopinés sur chaque équipe, jour et nuit." },
  { year: "2021", title: "Portail client", text: "Les rapports arrivent en ligne avant la fin du service." },
  { year: "2026", title: "Quatorze villes", text: "Un seul standard, appliqué partout où nous sommes présents." },
];
