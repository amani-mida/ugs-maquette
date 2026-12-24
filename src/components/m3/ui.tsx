import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import { MaskLine } from "./motion";

/** Emblème UGS. Le liseré blanc le détache des fonds sombres. */
export function Emblem({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/logo-ugs.png"
      alt=""
      width={640}
      height={654}
      sizes="200px"
      className={`w-auto [filter:var(--emblem-outline)] ${className}`}
    />
  );
}

const roll = "transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]";

const buttonStyles = {
  signal: "bg-signal text-onsignal hover:bg-signal-hover",
  dark: "on-dark bg-black text-paper hover:bg-panel",
};

export function Button({
  href,
  children,
  tone = "signal",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: keyof typeof buttonStyles;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group/button inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 text-base font-medium transition-colors duration-300 lg:text-lg lg:leading-[1.2] ${buttonStyles[tone]} ${className}`}
    >
      {/* Au survol, le texte monte et sa copie prend sa place. */}
      <span className="relative block overflow-hidden">
        <span className={`block group-hover/button:-translate-y-full ${roll}`}>{children}</span>
        <span aria-hidden="true" className={`absolute inset-0 translate-y-full text-center group-hover/button:translate-y-0 ${roll}`}>{children}</span>
      </span>
    </Link>
  );
}

type Line = { text: string; style?: "solid" | "outline" | "signal" };

const lineStyles = { solid: "text-heading", outline: "text-(--h1-accent)", signal: "text-(--h1-accent)" };
const sizes = {
  hero: "text-[clamp(1.875rem,10.3vw,5rem)] leading-[1.14] lg:text-[clamp(3.75rem,6.4vw,6.25rem)]",
  page: "text-[clamp(1.25rem,6.5vw,3.25rem)] leading-[1.18] lg:text-[clamp(2.25rem,4.2vw,4.25rem)]",
  section: "text-[clamp(1.5rem,5vw,2.5rem)] leading-[1.18] lg:text-[clamp(2.25rem,3.3vw,3rem)]",
};

/** Titre en lignes révélées l'une après l'autre. Seuls les h1 ont une ligne d'accent, les h2 sont unis. */
export function Title({
  lines,
  as: Tag = "h2",
  size = Tag === "h1" ? "page" : "section",
  className = "",
}: {
  lines: Line[];
  as?: "h1" | "h2";
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <Tag className={`display ${sizes[size]} ${className}`}>
      {lines.map((line, index) => (
        <MaskLine key={line.text} delay={index * 0.12} className={`${Tag === "h2" ? "text-heading" : lineStyles[line.style ?? "solid"]}`}>
          {line.text}{" "}
        </MaskLine>
      ))}
    </Tag>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <Reveal as="p" className={`eyebrow mb-3 text-accent ${className}`}>
      {children}
    </Reveal>
  );
}

export function Marquee({ items, className = "" }: { items: readonly ReactNode[]; className?: string }) {
  return (
    <div className={`fade-x overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee">
        {[false, true].map((isCopy) => (
          <ul key={String(isCopy)} aria-hidden={isCopy} className="flex shrink-0 items-center">
            {[...items, ...items].map((item, index) => (
              <li key={index} aria-hidden={index >= items.length} className="flex shrink-0 items-center">
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
