import type { Metadata } from "next";
import Image from "next/image";
import { DotMap } from "@/components/m3/dot-map";
import { QuoteForm } from "@/components/m3/quote-form";
import { Reveal } from "@/components/reveal";
import { Eyebrow, Title } from "@/components/m3/ui";
import { images } from "@/lib/m3/images";
import { site } from "@/lib/m3/site";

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
      <section className="on-dark relative overflow-hidden bg-ink pt-[74px] lg:pt-[86px]">
        <div className="absolute inset-y-0 right-0 w-full overflow-hidden max-lg:left-[24%] lg:w-[56%]">
          <Image
            src={images.hero}
            alt="Agent de sécurité qui répond à son oreillette"
            fill
            preload
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="settle object-cover object-[50%_12%] lg:object-[50%_17%]"
          />
          <div className="absolute inset-0 bg-ink/25" />
          <div className="absolute inset-0 bg-linear-to-r from-ink to-transparent to-55%" />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/60 via-35% to-transparent to-75% lg:via-ink/20" />
        <div className="shell relative flex min-h-[540px] flex-col justify-end pt-14 pb-24 lg:min-h-[620px] lg:justify-center lg:pt-16 lg:pb-32">
          <Eyebrow>Accueil / Contact</Eyebrow>
          <Title as="h1" size="hero" lines={[{ text: "Un accueil" }, { text: "qui répond.", style: "outline" }]} />
          <Reveal as="p" delay={0.2} className="mt-7 max-w-[480px] text-lg leading-[1.3] text-paper">
            Un devis sous un jour ouvré. Une alarme décrochée par notre propre équipe, à toute heure.
          </Reveal>
        </div>
      </section>

      <section>
        <div className="shell relative -mt-14 pb-10 text-center lg:-mt-20 lg:pb-14">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[30px]">
            {desks.map((desk, index) => (
              <Reveal key={desk.title} delay={index * 0.1} className="flex min-h-[230px] flex-col justify-between rounded-[20px] border border-line bg-ink px-4 py-[30px]">
                <h2 className="display text-[22px] text-heading">{desk.title}</h2>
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
