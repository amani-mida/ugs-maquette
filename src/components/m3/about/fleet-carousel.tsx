"use client";

import Image from "next/image";
import { useEffect, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Button } from "@/components/m3/ui";

/**
 * Carrousel en cercle : le sujet du centre est grand, les autres reculent sur les côtés.
 * Un clic sur le sujet du centre l'isole et affiche son détail.
 *
 * Les photos ont un fond clair : `light` le pousse au blanc, puis le mode « multiply » le fait disparaître.
 * `crop` est la partie utile de la photo, en fractions [gauche, haut, largeur, hauteur].
 */
type Slide = {
  id: string;
  title: string;
  text: string;
  points: string[];
  href: string;
  src: string;
  alt: string;
  ratio: number;
  crop: [number, number, number, number];
  light: number;
  height: string;
};

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=max&w=2000&q=80`;
const pexels = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&w=1600`;

const slides: Slide[] = [
  {
    id: "agent",
    title: "L'agent",
    text: "Il tient le poste, filtre les entrées et consigne chaque événement.",
    points: ["Gardiennage de jour et de nuit", "Contrôle des accès", "Main courante tenue à jour"],
    href: "/maquette-3/services/gardiennage",
    src: unsplash("1787044864685-a46c18614e8e"),
    alt: "Agent en costume noir qui marche",
    ratio: 400 / 600,
    crop: [0.23, 0.05, 0.68, 0.91],
    light: 1.46,
    height: "min(80cqh, 100cqw)",
  },
  {
    id: "moto",
    title: "La moto",
    text: "Elle passe là où la circulation bloque et arrive la première sur place.",
    points: ["Levée de doute", "Rondes entre plusieurs sites", "Passages à horaires variables"],
    href: "/maquette-3/services/rondes-mobiles",
    src: pexels(29998897),
    alt: "Moto noire et orange",
    ratio: 400 / 266,
    crop: [0.12, 0.05, 0.72, 0.93],
    light: 1.2,
    height: "min(56cqh, 68cqw)",
  },
  {
    id: "vehicule",
    title: "Le véhicule",
    text: "Il relie les sites, transporte les équipes et reste visible la nuit.",
    points: ["Patrouilles de secteur", "Relève des équipes", "Renfort d'un poste"],
    href: "/maquette-3/services/rondes-mobiles",
    src: unsplash("1646960700481-c7be5224a7fc"),
    alt: "Véhicule blanc vu de trois quarts",
    ratio: 1,
    crop: [0.32, 0.6, 0.67, 0.29],
    light: 1,
    height: "min(42cqh, 45cqw)",
  },
  {
    id: "chien",
    title: "Le chien de garde",
    text: "Avec son maître, il couvre les grands espaces et dissuade les intrusions.",
    points: ["Entrepôts et chantiers", "Rondes de nuit", "Toujours avec son maître"],
    href: "/maquette-3/services/entreprises",
    src: unsplash("1552493123-9602a040a406"),
    alt: "Berger allemand assis",
    ratio: 400 / 267,
    crop: [0.3, 0.04, 0.57, 0.9],
    light: 1.16,
    height: "min(52cqh, 72cqw)",
  },
  {
    id: "radio",
    title: "La radio",
    text: "Elle relie chaque poste au superviseur, à toute heure.",
    points: ["Contact permanent avec le poste", "Alerte immédiate du superviseur", "Coordination des équipes"],
    href: "/maquette-3/services/supervision",
    src: unsplash("1586374579268-e08642454549"),
    alt: "Radio portative",
    ratio: 400 / 627,
    crop: [0.22, 0.08, 0.56, 0.84],
    light: 1.18,
    height: "min(66cqh, 92cqw)",
  },
];

const count = slides.length;

/** Temps passé sur chaque sujet en lecture automatique, en millisecondes. */
const autoplayDelay = 3500;

/** Place de chaque sujet selon sa distance au centre, de -2 à 2. */
const places: Record<string, string> = {
  "-2": "z-10 opacity-55 blur-[2px] [--x:-68cqw] [--y:-9cqh] [--s:.36] lg:[--x:-44cqw] lg:[--s:.38]",
  "-1": "z-20 opacity-90 [--x:-47cqw] [--y:-5cqh] [--s:.48] lg:[--x:-28cqw] lg:[--s:.6]",
  "0": "z-30 [--x:0cqw] [--y:0cqh] [--s:1]",
  "1": "z-20 opacity-90 [--x:47cqw] [--y:-5cqh] [--s:.48] lg:[--x:28cqw] lg:[--s:.6]",
  "2": "z-10 opacity-55 blur-[2px] [--x:68cqw] [--y:-9cqh] [--s:.36] lg:[--x:44cqw] lg:[--s:.38]",
};
const isolated = "z-30 [--x:0cqw] [--y:-40cqh] [--s:.52] lg:[--x:-14cqw] lg:[--y:0cqh] lg:[--s:1.06]";

const arrow =
  "grid size-12 cursor-pointer place-items-center rounded-full border border-[#070d22]/25 text-[#070d22] transition-colors hover:bg-[#070d22] hover:text-white";

