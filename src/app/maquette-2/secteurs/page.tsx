import type { Metadata } from "next";
import { ContactBand, PageIntro, Photo } from "@/components/m2/ui";
import { Reveal } from "@/components/reveal";
import { images } from "@/lib/images";
import { sectors } from "@/lib/m2";

export const metadata: Metadata = { title: "Nos secteurs d'intervention" };

export default function M2SectorsPage() {
  return (
    <>
      <PageIntro
        label="Nos secteurs d'intervention"
        title={<>À chaque lieu, <em>sa méthode</em></>}
        text="On ne surveille pas un chantier comme une école. Voici ce qui change d'un secteur à l'autre."
        image={images.waterfront}
        alt="Vue d'une ville au bord de l'eau"
      />
      <section className="shell grid gap-5 pb-28 md:grid-cols-6 lg:pb-40">
        {sectors.map((sector, index) => (
          <Reveal key={sector.title} className={index < 4 ? "md:col-span-3" : "md:col-span-2"}>
            <Photo src={sector.image} sizes="(min-width: 768px) 50vw, 100vw" className="flex h-full min-h-[420px] items-end">
              <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/75 via-40% to-transparent to-85%" />
              <div className="relative p-7 lg:p-8">
                <h2 className="text-[1.625rem] leading-[1.2] font-medium tracking-tight text-paper">{sector.title}</h2>
                <p className="mt-2 text-lg font-medium text-accent">{sector.need}</p>
                <p className="mt-2 max-w-[440px] leading-[1.55] text-paper">{sector.text}</p>
              </div>
            </Photo>
          </Reveal>
        ))}
      </section>
      <ContactBand />
    </>
  );
}
