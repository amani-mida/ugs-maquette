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
} as const;

export const fullName = `${site.name}${site.suffix}`;

export const nav = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "À propos" },
  { href: "/blog", label: "Blog" },
] as const;

export const jobs = [
  "Agent de sécurité",
  "Agent cynophile",
  "Chef de poste",
  "Conseiller sûreté",
] as const;
