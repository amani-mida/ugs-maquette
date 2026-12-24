import Image from "next/image";
import { DotMap } from "@/components/m3/dot-map";
import { HiringBar } from "@/components/m3/hiring-bar";
import { Counter, Reveal } from "@/components/reveal";
import { DrawnLine, Parallax, PhotoReveal, ProgressList } from "@/components/m3/motion";
import { ServiceCard } from "@/components/m3/service-card";
import { Button, Eyebrow, Title } from "@/components/m3/ui";
import { regions, services } from "@/lib/m3/content";
import { images } from "@/lib/m3/images";

const graded = "object-cover brightness-75 saturate-[.8]";

export function Services() {
  return (
    <section className="shell section-y">
      <div className="mx-auto max-w-[900px] text-center">
        <Eyebrow>Services</Eyebrow>
        <Title lines={[{ text: "Ce que nous" }, { text: "protégeons.", style: "signal" }]} />
        <Reveal as="p" delay={0.2} className="mx-auto mt-6 max-w-[540px] leading-[1.3]">
          Six métiers, un seul système de rapport. Assemblez-les dans un même contrat.
        </Reveal>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-[30px]">
        {services.slice(0, 4).map((service, index) => (
          <Reveal key={service.slug} delay={index * 0.1}>
            <ServiceCard service={service} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Company() {
  return (
    <section className="bg-ink">
      <div className="shell section-y grid gap-12 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_504px]">
        <div className="flex flex-col justify-between gap-14">
          <div>
            <Eyebrow>L&apos;entreprise</Eyebrow>
            <Title lines={[{ text: "Une méthode" }, { text: "écrite, pas une" }, { text: "simple présence.", style: "outline" }]} />
          </div>
          <div className="grid gap-8 sm:grid-cols-[224px_1fr] sm:items-end lg:grid-cols-[180px_1fr] xl:grid-cols-[224px_1fr] xl:gap-[60px]">
            <PhotoReveal className="h-[300px] rounded-[10px]">
              <Image src={images.carNight} alt="Véhicule de patrouille à la tombée du jour" fill sizes="(min-width: 640px) 224px, 100vw" className={graded} />
            </PhotoReveal>
            <Reveal delay={0.15}>
              <dl className="grid grid-cols-2 divide-x divide-line text-lg">
                <div className="flex flex-col-reverse justify-end gap-3">
                  <dt>Rapports numériques</dt>
                  <dd className="display text-[42px] text-accent">24/7</dd>
                </div>
                <div className="flex flex-col-reverse justify-end gap-3 pl-8 lg:pl-[50px]">
                  <dt>Années de terrain</dt>
                  <dd className="display title-accent text-[42px]"><Counter to={15} /></dd>
                </div>
              </dl>
              <Button href="/maquette-3/about" className="mt-10 w-full">Découvrir l&apos;entreprise</Button>
            </Reveal>
          </div>
        </div>
        <PhotoReveal delay={0.1} className="min-h-[520px] rounded-[20px] lg:min-h-[676px]">
          <Image src={images.gate} alt="Agent en uniforme posté devant un portail" fill sizes="(min-width: 1024px) 504px, 100vw" className="object-cover brightness-[.6] saturate-50" />
        </PhotoReveal>
      </div>
    </section>
  );
}

export function Sectors() {
  return (
    <section className="shell section-y">
      <div className="text-center">
        <Eyebrow>Nos clients</Eyebrow>
        <Title lines={[{ text: "Trois secteurs." }, { text: "Un seul standard.", style: "outline" }]} />
      </div>
      <Reveal className="mt-10 grid overflow-hidden rounded-[20px] border border-line text-center lg:mt-14 lg:grid-cols-3">
        <article className="flex flex-col items-center gap-10 p-8 lg:min-h-[588px] lg:justify-between lg:p-[50px]">
          <h3 className="display text-[22px] text-heading lg:text-[30px]">Entreprises</h3>
          <div className="relative size-[220px] overflow-hidden rounded-full">
            <Image src={images.vest} alt="Agent de sécurité vu de dos" fill sizes="220px" className={`${graded} object-top`} />
          </div>
          <p className="max-w-[300px] leading-[1.3]">Sièges, parcs d&apos;activités et entrepôts où l&apos;accès se contrôle sans ralentir personne.</p>
        </article>
        <article className="flex flex-col items-center justify-between gap-10 bg-brand p-8 text-white lg:p-[50px]">
          <div>
            <h3 className="display text-[22px] text-tint lg:text-[30px]">Résidences</h3>
            <p className="mx-auto mt-5 max-w-[280px] leading-[1.3]">Cités fermées et villas suivies par les mêmes agents, semaine après semaine.</p>
          </div>
          <div className="relative aspect-[5/3] w-full overflow-hidden rounded-[10px]">
            <Image src={images.booth} alt="Gardien dans sa guérite éclairée, la nuit" fill sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover" />
          </div>
        </article>
        <article className="on-dark relative flex min-h-[460px] flex-col items-center justify-end p-8 lg:p-[50px]">
          <Image src={images.crowd} alt="Deux agents face à la foule d'un concert" fill sizes="(min-width: 1024px) 33vw, 100vw" className={graded} />
          <div className="absolute inset-0 bg-linear-to-t from-black via-black/70 via-30% to-transparent" />
          <h3 className="display relative text-[22px] text-heading lg:text-[30px]">Événements</h3>
          <p className="relative mt-5 max-w-[290px] leading-[1.3] text-paper">Concerts, salons et réceptions où tout se joue à l&apos;entrée et dans les flux.</p>
        </article>
      </Reveal>
    </section>
  );
}

export function Numbers() {
  const numbers = [
    { to: 320, suffix: "", label: "Agents en poste" },
    { to: 98, suffix: "%", label: "Contrats renouvelés" },
    { to: 2400, suffix: "+", label: "Sites protégés" },
  ];

  return (
    <section className="on-dark relative overflow-hidden bg-ink lg:min-h-[1150px]">
      <div className="absolute inset-x-0 bottom-0 h-[62%] lg:h-[74%]">
        <Parallax className="absolute inset-0">
          <Image src={images.lobby} alt="Agent en faction dans le hall d'un immeuble" fill sizes="100vw" className="object-cover object-[25%_center]" />
        </Parallax>
        <div className="absolute inset-x-0 -top-0.5 bottom-0 bg-linear-to-b from-ink from-2% via-transparent via-50% to-black/60" />
      </div>
      <div className="shell section-y relative pb-[340px]! text-center">
        <Eyebrow>Permanence</Eyebrow>
        <Title lines={[{ text: "Vos sites veillent." }, { text: "Nous aussi.", style: "outline" }]} />
        <Reveal delay={0.2} className="mx-auto mt-12 max-w-[1200px] rounded-[10px] border border-line bg-black/50 backdrop-blur-sm">
          <dl className="grid divide-line max-md:divide-y md:grid-cols-3 md:divide-x">
            {numbers.map((number) => (
              <div key={number.label} className="flex flex-col-reverse gap-2 py-9 text-lg">
                <dt>{number.label}</dt>
                <dd className="display text-[42px] text-heading"><Counter to={number.to} suffix={number.suffix} /></dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

const steps = [
  { title: "Diagnostic", text: "Nous parcourons le site, lisons l'historique et repérons les accès et angles morts." },
  { title: "Plan de couverture", text: "Vous recevez une consigne écrite : effectifs, circuits de ronde et règles d'alerte." },
  { title: "Mise en place", text: "Les agents formés à votre site prennent leur premier service avec un superviseur." },
  { title: "Rapports", text: "La main courante et les incidents arrivent chaque jour sur votre portail." },
];

export function Steps() {
  return (
    <section className="shell section-y">
      <div className="overflow-hidden rounded-[20px] border border-line bg-ink">
        <div className="px-6 py-12 lg:p-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow>Comment ça se passe</Eyebrow>
              <Title lines={[{ text: "De la visite" }, { text: "au premier poste.", style: "outline" }]} />
            </div>
            <Reveal delay={0.2} className="lg:pb-6">
              <Button href="/maquette-3/contact">Demander un diagnostic</Button>
            </Reveal>
          </div>
          <ProgressList className="mt-10">
            {steps.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                delay={index * 0.08}
                className="group grid gap-3 border-b border-line py-7 transition-colors hover:bg-black lg:grid-cols-[1fr_360px_345px] lg:items-center lg:gap-[50px] lg:px-[30px]"
              >
                <span className="eyebrow text-accent">Étape {index + 1}</span>
                <h3 className="display text-[24px] text-heading transition-colors group-hover:text-accent lg:text-right">{step.title}</h3>
                <p className="leading-[1.25]">{step.text}</p>
              </Reveal>
            ))}
          </ProgressList>
        </div>
        <p className="bg-brand px-6 py-[19px] text-center text-white">Chaque étape est documentée. Rien ne repose sur un accord verbal.</p>
      </div>
    </section>
  );
}

const screening = [
  { title: "Agrément vérifié", text: "Titre, identité et casier contrôlés avant l'embauche, puis chaque année.", image: images.watching, alt: "Agent devant un écran de contrôle" },
  { title: "120 heures de formation", text: "Désescalade, secourisme, incendie et consignes avant le premier poste seul.", image: images.operator, alt: "Opérateur en uniforme devant ses écrans" },
  { title: "Suivi permanent", text: "Des superviseurs passent sans prévenir, sur tous les horaires.", image: images.street, alt: "Agent de sécurité en patrouille dans la rue" },
];

export function Officers() {
  return (
    <section className="bg-ink">
      <div className="shell section-y text-center">
        <Eyebrow>Nos agents</Eyebrow>
        <Title lines={[{ text: "Contrôlés avant" }, { text: "d'être en uniforme.", style: "outline" }]} />
        <Reveal as="p" delay={0.2} className="mx-auto mt-7 max-w-[500px] text-lg leading-[1.25]">
          Même sélection et même formation pour tous. Aucune sous-traitance.
        </Reveal>
        <div className="relative mt-10 grid gap-14 lg:grid-cols-3 lg:gap-0">
          <DrawnLine className="absolute inset-x-[16.6%] top-[30px] h-px bg-line max-lg:hidden" />
          {screening.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.15} className="relative flex flex-col items-center">
              <span className="grid size-[60px] place-items-center rounded-full border border-line bg-black text-lg text-accent">{"ABC"[index]}</span>
              <span aria-hidden="true" className="h-10 w-px bg-line lg:h-20" />
              <h3 className="display text-[24px] text-heading">{item.title}</h3>
              <p className="mt-3 max-w-[330px] leading-[1.25]">{item.text}</p>
              <div className="relative mt-6 h-[150px] w-[200px] overflow-hidden rounded-[10px]">
                <Image src={item.image} alt={item.alt} fill sizes="200px" className={graded} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Clock() {
  return (
    <svg viewBox="0 0 140 140" className="size-[120px] stroke-tint lg:size-[140px]"  aria-hidden="true">
      {Array.from({ length: 12 }, (_, hour) => (
        <line key={hour} x1="70" x2="70" y1="2" y2={hour % 3 ? 8 : 13} strokeWidth={hour % 3 ? 2 : 4} transform={`rotate(${hour * 30} 70 70)`} />
      ))}
      <g className="origin-center animate-tick-slow"><line x1="70" y1="76" x2="98" y2="48" strokeWidth="4" /></g>
      <g className="origin-center animate-tick"><line x1="70" y1="80" x2="70" y2="18" strokeWidth="3.500" /></g>
      <circle cx="70" cy="70" r="7" className="fill-tint" />
    </svg>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="eyebrow">{label}</dt>
      <dd className="mt-2 font-medium text-paper">{value}</dd>
    </div>
  );
}

export function Response() {
  return (
    <section className="on-dark relative overflow-hidden bg-ink">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_50%_38%,transparent_0_78px,#ffffff08_79px_80px)]"
      />
      <div className="shell section-y relative">
        <div className="relative z-10 text-center">
          <Eyebrow>Intervention</Eyebrow>
          <Title lines={[{ text: "L'alarme sonne," }, { text: "le chrono démarre.", style: "outline" }]} />
          <Reveal as="p" delay={0.2} className="mx-auto mt-7 max-w-[580px] leading-[1.3]">
            Les alertes arrivent dans notre propre centre d&apos;appels. Les patrouilles sont réparties par zone pour rester proches de vous.
          </Reveal>
        </div>
        <div className="relative mx-auto mt-4 h-[420px] max-w-[1150px] lg:left-[5%] lg:h-[620px]">
          <Image
            src={images.suit}
            alt="Agent en costume sombre et lunettes noires"
            fill
            sizes="(min-width: 1150px) 1150px, 100vw"
            className="object-cover object-top [mask-image:radial-gradient(ellipse_50%_70%_at_50%_45%,#000_45%,transparent)]"
          />
        </div>
        <Reveal className="relative -mt-16 overflow-hidden rounded-[20px] border border-line bg-black text-center">
          <div className="grid items-center gap-10 px-6 py-14 lg:grid-cols-[1fr_1.650fr_1fr] lg:gap-0 lg:divide-x lg:divide-line">
            <dl className="grid gap-10 lg:gap-[90px]">
              <Fact label="24h/24" value="Centre d'appels" />
              <Fact label="40 véhicules" value="Patrouilles en service" />
            </dl>
            <div className="max-lg:order-first">
              <h3 className="display text-[22px] text-heading lg:text-[26px]">Délai moyen d&apos;arrivée</h3>
              <div className="mt-6 flex items-center justify-center gap-7">
                <Clock />
                <p className="flex items-end gap-2">
                  <span className="display text-[108px] leading-none text-accent"><Counter to={9} /></span>
                  <span className="pb-3 text-lg">min</span>
                </p>
              </div>
            </div>
            <dl className="grid gap-10 lg:gap-[90px]">
              <Fact label="Tous les circuits" value="Pointage GPS" />
              <Fact label="Avant la relève" value="Rapport d'incident" />
            </dl>
          </div>
          <p className="eyebrow bg-mark px-6 py-3 text-onmark">Moyenne de toutes les zones sur 12 mois.</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Coverage() {
  return (
    <section className="shell section-y">
      <Eyebrow>Couverture</Eyebrow>
      <Title lines={[{ text: "Des équipes" }, { text: "dans 14 villes.", style: "outline" }]} />
      <Reveal className="mt-10 overflow-hidden rounded-[20px] border border-line bg-ink lg:mt-14">
        <div className="grid lg:grid-cols-[340px_1fr]">
          <div className="flex flex-col items-center bg-brand px-6 py-7 text-white">
            <p className="display text-[100px] leading-none text-tint"><Counter to={14} /></p>
            <p className="mt-3">Villes couvertes</p>
            <DotMap className="mt-6 h-[200px] w-auto" />
          </div>
          <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
            {regions.map((region) => (
              <div key={region.name} className="flex flex-col bg-ink">
                <h3 className="eyebrow bg-black px-5 py-5 text-accent lg:px-[50px]">{region.name}</h3>
                <ul>
                  {region.cities.map((city) => (
                    <li key={city} className="border-t border-line px-5 py-[31px] font-medium text-paper lg:px-[50px]">{city}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <HiringBar />
      </Reveal>
    </section>
  );
}
