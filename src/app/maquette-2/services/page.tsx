import type { Metadata } from "next";
import { ServiceIcon } from "@/components/m2/blocks";
import { ContactBand, Cta, PageIntro, Photo } from "@/components/m2/ui";
import { services } from "@/lib/content";
import { images } from "@/lib/images";
import { contactHref } from "@/lib/m2";

export const metadata: Metadata = { title: "Nos services" };

export default function M2ServicesPage() {
  return (
    <>
      <PageIntro
        label="Nos services"
        title={<>Le bon dispositif, <em>au bon endroit</em></>}
        text="Six services, à prendre séparément ou à combiner sous un seul contrat."
        image={images.controlRoom}
        alt="Salle de surveillance"
      />
      <nav aria-label="Aller à un service" className="shell flex flex-wrap gap-2.5 pb-20">
        {services.map((service) => (
          <a key={service.slug} href={`#${service.slug}`} className="grid min-h-11 place-items-center rounded-full border border-line px-5 text-paper transition-colors hover:border-accent hover:text-accent">
            {service.title}
          </a>
        ))}
      </nav>
      <div className="shell grid gap-20 pb-28 lg:gap-32 lg:pb-40">
        {services.map((service, index) => (
          <section key={service.slug} id={service.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <Photo src={service.image} position={service.position} sizes="(min-width: 1024px) 50vw, 100vw" className={`aspect-[5/4] ${index % 2 ? "lg:order-2" : ""}`} />
            <div>
              <ServiceIcon slug={service.slug} className="size-12 text-accent" />
              <h2 className="mt-5 text-[clamp(1.875rem,3.2vw,2.75rem)] leading-[1.12] font-medium tracking-[-0.03em] text-balance text-paper">{service.title}</h2>
              <p className="mt-4 text-lg leading-[1.55]">{service.intro.paragraphs[0]}</p>
              <ul className="mt-7 divide-y divide-line border-y border-line">
                {service.covers.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 py-3.5 text-paper">
                    <span aria-hidden="true" className="star mt-1 size-4 shrink-0 bg-signal" />
                    {item}
                  </li>
                ))}
              </ul>
              <Cta href={contactHref} tone="outline" className="mt-8">Demander un devis</Cta>
            </div>
          </section>
        ))}
      </div>
      <ContactBand />
    </>
  );
}
