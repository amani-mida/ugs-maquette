import type { Metadata } from "next";
import { QuoteSection } from "@/components/m3/footer";
import { Reveal } from "@/components/reveal";
import { ServiceCard } from "@/components/m3/service-card";
import { Title } from "@/components/m3/ui";
import { services } from "@/lib/m3/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Entreprises, événements, rondes mobiles, résidences, gardiennage et supervision.",
};

const facts = [
  { value: String(services.length), label: "Métiers" },
  { value: "14", label: "Villes couvertes" },
  { value: "1", label: "Contrat et facture" },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-ink pt-[74px] lg:pt-[86px]">
        <div className="shell pt-14 pb-10 lg:pt-20 lg:pb-14">
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_480px]">
            <Title as="h1" lines={[{ text: "Chaque poste" }, { text: "que nous tenons.", style: "outline" }]} />
            <Reveal as="p" delay={0.2} className="text-lg leading-[1.3]">
              Six métiers, des agents employés en direct et un seul système de rapport. Combinez-les librement.
            </Reveal>
          </div>
          <dl className="mt-10 grid grid-cols-3 divide-x divide-line border-y border-line">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse gap-2 px-3 py-7 lg:px-[30px]">
                <dt className="eyebrow">{fact.label}</dt>
                <dd className="display text-[42px] text-accent">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-[30px]">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 0.1}>
                <ServiceCard service={service} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <QuoteSection />
    </>
  );
}
