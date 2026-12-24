import Image from "next/image";
import { LogoSlots, RoleGrid, ServiceGrid } from "@/components/m2/blocks";
import { SectorExplorer } from "@/components/m2/sector-explorer";
import { ContactBand, Cta, Heading, Photo, ToFill } from "@/components/m2/ui";
import { Reveal } from "@/components/reveal";
import { images } from "@/lib/images";
import { commitments, contactHref, root } from "@/lib/m2";

const faces = [
  { src: images.suit, position: "36% 0%" },
  { src: images.leader, position: "center" },
  { src: images.operator, position: "center" },
];

export default function M2HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="m2-glow absolute inset-x-0 top-0 h-[900px] [mask-image:linear-gradient(#000_60%,transparent)]" />
        <div className="shell relative pt-32 text-center lg:pt-44">
          <h1 className="mx-auto max-w-[19ch] text-[clamp(2.375rem,6vw,5rem)] leading-[1.1] font-medium tracking-[-0.035em] text-balance text-paper">
            Nous{" "}
            <span className="whitespace-nowrap">protégeons{" "}<span aria-hidden="true" className="mx-1 hidden h-[.82em] items-center rounded-full bg-paper p-[.06em] align-[-.08em] sm:inline-flex">
              {faces.map((face) => (
                <span key={face.src} className="relative -ml-[.2em] size-[.7em] overflow-hidden rounded-full border-2 border-paper first:ml-0">
                  <Image src={face.src} alt="" fill sizes="80px" style={{ objectPosition: face.position }} className="object-cover" />
                </span>
              ))}
            </span></span>{" "}
            ce qui compte pour vous, <em>jour et nuit</em>
          </h1>
          <p className="mx-auto mt-6 max-w-[560px] text-lg leading-[1.5] text-paper lg:text-xl">
            Des agents formés et encadrés pour vos entreprises, vos événements et vos résidences.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Cta href={contactHref}>Demander un devis</Cta>
            <Cta href={`${root}/services`} tone="outline">Voir nos services</Cta>
          </div>
          <div className="relative mt-14 lg:mt-20">
            <svg viewBox="0 0 60 60" aria-hidden="true" className="absolute -top-14 -left-4 hidden size-14 stroke-signal lg:block" fill="none" strokeWidth="4" strokeLinecap="round">
              <path d="M48 26V6M36 38 12 14M28 50H6" />
            </svg>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-panel sm:aspect-[16/9] lg:aspect-[2/1]">
              <Image src={images.hero} alt="Agent de sécurité en costume, main à l'oreillette" fill preload sizes="(min-width: 1400px) 1300px, 100vw" className="object-cover object-[50%_25%]" />
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-24 lg:py-36">
        <Heading label="À propos" action={<Cta href={`${root}/a-propos`} tone="outline">Mieux nous connaître</Cta>}>
          Une équipe <em>présente</em> sur le terrain
        </Heading>
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.25fr_1fr_.8fr]">
          <Photo src={images.lobby} sizes="(min-width: 1024px) 40vw, 100vw" className="min-h-[340px]" />
          <Reveal className="flex flex-col justify-center py-4 text-lg leading-[1.6] lg:px-6">
            <p>Un bon dispositif commence par une visite. Nous regardons vos accès, vos horaires et vos points faibles avant de proposer quoi que ce soit.</p>
            <p className="mt-5">Ensuite, chaque agent connaît son poste, ses consignes et la personne à prévenir.</p>
          </Reveal>
          <div className="flex min-h-[260px] flex-col justify-between rounded-2xl bg-mark p-7 text-onmark">
            <p className="text-lg font-semibold">Notre expérience</p>
            <div>
              <p className="w-fit rounded-md border border-dashed border-onmark/70 px-2 py-0.5">Nombre d&apos;années à compléter</p>
              <p className="mt-3 text-xl leading-[1.3] font-medium">au service de la sécurité des personnes et des biens.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="shell pb-24 lg:pb-36">
        <Heading label="Nos services" action={<Cta href={`${root}/services`}>Tous nos services</Cta>}>
          Une <em>protection</em> pour chaque besoin
        </Heading>
        <div className="mt-12"><ServiceGrid /></div>
      </section>

      <section className="shell pb-24 lg:pb-36">
        <Heading label="Nos secteurs d'intervention" action={<Cta href={`${root}/secteurs`} tone="outline">Tous les secteurs</Cta>}>
          Chaque lieu a <em>ses risques</em>
        </Heading>
        <div className="mt-12"><SectorExplorer /></div>
      </section>

      <section className="border-y border-line bg-black py-24 lg:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Heading label="Nos engagements">Ce que vous pouvez <em>exiger</em> de nous</Heading>
          <dl className="divide-y divide-line">
            {commitments.map((item) => (
              <Reveal key={item.title} className="py-7 first:pt-0 last:pb-0">
                <dt className="text-2xl font-medium tracking-tight text-paper">{item.title}</dt>
                <dd className="mt-2 max-w-[520px] text-lg leading-[1.55]">{item.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell py-24 lg:py-36">
        <Heading label="Nos équipes" action={<Cta href={`${root}/equipes`} tone="outline">Découvrir les équipes</Cta>}>
          Des métiers <em>complémentaires</em>
        </Heading>
        <div className="mt-12"><RoleGrid /></div>
      </section>

      <section className="shell pb-24 lg:pb-32">
        <Heading label="Nos références" action={<Cta href={`${root}/references`} tone="outline">Voir nos références</Cta>}>
          Ils nous font <em>confiance</em>
        </Heading>
        <div className="mt-12"><LogoSlots /></div>
        <p className="mt-5"><ToFill>Ajoutez ici les logos des clients qui ont donné leur accord</ToFill></p>
      </section>

      <ContactBand />
    </>
  );
}
