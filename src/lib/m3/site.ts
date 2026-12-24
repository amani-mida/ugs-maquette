/** Identité et coordonnées : tout ce qui est à personnaliser en premier. */
export const site = {
  name: "UGS",
  suffix: " Sécurité",
  description:
    "Gardiennage, assistance et sécurité pour les entreprises, les événements et les résidences.",
  badge: "Permanence 24h/24",
  email: "contact@example.com",
  phone: "+225 00 00 00 00 00",
  phoneHref: "tel:+2250000000000",
  /** Numéro WhatsApp au format international, chiffres seulement. */
  whatsapp: "2250000000000",
} as const;

export const fullName = `${site.name}${site.suffix}`;

export const nav = [
  { href: "/maquette-3", label: "Accueil" },
  { href: "/maquette-3/services", label: "Services" },
  { href: "/maquette-3/about", label: "À propos" },
  { href: "/maquette-3/blog", label: "Blog" },
  { href: "/maquette-3/contact", label: "Contactez-nous" },
] as const;

export const jobs = [
  "Agent de sécurité",
  "Agent cynophile",
  "Chef de poste",
  "Conseiller sûreté",
] as const;
