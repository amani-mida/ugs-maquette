import type { Metadata } from "next";
import { Heading, ToFill } from "@/components/m2/ui";
import { QuoteForm } from "@/components/quote-form";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = { title: "Contact et devis" };

const contacts = ["Téléphone", "E-mail", "Adresse", "Horaires du bureau"];
const steps = ["Vous décrivez votre site", "Nous venons le visiter", "Vous recevez un devis détaillé"];

export default function M2ContactPage() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="m2-glow absolute inset-x-0 top-0 h-[820px] [mask-image:linear-gradient(#000_55%,transparent)]" />
      <div className="shell relative grid gap-14 pt-36 pb-24 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:pt-48 lg:pb-36">
        <div>
          <Heading as="h1" label="Contact et devis">Parlons de <em>votre site</em></Heading>
          <p className="mt-7 max-w-[440px] text-lg leading-[1.55] text-paper">Quelques lignes suffisent. Plus vous êtes précis, plus notre réponse le sera.</p>
          <ol className="mt-10 grid gap-4">
            {steps.map((step, index) => (
              <li key={step} className="flex items-center gap-4 text-lg text-paper">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-signal font-semibold text-onsignal">{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <dl className="mt-12 divide-y divide-line rounded-2xl bg-panel px-7 py-2">
            {contacts.map((contact) => (
              <div key={contact} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <dt className="font-medium text-paper">{contact}</dt>
                <dd><ToFill>À compléter</ToFill></dd>
              </div>
            ))}
          </dl>
        </div>
        <Reveal><QuoteForm kind="full" /></Reveal>
      </div>
    </section>
  );
}
