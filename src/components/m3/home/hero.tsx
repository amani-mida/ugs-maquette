import { Reveal } from "@/components/reveal";
import { Button, Marquee, Title } from "@/components/m3/ui";
import { HeroContent } from "@/components/m3/motion";
import { HeroVideo } from "./hero-video";

const clients = ["Lagune", "Orbis", "Hôtel Palmier", "Nordway", "Atelier 9", "Kora", "Meridia"];

export function Hero() {
  return (
    <section className="on-dark relative flex min-h-svh flex-col overflow-hidden bg-black pt-[74px] lg:pt-[86px]">
      <HeroVideo />
      <HeroContent className="shell relative flex grow flex-col justify-end pt-24 pb-10 lg:pb-14">
        <Title
          as="h1"
          size="hero"
          lines={[{ text: "Une sécurité" }, { text: "que l'on peut" }, { text: "vérifier", style: "outline" }]}
        />
        <Reveal as="p" delay={0.4} className="mt-9 max-w-[600px] text-lg leading-[1.3] text-paper">
          Gardiennage, rondes mobiles et assistance pour les entreprises, les événements et les résidences. Chaque service est consigné.
        </Reveal>
        <Reveal delay={0.5} className="mt-7">
          <Button href="/maquette-3/contact">Prendre rendez-vous</Button>
        </Reveal>
      </HeroContent>
      <div className="relative bg-brand text-white">
        <div className="shell grid items-center gap-4 py-7 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-14">
          <p className="eyebrow">Ils nous confient leurs sites</p>
          <Marquee
            items={clients.map((client) => (
              <span key={client} className="flex items-center gap-2.5 pr-14 text-xl font-semibold tracking-tight">
                <span className="star size-5 bg-tint" />
                {client}
              </span>
            ))}
          />
        </div>
      </div>
    </section>
  );
}
