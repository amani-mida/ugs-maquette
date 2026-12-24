import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { Button, Marquee, Title } from "@/components/ui";
import { images } from "@/lib/images";

const clients = ["Lagune", "Orbis", "Hôtel Palmier", "Nordway", "Atelier 9", "Kora", "Meridia"];

function StarFlourish() {
  return (
    <svg viewBox="0 0 220 84" className="h-[.8em] w-auto shrink-0" fill="none" aria-hidden="true">
      <path
        d="M2 58c18 14 42 12 48-2 4-10-8-16-14-8-8 12 10 30 44 30 32 0 52-8 66-20 10-9 22-4 18 6-4 9-18 6-16-4 4-14 34-4 70 8"
        className="stroke-paper" strokeWidth="2" strokeLinecap="round"
      />
      <path d="M112 0l11.500 26.500 28.500 2.600-21.500 19 6.300 28L112 61.500 87.200 76l6.300-28L72 29l28.500-2.600Z" className="fill-tint" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative flex min-h-[790px] flex-col overflow-hidden bg-ink pt-[74px] light:bg-ink light:max-lg:pt-[430px] lg:min-h-[max(100svh,860px)] lg:pt-[86px]">
      <div className="absolute inset-y-0 right-0 w-full max-lg:left-[22%] lg:w-[62%] light:max-lg:bottom-auto light:max-lg:left-0 light:max-lg:h-[430px] light:lg:w-[44%]">
        <Image
          src={images.hero}
          alt="Agent de sécurité en costume, main à l'oreillette"
          fill
          preload
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-cover object-[50%_0%] lg:object-[50%_18%]"
        />
        <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/30 via-45% to-transparent light:hidden" />
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent to-50% max-lg:from-black max-lg:to-75% light:hidden" />
      <div className="shell relative flex grow flex-col justify-end py-10 lg:justify-center lg:py-14">
        <div className="relative">
          <Title
            as="h1"
            size="hero"
            lines={[{ text: "Une sécurité" }, { text: "que l'on peut" }, { text: "vérifier", style: "outline" }]}
          />
          <Reveal delay={0.5} className="absolute bottom-0 left-[5.05em] text-[clamp(1.875rem,10.3vw,5rem)] leading-[1.14] lg:text-[clamp(3.75rem,6.4vw,6.25rem)] max-sm:hidden">
            <StarFlourish />
          </Reveal>
        </div>
        <Reveal as="p" delay={0.4} className="mt-9 max-w-[600px] text-lg leading-[1.3] text-paper">
          Gardiennage, rondes mobiles et assistance pour les entreprises, les événements et les résidences. Chaque service est consigné.
        </Reveal>
        <Reveal delay={0.5} className="mt-7">
          <Button href="/contact">Prendre rendez-vous</Button>
        </Reveal>
      </div>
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
