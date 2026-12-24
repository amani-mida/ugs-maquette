import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import { contactHref } from "@/lib/m2";

export function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.500 8h11M9 3.500 13.500 8 9 12.500" />
    </svg>
  );
}

const buttonTones = {
  solid: "bg-signal text-onsignal hover:bg-signal-hover",
  outline: "border border-accent/70 text-accent hover:bg-accent hover:text-onsignal",
};

export function Cta({ href, children, tone = "solid", className = "" }: { href: string; children: ReactNode; tone?: keyof typeof buttonTones; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 font-semibold transition-colors ${buttonTones[tone]} ${className}`}>
      {children}
      <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

/** Titre de section : repère à l'étoile du logo, puis titre. Le mot-clé se met entre `<em>`. */
export function Heading({ label, children, as: Tag = "h2", center = false, action }: { label: string; children: ReactNode; as?: "h1" | "h2"; center?: boolean; action?: ReactNode }) {
  const size = Tag === "h1" ? "text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.08]" : "text-[clamp(1.875rem,3.6vw,3.125rem)] leading-[1.12]";

  return (
    <Reveal className={center ? "flex flex-col items-center text-center" : "flex flex-col gap-6 md:flex-row md:items-end md:justify-between"}>
      <div>
        <p className={`mb-4 flex items-center gap-2.5 text-paper ${center ? "justify-center" : ""}`}>
          <span aria-hidden="true" className="star size-5 bg-signal" />
          {label}
        </p>
        <Tag className={`max-w-[20ch] font-medium tracking-[-0.03em] text-balance text-paper ${size}`}>{children}</Tag>
      </div>
      {action}
    </Reveal>
  );
}

export function Photo({ src, alt = "", sizes, position, className = "", children }: { src: string; alt?: string; sizes: string; position?: string; className?: string; children?: ReactNode }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-panel ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} style={{ objectPosition: position }} className="object-cover" />
      {children}
    </div>
  );
}

/** Information que seule l'entreprise peut fournir. */
export function ToFill({ children }: { children: ReactNode }) {
  return <span className="rounded-md border border-dashed border-hint/70 px-2 py-0.5 text-[.9em] text-hint">{children}</span>;
}

/** En-tête des pages intérieures. */
export function PageIntro({ label, title, text, image, alt, position }: { label: string; title: ReactNode; text: string; image: string; alt: string; position?: string }) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="m2-glow absolute inset-x-0 top-0 h-[720px] [mask-image:linear-gradient(#000_55%,transparent)]" />
      <div className="shell relative grid items-end gap-12 pt-36 pb-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-48 lg:pb-28">
        <div className="lg:pb-6">
          <Heading as="h1" label={label}>{title}</Heading>
          <Reveal as="p" delay={0.1} className="mt-7 max-w-[520px] text-lg leading-[1.55]">{text}</Reveal>
        </div>
        <Photo src={image} alt={alt} position={position} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3]" />
      </div>
    </section>
  );
}

export function ContactBand() {
  return (
    <section className="shell pb-24 lg:pb-32">
      <Reveal className="relative overflow-hidden rounded-3xl bg-panel px-6 py-16 text-center lg:py-24">
        <div aria-hidden="true" className="m2-glow absolute inset-0" />
        <div className="relative">
          <h2 className="mx-auto max-w-[20ch] text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance text-paper">
            Un site à protéger ? <em>Parlons-en.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-[440px] text-lg leading-[1.5] text-paper">Dites-nous où il se trouve et ce qui vous préoccupe. Nous venons le voir avec vous.</p>
          <Cta href={contactHref} className="mt-8">Demander un devis</Cta>
        </div>
      </Reveal>
    </section>
  );
}
