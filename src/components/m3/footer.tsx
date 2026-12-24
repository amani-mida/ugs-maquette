import Link from "next/link";
import { QuoteForm } from "./quote-form";
import { Reveal } from "@/components/reveal";
import { Emblem, Title } from "./ui";
import { site } from "@/lib/m3/site";

export function QuoteSection() {
  return (
    <section className="bg-ink">
      <div className="shell section-y grid gap-12 lg:grid-cols-[1fr_485px]">
        <div>
          <Title
            lines={[{ text: "Votre devis" }, { text: "en un jour" }, { text: "ouvré.", style: "outline" }]}
          />
          <Reveal as="p" delay={0.2} className="mt-7 max-w-[480px] text-lg leading-[1.3]">
            Donnez-nous le type de site et son adresse. Un conseiller revient vers vous avec un tarif et un créneau de visite.
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <QuoteForm />
        </Reveal>
      </div>
    </section>
  );
}

const linkClass = "link-line hover:text-accent";

export function Footer() {
  return (
    <footer className="on-dark border-t border-line bg-ink text-mute">
      <div className="shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1fr_170px_220px_200px] lg:py-20">
        <div>
          <Emblem className="h-[90px]" />
          <p className="mt-5 max-w-[270px] leading-[1.25]">{site.description}</p>
        </div>
        <nav aria-label="Pages">
          <h2 className="eyebrow mb-6 text-accent">Pages</h2>
          <ul className="grid gap-3">
            <li><Link className={linkClass} href="/maquette-3/services">Services</Link></li>
            <li><Link className={linkClass} href="/maquette-3/about">À propos</Link></li>
            <li><Link className={linkClass} href="/maquette-3/blog">Blog</Link></li>
            <li><Link className={linkClass} href="/maquette-3/contact">Contact</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="eyebrow mb-6 text-accent">Contact</h2>
          <ul className="grid gap-3">
            <li><a className={linkClass} href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a className={linkClass} href={site.phoneHref}>{site.phone}</a></li>
          </ul>
        </div>
        <nav aria-label="Informations légales">
          <h2 className="eyebrow mb-6 text-accent">Légal</h2>
          <ul className="grid gap-3">
            <li><Link className={linkClass} href="/maquette-3/legal/confidentialite">Confidentialité</Link></li>
            <li><Link className={linkClass} href="/maquette-3/legal/conditions">Conditions d&apos;utilisation</Link></li>
          </ul>
        </nav>
      </div>
      <div className="shell">
        <div className="eyebrow flex flex-col gap-6 border-t border-line pt-9 pb-24 md:flex-row md:items-center md:justify-between md:pr-20 md:pb-9">
          <p>Présents dans 14 villes</p>
          <p className="flex items-center gap-3 text-paper">
            <span aria-hidden="true" className="star size-5 bg-tint" />
            Gardiennage, assistance, sécurité
          </p>
        </div>
      </div>
    </footer>
  );
}
