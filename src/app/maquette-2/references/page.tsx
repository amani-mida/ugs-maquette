import type { Metadata } from "next";
import { LogoSlots } from "@/components/m2/blocks";
import { ContactBand, Heading, PageIntro, ToFill } from "@/components/m2/ui";
import { images } from "@/lib/images";

export const metadata: Metadata = { title: "Nos références" };

const cases = ["Entreprise", "Résidence", "Événement"];
const rows = ["Client", "Le besoin", "Le dispositif", "Le résultat"];

export default function M2ReferencesPage() {
  return (
    <>
      <PageIntro
        label="Nos références"
        title={<>Le terrain <em>parle</em> pour nous</>}
        text="Les organisations qui nous confient leurs sites et ce que nous y faisons."
        image={images.facade}
        alt="Façade d'immeuble"
      />
      <section className="shell pb-24 lg:pb-36">
        <Heading label="Nos clients">Ils nous font <em>confiance</em></Heading>
        <div className="mt-12"><LogoSlots count={10} /></div>
      </section>
      <section className="shell pb-24 lg:pb-36">
        <Heading label="Réalisations">Trois missions <em>en détail</em></Heading>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {cases.map((title) => (
            <article key={title} className="rounded-2xl bg-panel p-8">
              <h3 className="text-2xl font-medium tracking-tight text-paper">{title}</h3>
              <dl className="mt-6 divide-y divide-line border-t border-line">
                {rows.map((row) => (
                  <div key={row} className="flex items-center justify-between gap-4 py-4">
                    <dt className="text-paper">{row}</dt>
                    <dd><ToFill>À compléter</ToFill></dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>
      <section className="shell pb-24 lg:pb-36">
        <figure className="rounded-3xl border border-line p-8 lg:p-16">
          <blockquote className="max-w-[24ch] text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.2] font-medium tracking-[-0.03em] text-paper">
            Le témoignage d&apos;un client prendra place ici, <em>avec ses mots.</em>
          </blockquote>
          <figcaption className="mt-8"><ToFill>Nom, fonction et entreprise à compléter</ToFill></figcaption>
        </figure>
      </section>
      <ContactBand />
    </>
  );
}
