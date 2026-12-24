import type { Metadata } from "next";
import { RoleGrid } from "@/components/m2/blocks";
import { Cta, Heading, PageIntro, Photo, ToFill } from "@/components/m2/ui";
import { Reveal } from "@/components/reveal";
import { images } from "@/lib/images";
import { contactHref, path } from "@/lib/m2";

export const metadata: Metadata = { title: "Nos équipes" };

const leaders = ["Direction générale", "Direction des opérations", "Ressources humaines"];

export default function M2TeamsPage() {
  return (
    <>
      <PageIntro
        label="Nos équipes"
        title={<>Des agents <em>préparés</em>, jamais livrés à eux-mêmes</>}
        text="Un agent efficace connaît son site, sait à qui parler et peut compter sur son encadrement."
        image={images.radio}
        alt="Radio portative fixée à un équipement"
      />
      <section className="shell pb-24 lg:pb-36">
        <Heading label="Les métiers">Qui <em>veille</em> sur votre site</Heading>
        <div className="mt-12"><RoleGrid /></div>
      </section>
      <section className="border-y border-line bg-black py-24 lg:py-32">
        <div className="shell">
          <Heading label="Le parcours d'un agent">De l&apos;entretien à la <em>prise de poste</em></Heading>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {path.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 0.08} className="border-t-2 border-signal pt-6">
                <p className="text-4xl font-medium tracking-tight text-accent">{index + 1}</p>
                <h3 className="mt-4 text-[1.375rem] font-medium tracking-tight text-paper">{step.title}</h3>
                <p className="mt-2 leading-[1.55]">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <section className="shell py-24 lg:py-36">
        <Heading label="L'encadrement">Les personnes <em>responsables</em></Heading>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {leaders.map((leader) => (
            <li key={leader} className="flex min-h-[300px] flex-col justify-between rounded-2xl bg-panel p-7">
              <ToFill>Photo à ajouter</ToFill>
              <div>
                <p className="mb-3"><ToFill>Nom à compléter</ToFill></p>
                <h3 className="text-[1.375rem] font-medium tracking-tight text-paper">{leader}</h3>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="shell grid items-center gap-10 pb-28 lg:grid-cols-2 lg:gap-20 lg:pb-40">
        <Photo src={images.street} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3]" />
        <div>
          <Heading label="Recrutement">Et si vous <em>rejoigniez</em> l&apos;équipe ?</Heading>
          <p className="mt-6 max-w-[460px] text-lg leading-[1.55]">Présentez-vous en quelques lignes et dites-nous quel métier vous intéresse.</p>
          <Cta href={contactHref} className="mt-8">Proposer ma candidature</Cta>
        </div>
      </section>
    </>
  );
}
