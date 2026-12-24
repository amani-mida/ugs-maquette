import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { QuoteSection } from "@/components/m3/footer";
import { Reveal } from "@/components/reveal";
import { ServiceCard } from "@/components/m3/service-card";
import { Button, Title } from "@/components/m3/ui";
import { services } from "@/lib/m3/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return { title: service?.title, description: service?.summary };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) {
    notFound();
  }

  return (
    <>
      <article className="bg-ink pt-[74px] lg:pt-[86px]">
        <div className="shell section-y pt-14! lg:pt-20!">
          <Title as="h1" lines={[{ text: service.title }]} className="max-w-[1000px]" />
          <Reveal as="p" delay={0.15} className="mt-6 max-w-[480px] text-lg leading-[1.3]">{service.summary}</Reveal>
          <Reveal className="relative mt-12 h-[380px] overflow-hidden rounded-[20px] lg:h-[620px]">
            <Image src={service.image} alt="" fill preload sizes="100vw" className="object-cover brightness-75 saturate-[.8]" />
          </Reveal>
          <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_425px] lg:gap-20">
            <div>
              <h2 className="display text-[22px] text-heading lg:text-[26px]">{service.intro.title}</h2>
              {service.intro.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-5 max-w-[760px] text-lg leading-[1.45]">{paragraph}</p>
              ))}
              <h2 className="display mt-14 text-[22px] text-heading lg:text-[26px]">Ce que couvre le poste</h2>
              <ul className="mt-6 max-w-[760px] border-t border-line">
                {service.covers.map((item) => (
                  <li key={item} className="flex items-center gap-4 border-b border-line py-4 text-lg">
                    <span aria-hidden="true" className="star size-4 shrink-0 bg-tint" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <aside className="self-start rounded-[20px] border border-line bg-black p-[30px] lg:sticky lg:top-[116px]">
              <h2 className="display text-[21px] text-heading">En bref</h2>
              <dl className="mt-4">
                {service.facts.map((fact) => (
                  <div key={fact.label} className="flex justify-between gap-6 border-b border-line py-5">
                    <dt className="font-medium text-paper">{fact.label}</dt>
                    <dd className="text-right">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <Button href="/maquette-3/contact" className="mt-8 w-full">Demander un devis</Button>
            </aside>
          </div>
          <h2 className="display mt-16 mb-8 text-[24px] text-heading lg:text-[34px]">Autres services</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
            {services.filter((item) => item.slug !== slug).slice(0, 3).map((item) => (
              <ServiceCard key={item.slug} service={item} sizes="(min-width: 1024px) 33vw, 100vw" />
            ))}
          </div>
        </div>
      </article>
      <QuoteSection />
    </>
  );
}
