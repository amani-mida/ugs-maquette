import Link from "next/link";
import { Emblem } from "@/components/ui";
import { services } from "@/lib/content";
import { contactHref, m2Nav, root } from "@/lib/m2";
import { ToFill } from "./ui";

const linkStyle = "inline-block py-1.5 transition-colors hover:text-accent";

export function M2Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div aria-hidden="true" className="m2-glow absolute inset-x-0 bottom-0 h-[420px] opacity-70 [mask-image:linear-gradient(transparent,#000)]" />
      <div className="shell relative pt-16 pb-8 lg:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
          <div>
            <Emblem className="h-24" />
            <p className="mt-5 max-w-[300px] leading-[1.55]">Gardiennage, assistance et sécurité pour les entreprises, les événements et les résidences.</p>
          </div>
          <nav aria-label="Pages">
            <h2 className="mb-3 text-lg font-semibold text-paper">Le site</h2>
            <ul>
              {m2Nav.map((item) => <li key={item.href}><Link href={item.href} className={linkStyle}>{item.label}</Link></li>)}
              <li><Link href={contactHref} className={linkStyle}>Contact</Link></li>
            </ul>
          </nav>
          <nav aria-label="Services">
            <h2 className="mb-3 text-lg font-semibold text-paper">Nos services</h2>
            <ul>
              {services.map((service) => <li key={service.slug}><Link href={`${root}/services#${service.slug}`} className={linkStyle}>{service.title}</Link></li>)}
            </ul>
          </nav>
          <div>
            <h2 className="mb-4 text-lg font-semibold text-paper">Nous joindre</h2>
            <ul className="grid gap-3">
              <li><ToFill>Téléphone à compléter</ToFill></li>
              <li><ToFill>E-mail à compléter</ToFill></li>
              <li><ToFill>Adresse à compléter</ToFill></li>
            </ul>
          </div>
        </div>
        <p className="mt-16 border-t border-white/15 pt-6 text-paper">© 2026 UGS Sécurité</p>
      </div>
    </footer>
  );
}
