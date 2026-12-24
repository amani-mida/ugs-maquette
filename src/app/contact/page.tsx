import type { Metadata } from "next";
import Image from "next/image";
import { DotMap } from "@/components/dot-map";
import { QuoteForm } from "@/components/quote-form";
import { Reveal } from "@/components/reveal";
import { Eyebrow, Title } from "@/components/ui";
import { images } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Demandez un devis ou joignez notre permanence.",
};

const mail = { label: site.email, href: `mailto:${site.email}` };
const phone = { label: site.phone, href: site.phoneHref };
const desks = [
  { title: "Nouveaux contrats", link: mail, note: "Lun. au ven., 8h à 18h" },
  { title: "Permanence", link: phone, note: "Jour et nuit, toute l'année" },
  { title: "Recrutement", link: mail, note: "Postes ouverts dans 14 villes" },
  { title: "Facturation", link: mail, note: "Lun. au ven., 9h à 17h" },
];
const steps = [
  { title: "Vous décrivez le site", text: "Type de lieu, adresse et horaires à couvrir." },
  { title: "Nous répondons en un jour ouvré", text: "Un tarif indicatif et deux créneaux de visite." },
  { title: "Visite et consigne écrite", text: "Vous recevez un plan détaillé avant de signer." },
];
const offices = ["Abidjan", "Yamoussoukro", "Bouaké", "San-Pédro"];

export default function ContactPage() {
  return (
    <>
      <section className="pt-[74px] lg:pt-[86px]">
        <div className="shell pt-20 pb-[90px] text-center lg:pt-28 lg:pb-[160px]">
          <Eyebrow>Accueil / Contact</Eyebrow>
          <Title as="h1" size="hero" lines={[{ text: "Un accueil" }, { text: "qui répond.", style: "outline" }]} />
          <Reveal as="p" delay={0.2} className="mx-auto mt-7 max-w-[600px] text-lg leading-[1.3]">
            Un devis sous un jour ouvré. Une alarme décrochée par notre propre équipe, à toute heure.
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-[30px]">
            {desks.map((desk, index) => (
              <Reveal key={desk.title} delay={index * 0.1} className="flex min-h-[230px] flex-col justify-between rounded-[20px] border border-line bg-ink px-4 py-[30px]">
                <h2 className="display text-[22px] text-accent">{desk.title}</h2>
                <div>
                  <a href={desk.link.href} className="text-lg text-paper underline underline-offset-4 transition-colors hover:text-accent">{desk.link.label}</a>
                  <p className="eyebrow mt-3">{desk.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-ink">
        <div className="shell section-y grid gap-14 lg:grid-cols-2 xl:grid-cols-[1fr_660px]">
          <div>
            <Eyebrow>Demande de devis</Eyebrow>
            <Title lines={[{ text: "Parlez-nous" }, { text: "du site.", style: "outline" }]} />
            <ol className="mt-12 max-w-[440px] border-t border-line">
              {steps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[50px_1fr] border-b border-line py-6">
                  <span className="eyebrow pt-1.5 text-accent">0{index + 1}</span>
                  <div>
                    <h3 className="display text-[20px] text-heading">{step.title}</h3>
                    <p className="mt-2">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <Reveal><QuoteForm kind="full" /></Reveal>
        </div>
      </section>
      <section className="relative overflow-hidden">
        <Image src={images.facade} alt="" fill sizes="100vw" className="object-cover opacity-20" />
        <div className="absolute inset-0 bg-linear-to-t from-black to-transparent" />
        <div className="shell section-y relative text-center">
          <Eyebrow>Nos agences</Eyebrow>
          <Title lines={[{ text: "Quatre agences." }, { text: "Quatorze villes.", style: "outline" }]} />
          <Reveal className="mt-12 flex justify-center text-accent"><DotMap className="h-[340px] w-auto lg:h-[480px]" /></Reveal>
          <div className="mt-12 grid gap-y-10 divide-line sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
            {offices.map((office) => (
              <address key={office} className="px-6 not-italic">
                <h3 className="display text-[22px] text-heading lg:text-[19px] xl:text-[22px]">{office}</h3>
                <p className="mt-3">Adresse à compléter</p>
                <a href={site.phoneHref} className="mt-4 inline-block text-accent hover:underline">{site.phone}</a>
              </address>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