export function FleetCarousel() {
  /** Position sans limite : elle continue après le dernier sujet, le cercle n'a donc pas de fin. */
  const [position, setPosition] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [dragStart, setDragStart] = useState<number | null>(null);
  const [hasDragged, setHasDragged] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  /** La rotation attend tant que le visiteur regarde un détail, survole, glisse ou navigue au clavier. */
  const isRunning = isPlaying && !isOpen && !isHovered && !isFocused && dragStart === null;

  useEffect(() => {
    if (!isRunning || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setTimeout(() => setPosition((current) => current + 1), autoplayDelay);
    return () => clearTimeout(timer);
  }, [isRunning, position]);

  const active = slides[((position % count) + count) % count];

  const move = (step: number) => {
    setIsOpen(false);
    setPosition((current) => current + step);
  };

  const endDrag = (event: PointerEvent) => {
    const distance = dragStart === null ? 0 : event.clientX - dragStart;
    setDragStart(null);
    if (Math.abs(distance) > 40) {
      setHasDragged(true);
      move(distance < 0 ? 1 : -1);
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "Escape") setIsOpen(false);
  };

  return (
    <div
      role="group"
      aria-roledescription="carrousel"
      aria-label="Nos agents et nos moyens"
      onKeyDown={onKeyDown}
      onPointerEnter={(event) => event.pointerType === "mouse" && setIsHovered(true)}
      onPointerLeave={() => {
        setIsHovered(false);
        setDragStart(null);
      }}
      onFocus={(event) => setIsFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setIsFocused(false)}
      onPointerDown={(event) => {
        setDragStart(event.clientX);
        setHasDragged(false);
      }}
      onPointerUp={endDrag}
      onPointerCancel={() => setDragStart(null)}
      className="relative isolate h-[600px] touch-pan-y overflow-hidden bg-[radial-gradient(ellipse_at_50%_45%,#fff_0%,#eef0f5_55%,#dde1ea_100%)] text-[#3c4257] select-none [container-type:size] lg:h-[680px]"
    >
      {slides.map((slide, index) => {
        const lap = Math.round((position - index) / count);
        const offset = index + lap * count - position;
        const isCenter = offset === 0;
        const [left, top, width, height] = slide.crop;
        const ratio = (slide.ratio * width) / height;

        return (
          <button
            key={`${slide.id}-${lap}`}
            type="button"
            tabIndex={isCenter ? 0 : -1}
            aria-hidden={!isCenter}
            aria-expanded={isCenter ? isOpen : undefined}
            aria-label={isCenter ? `${slide.title} : ${isOpen ? "fermer" : "voir"} le détail` : undefined}
            onClick={(event) => {
              // Un glissement se termine par un clic à ignorer ; au clavier, `detail` vaut 0.
              if (hasDragged && event.detail > 0) return;
              if (isCenter) setIsOpen(!isOpen);
              else move(offset);
            }}
            style={{ height: slide.height, aspectRatio: ratio }}
            className={`absolute bottom-[17cqh] left-1/2 origin-bottom transform-[translate(calc(-50%+var(--x)),var(--y))_scale(var(--s))] cursor-pointer overflow-hidden mix-blend-multiply transition-[transform,opacity,filter] duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none lg:bottom-[13cqh] starting:opacity-0 ${
              isCenter && isOpen ? isolated : places[offset]
            } ${isOpen && !isCenter ? "pointer-events-none opacity-0!" : ""}`}
          >
            <span className="absolute inset-0 overflow-hidden mask-[linear-gradient(to_right,transparent,#000_9%,#000_95%,transparent),linear-gradient(to_top,transparent,#000_7%)] mask-intersect">
              <span
                className="absolute block"
                style={{
                  width: `${100 / width}%`,
                  height: `${100 / height}%`,
                  left: `${(-left / width) * 100}%`,
                  top: `${(-top / height) * 100}%`,
                }}
              >
                <Image
                  src={slide.src}
                  alt={isCenter ? slide.alt : ""}
                  fill
                  preload={index === 0}
                  loading={index === 0 ? undefined : "eager"}
                  draggable={false}
                  sizes="(min-width: 1024px) 1100px, 700px"
                  style={{ filter: `brightness(${slide.light})` }}
                />
              </span>
            </span>
          </button>
        );
      })}

      <div className="pointer-events-none absolute inset-x-0 top-0 z-40">
        <div className="shell pt-7 lg:pt-10" aria-live={isRunning ? "off" : "polite"}>
          <p className="display text-[28px] leading-[1.15] text-[#070d22] lg:text-[40px]">{active.title}</p>
          <p className="mt-2 max-w-[300px] leading-[1.3]">{active.text}</p>
        </div>
      </div>

      <div
        inert={!isOpen}
        className={`absolute inset-x-5 bottom-[92px] z-40 transition-[opacity,transform] duration-500 lg:inset-x-auto lg:top-1/2 lg:right-[8cqw] lg:bottom-auto lg:w-[320px] lg:-translate-y-1/2 ${
          isOpen ? "opacity-100 delay-200" : "translate-x-6 opacity-0"
        }`}
      >
        <ul className="border-t border-[#070d22]/15">
          {active.points.map((point) => (
            <li key={point} className="border-b border-[#070d22]/15 py-3 font-medium text-[#070d22] lg:py-4 lg:text-lg">
              {point}
            </li>
          ))}
        </ul>
        <Button href={active.href} className="mt-5 w-full">Voir le service</Button>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-40">
        <div className="shell flex items-center justify-between pb-6 lg:pb-8">
          <p className="font-medium text-[#070d22] tabular-nums">
            {slides.indexOf(active) + 1} / {count}
          </p>
          <div className="flex gap-3">
            <button type="button" onClick={() => move(-1)} aria-label="Précédent" className={arrow}>
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            </button>
            <button type="button" onClick={() => setIsPlaying(!isPlaying)} aria-label={isPlaying ? "Arrêter la rotation" : "Lancer la rotation"} className={arrow}>
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true"><path d={isPlaying ? "M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" : "M8 5l11 7-11 7z"} /></svg>
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Suivant" className={arrow}>
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
          <button type="button" onClick={() => setIsOpen(!isOpen)} className="min-h-11 cursor-pointer font-medium text-[#070d22] underline underline-offset-4">
            {isOpen ? "Fermer" : "Voir le détail"}
          </button>
        </div>
      </div>
    </div>
  );
}
