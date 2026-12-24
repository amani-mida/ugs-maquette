import type { Metadata } from "next";
import { ContactBand, Heading, PageIntro, Photo, ToFill } from "@/components/m2/ui";
import { Reveal } from "@/components/reveal";
import { images } from "@/lib/images";
import { commitments } from "@/lib/m2";

export const metadata: Metadata = { title: "À propos" };

const facts = ["Année de création", "Nombre d'agents", "Villes couvertes", "Agrément"];

export default function M2AboutPage() {
  return (
    <>
      <PageIntro
        label="À propos"
        title={<>La sécurité est une affaire de <em>présence</em></>}
        text="UGS Sécurité assure le gardiennage, l'assistance et la sécurité des personnes et des biens."
        image={images.tower}
        alt="Immeuble de bureaux"
      />
      <section className="shell pb-24 lg:pb-32">
        <dl className="grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact} className="bg-panel p-7">
              <dt className="text-lg font-medium text-paper">{fact}</dt>
              <dd className="mt-4"><ToFill>À compléter</ToFill></dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="shell grid items-center gap-12 pb-24 lg:grid-cols-2 lg:gap-20 lg:pb-36">
        <Photo src={images.gate} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3]" />
        <div>
          <Heading label="Notre façon de travailler">Regarder <em>avant</em> de proposer</Heading>
          <Reveal className="mt-7 grid gap-5 text-lg leading-[1.6]">
            <p>Deux sites voisins n&apos;ont pas les mêmes risques. Nous visitons le vôtre de jour et, si besoin, de nuit.</p>
            <p>Vous recevez ensuite un dispositif précis : les postes, les horaires, les rondes et les consignes. Rien n&apos;est mis en place sans votre accord.</p>
          </Reveal>
        </div>
      </section>
      <section className="shell pb-24 lg:pb-36">
        <Heading label="Nos engagements">Trois choses sur lesquelles <em>compter</em></Heading>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {commitments.map((item) => (
            <Reveal key={item.title} className="rounded-2xl bg-panel p-8">
              <h3 className="text-2xl font-medium tracking-tight text-paper">{item.title}</h3>
              <p className="mt-3 text-lg leading-[1.55]">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <ContactBand />
    </>
  );
}
