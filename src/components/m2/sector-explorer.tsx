"use client";

import Image from "next/image";
import { useState } from "react";
import { sectors } from "@/lib/m2";

/** Choix d'un secteur : la photo et le texte suivent la sélection. */
export function SectorExplorer() {
  const [active, setActive] = useState(0);
  const current = sectors[active];

  return (
    <div className="grid gap-5 lg:grid-cols-[400px_1fr]">
      <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
        {sectors.map((sector, index) => (
          <button
            key={sector.title}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className={`min-h-12 shrink-0 grow cursor-pointer rounded-xl border px-5 text-left text-lg font-medium whitespace-nowrap transition-colors ${
              index === active ? "border-accent bg-panel text-accent" : "border-transparent bg-panel text-paper hover:border-line"
            }`}
          >
            {sector.title}
          </button>
        ))}
      </div>
      <div className="relative min-h-[460px] overflow-hidden rounded-2xl bg-panel lg:min-h-[540px]">
        {sectors.map((sector, index) => (
          <Image key={sector.title} src={sector.image} alt="" fill sizes="(min-width: 1024px) 65vw, 100vw" className={`object-cover transition-opacity duration-700 ${index === active ? "opacity-100" : "opacity-0"}`} />
        ))}
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/50 via-35% to-transparent to-75%" />
        <div aria-live="polite" className="absolute inset-x-0 bottom-0 p-6 lg:p-10">
          <p className="text-2xl font-medium tracking-tight text-paper lg:text-[2.125rem]">{current.need}</p>
          <p className="mt-2 max-w-[520px] text-lg leading-[1.5] text-paper">{current.text}</p>
        </div>
      </div>
    </div>
  );
}
