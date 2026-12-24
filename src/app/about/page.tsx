import type { Metadata } from "next";
import Image from "next/image";
import { Timeline } from "@/components/about/timeline";
import { QuoteSection } from "@/components/footer";
import { HiringBar } from "@/components/hiring-bar";
import { Counter, Reveal } from "@/components/reveal";
import { Button, Eyebrow, Title } from "@/components/ui";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "À propos",
  description: "Notre histoire, nos règles et les équipes qui tiennent vos postes.",
};

const rules = [
  { title: "Tout est écrit", text: "Chaque poste a sa consigne. Rien ne repose sur la mémoire.", icon: "M7 3h8l5 5v13H7zM15 3v5h5M10 13h7M10 17h7" },
  { title: "Emploi direct", text: "Nous recrutons, contrôlons et formons nous-mêmes chaque agent.", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-5 4-7 8-7s8 2 8 7" },
  { title: "Un responsable", text: "Un superviseur nommé décroche. Vous ne passez pas par un standard.", icon: "M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4c0 1-1 2-2 2C10 21 3 14 3 6c0-1 1-2 2-2Z" },
  { title: "Le calme d'abord", text: "Nos agents apprennent à parler avant d'avoir à intervenir.", icon: "M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5" },
];

const team = [
  { name: "Nom Prénom", role: "Direction des opérations", image: images.leader },
  { name: "Nom Prénom", role: "Formation", image: images.suit },
  { name: "Nom Prénom", role: "Centre d'appels", image: images.screens },
  { name: "Nom Prénom", role: "Relation clients", image: images.gate },
];

const training = [
  { hours: "32 h", title: "Désescalade et gestion des conflits" },
  { hours: "24 h", title: "Secourisme et incendie" },
  { hours: "40 h", title: "Rondes, consignes et rapports" },
  { hours: "24 h", title: "Mise en situation sur site" },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink pt-[74px] lg:pt-[86px]">
        <div className="shell grid items-end gap-10 py-20 lg:grid-cols-[1fr_440px] lg:py-28">
          <div>
            <Eyebrow>Accueil / À propos</Eyebrow>
            <Title as="h1" size="hero" lines={[{ text: "Quinze ans" }, { text: "de poste.", style: "outline" }]} />
          </div>
          <Reveal delay={0.2}>
            <p className="text-lg leading-[1.3]">
              Tout a commencé avec deux agents et un immeuble de bureaux. Les équipes ont grandi, la règle est restée : une consigne écrite et des personnes formées.
            </p>
            <dl className="mt-8 grid grid-cols-2 divide-x divide-line">
              <div className="flex flex-col-reverse gap-1"><dt>Création</dt><dd className="display text-[42px] text-heading">2011</dd></div>
              <div className="flex flex-col-reverse gap-1 pl-8"><dt>Agents en poste</dt><dd className="display text-[42px] text-heading"><Counter to={320} /></dd></div>
            </dl>
          </Reveal>
        </div>
        <div className="relative h-[380px] lg:h-[620px]">
          <Image src={images.corridor} alt="Silhouette d'un agent traversant un hall" fill preload sizes="100vw" className="object-cover brightness-[.6] saturate-50" />
          <div className="absolute inset-0 bg-linear-to-b from-ink to-transparent to-40%" />
        </div>
      </section>

      <section className="bg-ink">
        <div className="shell section-y">
          <div className="text-center">
            <Eyebrow>Notre histoire</Eyebrow>
            <Title lines={[{ text: "Fondée par ceux" }, { text: "qui tenaient le poste.", style: "outline" }]} />
          </div>
          <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[360px_1fr] xl:grid-cols-[500px_1fr] xl:gap-20">
            <Reveal className="relative h-[420px] overflow-hidden rounded-[20px] lg:h-[532px]">
              <Image src={images.street} alt="Agent de sécurité de dos dans une rue animée" fill sizes="(min-width: 1024px) 500px, 100vw" className="object-cover brightness-[.65] saturate-[.7]" />
            </Reveal>
            <div className="flex flex-col justify-between gap-12">
              <Reveal>
                <p className="max-w-[690px] text-xl leading-[1.3] font-medium text-paper">
                  Nos fondateurs ont passé dix ans sur le terrain. Ils ont vu ce que devient un contrat gagné sur le prix : des rondes oubliées et des rapports en retard.
                </p>
                <p className="mt-5 max-w-[660px] leading-[1.3]">
                  L&apos;entreprise est née pour faire l&apos;inverse. Nous embauchons en direct, formons 120 heures et partageons nos chiffres avec nos clients.
                </p>
              </Reveal>
              <Reveal delay={0.15} className="grid gap-5 sm:grid-cols-[1fr_2fr]">
                <div className="flex min-h-[220px] flex-col justify-between rounded-[20px] bg-mark p-[30px] text-onmark lg:min-h-[305px]">
                  <p className="text-lg">Années de terrain</p>
                  <p className="display text-[72px] leading-none"><Counter to={15} /></p>
                </div>
                <div className="grid grid-cols-2 divide-x divide-line rounded-[20px] border border-line bg-black">
                  {[["24/7", "Rapports numériques"], ["2400+", "Sites protégés"]].map(([value, label]) => (
                    <div key={label} className="flex min-h-[220px] flex-col justify-between p-6 lg:p-[30px]">
                      <p className="display text-[31px] text-heading">{value}</p>
                      <p>{label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="shell section-y">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Eyebrow>Nos engagements</Eyebrow>
            <Title lines={[{ text: "Quatre règles." }, { text: "Zéro exception.", style: "outline" }]} />
            <Reveal as="p" delay={0.2} className="mt-6 max-w-[500px] text-lg leading-[1.3]">
              Elles valent pour un gardien de nuit comme pour un dispositif de deux cents agents.
            </Reveal>
          </div>
          <Button href="/contact" className="self-start lg:self-center">Prendre rendez-vous</Button>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-[30px]">
          {rules.map((rule, index) => (
            <Reveal key={rule.title} delay={index * 0.1} className="flex min-h-[300px] flex-col justify-between rounded-[20px] border border-line bg-ink p-[30px]">
              <svg viewBox="0 0 24 24" className="size-11 text-accent" fill="none" stroke="currentColor" strokeWidth="1.200" strokeLinejoin="round" aria-hidden="true"><path d={rule.icon} /></svg>
              <div>
                <h3 className="display text-[21px] text-accent lg:text-[17px] xl:text-[21px]">{rule.title}</h3>
                <p className="mt-3 leading-[1.25]">{rule.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Timeline
        heading={
          <div>
            <Eyebrow>Parcours</Eyebrow>
            <Title className="lg:text-[clamp(2rem,6.4vh,4.25rem)]!" lines={[{ text: "Quinze ans," }, { text: "étape par étape.", style: "outline" }]} />
          </div>
        }
      />

      <section className="on-dark relative overflow-hidden bg-black">
        <div className="absolute inset-x-0 top-0 h-[700px]">
          <Image src={images.torch} alt="" fill sizes="100vw" className="object-cover opacity-45" />
          <div className="absolute inset-0 bg-linear-to-b from-black via-transparent to-black" />
        </div>
        <div className="shell section-y relative text-center">
          <Eyebrow>Direction</Eyebrow>
          <Title lines={[{ text: "Qui pilote" }, { text: "les opérations.", style: "outline" }]} />
          <Reveal className="mx-auto mt-16 grid max-w-[990px] grid-cols-2 gap-4 rounded-[20px] border border-line bg-ink p-4 lg:mt-24 lg:grid-cols-4 lg:gap-5 lg:p-5">
            {team.map((member) => (
              <article key={member.role} className="overflow-hidden rounded-[10px] bg-mark text-onmark">
                <div className="relative h-[210px]">
                  <Image src={member.image} alt="" fill sizes="(min-width: 1024px) 220px, 50vw" className="object-cover object-top brightness-75 saturate-50" />
                </div>
                <div className="px-3 py-4">
                  <h3 className="display text-lg">{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="shell pb-[90px] lg:pb-[160px]">
        <div className="overflow-hidden rounded-[20px] border border-line">
          <div className="grid gap-12 px-6 py-12 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_380px] 2xl:grid-cols-[1fr_455px] lg:gap-10 lg:p-12 xl:gap-[50px] xl:p-20">
            <div>
              <Eyebrow>Formation</Eyebrow>
              <Title lines={[{ text: "120 heures avant" }, { text: "un poste seul.", style: "outline" }]} />
              <Reveal as="p" delay={0.2} className="mt-7 max-w-[520px] text-lg leading-[1.25]">
                Même programme pour chaque recrue, quelle que soit son expérience, avec un recyclage chaque année.
              </Reveal>
              <ul className="mt-10 border-t border-line">
                {training.map((module) => (
                  <li key={module.title} className="flex items-center justify-between gap-6 border-b border-line py-[22px]">
                    <span className="eyebrow shrink-0 text-accent">{module.hours}</span>
                    <span className="text-right font-medium text-paper">{module.title}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Reveal className="flex flex-col overflow-hidden rounded-[20px] border border-line">
              <div className="relative min-h-[400px] grow">
                <Image src={images.crowd} alt="Agents en service devant une foule" fill sizes="(min-width: 1024px) 455px, 100vw" className="object-cover object-bottom brightness-75 saturate-50" />
              </div>
              <p className="flex items-center justify-between p-5 text-lg text-accent">
                <span className="display text-[31px] text-heading"><Counter to={120} /></span>
                Heures par agent
              </p>
            </Reveal>
          </div>
          <HiringBar tone="signal" />
        </div>
      </section>
      <QuoteSection />
    </>
  );
}
